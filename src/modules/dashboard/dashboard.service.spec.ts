import { BadRequestException } from '@nestjs/common';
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
  return { service, classes, students, notifications, receipts, receiptQuery };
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
});
