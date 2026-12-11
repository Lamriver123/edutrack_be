import 'reflect-metadata';
import { BadRequestException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { QueryDashboardRevenueDto } from './dto/query-dashboard-revenue.dto';
import { Types } from 'mongoose';
import { DashboardService } from './dashboard.service';
import {
  ClassStatus,
  PaymentStatus,
  StudentStatus,
} from '../school-management/enums';

function fixture() {
  const countModel = () => ({
    countDocuments: jest
      .fn()
      .mockReturnValue({ exec: jest.fn().mockResolvedValue(0) }),
  });
  const classes = countModel();
  const students = countModel();
  const notifications = countModel();
  const receiptQuery = {
    select: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    lean: jest.fn().mockReturnThis(),
    exec: jest.fn().mockResolvedValue([]),
  };
  const receipts = {
    find: jest.fn().mockReturnValue(receiptQuery),
    aggregate: jest
      .fn()
      .mockReturnValue({ exec: jest.fn().mockResolvedValue([]) }),
  };
  const schedules = {
    getTeacherWeekSchedule: jest.fn().mockResolvedValue({ events: [] }),
  };
  const service = new DashboardService(
    classes as never,
    students as never,
    notifications as never,
    receipts as never,
    schedules as never,
  );
  return {
    service,
    classes,
    students,
    notifications,
    receipts,
    receiptQuery,
    schedules,
  };
}

describe('Dashboard summary data loading', () => {
  it('uses a teacher-scoped aggregation and only fetches at most eight pending receipts', async () => {
    const teacherId = new Types.ObjectId();
    const {
      service,
      classes,
      students,
      notifications,
      receipts,
      receiptQuery,
    } = fixture();
    const overview = await service.getOverview(teacherId.toString());
    expect(receipts.aggregate).toHaveBeenCalledWith(
      expect.arrayContaining([
        {
          $match: {
            teacherId,
            paymentStatus: { $ne: PaymentStatus.Cancelled },
          },
        },
      ]),
    );
    expect(receipts.find).toHaveBeenCalledTimes(1);
    expect(receipts.find).toHaveBeenCalledWith({
      teacherId,
      paymentStatus: {
        $in: [PaymentStatus.Unpaid, PaymentStatus.PartiallyPaid],
      },
    });
    expect(receiptQuery.limit).toHaveBeenCalledWith(8);
    expect(classes.countDocuments).toHaveBeenCalledWith({
      teacherId,
      status: ClassStatus.Active,
    });
    expect(students.countDocuments).toHaveBeenCalledWith({
      teacherId,
      status: StudentStatus.Active,
    });
    expect(notifications.countDocuments).toHaveBeenCalledWith({
      teacherId,
      isRead: false,
    });
    expect(overview.revenue.monthly).toHaveLength(12);
    expect(overview.revenue.overall.receiptCount).toBe(0);
    expect(overview.stats.pendingPaymentCount).toBe(0);
  });

  it('rejects invalid teacher IDs before querying data', async () => {
    const { service, receipts } = fixture();
    await expect(service.getOverview('invalid')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(receipts.aggregate).not.toHaveBeenCalled();
    expect(receipts.find).not.toHaveBeenCalled();
  });

  it.each(['all', '2024'])(
    'loads chart %s with tenant scope without loading calendar or pending receipts',
    async (year) => {
      const teacherId = new Types.ObjectId();
      const { service, receipts, schedules } = fixture();
      const result = await service.getRevenue(teacherId.toString(), { year });
      expect(receipts.aggregate).toHaveBeenCalledWith(
        expect.arrayContaining([
          {
            $match: {
              teacherId,
              paymentStatus: { $ne: PaymentStatus.Cancelled },
            },
          },
        ]),
      );
      expect(result.year).toBe(year === 'all' ? null : 2024);
      expect(result.points).toHaveLength(year === 'all' ? 0 : 12);
      expect(receipts.find).not.toHaveBeenCalled();
      expect(schedules.getTeacherWeekSchedule).not.toHaveBeenCalled();
    },
  );

  it.each(['bad', '999', '10000'])(
    'rejects year %s without querying',
    async (year) => {
      const { service, receipts } = fixture();
      await expect(
        service.getRevenue(new Types.ObjectId().toString(), { year }),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(receipts.aggregate).not.toHaveBeenCalled();
    },
  );

  it.each(['all', '2024', '1000', '9999'])(
    'validates chart query %s',
    async (year) => {
      expect(
        await validate(plainToInstance(QueryDashboardRevenueDto, { year })),
      ).toHaveLength(0);
    },
  );

  it.each(['2024.5', '-1', '0', '', 'all-years', '10000'])(
    'rejects malformed chart query %s',
    async (year) => {
      expect(
        await validate(plainToInstance(QueryDashboardRevenueDto, { year })),
      ).not.toHaveLength(0);
    },
  );
});
