import { Inject, Service } from 'typedi';
import AccountRepository from '../repositories/account';
import { IBodyCreateNewPassword, IBodyForgotPassword, IBodySignin, IBodySignup } from '../interfaces/auth';
import { HTTP_RESPONSE } from '../utils/constants/http-response';
import AppError from '../utils/config/app-error';
import bcryptService from '../utils/helpers/bcrypt';
import jwtService from '../utils/helpers/jwt';
import { AccountRoleEnum, AccountStatusEnum, TemplateEmailPathEnum, VerifyCodeTypeEnum } from '../utils/enum/base';
import { Request, Response } from 'express';
import env from '../utils/config/env';
import database from '../utils/config/database';
import { EntityManager } from 'typeorm';
import VerificationRepository from '../repositories/verification';
import { getNowUTC } from '../utils/config/datetime';
import { FORGOT_PASSWORD_EXPIRE_TIME } from '../utils/constants/common';
import HelperService from '../utils/config/helper';
import EmailService from '../utils/helpers/mailer';
import { beforeUpdate } from '../utils/helpers/database';
import { employeeSelect } from '../utils/constants/query';
import ValidationHelper from '../utils/helpers/validation';
import ProfileEntity from '../entities/profile';
import AccountEntity from '../entities/account';
import ProfileRepository from '../repositories/profile';
import * as crypto from 'crypto';
import logger from '../utils/config/logger';
import { DEFAULT_PROFILE } from '../utils/constants/profile';

@Service()
export default class AuthService {
  @Inject() accountRepository: AccountRepository;
  @Inject() verificationRepository: VerificationRepository;
  @Inject() profileRepository: ProfileRepository;

