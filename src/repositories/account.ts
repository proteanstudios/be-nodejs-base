import { Inject, Service } from 'typedi';
import { DeepPartial, EntityManager, FindOptionsWhere, ILike, In } from 'typeorm';
import AccountEntity from '../entities/account';
import ProfileEntity from '../entities/profile';
import { IBaseQuery, IPagination } from '../interfaces/common';
import database from '../utils/config/database';
import logger from '../utils/config/logger';
import { BaseRepository } from './base';
import ProfileRepository from './profile';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import FileEntity from '../entities/file';

@Service()
export default class AccountRepository extends BaseRepository<AccountEntity> {
  @Inject() profileRepository: ProfileRepository;

  constructor() {
    super(AccountEntity);
  }

  createAccount = async (payload: {
    newAccount: DeepPartial<AccountEntity>;
    stepRules: Array<{ 
      dealershipStepId: number;
      canView?: boolean;
      canEditMove?: boolean;
    }>;
  }) => {
    const labelLog = '[repositories/account.ts] [createAccount]';
    const { newAccount, stepRules } = payload;

    return await database.transaction<AccountEntity>(async (entityManager: EntityManager) => {
      // Create account
      const accountTransaction = entityManager.getRepository(AccountEntity);
      const accountCreateTemp = accountTransaction.create(newAccount);
      const accountCreated = await accountTransaction.save(accountCreateTemp);
      logger.debug(`${labelLog} create accountId -> ${accountCreated.id} successful`);

      // Create step rules if provided
      if (stepRules && stepRules.length > 0) {
        const stepRulesData = stepRules.map(rule => ({
          dealershipStepId: rule.dealershipStepId,
          canView: rule.canView ?? false,
          canEditMove: rule.canEditMove ?? false,
          accountId: accountCreated.id
        }));
      }

      return accountCreated;
    });
  };


  getNameUserByAccount = async (accountId: number | number[]) :Promise< {id: number,name: string}[] > => {
    const ids = Array.isArray(accountId) ? accountId : [accountId]
    // logger.debug(`[repositories/account.ts] [getNameUserByAccount] ids: ${JSON.stringify(ids)}`);
    const [result, count] = await this.profileRepository.findAndCount({
      select: {
        firstName: true,
        lastName: true,
        id: true,
        accountId: true
      },
      where: {
        accountId: In(ids)
      }
    });
    // logger.debug(`[repositories/account.ts] [getNameUserByAccount] found ${count} profiles for accountIds: ${JSON.stringify(ids)}`);
    if (result === undefined || count === 0) return [];
    return result.map(r => {
      if(r.firstName !== undefined) {
        // logger.debug(`[repositories/account.ts] [getNameUserByAccount] found profile for accountId: ${r.id}`);
        return {
          id: r.accountId,
          name: r.firstName?.trim() || '' + ' ' + r.lastName?.trim() || ''
        };
      }
      else { 
        // logger.debug(`[repositories/account.ts] [getNameUserByAccount] no profile found for accountId: ${r.id}`);
        return {
          id: r.accountId,
          name: 'This account dont have info in profile'
        };
      }
    });
  }

  getAllAccounts = async (input?: { ids: number[] }) => {
    const queryBuilder = this.repository
      .createQueryBuilder('a')
      .leftJoin(ProfileEntity, 'p', 'p.accountId = a.id')
      .addSelect(['p.id "profileId"'])
      .select(['a.id', 'a.email']);

    if (input?.ids) {
      queryBuilder.andWhere('a.id IN (:...ids)', { ids: input?.ids });
    }

    const accounts = await queryBuilder.getMany();

    return accounts;
  };

    getDetailAccountById = async (accountId: number) => {
        const queryBase = this.repository
            .createQueryBuilder('a') // a is accounts
            .select([
                'a.id as "id"',
                'a.email as "email"',
                'a.username as "username"',
                'a.role as "role"',
                'a.status as "status"',
                'a.enrolled as "enrolled"',
                'a.dealership_id as "dealershipId"',
            ])
            .leftJoin(ProfileEntity, 'p', 'p.accountId = a.id')
            .leftJoin(FileEntity, 'f', 'f.id = p.avatarId')
            .addSelect([
              'p.firstName as "firstName"', 
              'p.lastName as "lastName"', 
              'p.phone_number as "phoneNumber"', 
              'p.address as "address"', 
              'p.city as "city"', 
              'f.url as "avatarUrl"'
            ])
            .where(`a.id = ${accountId}`);

        const result = await queryBase.getRawOne();
        return result;
    };

  deleteByIds = async (
    ids: Array<Number>,
    data: QueryDeepPartialEntity<AccountEntity>,
    entity = this.repository
  ) => {
    return await entity
      .createQueryBuilder()
      .update()
      .set(data)
      .where('id IN (:...ids)', { ids })
      .returning(['id'])
      .execute();
  };

  updateOne = async (
    where: FindOptionsWhere<AccountEntity>,
    data: QueryDeepPartialEntity<AccountEntity>,
    entity = this.repository
  ): Promise<number | undefined> => {
    const result = await entity
      .createQueryBuilder()
      .update()
      .set(data)
      .where(where)
      .returning('id')
      .execute();
    return result.raw[0];
  };

  getAccountDeletedByEmail = async (email: string) => {
    const accountDeleted = await this.repository
      .createQueryBuilder()
      .withDeleted()
      .where('email = :email', { email: email })
      .andWhere('deleted_at IS NOT NULL')
      .getOne();

      return accountDeleted;
  }

}
