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
      },
    },
  ];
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
