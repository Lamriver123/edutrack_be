import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ClassesService } from './classes.service';
import { ClassStatus } from '../school-management/enums';

const teacherId = new Types.ObjectId();
const classId = new Types.ObjectId();
const initial = {
  _id: new Types.ObjectId(),
  teacherId,
  classId,
  effectiveFrom: new Date('2026-08-31T17:00:00Z'),
  regularPrice: 100000,
  makeupPrice: 150000,
};
const latest = {
  ...initial,
  _id: new Types.ObjectId(),
  effectiveFrom: new Date('2026-10-08T17:00:00Z'),
  regularPrice: 200000,
  makeupPrice: 250000,
};

function query<T>(value: T) {
  return {
    sort: jest.fn().mockReturnThis(),
    session: jest.fn().mockReturnThis(),
    lean: jest.fn().mockReturnThis(),
    exec: jest.fn().mockResolvedValue(value),
  };
}

function fixture(
  options: {
    versions?: (typeof initial)[];
    standalone?: boolean;
    missingClass?: boolean;
    updateError?: boolean;
    updateConflict?: boolean;
    deletedCount?: number;
  } = {},
) {
  const classroom = {
    _id: classId,
    teacherId,
    name: 'Lớp kiểm thử',
    status: ClassStatus.Active,
    regularPrice: latest.regularPrice,
    makeupPrice: latest.makeupPrice,
    priceEffectiveFrom: latest.effectiveFrom,
  };
  const dbSession = {
    withTransaction: jest.fn(async (work: () => Promise<unknown>) => {
      if (options.standalone) {
        throw new Error(
          'Transaction numbers are only allowed on a replica set',
        );
      }
      return work();
    }),
    endSession: jest.fn().mockResolvedValue(undefined),
  };
  const connection = { startSession: jest.fn().mockResolvedValue(dbSession) };
  const classes = {
    findOne: jest
      .fn()
      .mockImplementation(() => query(options.missingClass ? null : classroom)),
    findOneAndUpdate: jest.fn((_filter, update: { $set: object }) => {
      const result = query(
        options.updateConflict ? null : { ...classroom, ...update.$set },
      );
      if (options.updateError) {
        result.exec.mockRejectedValue(new Error('Price update failed'));
      }
      return result;
    }),
  };
  const prices = {
    find: jest
      .fn()
      .mockReturnValue(query(options.versions ?? [latest, initial])),
    deleteOne: jest
      .fn()
      .mockReturnValue(query({ deletedCount: options.deletedCount ?? 1 })),
    updateOne: jest.fn().mockReturnValue(query({ upsertedCount: 1 })),
  };
  const enrollments = {
    countDocuments: jest.fn().mockReturnValue(query(2)),
  };
  const schedules = { findOne: jest.fn().mockReturnValue(query(null)) };
  const untouched = { updateMany: jest.fn(), deleteMany: jest.fn() };
  const unused = {} as never;
  const service = new ClassesService(
    connection as never,
    classes as never,
    prices as never,
    enrollments as never,
    schedules as never,
    unused,
    unused,
    untouched as never,
    untouched as never,
    unused,
    unused,
    unused,
    unused,
    unused,
  );
  const remove = (id = latest._id) =>
    service.deletePriceVersion(
      teacherId.toString(),
      classId.toString(),
      id.toString(),
    );
  return { service, remove, classes, prices, dbSession, connection, untouched };
}

