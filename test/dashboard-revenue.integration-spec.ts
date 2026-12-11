import { randomUUID } from 'node:crypto';
import { Connection, createConnection, Types } from 'mongoose';
import { PaymentStatus } from '../src/modules/school-management/enums';
import {
  Receipt,
  ReceiptDocument,
  ReceiptSchema,
} from '../src/modules/school-management/schemas';
import {
  buildDashboardRevenuePipeline,
  DashboardRevenueAggregate,
  toDashboardRevenueSummary,
  buildDashboardChartPipeline,
  DashboardChartAggregate,
  toDashboardChart,
} from '../src/modules/dashboard/dashboard-revenue';

const databaseName = `edutrack_dashboard_test_${process.pid}_${randomUUID().replaceAll('-', '')}`;
const period = {
  year: 2026,
  monthStartUtc: new Date('2026-11-30T17:00:00.000Z'),
  nextMonthStartUtc: new Date('2026-12-31T17:00:00.000Z'),
};
type TestReceipt = {
  _id: Types.ObjectId;
  teacherId: Types.ObjectId;
  receiptNumber: string;
  paymentStatus: PaymentStatus;
  totalAmount?: number;
  paidAmount?: number;
  issuedAt?: Date;
  paidAt?: Date;
};

// Preserve the previous JavaScript formulas as the regression oracle. In
// particular collected revenue is bucketed by paidAt, not by issuedAt.
function legacySummary(rows: TestReceipt[]) {
  const money = (value?: number) =>
    Number.isFinite(value) ? Math.max(0, Math.round(value ?? 0)) : 0;
  const paid = (row: TestReceipt) =>
    row.paymentStatus === PaymentStatus.Paid
      ? money(row.totalAmount)
      : Math.min(money(row.totalAmount), money(row.paidAmount));
  const inPeriod = (date: Date | undefined, start: Date, end: Date) =>
    date && date >= start && date < end;
  const stats = (items: TestReceipt[]) => ({
    issuedAmount: items.reduce((sum, row) => sum + money(row.totalAmount), 0),
    paidAmount: items.reduce((sum, row) => sum + paid(row), 0),
    outstandingAmount: items.reduce(
      (sum, row) => sum + Math.max(0, money(row.totalAmount) - paid(row)),
      0,
    ),
    paidReceiptCount: items.filter(
      (row) => row.paymentStatus === PaymentStatus.Paid,
    ).length,
    pendingReceiptCount: items.filter((row) =>
      [PaymentStatus.Unpaid, PaymentStatus.PartiallyPaid].includes(
        row.paymentStatus,
      ),
    ).length,
    receiptCount: items.length,
  });
  return {
    year: period.year,
    monthly: Array.from({ length: 12 }, (_, index) => {
      const start = new Date(
        Date.UTC(period.year, index, 1) - 7 * 60 * 60 * 1000,
      );
      const end = new Date(
        Date.UTC(period.year, index + 1, 1) - 7 * 60 * 60 * 1000,
      );
      return {
        month: index + 1,
        issuedAmount: rows
          .filter((row) => inPeriod(row.issuedAt, start, end))
          .reduce((sum, row) => sum + money(row.totalAmount), 0),
        collectedAmount: rows
          .filter((row) => inPeriod(row.paidAt, start, end))
          .reduce((sum, row) => sum + paid(row), 0),
      };
    }),
    currentMonth: stats(
      rows.filter((row) =>
        inPeriod(row.issuedAt, period.monthStartUtc, period.nextMonthStartUtc),
      ),
    ),
    collectedThisMonth: rows
      .filter((row) =>
        inPeriod(row.paidAt, period.monthStartUtc, period.nextMonthStartUtc),
      )
      .reduce((sum, row) => sum + paid(row), 0),
    overall: stats(rows),
  };
}

