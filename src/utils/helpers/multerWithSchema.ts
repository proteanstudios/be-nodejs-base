import bytes from 'bytes';
import { NextFunction, Request } from 'express';
import Multer, { FileFilterCallback, StorageEngine } from 'multer';
import env from '../config/env';
import AppError from '../config/app-error';
import { HTTP_RESPONSE } from '../constants/http-response';
import { FILE_MIME_TYPE_FORMAT } from '../constants/common';
import Joi from 'joi';
import { pick } from 'lodash';
import logger from '../config/logger';
import { formatJoiErrors } from '../middleware/validateWithMessage';
import path from 'path';
import messages from '../constants/validate-message';
import constValue from '../constants/validate-value';
import value from '../constants/validate-value';
import fs from 'fs';

type DestinationCallback = (error: Error | null, destination: string) => void;
type FilenameCallback = (error: Error | null, filename: string) => void;

const validateFile = (
  file: Express.Multer.File,
): Record<string,string[]> => {
  const errorsMap: Record<string, string[]> = {};
  const allowedMimeTypes = constValue.file.image.mimetype;
  const maxSize = Number(constValue.file.image.maxSize);
  // Kiểm tra MIME type
  if (!allowedMimeTypes.includes(file.mimetype)) {
    if(!errorsMap['mimetype']) errorsMap['mimetype'] = [];
    errorsMap['mimetype'].push('image.invalid');
  }

  // // Kiểm tra kích thước file
  // if (file.size > maxSize) {
  //   if(!errorsMap['size']) errorsMap['size'] = [];
  //   errorsMap['size'].push('size.max');
  // }
  // try {
  //   const filePath = path.join(env.FILE_STORAGE_PATH, file.originalname);
  //   const {size} = fs.statSync(filePath);
  //   if(size > maxSize) {
  //     errorsMap['size'] = ['size.max'];
  //   }
  // } catch (err) {
  //   // errorsMap['size'] = ['size.unknown'];
  // }

  return errorsMap;
};

const multerWithSchema = (type: 'ANY' | 'IMAGE', schema: any): Multer.Multer => {
  const size = Number(value.file.image.maxSize);
  console.log('>>>>>>>>>> SIZE: ' +size);
  const storage = Multer.diskStorage({
    destination: (req: Request, file: Express.Multer.File, callback: DestinationCallback) => {
      return callback(null, env.FILE_STORAGE_PATH);
    },
    filename(req: Request, file: Express.Multer.File, callback: FilenameCallback) {
      const uniqueSuffix = Date.now() + Math.round(Math.random() * 1e9);
      const filename = `${uniqueSuffix}_${file.originalname}`;
      return callback(null, filename);
    },
  });

  return Multer({
    storage,
    limits: { 
      fileSize: (size)
    },
    fileFilter: (req: Request, file: Express.Multer.File, callback: FileFilterCallback) => {
      // Kiểm tra schema trước
      const labelLog = '[middleware/multerWithSchema.ts] [validateSchema]';
      const pickSchema = pick(schema, ['params', 'query', 'body']);
      const pickRequest = pick(req, Object.keys(pickSchema));

      const { error } = Joi.compile(pickSchema)
        .prefs({ errors: { label: 'key' }, abortEarly: false })
        .validate(pickRequest);
      const fileError = validateFile(file);
      let messagesMap: Record<string, string[]> = {};
      // let messagesList: string[] = [];
      const path = req.baseUrl.split('/')[2];
      if(Object.keys(fileError).length > 0) {
        const field = 'file';
        for(const [key, errorCode] of Object.entries(fileError)) {
          for(const str of errorCode) {
            if(!messagesMap[key]) messagesMap[key] = [];
            let message = messages[field]?.[key]?.[str];
            message = message.replace(/\.$/, '');
            logger.debug(`IMAGE ERROR ${key} WITH MESSAGE ${message}`)
            messagesMap[key].push(message);
          }
        }
      }
      if (error) {
        const message = formatJoiErrors(error, path);
        for(const [field, errorCode] of Object.entries(message.messagesMap)) {
          if(!messagesMap[field]) messagesMap[field] = [];
          for(const str of errorCode) {
            messagesMap[field].push(str);
          }
        }
        // messagesMap = message.messagesMap;
        // messagesList = message.messagesList;
      }
      const bodyFields = Object.keys(schema.body?.describe?.().keys || {});
      const fileFields = Object.keys(schema.file?.describe?.().keys || {});
      const orderedMessageMap: Record<string, string[]> = {};
      let orderedString = [ ...bodyFields,...fileFields];
      if(path === 'auth') orderedString = [ ...fileFields,...bodyFields];
      orderedString.forEach((field) => {
        if (messagesMap[field]) {
          const group = messagesMap[field];
          orderedMessageMap[field] = [];
          for (const str of group) {
            orderedMessageMap[field].push(str);
          }
          // logger.error(`>>>>>>>>>>>>>>>>>>>>>>>>>>> MESSAGES ERROR: ${group}`)
          // const joined = group.join(', ') + '.';
          // messagesList.push(joined);
        }
      }); 
      if (Object.keys(messagesMap).length > 0) {
        // let combined = '';
        // if(messagesList.length > 1) combined = messagesList.join(' ');
        // else combined = messagesList[0];
        // logger.error(`${labelLog} MESSSAGES: ${combined} WITH ${messagesMap}`);
        return callback(
          new AppError(
            HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
            '',
            'GOT_ERROR',
            orderedMessageMap
          )
        );
      }
      return callback(null, true);
    },
  });
};

export default multerWithSchema;
