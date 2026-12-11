import { PipelineStage, Types } from 'mongoose';
import { PaymentStatus } from '../school-management/enums';

type RevenueStats = {
  issuedAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  paidReceiptCount: number;
  pendingReceiptCount: number;
  receiptCount: number;
};

type MonthlyTotal = { _id: number; amount: number };

export type DashboardRevenuePeriod = {
  year: number;
  monthStartUtc: Date;
  nextMonthStartUtc: Date;
};

export type DashboardRevenueAggregate = {
  overall: RevenueStats[];
  currentMonth: RevenueStats[];
  monthlyIssued: MonthlyTotal[];
  monthlyCollected: MonthlyTotal[];
  collectedThisMonth: { amount: number }[];
  availableYears?: { _id: number }[];
};

export type DashboardChartAggregate = {
  issued: MonthlyTotal[];
  collected: MonthlyTotal[];
};

function normalizeMoney(field: string) {
  return {
    $max: [
      0,
      {
        // Match Math.round for non-negative VND; Mongo $round uses ties-to-even.
        $floor: {
          $add: [
            {
              $cond: [
                {
                  $and: [
                    { $isNumber: field },
                    { $gte: [field, -Number.MAX_VALUE] },
                    { $lte: [field, Number.MAX_VALUE] },
                  ],
                },
                field,
                0,
              ],
            },
            0.5,
          ],
        },
      },
    ],
  };
}

function statsGroup(): PipelineStage.Group {
  return {
    $group: {
      _id: null,
      issuedAmount: { $sum: '$total' },
      paidAmount: { $sum: '$paid' },
      outstandingAmount: {
        $sum: { $max: [0, { $subtract: ['$total', '$paid'] }] },
      },
      paidReceiptCount: {
        $sum: {
          $cond: [{ $eq: ['$paymentStatus', PaymentStatus.Paid] }, 1, 0],
        },
      },
      pendingReceiptCount: {
        $sum: {
          $cond: [
            {
              $in: [
                '$paymentStatus',
                [PaymentStatus.Unpaid, PaymentStatus.PartiallyPaid],
              ],
            },
            1,
            0,
          ],
        },
      },
      receiptCount: { $sum: 1 },
    },
  };
}

function revenueSource(teacherId: Types.ObjectId): PipelineStage[] {
  return [
    { $match: { teacherId, paymentStatus: { $ne: PaymentStatus.Cancelled } } },
    {
      $project: {
        issuedAt: 1,
        paidAt: 1,
        paymentStatus: 1,
        total: normalizeMoney('$totalAmount'),
        recordedPaid: normalizeMoney('$paidAmount'),
      },
    },
    {
      $set: {
        paid: {
          $cond: [
            { $eq: ['$paymentStatus', PaymentStatus.Paid] },
            '$total',
            { $min: ['$total', '$recordedPaid'] },
          ],
        },
      },
    },
  ];
}

