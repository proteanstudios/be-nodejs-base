import { Inject, Service } from 'typedi';
import AccountRepository from '../repositories/account';
import AppError from '../utils/config/app-error';
import logger from '../utils/config/logger';
import { PASSWORD_DEFAULT } from '../utils/constants/common';
import { HTTP_RESPONSE } from '../utils/constants/http-response';
import BcryptHelper from '../utils/helpers/bcrypt';
import CommonHelper from '../utils/helpers/common';
import e, { Request } from 'express';
import database from '../utils/config/database';
import { EntityManager, ILike, Like, Not } from 'typeorm';
import AccountEntity from '../entities/account';
import ProfileEntity from '../entities/profile';
import { beforeDelete, beforeUpdate } from '../utils/helpers/database';
import ProfileRepository from '../repositories/profile';
import { BusinessFileEnum, ResolutionEnum } from '../utils/enum/common';
import { AccountRoleEnum, AccountStatusEnum, FileTypeEnum, OrderTypeEnum } from '../utils/enum/base';
import FileEntity from '../entities/file';
import { IGetListResponse } from '../interfaces/common';
import { employeeSelect } from '../utils/constants/query';
import ValidationHelper from '../utils/helpers/validation';
import FileRepository from '../repositories/file';
import s3Singleton from '../thirdParties/s3';
import FileService from './file';

@Service()
export default class UserService {
  @Inject() accountRepository: AccountRepository;
  @Inject() profileRepository: ProfileRepository;
  @Inject() fileRepository: FileRepository;
  @Inject() fileService: FileService;
  
  createUser = async (req: Request) => {
    const labelLog = '[services/user.ts] [createUser]';
    const body = req.body;
    let existedAccount = null;
    if (body.email) {
      existedAccount = await ValidationHelper.validateEmailAccountNotRegistered(body.email, this.accountRepository, this.profileRepository);
    }

    const passwordHashed = BcryptHelper.hashPassword(body.password);
    logger.debug(`${labelLog} hash password successful`);

    return await database.transaction(async (entityManager: EntityManager) => {
      const accountTransaction = entityManager.getRepository(AccountEntity);
      // Create account
      const accountData = {
        title: body.title ?? '',
        type: Number(body.type) ?? 0,
        username: body.email,
        email: body.email,
        password: passwordHashed,
        role: body.role ?? AccountRoleEnum.STAFF_DEALERSHIP,
        status: body.status ?? AccountStatusEnum.ACTIVE,
        dealershipId: Number(body.dealershipId) ?? null,
        vendorId: body.vendorId ?? null,
      }
      const { password, ...accountResult } = await accountTransaction.save(accountData);
      return {
        data: accountResult,
        permissions: body.permission,
        deliveryRoles: body.deliveryRoles
      };
    });
  };

