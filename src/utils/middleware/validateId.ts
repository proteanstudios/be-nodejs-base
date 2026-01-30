import e, { NextFunction, Request, Response } from "express";
import { repositories } from "../config/di";
import { HTTP_RESPONSE } from "../constants/http-response";
import { AccountRoleEnum, AccountStatusEnum } from "../enum/base";
import logger from "../config/logger";
import Joi from "joi";
import messages from "../constants/validate-message";
import { handleRequest } from "./request";

export const validateSalesRepsIds = async (req: Request, res: Response, next: NextFunction) => {
  const salesRepsIds = req.body?.salesRepsIds;
  if (!salesRepsIds) return next();
  
  for (const saleRepsId of salesRepsIds) {
    const employee = await repositories.account.findOne({
      id: Number(saleRepsId),
      status: AccountStatusEnum.ACTIVE,
      role: AccountRoleEnum.STAFF_DEALERSHIP
    });
    
    if (!employee) {
      return res.notFound(
        HTTP_RESPONSE.ACCOUNT.NOT_FOUND.message,
        HTTP_RESPONSE.COMMON.BAD_REQUEST.code
      );
    }
  }

  return next();
};

export const validateAssigneIds = async (req: Request, res: Response, next: NextFunction) => {
  const assigneIds = req.body?.assigneesTo;
  if (!assigneIds || (Array.isArray(assigneIds) && assigneIds.length === 0)) return next();
  
  for (const assigneeId of assigneIds) {
    const employee = await repositories.account.findOne({
      id: Number(assigneeId),
    });
    
    if (!employee) {
      return res.notFound(
        HTTP_RESPONSE.ACCOUNT.NOT_FOUND.message,
        HTTP_RESPONSE.ACCOUNT.NOT_FOUND.code
      );
    }
  }

  return next();
};
const pick = (schema: any, keys: string[]): object => {
  const data = keys.reduce((object: any, key: any) => {
    if (schema && Object.prototype.hasOwnProperty.call(schema, key)) {
      object[key] = schema[key];
    }
    return object;
  }, {});
  return data;
};

const getMessageForPath = (path: string, detail: string, errorType: string, context?: string[]) => {
  const pathParts = detail.split('.');
  let pathKey = '';
  if (pathParts.length <= 2) {
    pathKey = pathParts.slice(1).join('.');
  } else {
    pathKey = pathParts.slice(3).join('.');
  }
  let message = messages[path]?.[pathKey]?.[errorType];
  if(context) {
    let err = '';
    if(context.length === 1) {
      err = context[0];
    } else err = context.join(', ') + '.';
    message += err;
  }
  return message || `Invalid input for ${pathKey}`;
};
  // export const validateAddOnsRequest = (
  //   schema: any,
  //   shieldUnitRepository: ShieldUnitRepository
  // ) =>
  //   handleRequest(async (req: Request, res: Response, next: NextFunction) => {
  //     const labelLog = '[middleware/validateVehicleRequest]';
  //     const pickSchema = pick(schema, ['params', 'query', 'body']);
  //     const pickRequest = pick(req, Object.keys(pickSchema));
  
  //     const { value, error } = Joi.compile(pickSchema)
  //       .prefs({
  //         errors: { label: 'key' },
  //         abortEarly: false,
  //       })
  //       .validate(pickRequest);
  
  //     const messagesList: string[] = [];
  //     const messagesMap: Record<string, string[]> = {};
  
  //     // ✅ Joi validate lỗi
  //     if (error) {
  //       error.details.forEach((err: any, index: number, arr: any[]) => {
  //         const details = err.path.join('.');
  //         const fieldKey = details.split('.').pop();
  //         const errorType = err.type;
  //         const errorContext = err.context.issue;
  //         const path = req.baseUrl.split('/')[2]; // lấy phần sau '/api/:path/xxx'
  //         let message = getMessageForPath(path, details, errorType, errorContext);
  
  //         // if (index < arr.length - 1 && typeof message === 'string') {
  //         message = message.replace(/\.$/, '');
  //         if(!messagesMap[fieldKey]) messagesMap[fieldKey] = [];
  //         messagesMap[fieldKey].push(message);
  //         // }
  
  //         // messagesList.push(message);
  //       });
  //     }
  //     const { title } = value.body;
  //     const dealershipId = req.session.account?.dealershipId;
  //     if(!dealershipId) {
  //       throw new AppError(
  //         HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
  //         HTTP_RESPONSE.DEALERSHIP.NOT_FOUND.message,
  //         HTTP_RESPONSE.DEALERSHIP.NOT_FOUND.code
  //       );
  //     } else {
  //       const id = Number(req.params.id);
  //       const shield = await shieldUnitRepository.isExistedByTitle(title, dealershipId);
  //       if (shield === true) {
  //         const msg = HTTP_RESPONSE.ADD_ONS.EXISTED_UNIT.message.replace(/\.$/, '');
  //         logger.debug(`${labelLog} ${msg}`);
  //         if(!messagesMap['add-ons']) messagesMap['add-ons'] = [];
  //         messagesMap['add-ons'].push(msg);
  //       }
  //     }
  
      
  //     for (const field in messagesMap) {
  //       const group = messagesMap[field];
  //       const joined = group.join(', ') + '.';
  //       messagesList.push(joined);
  //     }
  
  //     if (messagesList.length > 0) {
  //       // let combined = '';
  //       // if(messagesList.length > 1) {
  //       //   combined = messagesList.join(', ') + '.';
  //       // } else combined = messagesList[0];
  //       const combined = messagesList.join(' ');
  //       logger.error(`${labelLog} ${combined}`);
  //       return res.badRequest(combined, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
  //     }
  
  //     // Gán data đã được validate lại cho req
  //     if (value.params) req.params = value.params;
  //     if (value.query) req.query = value.query;
  //     if (value.body) req.body = value.body;
  
  //     return next();
  //   });