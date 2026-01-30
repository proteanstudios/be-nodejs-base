import {
  DeepPartial,
  EntityTarget,
  FindManyOptions,
  FindOneOptions,
  FindOptionsSelect,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { IPagination } from '../interfaces/common';
import database from '../utils/config/database';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

export class BaseRepository<T extends ObjectLiteral> {
  protected repository: Repository<T>;

  constructor(entity: EntityTarget<T>) {
    this.repository = database.getRepository(entity);
  }

  createQueryBuilder(alias?: string) {
    return this.repository.createQueryBuilder(alias);
  }


  async create(data: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create(data);
    return await this.repository.save(entity);
  }

  async createMany(data: DeepPartial<T>[]): Promise<T[]> {
    const entities = this.repository.create(data);
    return await this.repository.save(entities);
  }

  async findOne(where: FindOptionsWhere<T> | FindOptionsWhere<T>[], select?: FindOptionsSelect<T>) {
    return await this.repository.findOne({
      select,
      where,
    });
  }

  async find(options?: FindManyOptions<T>): Promise<T[]> {
    return await this.repository.find(options);
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  async softDeleteById(id: number): Promise<void> {
    await this.repository.softDelete(id);
  }

  async softDeleteByIds(ids: number[]): Promise<void> {
    await this.repository.softDelete(ids);
  }

  async restoreById<T>(id: number): Promise<void> {
    await this.repository.restore(id);
  }

  async getResponsePaging<P>(queryBuilder: SelectQueryBuilder<T>, pagination: IPagination) {
    const { page, limit } = pagination;
    const [count, result] = await Promise.all([
      // 1. Get count.
      queryBuilder.getCount(),

      // 2. Get result.
      queryBuilder.limit(pagination.limit).offset(pagination.skip).getRawMany<P>(),
    ]);

    return {
      responses: result,
      pagination: {
        page,
        limit,
        totalItems: count,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async upsert(data: QueryDeepPartialEntity<T>, conflictPaths: string[]): Promise<void> {
    await this.repository.upsert(data, conflictPaths);
  }

  async deleteBy(options: Partial<T>): Promise<void> {
    await this.repository.delete(options);
  }

  async updateById(id: number, options: Partial<T>): Promise<void> {
    await this.repository.update(id, options);
  }

  async findOneCustom(options: FindOneOptions<T>) {
    return await this.repository.findOne(options);
  }

  async findAndCount(options: FindManyOptions<T>): Promise<[T[], number]> {
    return await this.repository.findAndCount(options);
  }

  async recoverById(entity: T): Promise<T> {
    return await this.repository.recover(entity);
  }
}
