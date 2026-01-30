import AppError from '../config/app-error';
import { HTTP_RESPONSE } from '../constants/http-response';
import AccountRepository from '../../repositories/account';
import logger from '../config/logger';
import { AccountStatusEnum } from '../enum/base';
import ProfileRepository from '../../repositories/profile';

export default class ValidationHelper {
  static validateExistAccountById = async (accountId: number, accountRepository: AccountRepository): Promise<void> => {
    const labelLog = '[helper/validation.ts] [validateExistAccountById]';
    const account = await accountRepository.findOne({ id: accountId });

    if (!account) {
      const message = HTTP_RESPONSE.ACCOUNT.NOT_FOUND.message;
      logger.debug(`${labelLog} ${message}`);

      throw new AppError(
        HTTP_RESPONSE.COMMON.NOT_FOUND.code,
        message,
        HTTP_RESPONSE.ACCOUNT.NOT_FOUND.code,
      );
    }
  };


  static validateEmailAccountNotRegistered = async (email: string, accountRepository: AccountRepository, profileRepository: ProfileRepository): Promise<void> => {
    const labelLog = '[helper/validation.ts] [validateEmailAccountNotRegistered]';
    const existedAccount = await accountRepository.findOneCustom({
      where: {
        email: email
      },
      withDeleted: true
    });
    if (existedAccount) {      
      if(existedAccount.deletedAt) {
        logger.debug(`${labelLog} deleting soft-deleted account with email: ${email}`);
        const profile = await profileRepository.findOneCustom({
          where: {
            accountId: Number(existedAccount.id)
          },
          withDeleted: true
        })
        if(profile) {await profileRepository.delete(profile.id)};
        await accountRepository.delete(Number(existedAccount.id));
      } else {
        const message = HTTP_RESPONSE.ACCOUNT.EMAIL_ALREADY_EXISTS.message;
        logger.debug(`${labelLog} ${message}`);
        throw new AppError(
          HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
          message,
          HTTP_RESPONSE.ACCOUNT.EMAIL_ALREADY_EXISTS.code
        );
      }
    }
  };

  static validateActiveAccountByEmail = async (email: string, accountRepository: AccountRepository) => {
    const labelLog = '[helper/validation.ts] [validateActiveAccountByEmail]';
    const existedAccount = await accountRepository.findOne(
      {
        email: email,
        status: AccountStatusEnum.ACTIVE,
      },
      {
        id: true,
        password: true,
      }
    );
    
    if (!existedAccount) {
      const message = HTTP_RESPONSE.AUTH.ACCOUNT_NOT_FOUND.message;
      logger.debug(`${labelLog} ${message}`);

      throw new AppError(
        HTTP_RESPONSE.COMMON.NOT_FOUND.code,
        message,
        HTTP_RESPONSE.AUTH.ACCOUNT_NOT_FOUND.code,
      );
    }
  
    return existedAccount;
  };

}
