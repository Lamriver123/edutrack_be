import { randomUUID } from 'node:crypto';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Connection, createConnection, Model, Types } from 'mongoose';
import { ClassesService } from '../src/modules/classes/classes.service';
import {
  Class,
  ClassDocument,
  ClassSchema,
  ClassEnrollment,
  ClassEnrollmentDocument,
  ClassEnrollmentSchema,
  ClassPriceVersion,
  ClassPriceVersionDocument,
  ClassPriceVersionSchema,
  ScheduleVersion,
  ScheduleVersionDocument,
  ScheduleVersionSchema,
} from '../src/modules/school-management/schemas';

// Use only a random test database on localhost; never load application env.
const databaseName = `edutrack_price_test_${process.pid}_${randomUUID().replaceAll('-', '')}`;
const mongoUri = `mongodb://127.0.0.1:27017/${databaseName}`;

describe('Class price deletion with real isolated MongoDB', () => {
  let connection: Connection;
  let classModel: Model<ClassDocument>;
  let service: ClassesService;

  beforeAll(async () => {
    connection = await createConnection(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    }).asPromise();
    classModel = connection.model<ClassDocument>(Class.name, ClassSchema);
    const prices = connection.model<ClassPriceVersionDocument>(
      ClassPriceVersion.name,
      ClassPriceVersionSchema,
    );
    const enrollments = connection.model<ClassEnrollmentDocument>(
      ClassEnrollment.name,
      ClassEnrollmentSchema,
    );
    const schedules = connection.model<ScheduleVersionDocument>(
      ScheduleVersion.name,
      ScheduleVersionSchema,
    );
    await Promise.all(
      Object.values(connection.models).map((model) => model.init()),
    );
    const unused = {} as never;
    service = new ClassesService(
      connection,
      classModel,
      prices,
      enrollments,
      schedules,
      unused,
      unused,
      unused,
      unused,
      unused,
      unused,
      unused,
      unused,
      unused,
    );
  });

  afterAll(async () => {
    if (!connection) return;
    try {
      if (
        connection.name !== databaseName ||
        !databaseName.startsWith('edutrack_price_test_')
      ) {
        throw new Error('Refusing to drop a database not owned by this suite.');
      }
      await connection.dropDatabase();
    } finally {
      await connection.close();
    }
  });

  async function fixture() {
    const teacherId = new Types.ObjectId().toString();
    const classroom = await service.create(teacherId, {
      name: 'Lớp học phí',
      regularPrice: 100000,
      makeupPrice: 150000,
      priceEffectiveFrom: '2026-09-01',
    });
    await service.updateClass(teacherId, classroom.id, {
      regularPrice: 200000,
      makeupPrice: 250000,
      priceEffectiveFrom: '2026-10-09',
    });
    const history = await service.findPriceHistory(teacherId, classroom.id);
    return { teacherId, classId: classroom.id, versionId: history[0].id! };
  }

  it('removes the wrong version, restores the class, preserves money snapshots and allows re-entry', async () => {
    const { teacherId, classId, versionId } = await fixture();
    const financialRecords = ['tuition_entries', 'attendances', 'receipts'];
    const snapshots = financialRecords.map(() => ({
      _id: new Types.ObjectId(),
      teacherId: new Types.ObjectId(teacherId),
      classId: new Types.ObjectId(classId),
      amount: 200000,
      status: 'billed',
      isBilled: true,
    }));
    for (let i = 0; i < financialRecords.length; i++) {
      await connection.collection(financialRecords[i]).insertOne(snapshots[i]);
    }

    const restored = await service.deletePriceVersion(
      teacherId,
      classId,
      versionId,
    );
    expect(restored).toMatchObject({
      regularPrice: 100000,
      makeupPrice: 150000,
    });
    expect(restored.priceEffectiveFrom).toEqual(
      new Date('2026-08-31T17:00:00Z'),
    );
    expect(await service.findPriceHistory(teacherId, classId)).toHaveLength(1);
    const storedClass = await classModel.findById(classId).lean().exec();
    expect(storedClass?.regularPrice).toBe(100000);
    for (let i = 0; i < financialRecords.length; i++) {
      expect(
        await connection
          .collection(financialRecords[i])
          .findOne({ _id: snapshots[i]._id }),
      ).toEqual(snapshots[i]);
    }

    await service.updateClass(teacherId, classId, {
      regularPrice: 180000,
      makeupPrice: 230000,
      priceEffectiveFrom: '2026-10-09',
    });
    const history = await service.findPriceHistory(teacherId, classId);
    expect(history).toHaveLength(2);
    expect(history[0]).toMatchObject({
      regularPrice: 180000,
      makeupPrice: 230000,
    });
    expect(history[0].id).not.toBe(versionId);
  });

  it('keeps a later class price when removing an intermediate version and protects the initial price', async () => {
    const { teacherId, classId, versionId } = await fixture();
    await service.updateClass(teacherId, classId, {
      regularPrice: 300000,
      makeupPrice: 350000,
      priceEffectiveFrom: '2026-11-01',
    });
    await expect(
      service.deletePriceVersion(teacherId, classId, versionId),
    ).resolves.toMatchObject({ regularPrice: 300000 });
    const history = await service.findPriceHistory(teacherId, classId);
    expect(history).toHaveLength(2);
    await expect(
      service.deletePriceVersion(teacherId, classId, history[1].id!),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(await service.findPriceHistory(teacherId, classId)).toHaveLength(2);
    await expect(
      service.deletePriceVersion(
        new Types.ObjectId().toString(),
        classId,
        history[0].id!,
      ),
    ).rejects.toBeInstanceOf(NotFoundException);
    const other = await fixture();
    await expect(
      service.deletePriceVersion(teacherId, classId, other.versionId),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('restores the removed version after a failed class update on standalone MongoDB', async () => {
    const { teacherId, classId, versionId } = await fixture();
    const before = await service.findPriceHistory(teacherId, classId);
    const write = jest
      .spyOn(classModel, 'findOneAndUpdate')
      .mockImplementationOnce(() => {
        throw new Error('Simulated class update failure');
      });
    try {
      await expect(
        service.deletePriceVersion(teacherId, classId, versionId),
      ).rejects.toThrow('Simulated class update failure');
    } finally {
      write.mockRestore();
    }
    expect(await service.findPriceHistory(teacherId, classId)).toEqual(before);
    expect((await classModel.findById(classId).exec())?.regularPrice).toBe(
      200000,
    );
  });
});