describe('Dashboard revenue aggregation with isolated real MongoDB', () => {
  let connection: Connection;

  beforeAll(async () => {
    connection = await createConnection(
      `mongodb://127.0.0.1:27017/${databaseName}`,
      {
        serverSelectionTimeoutMS: 5000,
        // This suite verifies aggregation results, not receipt index creation.
        // Some existing production-schema partial indexes are unsupported by
        // the local MongoDB version and are outside this change's scope.
        autoIndex: false,
      },
    ).asPromise();
    await connection.model<ReceiptDocument>(Receipt.name, ReceiptSchema).init();
  });

  afterAll(async () => {
    if (!connection) return;
    try {
      if (
        connection.name !== databaseName ||
        !databaseName.startsWith('edutrack_dashboard_test_')
      ) {
        throw new Error('Refusing to drop a database not owned by this suite.');
      }
      await connection.dropDatabase();
    } finally {
      await connection.close();
    }
  });

  async function aggregate(teacherId: Types.ObjectId) {
    return connection
      .model<ReceiptDocument>(Receipt.name)
      .aggregate<DashboardRevenueAggregate>(
        buildDashboardRevenuePipeline(teacherId, period),
      )
      .exec();
  }

  it('matches legacy money/date rules while excluding cancelled receipts and other teachers', async () => {
    const teacherId = new Types.ObjectId();
    let sequence = 0;
    const receipt = (values: Partial<TestReceipt>): TestReceipt => ({
      _id: new Types.ObjectId(),
      teacherId,
      receiptNumber: 'TEST-' + ++sequence,
      paymentStatus: PaymentStatus.Unpaid,
      totalAmount: 100000,
      ...values,
    });
    const receipts = [
      receipt({
        paymentStatus: PaymentStatus.Paid,
        paidAmount: 0,
        issuedAt: new Date('2026-11-30T17:00:00Z'),
        paidAt: new Date('2026-12-31T16:59:59.999Z'),
      }),
      receipt({
        paymentStatus: PaymentStatus.PartiallyPaid,
        paidAmount: 25000,
        issuedAt: new Date('2025-12-31T16:59:59.999Z'),
        paidAt: new Date('2026-11-30T17:00:00Z'),
      }),
      receipt({
        paymentStatus: PaymentStatus.PartiallyPaid,
        paidAmount: 250000,
        issuedAt: new Date('2026-12-31T17:00:00Z'),
        paidAt: new Date('2026-12-31T17:00:00Z'),
      }),
      receipt({
        paymentStatus: PaymentStatus.Paid,
        totalAmount: 10.5,
        issuedAt: new Date('2025-12-31T17:00:00Z'),
        paidAt: new Date('2026-11-30T16:59:59.999Z'),
      }),
      receipt({
        paymentStatus: PaymentStatus.PartiallyPaid,
        totalAmount: 100.49,
        paidAmount: 25.5,
        issuedAt: new Date('2026-02-28T17:00:00Z'),
      }),
      receipt({ totalAmount: -1000, paidAmount: -500 }),
      receipt({ totalAmount: Number.NaN, paidAmount: 100 }),
      receipt({ totalAmount: Infinity, paidAmount: 50 }),
      receipt({ totalAmount: 100, paidAmount: Infinity }),
      receipt({ totalAmount: 100, paidAmount: Number.NaN }),
      receipt({ totalAmount: undefined, paidAmount: undefined }),
      receipt({
        paymentStatus: PaymentStatus.Cancelled,
        totalAmount: 99999999,
        issuedAt: period.monthStartUtc,
        paidAt: period.monthStartUtc,
      }),
      receipt({
        teacherId: new Types.ObjectId(),
        paymentStatus: PaymentStatus.Paid,
        totalAmount: 99999999,
        issuedAt: period.monthStartUtc,
        paidAt: period.monthStartUtc,
      }),
    ];
    await connection.collection('receipts').insertMany(receipts);
    const rows = await aggregate(teacherId);
    expect(rows).toHaveLength(1);
    expect(toDashboardRevenueSummary(rows[0], period.year)).toEqual(
      legacySummary(
        receipts.filter(
          (row) =>
            row.teacherId.equals(teacherId) &&
            row.paymentStatus !== PaymentStatus.Cancelled,
        ),
      ),
    );
  });

  it('returns a fixed set of summaries rather than 1500 historical receipt documents', async () => {
    const teacherId = new Types.ObjectId();
    const receipts = Array.from({ length: 1500 }, (_, index): TestReceipt => ({
      _id: new Types.ObjectId(),
      teacherId,
      receiptNumber: 'BULK-' + index,
      paymentStatus:
        index % 3 ? PaymentStatus.PartiallyPaid : PaymentStatus.Paid,
      totalAmount: 100000 + index,
      paidAmount: 15000,
      issuedAt: new Date(Date.UTC(2026, index % 12, 1) - 7 * 60 * 60 * 1000),
      paidAt: new Date(
        Date.UTC(2026, (index + 2) % 12, 1) - 7 * 60 * 60 * 1000,
      ),
    }));
    await connection.collection('receipts').insertMany(receipts);
    const rows = await aggregate(teacherId);
    expect(rows).toHaveLength(1);
    expect(rows[0].monthlyIssued).toHaveLength(12);
    expect(rows[0].monthlyCollected).toHaveLength(12);
    expect(toDashboardRevenueSummary(rows[0], period.year)).toEqual(
      legacySummary(receipts),
    );
    expect(JSON.stringify(rows).length).toBeLessThan(
      JSON.stringify(receipts).length / 50,
    );
  });

  it('filters historic years, includes collection-only years and groups all years with Vietnam boundaries', async () => {
    const teacherId = new Types.ObjectId();
    let sequence = 0;
    const row = (values: Partial<TestReceipt>): TestReceipt => ({
      _id: new Types.ObjectId(),
      teacherId,
      receiptNumber: `CHART-${++sequence}`,
      paymentStatus: PaymentStatus.Unpaid,
      ...values,
    });
    await connection.collection('receipts').insertMany([
      row({
        totalAmount: 100,
        issuedAt: new Date('2024-12-31T16:59:59.999Z'),
      }),
      row({
        totalAmount: 200,
        paidAmount: 0,
        paymentStatus: PaymentStatus.Paid,
        issuedAt: new Date('2024-12-31T17:00:00Z'),
        paidAt: new Date('2025-12-31T17:00:00Z'),
      }),
      row({
        totalAmount: 300,
        paidAmount: 120,
        paymentStatus: PaymentStatus.PartiallyPaid,
        issuedAt: new Date('2025-06-05T00:00:00Z'),
        paidAt: new Date('2025-06-20T00:00:00Z'),
      }),
      row({
        totalAmount: 900,
        paymentStatus: PaymentStatus.Cancelled,
        issuedAt: new Date('2035-01-01'),
      }),
      row({
        teacherId: new Types.ObjectId(),
        totalAmount: 10000,
        issuedAt: new Date('2036-01-01'),
      }),
      row({ totalAmount: 800 }),
    ]);
    const chart = async (year: number | null) => {
      const result = await connection
        .model<ReceiptDocument>(Receipt.name)
        .aggregate<DashboardChartAggregate>(
          buildDashboardChartPipeline(teacherId, year),
        )
        .exec();
      return toDashboardChart(result[0], year);
    };
    expect(await chart(null)).toEqual({
      year: null,
      points: [
        { period: 2024, issuedAmount: 100, collectedAmount: 0 },
        { period: 2025, issuedAmount: 500, collectedAmount: 120 },
        { period: 2026, issuedAmount: 0, collectedAmount: 200 },
      ],
    });
    const historic = await chart(2025);
    expect(historic.points).toHaveLength(12);
    expect(historic.points[0]).toEqual({
      period: 1,
      issuedAmount: 200,
      collectedAmount: 0,
    });
    expect(historic.points[5]).toEqual({
      period: 6,
      issuedAmount: 300,
      collectedAmount: 120,
    });
    expect((await chart(2026)).points[0].collectedAmount).toBe(200);
    expect(
      (await chart(2030)).points.every(
        (point) => point.issuedAmount === 0 && point.collectedAmount === 0,
      ),
    ).toBe(true);
    const overview = await aggregate(teacherId);
    expect(overview[0].availableYears).toEqual([
      { _id: 2026 },
      { _id: 2025 },
      { _id: 2024 },
    ]);
  });

  it('returns zero amounts and all twelve empty months for a teacher without receipts', async () => {
    const rows = await aggregate(new Types.ObjectId());
    expect(toDashboardRevenueSummary(rows[0], period.year)).toEqual(
      legacySummary([]),
    );
    expect(toDashboardRevenueSummary(undefined, period.year)).toEqual(
      legacySummary([]),
    );
  });
});