export function buildDashboardRevenuePipeline(
  teacherId: Types.ObjectId,
  period: DashboardRevenuePeriod,
): PipelineStage[] {
  const yearStart = new Date(Date.UTC(period.year, 0, 1) - 7 * 60 * 60 * 1000);
  const nextYearStart = new Date(
    Date.UTC(period.year + 1, 0, 1) - 7 * 60 * 60 * 1000,
  );
  const stats: PipelineStage.FacetPipelineStage[] = [
    statsGroup(),
    { $project: { _id: 0 } },
  ];
  const monthly = (
    dateField: string,
    amountField: string,
  ): PipelineStage.FacetPipelineStage[] => [
    { $match: { [dateField]: { $gte: yearStart, $lt: nextYearStart } } },
    {
      $group: {
        _id: {
          $month: { date: '$' + dateField, timezone: 'Asia/Ho_Chi_Minh' },
        },
        amount: { $sum: '$' + amountField },
      },
    },
  ];
  const yearsFor = (field: string) => ({
    $cond: [
      { $eq: [{ $type: field }, 'date'] },
      [{ $year: { date: field, timezone: 'Asia/Ho_Chi_Minh' } }],
      [],
    ],
  });

  return [
    ...revenueSource(teacherId),
    {
      $facet: {
        overall: stats,
        currentMonth: [
          {
            $match: {
              issuedAt: {
                $gte: period.monthStartUtc,
                $lt: period.nextMonthStartUtc,
              },
            },
          },
          ...stats,
        ],
        collectedThisMonth: [
          {
            $match: {
              paidAt: {
                $gte: period.monthStartUtc,
                $lt: period.nextMonthStartUtc,
              },
            },
          },
          { $group: { _id: null, amount: { $sum: '$paid' } } },
          { $project: { _id: 0 } },
        ],
        monthlyIssued: monthly('issuedAt', 'total'),
        monthlyCollected: monthly('paidAt', 'paid'),
        availableYears: [
          {
            $project: {
              years: {
                $setUnion: [yearsFor('$issuedAt'), yearsFor('$paidAt')],
              },
            },
          },
          { $unwind: '$years' },
          { $group: { _id: '$years' } },
          { $sort: { _id: -1 } },
        ],
      },
    },
  ];
}

export function buildDashboardChartPipeline(
  teacherId: Types.ObjectId,
  year: number | null,
): PipelineStage[] {
  const group = (
    dateField: string,
    amountField: string,
  ): PipelineStage.FacetPipelineStage[] => [
    {
      $match: {
        [dateField]:
          year === null
            ? { $type: 'date' }
            : {
                $gte: new Date(Date.UTC(year, 0, 1) - 7 * 60 * 60 * 1000),
                $lt: new Date(Date.UTC(year + 1, 0, 1) - 7 * 60 * 60 * 1000),
              },
      },
    },
    {
      $group: {
        _id:
          year === null
            ? { $year: { date: '$' + dateField, timezone: 'Asia/Ho_Chi_Minh' } }
            : {
                $month: { date: '$' + dateField, timezone: 'Asia/Ho_Chi_Minh' },
              },
        amount: { $sum: '$' + amountField },
      },
    },
  ];
  return [
    ...revenueSource(teacherId),
    {
      $facet: {
        issued: group('issuedAt', 'total'),
        collected: group('paidAt', 'paid'),
      },
    },
  ];
}

export function toDashboardChart(
  result: DashboardChartAggregate | undefined,
  year: number | null,
) {
  const issued = new Map(result?.issued.map((row) => [row._id, row.amount]));
  const collected = new Map(
    result?.collected.map((row) => [row._id, row.amount]),
  );
  const periods =
    year === null
      ? [...new Set([...issued.keys(), ...collected.keys()])].sort(
          (a, b) => a - b,
        )
      : Array.from({ length: 12 }, (_, index) => index + 1);
  return {
    year,
    points: periods.map((period) => ({
      period,
      issuedAmount: issued.get(period) ?? 0,
      collectedAmount: collected.get(period) ?? 0,
    })),
  };
}

export function toDashboardRevenueSummary(
  result: DashboardRevenueAggregate | undefined,
  year: number,
) {
  const emptyStats = (): RevenueStats => ({
    issuedAmount: 0,
    paidAmount: 0,
    outstandingAmount: 0,
    paidReceiptCount: 0,
    pendingReceiptCount: 0,
    receiptCount: 0,
  });
  const issued = new Map(
    result?.monthlyIssued.map((row) => [row._id, row.amount]),
  );
  const collected = new Map(
    result?.monthlyCollected.map((row) => [row._id, row.amount]),
  );
  return {
    year,
    monthly: Array.from({ length: 12 }, (_, index) => ({
      month: index + 1,
      issuedAmount: issued.get(index + 1) ?? 0,
      collectedAmount: collected.get(index + 1) ?? 0,
    })),
    currentMonth: result?.currentMonth[0] ?? emptyStats(),
    collectedThisMonth: result?.collectedThisMonth[0]?.amount ?? 0,
    overall: result?.overall[0] ?? emptyStats(),
  };
}
