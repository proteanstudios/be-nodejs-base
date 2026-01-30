import { NextFunction, Request, Response } from 'express';
import Joi, { custom } from 'joi';
import { handleRequest } from './request';
import logger from '../config/logger';
import { HTTP_RESPONSE } from '../constants/http-response';
import messages from '../constants/validate-message';
import { error } from 'console';
import valueConst from '../constants/validate-value';
import path from 'path';

export const pick = (schema: any, keys: string[]): object => {
  const data = keys.reduce((object: any, key: any) => {
    if (schema && Object.prototype.hasOwnProperty.call(schema, key)) {
      object[key] = schema[key];
    }

    return object;
  }, {});

  return data;
};

export const getMessageForPath = (path: string, detail: string, errorType: string, context?: string[]) => {
  const pathParts = detail.split('.');
  // const category = pathParts[0]; // 'vehicle', 'user', 'dealership', ...
  let pathKey = '';
  if(pathParts.length <= 2) {
    pathKey = pathParts.slice(1).join('.'); // 'id', 'name', 'email', ...
  } else {
    pathKey = pathParts.slice(3).join('.'); 
  }
  let message;
  if(path === 'delivery-logs') {
    let detailParts = pathParts.slice(1)[0];
    if(detailParts === 'salesmans') {
      detailParts = 'salesmans' + '.' + pathParts.slice(3)[0];
    }
    message = messages[path]?.[detailParts]?.[errorType];
  }
  else message = messages[path]?.[pathKey]?.[errorType];
  if(context && message) {
    let err = '';
    if(context.length === 1) {
      err = context[0];
    } else err = context.join(', ') + '.';
    message += err;
  }
  return message || `Invalid input for ${pathKey}`;
};

// export const getMessageForImage = (path: string, detail: string, errorType: string) => {
//   let message = messages[path]?.[detail]?.[errorType];
//   return message || `Invalid input for ${detail}`;
// }
export const formatJoiErrors = 
(error: Joi.ValidationError, basePath: string):
  {messagesMap: Record<string, string[]>; messagesList: string[]; combined: string} => {
  const messagesMap: Record<string, string[]> = {};
  const messagesList: string[] = [];

  error.details.forEach((err: any, index: number, arr: any[]) => {
    const details = err.path.join('.');
    let fieldKey = details.split('.').pop();
    const errorType = err.type;
    const context = err.context.issue;
    let message = '';
    if(err.path.length > 1) {
      message = getMessageForPath(basePath, details, errorType, context);
    }
    //  else {
    //   message = getMessageForImage('file', details, errorType);
    // }
    message = message.replace(/\.$/, '');
    const detailsArray = details.split('.')
    if(basePath === 'delivery-logs' && detailsArray.length > 2) {
      fieldKey = details.split('.')[1] + '.' + fieldKey; // e.g. 'vehicle.id', 'vehicle.make', 'vehicle.model', etc.
    }
    if (!messagesMap[fieldKey]) messagesMap[fieldKey] = [];
    messagesMap[fieldKey].push(message);
  });
  // for (const field in messagesMap) {
  //   const group = messagesMap[field];
  //   const joined = group.join(', ') + '.';
  //   messagesList.push(joined);
  // }
  return {
    messagesMap,
    messagesList,
    combined: messagesList.join(' ')
  };
};

export const validateSchemaWithMessage = (schema: any) =>
  handleRequest((req: Request, res: Response, next: NextFunction) => {
    const labelLog = '[middleware/validate.ts] [validateSchema]';
    const pickSchema = pick(schema, ['params', 'query', 'body']);
    const pickRequest = pick(req, Object.keys(pickSchema));
    // if(req.file) pickRequest.file = req.file;
    const { value, error } = Joi.compile(pickSchema).prefs({
      errors: { label: 'key' },
      abortEarly: false
    }).validate(pickRequest);

    // Validate file separately
    // let fileError: Joi.ValidationError | null = null;
    // if (schema.file) {
    //   const fileValidation = schema.file.validate(
    //     {
    //       mimetype: valueConst.file.image.mimetype,
    //       size: valueConst.file.image.maxSize,
    //     },
    //     { abortEarly: false }
    //   );
    //   if (fileValidation.error) {
    //     fileError = fileValidation.error;
    //   }
    // }
    // if (fileError) {
    //   if (error) {
    //     error.details = [...error.details, ...fileError.details];
    //   } else {
    //     error = fileError;
    //   }
    // }
    const path = req.baseUrl.split('/')[2];
    if (error) {
      const message = formatJoiErrors(error, path);
      const messagesMap = message.messagesMap, messagesList = message.messagesList;
      Object.keys(schema.body.describe().keys).forEach((field) => {
        if(messagesMap[field]) {
          const group = messagesMap[field];
          const joined = group.join(', ') + '.';
          messagesList.push(joined);
        }
        const fieldSchema = schema.body.describe().keys[field];
        if(fieldSchema && fieldSchema.items) {
          const itemsSchema = fieldSchema.items;
          if(itemsSchema.keys) {
            // If the field is an object with keys, iterate through its keys
            Object.keys(itemsSchema[0].keys).forEach((subField) => {
              const name = field + '.' + subField;
              if(messagesMap[name]) {
                const group = messagesMap[name];
                const joined = group.join(', ') + '.';
                messagesList.push(joined);
              }
            });
          }
        }
      });
      // Object.keys(schema.file.describe().keys).forEach((field) => {
      //   if(messagesMap[field]) {
      //     const group = messagesMap[field];
      //     const joined = group.join(', ') + '.';
      //     messagesList.push(joined);
      //   }
      // })
      const combined = messagesList.join(' ');
      // logger.error(`${labelLog} ${message.combined}`);
      logger.error(`${labelLog} ${combined}`);
      // return res.badRequest(message.combined, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
      return res.badRequest(combined, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
    }
    
    Object.assign(req, value);
    return next();
  }
);

// export default validateSchemaWithMessage;
