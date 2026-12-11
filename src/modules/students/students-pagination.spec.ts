import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Types } from 'mongoose';
import { StudentStatus } from '../school-management/enums';
import { QueryStudentsDto } from './dto/query-students.dto';
import { StudentsService } from './students.service';

describe('Student directory pagination', () => {
  it('keeps legacy defaults and transforms a numeric offset', async () => {
    const defaults = plainToInstance(QueryStudentsDto, {});
    expect(defaults).toMatchObject({ limit: 20, offset: 0 });
    const query = plainToInstance(QueryStudentsDto, {
      limit: '51',
      offset: '50',
    });
    expect(await validate(query)).toHaveLength(0);
    expect(query).toMatchObject({ limit: 51, offset: 50 });
  });

  it.each(['-1', '1.5', 'invalid', '100001'])(
    'rejects invalid offset %s',
    async (offset) => {
      const errors = await validate(
        plainToInstance(QueryStudentsDto, { offset }),
      );
      expect(errors.some((error) => error.property === 'offset')).toBe(true);
    },
  );

  it.each(['fullName', 'createdAt', 'updatedAt', 'gradeLevel'] as const)(
    'scopes and paginates a %s sort with a deterministic tie breaker',
    async (sortBy) => {
      const teacherId = new Types.ObjectId();
      const studentId = new Types.ObjectId();
      const query = {
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue([
          {
            _id: studentId,
            teacherId,
            fullName: 'An',
            status: StudentStatus.Active,
          },
        ]),
      };
      const model = { find: jest.fn().mockReturnValue(query) };
      const service = new StudentsService(model as never, {} as never);
      const result = await service.findAll(teacherId.toString(), {
        limit: 51,
        offset: 50,
        sortBy,
        sortOrder: 'desc',
        status: StudentStatus.Active,
      });
      expect(model.find).toHaveBeenCalledWith({
        teacherId,
        status: StudentStatus.Active,
      });
      expect(query.skip).toHaveBeenCalledWith(50);
      expect(query.limit).toHaveBeenCalledWith(51);
      expect(query.sort).toHaveBeenCalledWith(
        expect.objectContaining({ [sortBy]: -1, _id: 1 }),
      );
      expect(Array.isArray(result)).toBe(true);
      expect(result[0]).toMatchObject({
        id: studentId.toString(),
        fullName: 'An',
      });
    },
  );
});
