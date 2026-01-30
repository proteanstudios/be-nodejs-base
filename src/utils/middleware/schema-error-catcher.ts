import { NextFunction, Request, Response } from "express";
import AppError from "../config/app-error";
import { HTTP_RESPONSE } from "../constants/http-response";
import messages from "../constants/validate-message";
import { MulterError } from "multer";
import logger from "../config/logger";

const errorHandler = (error: AppError, req: Request, res: Response, next: NextFunction) => {
    if(error) {
        let messagesMap: Record<string, string[]> = {};
        let messagesList: string[] = [];
        if (error instanceof MulterError && error.code === 'LIMIT_FILE_SIZE') {
            messagesMap['file'] = [];
            const message = messages.file.size['size.max'].replace(/\.$/, '');
            messagesMap['file'].push(message);
        }
        //trong truong hop bat gap loi 
        if (error.data !== undefined) {
            for (const [key, errStr] of Object.entries(error.data as Record<string, string[]>)) {
                for (const err of errStr) {
                    if(!messagesMap[key]) messagesMap[key] = [];
                    let message = err;
                    message = message.replace(/\.$/, '');
                    logger.debug(`SCHEMA ERROR ${key} WITH MESSAGE ${message}`)
                    messagesMap[key].push(message);
                }
            }
        }
        if (Object.keys(messagesMap).length > 0) {
            for (const [key, errStr] of Object.entries(messagesMap)) {
                const group = messagesMap[key];
                logger.error(`>>>>>>>>>>>>>>>>>>>>>>>>>>> MESSAGES ERROR: ${group}`)
                const joined = group.join(', ') + '.';
                messagesList.push(joined);
            }
            let combined = '';
            if(messagesList.length > 1) combined = messagesList.join(' ');
            else combined = messagesList[0];
            return res.badRequest(
                combined,
                HTTP_RESPONSE.COMMON.BAD_REQUEST.code
            );
        }
    }
    return next(error);
}

export default errorHandler;