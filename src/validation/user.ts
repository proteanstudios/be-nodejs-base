import Joi from 'joi';
import { AccountRoleEnum, AccountStatusEnum, OrderTypeEnum } from '../utils/enum/base';
import CommonValidation from './common';
import { PERMISSIONS } from '../utils/constants/permission';
import { DELIVERY_ROLES } from '../utils/constants/delivery-role';
import value from '../utils/constants/validate-value';
import messages from '../utils/constants/validate-message';
import { validateRegex, validateRegexWithSpace } from '../utils/helpers/custom-validate';
export default class UserValidation {
  static profileFields = {
    firstName: Joi.string().max(100).optional(),
    lastName: Joi.string().max(100).optional(),
    countryCode: Joi.string().max(100).optional(),
    address: Joi.string().max(100).optional(),
    phoneNumber: Joi.string().max(100).optional(),
    postalCode: Joi.string().max(100).optional(),
    city: Joi.string().max(100).optional(),
    state: Joi.string().max(100).optional(),
    employeeID: Joi.string().max(64).optional(),
    productionValue: Joi.string().max(64).optional(),
    hoursWorked: Joi.number().integer().optional(),
    itemSold: Joi.number().integer().optional(),
    gender: Joi.string().max(64).optional(),
    nationality: Joi.string().max(64).optional(),
    joinDate: Joi.date().raw().optional(),
  };

  static createUser = {
    body: Joi.object().keys({
      firstName: Joi.string().trim()
        .min(value.users.firstName.minLength)
        .max(value.users.firstName.maxLength)
        .custom(validateRegexWithSpace)
        .required()
        .messages(messages.users.firstName),
      lastName: Joi.string().trim()
        .min(value.users.lastName.minLength)
        .max(value.users.lastName.maxLength)
        .custom(validateRegexWithSpace)
        .required()
        .messages(messages.users.lastName),
      title: Joi.string().trim()
        .max(value.users.title.maxLength)
        .custom(validateRegexWithSpace)
        .min(value.users.title.minLength)
        // .allow(null, '')
        .messages(messages.users.title)
        ,
      phone: Joi.string().trim()
        .min(value.users.phone.minLength)
        .max(value.users.phone.maxLength)
        .custom(validateRegex)
        .required()
        .messages(messages.users.phone),
      type: Joi.number().required(),
      vendorId: Joi.number().allow(null),
      dealershipId: Joi.number().allow(null), // Optional for super admin
      email: Joi.string().trim()
        .max(value.users.email.maxLength)
        .custom(validateRegex)
        .optional()
        .messages(messages.users.email)
      ,
      role: Joi.string().valid(...[AccountRoleEnum.ADMIN_DEALERSHIP, AccountRoleEnum.STAFF_DEALERSHIP]),
      status: Joi.string()
          .valid(...Object.values(AccountStatusEnum)).default(AccountStatusEnum.ACTIVE)
          .optional(),
      password: Joi.string().trim()
        .min(value.users.password.minLength)
        .max(value.users.password.maxLength)
        .custom(validateRegex)
        .required()
        .messages(messages.users.password),
      permissions: Joi.array().items(Joi.string().valid(...Object.values(PERMISSIONS))).required(),
      deliveryRoles: Joi.array().items(Joi.string().valid(...Object.values(DELIVERY_ROLES))).optional(),
        // Step rules configuration
        stepRules: Joi.array().items(
          Joi.object().keys({
            dealershipStepId: Joi.number().required(),
            canView: Joi.boolean().default(false),
            canEditMove: Joi.boolean().default(false),
          })
      ),
  }),
};

  static getListUsers = {
    query: Joi.object().keys({
      ...CommonValidation.pagination,
      textSearch: Joi.string().allow(null, ''),
      role: Joi.string().max(64).valid(...Object.values(AccountRoleEnum)).optional(),
      status: Joi.string().valid(...Object.values(AccountStatusEnum)).optional(),
    }),
  };

  static deleteUser = {
    body: Joi.object().keys({
      ids: Joi.array().items(Joi.string()).required(),
    }),
  };

  static updateUser = {
    body: Joi.object().keys({
      email: Joi.string().email().trim()
        .max(value.users.email.maxLength)
        .required()
        .custom(validateRegex)
        .messages(messages.users.email)
      // .messages({ "string.email" : "Email Invalid!"})
      ,
      firstName: Joi.string().trim()
        .max(value.users.firstName.maxLength)
        .min(value.users.firstName.minLength)
        .custom(validateRegexWithSpace)
        .required()
        .messages(messages.users.firstName),
      lastName: Joi.string().trim()
        .max(value.users.lastName.maxLength)
        .min(value.users.lastName.minLength)
        .custom(validateRegexWithSpace)
        .required()
        .messages(messages.users.lastName),
      phone: Joi.string().trim()
        .max(value.users.phone.maxLength)
        .min(value.users.phone.minLength)
        .custom(validateRegex)
        .required()
        .messages(messages.users.phone),
      title: Joi.string().trim()
        .max(value.users.title.maxLength)
        .min(value.users.title.minLength)
        .required()
        .custom(validateRegexWithSpace)
        // .allow(null, '')
        .messages(messages.users.title),
      type: Joi.number().required(),
      vendorId: Joi.number().allow(null),
      role: Joi.string().valid(...Object.values(AccountRoleEnum)).allow(null),
      // password: Joi.string()
      //   .max(value.users.password.maxLength)
      //   .min(value.users.password.minLength)
      //   .regex(value.users.password.regex)
      //   .required()
      //   .messages(messages.users.password),
      status: Joi.string().trim().valid(...Object.values(AccountStatusEnum)).default(AccountStatusEnum.ACTIVE).optional(),
      permissions: Joi.array().items(Joi.string().valid(...Object.values(PERMISSIONS))).required(),
      deliveryRoles: Joi.array().items(Joi.string().valid(...Object.values(DELIVERY_ROLES))).optional(),
      stepRules: Joi.array().items(
        Joi.object().keys({
          dealershipStepId: Joi.number().required(),
          canView: Joi.boolean().default(false),
          canEditMove: Joi.boolean().default(false),
        })
      ).optional(),
    }),
  };
  static getList = {
      query: Joi.object().keys({
          ...CommonValidation.pagination,
          textSearch: Joi.string().optional().allow(null, ''),
      }),
  };
}