  login = async (req: Request) => {
    const data: IBodySignin = req.body;
    const existedAccount = await ValidationHelper.validateActiveAccountByEmail(data.email, this.accountRepository);
    const comparePassword = bcryptService.comparePassword(data.password!, existedAccount.password!);

    if (!comparePassword) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INCORRECT.message,
        HTTP_RESPONSE.AUTH.INCORRECT.code
      );
    }
    
    const token = jwtService.generateToken({
      id: existedAccount.id,
      role: existedAccount.role,
    });

    const loginInfo = {
      account: {
        id: existedAccount.id,
      },
      token: {
        access: token.access!,
        refresh: token.refresh!,
      },
    };

    return loginInfo;
  };

  signup = async (req: Request) => {
    const data: IBodySignup = req.body;
    //Check email registered
    await ValidationHelper.validateEmailAccountNotRegistered(data.email, this.accountRepository, this.profileRepository);

    //Check if email registered and deleted
    await this.checkAccountDeleted(data.email);

    const input = {
      email: data.email,
      password: await bcryptService.hashPassword(data.password),
      role: data.role as AccountRoleEnum || AccountRoleEnum.ADMIN_DEALERSHIP,  // Temporary role
      status: AccountStatusEnum.ACTIVE, //Temporary status
    }

    const accountCreated = await this.accountRepository.create(input);
    await this.profileRepository.create({
      accountId: accountCreated.id,
      // ...(accountCreated.firstName && { firstName: accountCreated.firstName }), // Chỉ thêm nếu có
      // ...(accountCreated.lastName && { lastName: accountCreated.lastName }),   // Chỉ thêm nếu có
      // ...(accountCreated.phone && { phoneNumber: accountCreated.phone })
    });
    await this.sendSignUpEmail(data.email);

    return accountCreated;
  };

  sendSignUpEmail = async (email: string, username?: string) => {
    const title = 'Welcome to Realtime Delivery';
    const emailService = EmailService.create({
      subject: title,
      sender: { name: env.SENDER_NAME, email: env.SENDER_EMAIL },
      to: [{ email: email }],
    });
    
    const url = `${env.FE_URL}/admin/login`;
    const emailData = {
      username: username,
      urlLogin: url,
      email: email,
    };

    await emailService.compose(TemplateEmailPathEnum.SIGNUP_SUCCESS, emailData);
  }

  forgotPassword = async (req: Request) => {
    const input: IBodyForgotPassword = req.body;
    const existedAccount = await ValidationHelper.validateActiveAccountByEmail(input.email, this.accountRepository);
  
    return await database.transaction(async (entityManager: EntityManager) => {
      const now = getNowUTC();
      const expiredAt = new Date(now.getTime() + FORGOT_PASSWORD_EXPIRE_TIME * 60 * 1000);
  
      // Generate a random token instead of OTP
      const resetToken = crypto.randomBytes(20).toString('hex');
  
      // Delete old verification
      await this.verificationRepository.deleteBy({
        accountId: existedAccount.id,
        type: VerifyCodeTypeEnum.FORGOT_PASSWORD,
      });
  
      const data = {
        code: resetToken,
        type: VerifyCodeTypeEnum.FORGOT_PASSWORD,
        accountId: Number(existedAccount.id),
        expiredAt: expiredAt,
      };
  
      const result = await this.verificationRepository.create(data);
  
      // Send email
      const title = 'Reset Your Password';
      const emailService = EmailService.create({
        subject: title,
        sender: { name: env.SENDER_NAME, email: env.SENDER_EMAIL },
        to: [{ email: input.email }],
      });
      
      const resetPasswordUrl = `${env.FE_URL}/admin/reset-new-password?token=${resetToken}`;
      const emailData = {
        resetPasswordUrl,
        username: existedAccount.email,
      };

      await emailService.compose(TemplateEmailPathEnum.FORGOT_PASSWORD, emailData);
    });
};

  verifyOtp = async (req: Request) => {
    const { email, otpCode } = req.body;
  
    const existedAccount = await ValidationHelper.validateActiveAccountByEmail(email, this.accountRepository);
  
    const verification = await this.verificationRepository.findOne(
      { code: otpCode, accountId: existedAccount.id, type: VerifyCodeTypeEnum.FORGOT_PASSWORD },
      { id: true, accountId: true, expiredAt: true }
    );
  
    if (!verification) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INVALID_CODE.message,
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code
      );
    }
  
    const now = getNowUTC();
    const expiredAt = new Date(verification.expiredAt);
    if (now.getTime() > expiredAt.getTime()) {
      await this.verificationRepository.softDeleteById(verification.id);
  
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INVALID_CODE.message,
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code
      );
    }
  
    return { message: 'OTP verified successfully' };
  };

  createNewPassword = async (req: Request) => {
    const { password, confirmPassword, code } = req.body;
    
    const verification = await this.verificationRepository.findOne(
      { code, type: VerifyCodeTypeEnum.FORGOT_PASSWORD },
      { id: true, accountId: true, expiredAt: true }
    );

    if (!verification) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INVALID_CODE.message,
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code
      );
    }

    const now = getNowUTC();
    const expiredAt = new Date(verification.expiredAt);
    if (now.getTime() > expiredAt.getTime()) {
      await this.verificationRepository.softDeleteById(verification.id);
  
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INVALID_CODE.message,
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code
      );
    }

    if (password !== confirmPassword) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INCORRECT.message,
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code
      );
    }

    return await database.transaction(async (entityManager: EntityManager) => {
      const hashedPassword = await bcryptService.hashPassword(password);
  
      const updateData = beforeUpdate({ password: hashedPassword }, req);
      const [accountResult] = await Promise.all([
        this.accountRepository.updateById(Number(verification.accountId), updateData),
        this.verificationRepository.softDeleteById(verification.id)
      ]);
      return { accountId: accountResult };
    });
};

  getUserLogin = async (req: Request) => {
    const userLoginId = req.session?.account?.id;
    if (!userLoginId) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.UNAUTHORIZED.code,
        HTTP_RESPONSE.COMMON.UNAUTHORIZED.message,
      );
    }
    const relations = ['profile', 'profile.avatar'];
    
    if (req.session.account?.role === AccountRoleEnum.ADMIN_DEALERSHIP || req.session.account?.role === AccountRoleEnum.STAFF_DEALERSHIP) {
      relations.push('dealership');
      employeeSelect.dealership = {id: true};
    }
    const user = await this.accountRepository.findOneCustom({
      where: { id: Number(userLoginId) },
      relations,
      select: employeeSelect,
    });
    if (!user) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.NOT_FOUND.code,
        HTTP_RESPONSE.AUTH.ACCOUNT_NOT_FOUND.message,
      );
    }
    const {profile, ...mappedUser} = user;
    let newProfile = profile;
    if(!newProfile) {
      newProfile = await this.profileRepository.create({
        accountId: user.id,
      });
    }
    return {
      ...mappedUser,
      profileId: newProfile.id ?? null,
      //day la out put cu, co data cua account
      firstName: newProfile.firstName ?? null,
      lastName: newProfile.lastName ?? null,
      // phone: newProfile.phoneNumber ?? null,
      //data cua profile
      firstNameProfile: newProfile.firstName ?? null,
      lastNameProfile: newProfile.lastName ?? null,
      // phoneNumber: newProfile.phoneNumber ?? null,
      //address
      // address: newProfile.address ?? null,
      //postal code
      // postalCode: newProfile.postalCode ?? null, 
      //city
      // city: newProfile.city ?? null,
      // gender: newProfile.gender ?? null,
      //region
      // region: newProfile.region ?? null,
      //country
      // country: newProfile.countryCode ?? null,
      avatar: newProfile.avatar?.url ?? null,
      // dealershipId: dealership?.id ?? null
    };
  }

  checkAccountDeleted = async (email: string) => {
    const accountDeleted = await this.accountRepository.getAccountDeletedByEmail(email);
    if (accountDeleted) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.ALREADY_EXISTS_AND_DELETED.message,
        HTTP_RESPONSE.AUTH.ALREADY_EXISTS_AND_DELETED.code
      );
    }
  }

  restoreDeletedAccount = async (req: Request) => {
    const email = req.body.email;
    const labelLog = '[service/auth.ts] [restoreDeletedAccount]';
    const accountDeleted = await this.accountRepository.getAccountDeletedByEmail(email);
    logger.info(`${labelLog} body -> ${JSON.stringify(req.body)}`);
    if (!accountDeleted) {
      throw new AppError(
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
        HTTP_RESPONSE.AUTH.INCORRECT.message,
        HTTP_RESPONSE.AUTH.INCORRECT.code
      );
    }
    logger.info(`${labelLog} body -> ${JSON.stringify(accountDeleted)}`);

    const newPassword = HelperService.generateRandomCode(12);
    const restoreData = {
      deletedAt: null,
      deletedBy: null,
    };

    return await database.transaction(async (entityManager: EntityManager) => {
      const profileTransaction = entityManager.getRepository(ProfileEntity);
      const accountTransaction = entityManager.getRepository(AccountEntity);

      //Restore account
      const restoreAccountData = beforeUpdate({
        password: await bcryptService.hashPassword(newPassword),
        ...restoreData
      }, req);
      await accountTransaction.update(accountDeleted.id, restoreAccountData);

      //Restore profile
      const profileDeleted = await this.profileRepository.getProfileDeletedByAccountId(accountDeleted.id);      
      if (profileDeleted) await profileTransaction.update(profileDeleted.id, beforeUpdate(restoreData, req));

      //Send email
      await this.sendRestoreAccountEmail(email, newPassword);

      return {
        ...accountDeleted,
        ...restoreData,
      };
    })
  }

  sendRestoreAccountEmail = async (email: string, password: string, username?: string) => {
    const title = 'APS - Account Restoration Successful';
    const emailService = EmailService.create({
      subject: title,
      sender: { name: env.SENDER_NAME, email: env.SENDER_EMAIL },
      to: [{ email: email }],
    });
    
    const url = `${env.FE_URL}/admin/login`;
    const emailData = {
      username: username,
      urlLogin: url,
      email: email,
      password: password,
    };

    await emailService.compose(TemplateEmailPathEnum.RESTORE_DELETED_ACCOUNT, emailData);
  }
}
