import Joi from 'joi';
import { AccountRoleEnum, LoginTypeEnum, OsPlatformEnum } from '../utils/enum/base';
import value from '../utils/constants/validate-value';
import { validateRegex, validateRegexWithSpace } from '../utils/helpers/custom-validate';
import messages from '../utils/constants/validate-message';

export default class AuthValidation {
  static login = {
    body: Joi.object().keys({
      type: Joi.string()
        .valid(...Object.values(LoginTypeEnum))
        .required(),
      username: Joi.string().max(255).trim().optional(),
      password: Joi.string().max(255).trim().optional(),
      googleIdToken: Joi.string().trim().optional(),
      appleIdToken: Joi.string().trim().optional(),
      firebase: Joi.object()
        .keys({
          deviceId: Joi.string().max(255).trim().required(),
          token: Joi.string().max(255).trim().required(),
          osPlatform: Joi.string()
            .valid(...Object.values(OsPlatformEnum))
            .required(),
        })
        .optional(),
    }),
    // query: Joi.object().keys({
    //   accountId: Joi.number().integer().min(1).optional(),
    // }),
    // params: Joi.object().keys({
    //   id: Joi.number().integer().required(),
    // }),
  };

  static signin = {
    body: Joi.object().keys({
      email: Joi.string().max(255).trim().required(),
      password: Joi.string().max(255).required(),
    }),
  };

  static signup = {
    body: Joi.object().keys({
      email: Joi.string().email().max(255).trim().required()
      // .messages(messages.email)
      ,
      password: Joi.string().min(8).max(255).trim().required(),
      username: Joi.string().max(255).trim().required(),
      role: Joi.string().valid(...Object.values(AccountRoleEnum)),
    }),
  };

  static updateProfile = {
    body: Joi.object().keys({
      firstName: Joi.string().trim()
        .min(value.users.firstName.minLength)
        .max(value.users.firstName.maxLength)
        .custom(validateRegexWithSpace)
        .messages(messages.auth.firstName)
        .optional(),
      lastName: Joi.string().trim()
        .min(value.users.lastName.minLength)
        .max(value.users.lastName.maxLength)
        .custom(validateRegexWithSpace)
        .messages(messages.auth.lastName)
        .optional(),
      // email: Joi.string().trim()
      //   .min(1)
      //   .max(100)
      //   .email()
      //   .optional(),
      phoneNumber: Joi.string().trim()
        .min(value.users.phone.minLength)
        .max(value.users.phone.maxLength)
        .custom(validateRegex)
        .messages(messages.auth.phone)
        .optional(),
      address: Joi.string().trim()
        .allow(null, '')
        // .min(1)
        .max(value.users.address.maxLength)
        .custom(validateRegexWithSpace)
        .messages(messages.auth.address)
        .optional(),
      city: Joi.string().trim()
        .allow(null, '')
        // .min(1)
        .max(value.users.city.maxLength)
        .custom(validateRegexWithSpace)
        .messages(messages.auth.city)
        .optional(),
      postalCode: Joi.string().trim()
        .allow(null, '')
        // .min(1)
        .max(value.users.postalCode.maxLength)
        .custom(validateRegex)
        .messages(messages.auth.postalCode)
        .optional(),
      countryCode: Joi.string().trim()
        .allow(null, '')
        // .min(1)
        .max(value.users.countryCode.maxLength)
        .custom(validateRegex)
        .messages(messages.auth.countryCode)
        .optional(),
      region: Joi.string().trim()
        .allow(null, '')
        // .min(1)
        .max(value.users.region.maxLength)
        .custom(validateRegexWithSpace)
        .messages(messages.auth.region)
        .optional(),
      // password: Joi.string().min(8).max(255).trim().optional(),

      //truong nay cua account
      title: Joi.string().trim()
        // .min(value.users.title.min)
        .max(value.users.title.maxLength)
        .min(value.users.title.minLength)
        .custom(validateRegexWithSpace)
        .messages(messages.auth.title)
        .allow(null, '')
        .optional(),
    }),
    //upload anh 
    file: Joi.object({
      mimetype: Joi.string()
        // .valid('image/jpeg', 'image/png', 'image/gif')
        .valid(...value.file.image.mimetype)
        .messages(messages.file.mimetype)
        .optional(),
      size: Joi.number()
        .max(Number(value.file.image.maxSize))
        .messages(messages.file.size)
        .optional(),
    })
    // .messages(messages.auth.image)
    .optional()
  };

  static forgotPassword = {
    body: Joi.object().keys({
      email: Joi.string().email().max(255).required(),
    }),
  };
  
  static createNewPassword = {
    body: Joi.object().keys({
      code: Joi.string().required(),
      password: Joi.string().min(8).max(255).trim().required(),
      confirmPassword: Joi.string().min(8).max(255).trim().required(),
    }),
  };

  static restoreDeletedAccount = {
    body: Joi.object().keys({
      email: Joi.string().email().max(255).required(),
    }),
  };

  static verifyOtp = {
    body: Joi.object().keys({
      email: Joi.string().email().max(255).required(),
      otpCode: Joi.string().length(5).required(),
    }),
  };
}