  getListUsers = async (payload: { query: any }) => {
    const { query } = payload;
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    let filterCondition: any = {};

    if (query.status) filterCondition['status'] = query.status;
    if (query.role) filterCondition['role'] = query.role;
    if (query.textSearch && query.textSearch.length > 0) {
      // const searchWords = query.textSearch.split(' ').filter(Boolean);
      filterCondition = [
        { username: ILike(`%${query.textSearch.trim()}%`)},
        { email: ILike(`%${query.textSearch.trim()}%`)},
        {profile: [{
          phoneNumber: ILike(`%${query.textSearch.trim()}%`),
        }]}
      ];
    }

    const orderBy: any = {};
    if (query.sortBy && query.sortType && query.sortBy.length > 0) {
      const sortFields = query.sortBy.split('.');

      if (sortFields.length === 2 && sortFields[0] === 'profile') {
        orderBy[sortFields[0]] = {
          [sortFields[1]]: query.sortType 
        };
      } else {
        orderBy[query.sortBy] = query.sortType;
      }
    } else {
      orderBy['id'] = OrderTypeEnum.DESC;
    }
    
    const data = await this.accountRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      relations: {
        profile: {
          avatar: true
        }
      },
      where: filterCondition,
      order: orderBy,
      select: employeeSelect,
    });

    const result: IGetListResponse = {
      responses: data[0],
      pagination: CommonHelper.pagination(Number(page), Number(limit), data[1]),
    }

    return result;
  };

  findUserById = async (req: Request) => {
    //Check permission before find user
    // AuthHelper.checkUserLoginRole(req, Number(req.params.id));

    const user = await this.accountRepository.findOneCustom({
      where: { id: Number(req.params.id) },
      relations: {
        profile: {
          avatar: true
        },
      },
      // [
      //   'profile', 
      //   'profile.avatar',
      //   'deliveryRoles',
      //   'deliveryRoles.deliveryRole',
      //   'accountPermissions',
      //   'accountPermissions.permission',
      //   'stepRules',
      //   'stepRules.dealershipStep',
      //   'stepRules.dealershipStep.step',
      //   'vendor'
      // ],
      select: {
        ...employeeSelect,
      }
    });
    logger.debug("User Service - found user : " + JSON.stringify(user));

    if (!user) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.NOT_FOUND.code,
        HTTP_RESPONSE.USER.NOT_FOUND.message
      );
    }

    interface TransformedStepRule {
      id: number;
      dealershipStepId: number;
      canView: boolean;
      canEditMove: boolean;
    }

    const { 
      ...transformedUser } = {
      ...user,
      firstName: user.profile.firstName,
      lastName: user.profile.lastName,
    };

    return transformedUser;
  }

  updateUserById = async (req: Request) => {
    const labelLog = '[services/user.ts] [updateUserById]';
    const input = req.body;

    const { 
      permissions, 
      deliveryRoles,
      firstName, lastName, phone,
      stepRules, 
      // password,
      ...accountUpdateData } = input;

    // Kiểm tra email tồn tại
    const checkEmailExist = await this.accountRepository.findOneCustom({
      where: { email: accountUpdateData.email },
    });
    
    // Kiểm tra user tồn tại
    const user = await this.findUserById(req);

    // Kiểm tra quyền
    // AuthHelper.checkUserLoginRole(req, Number(user.id));

    if (checkEmailExist && checkEmailExist.id !== user.id && checkEmailExist.email === input.email) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.USER.INVALID_EMAIL.message,
      ); 
    }

    //kiem tra profile ton tai
    const pro5 = await this.profileRepository.findOneCustom({where: {accountId: Number(user.id)}});
    if(!pro5) {
      await this.profileRepository.create({
        accountId: user.id,
        // firstName: user.firstName,
        // lastName: user.lastName,
        // phoneNumber: user.phone
      });
    }

    return await database.transaction(async (entityManager: EntityManager) => {
      const accountTransaction = entityManager.getRepository(AccountEntity);
      const profileTransaction = entityManager.getRepository(ProfileEntity);

      // Update account basic info
      const updateData = { 
        ...accountUpdateData,
        ...(accountUpdateData.email && { username : accountUpdateData.email}) 
      };
      
      // // Chỉ update password nếu có trong body request
      // if (password) {
      //   updateData.password = bcryptService.hashPassword(password);
      // }

      const accountUpdated = await this.accountRepository.updateOne(
        { id: Number(user.id) },
        beforeUpdate(updateData, req),
        accountTransaction
      );
      const updateDataPro5: Partial<ProfileEntity> = {
        ...(firstName && {firstName: firstName}),
        ...(lastName && { lastName: lastName }),
        ...(phone && { phoneNumber: phone }),
      }

      const pro5Updated = await this.profileRepository.updateOne(
        {accountId: Number(user.id)},
        beforeUpdate(updateDataPro5, req),
        profileTransaction
      );
      // // Return updated user data
      // const updatedUser = await this.findUserById(req);
      return req;
    }).then(async (req) => {
      return await this.findUserById(req);
    });
  }
  updateProfileByAccountId = async (req: Request) => {
    const labelLog = '[services/user.ts] [updateUserInfoById]';
    const {
      // password, 
      firstName, lastName, phoneNumber, 
      address, city, region, country, postalCode, 
      title, 
      // email,
      ...accountUpdateData} = req.body;

    const avatarInput = req.file as Express.Multer.File | undefined;
    // checkLogin before reach here, recheck for sure
    if (!req.session?.account?.id) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.UNAUTHORIZED.code,
        HTTP_RESPONSE.COMMON.UNAUTHORIZED.message
      );
    }
    let profile = await this.profileRepository.findOneCustom({
      where: {accountId: Number(req.session.account.id)}
    });
    const user = await this.accountRepository.findOneCustom({
      where: {id: Number(req.session.account.id)}
    });
    if (!user) {
      throw new AppError(
        HTTP_RESPONSE.USER.NOT_FOUND.code,
        HTTP_RESPONSE.USER.NOT_FOUND.message
      );
    } else {
      // //kiem tra email dau vao
      // if (email) {

      //   //tim email neu ton tai
      //   const checkEmailExist = await this.accountRepository.findOneCustom({
      //     where: { email: email}
      //   });
      //   if(checkEmailExist && checkEmailExist.id !== user.id) {
      //     throw new AppError(
      //       HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
      //       HTTP_RESPONSE.USER.INVALID_EMAIL.message
      //     );
      //   }
      // }
      return await database.transaction( async (entityManager: EntityManager) => {
        const profileTransaction = entityManager.getRepository(ProfileEntity);
        const accountTransaction = entityManager.getRepository(AccountEntity);   
        const fileTransaction = entityManager.getRepository(FileEntity);
        //neu pro5 bi null thi se tao moi 
        if(!profile) {
          profile = await this.profileRepository.create({
            accountId: user.id,
            firstName: firstName,
            lastName: lastName,
          });
        }
        // if(password && password.trim().length > 0) {
        //   updateData.password = bcryptService.hashPassword(password);
        // }

        //neu co anh moi duoc cung cap
        let avatarId = undefined;
        if(avatarInput) {
          //xoa anh cu
          if(profile.avatar) {
            const oldAvatar = await this.fileRepository.findOne({
              id: profile.avatarId
            });
            if (oldAvatar) {
              await fileTransaction.softDelete(oldAvatar.id);
              const oldAvatarName = oldAvatar.url.split('/').pop();
              if (oldAvatarName) {
                await s3Singleton.deleteFile(oldAvatarName);
              }
            }
          }
          const uploadAva = await this.fileService.uploadFile({
            file: avatarInput,
            req,
            businessId: profile.id,
            businessType: BusinessFileEnum.AVATAR,
            type: FileTypeEnum.IMAGE,
            resolution: ResolutionEnum.HD
          });

          const newAvatar = await fileTransaction.save(fileTransaction.create(uploadAva));
          avatarId = Number(newAvatar.id);
          console.log("AVATAR ID: " + avatarId);
        }
        const updated = await this.profileRepository.updateOne(
          { accountId: Number(user.id) },
          beforeUpdate({
            ...accountUpdateData,
            ...(firstName && {firstName}),
            ...(lastName && {lastName}),
            ...(phoneNumber && {phoneNumber}),            
            ...(address !== undefined && {address: address === "" ? null : address}),
            ...(city !== undefined && {city: city === "" ? null : city}),
            ...(postalCode !== undefined && {postalCode: postalCode === "" ? null : postalCode}),
            ...(country !== undefined && {country: country === "" ? null : country}),
            ...(region !== undefined && {region: region ==="" ? null : region}),
            ...(avatarId && {avatarId})
          }, req),
          profileTransaction
        );
        const updateAccount = {
          title: title,
          // email: email,
          // firstName: firstName,
          // lastName: lastName,
          // phone: phoneNumber
        }
        await this.accountRepository.updateOne(
          {id: Number(user.id)},
          beforeUpdate(updateAccount, req),
          accountTransaction
        );
        const result =  await profileTransaction.findOne({
          where: {id: Number(updated)},
          select: {
            id: true,
            firstName: true,
            lastName: true,
            account: {
              id: true,
              email: true,
              role: true
            },
            avatar: {
              id: true,
              url: true
            }
          },
          relations: {
            account: true,
            avatar: true
          }
        }); 
        if (!result) {
          throw new AppError(
            HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
            HTTP_RESPONSE.USER.UPDATE_FAIL.message,
            HTTP_RESPONSE.USER.UPDATE_FAIL.code
          );
        }
        const { account, avatar,...updatedProfile} = result;
        return {
          ...updatedProfile,
          email: account.email,
          role: account.role,
          avatar: avatar?.url ?? null
        };
      });
    }
  }

  deleteUserByIds = async (req: Request) => {
    const accounts = await this.accountRepository.getAllAccounts({
      ids: req.body.ids,
    });
    const accountIds: Array<number> = [];

    accounts.forEach((account) => {
      accountIds.push(Number(account.id));
    });

    return await database.transaction(async (entityManager: EntityManager) => {
      const accountTransaction = entityManager.getRepository(AccountEntity);
      const profileTransaction = entityManager.getRepository(ProfileEntity);

      if (accountIds.length) {
        await this.accountRepository.deleteByIds(accountIds, beforeDelete({}, req), accountTransaction);

        await this.profileRepository.deleteByAccountIds(
          accountIds,
          beforeDelete({}, req),
          profileTransaction
        );
      }
      return { ids: accountIds };
    });
  }
}