describe('Delete an incorrect class price', () => {
  it('checks class ownership before starting a write or reading versions', async () => {
    const { remove, classes, prices, connection } = fixture({
      missingClass: true,
    });
    await expect(remove()).rejects.toBeInstanceOf(NotFoundException);
    expect(classes.findOne).toHaveBeenCalledWith({
      _id: classId,
      teacherId,
      status: { $ne: ClassStatus.Archived },
    });
    expect(prices.find).not.toHaveBeenCalled();
    expect(connection.startSession).not.toHaveBeenCalled();
  });

  it('refuses malformed IDs without writing', async () => {
    const { service, prices } = fixture();
    await expect(
      service.deletePriceVersion(
        teacherId.toString(),
        classId.toString(),
        'bad',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prices.deleteOne).not.toHaveBeenCalled();
  });

  it('scopes versions to the teacher and class and refuses a foreign version', async () => {
    const { remove, prices } = fixture();
    await expect(remove(new Types.ObjectId())).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(prices.find).toHaveBeenCalledWith({ teacherId, classId });
    expect(prices.deleteOne).not.toHaveBeenCalled();
  });

  it.each<[string, (typeof initial)[], Types.ObjectId]>([
    ['the initial price', [latest, initial], initial._id],
    ['the only remaining price', [latest], latest._id],
    [
      'the legacy baseline',
      [latest, { ...initial, effectiveFrom: new Date(0) }],
      initial._id,
    ],
  ])('preserves %s', async (_name, versions, versionId) => {
    const { remove, prices } = fixture({ versions });
    await expect(remove(versionId)).rejects.toBeInstanceOf(BadRequestException);
    expect(prices.deleteOne).not.toHaveBeenCalled();
  });

  it('restores the previous price and date in the same transaction without changing tuition snapshots', async () => {
    const { remove, classes, prices, dbSession, untouched } = fixture();
    await expect(remove()).resolves.toMatchObject({
      regularPrice: initial.regularPrice,
      makeupPrice: initial.makeupPrice,
      priceEffectiveFrom: initial.effectiveFrom,
      studentCount: 2,
    });
    expect(prices.deleteOne).toHaveBeenCalledWith(
      { teacherId, classId, _id: latest._id },
      { session: dbSession },
    );
    expect(classes.findOneAndUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        teacherId,
        _id: classId,
        priceEffectiveFrom: latest.effectiveFrom,
      }),
      {
        $set: {
          regularPrice: initial.regularPrice,
          makeupPrice: initial.makeupPrice,
          priceEffectiveFrom: initial.effectiveFrom,
        },
      },
      { returnDocument: 'after', session: dbSession },
    );
    expect(untouched.updateMany).not.toHaveBeenCalled();
    expect(untouched.deleteMany).not.toHaveBeenCalled();
    expect(dbSession.endSession).toHaveBeenCalled();
  });

  it('can remove an intermediate price without replacing the current class price', async () => {
    const middle = {
      ...initial,
      _id: new Types.ObjectId(),
      effectiveFrom: new Date('2026-09-15T17:00:00Z'),
    };
    const { remove, classes } = fixture({
      versions: [latest, middle, initial],
    });
    await expect(remove(middle._id)).resolves.toMatchObject({
      regularPrice: latest.regularPrice,
    });
    expect(classes.findOneAndUpdate).not.toHaveBeenCalled();
  });

  it('restores a legacy baseline without exposing a 1970 application date', async () => {
    const { remove } = fixture({
      versions: [latest, { ...initial, effectiveFrom: new Date(0) }],
    });
    await expect(remove()).resolves.toMatchObject({
      regularPrice: initial.regularPrice,
      priceEffectiveFrom: null,
    });
  });

  it('supports standalone MongoDB', async () => {
    const { remove, prices, dbSession } = fixture({ standalone: true });
    await expect(remove()).resolves.toMatchObject({
      regularPrice: initial.regularPrice,
    });
    expect(prices.deleteOne).toHaveBeenCalledWith(
      { teacherId, classId, _id: latest._id },
      { session: undefined },
    );
    expect(dbSession.endSession).toHaveBeenCalled();
  });

  it('restores the deleted version if the class update fails on standalone MongoDB', async () => {
    const { remove, prices } = fixture({ standalone: true, updateError: true });
    await expect(remove()).rejects.toThrow('Price update failed');
    expect(prices.updateOne).toHaveBeenCalledWith(
      { teacherId, classId, effectiveFrom: latest.effectiveFrom },
      { $setOnInsert: latest },
      { upsert: true, timestamps: false },
    );
  });

  it('does not overwrite a concurrent class price update and restores the version', async () => {
    const { remove, prices } = fixture({
      standalone: true,
      updateConflict: true,
    });
    await expect(remove()).rejects.toBeInstanceOf(ConflictException);
    expect(prices.updateOne).toHaveBeenCalledTimes(1);
  });

  it('refuses an already removed version without updating the class', async () => {
    const { remove, classes } = fixture({ deletedCount: 0 });
    await expect(remove()).rejects.toBeInstanceOf(ConflictException);
    expect(classes.findOneAndUpdate).not.toHaveBeenCalled();
  });

  it('propagates transaction write errors so MongoDB can roll back', async () => {
    const { remove, prices, dbSession } = fixture({ updateError: true });
    await expect(remove()).rejects.toThrow('Price update failed');
    expect(dbSession.withTransaction).toHaveBeenCalledTimes(1);
    expect(prices.deleteOne).toHaveBeenCalledTimes(1);
    expect(prices.updateOne).not.toHaveBeenCalled();
    expect(dbSession.endSession).toHaveBeenCalled();
  });
});
