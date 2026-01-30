import Container from "typedi";
import DeliveryLogEntity from "../../entities/delivery-log";
import { handleRequest } from "./request";
import e, { NextFunction, Request, Response } from "express";
import { HTTP_RESPONSE } from "../constants/http-response";
import logger from "../config/logger";
import AccountRepository from "../../repositories/account";
import DeliveryLogRepository from "../../repositories/delivery-log";
import StateRepository from "../../repositories/states";
import DCommentRepository from "../../repositories/comment";
import { DeliveryDealType } from "../enum/common";
import ShieldUnitRepository from "../../repositories/shield-unit";
import { formatJoiErrors, pick } from "./validateWithMessage";
import Joi from "joi";

const deliveryLogRepository = Container.get(DeliveryLogRepository);
const accountRepository = Container.get(AccountRepository);
const stateRepository = Container.get(StateRepository);
const commentRepository = Container.get(DCommentRepository);
const shieldUnitRepository = Container.get(ShieldUnitRepository);

export const checkHasDealershipId = (paramName: string = 'dealershipId') => 
    handleRequest(async (req: Request, res: Response, next: NextFunction) => {
        const labelLog = '[middleware/delivery-log.ts] [checkHasDealershipId]';
        const accountId = req.session.account?.id;
        const dealershipId = req.session.account?.dealershipId;

        if (!accountId || !dealershipId) {
            const message = HTTP_RESPONSE.DEALERSHIP.NOT_FOUND.message;
            logger.error(`${labelLog} ${message} - missing account id or dealership id`);
            return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        }

        logger.debug(`${labelLog} Checking dealership id for accountId: ${accountId}`);

        const hasDealership = await accountRepository.getAccountByIdAndDealershipId(accountId, dealershipId);

        if(!hasDealership) {
            const message = HTTP_RESPONSE.DEALERSHIP.NOT_FOUND.message;
            logger.error(`${labelLog} ${message}`);
            return res.forbidden(message, HTTP_RESPONSE.DEALERSHIP.NOT_FOUND.code);
        }

        return next();
    }
);

export const checkIfStateActived = (paramName: string = 'id') => 
    handleRequest(async (req: Request, res: Response, next: NextFunction) => {
        const labelLog = '[middleware/delivery-log.ts] [checkIfStateActived]';
        const stateId = req.params.id;
        if(!stateId) {
            const message = HTTP_RESPONSE.COMMON.BAD_REQUEST.message;
            logger.error(`${labelLog} ${message} - missing state id`);
            return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        }

        logger.debug(`${labelLog} Checking state with id: ${stateId}`)

        const state = await stateRepository.findOneCustom({where: {id: Number(stateId)}});

        if(!state) {
            const message = HTTP_RESPONSE.STATE.NOT_FOUND_STATE.message;
            logger.error(`${labelLog} ${message} - not found state`);
            return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        } else if (state.isInStatus) {
            const message = HTTP_RESPONSE.STATE.ALREADY_ACTIVED.message;
            logger.error(`${labelLog} ${message} - fail move state`);
            return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        }
        return next();
    }
);

export const validationUpdateInput = (
    schema: any,
    deliveryLogRepository: DeliveryLogRepository
) =>
    handleRequest(async (req: Request, res: Response, next: NextFunction) => {
        const labelLog = '[middleware/delivery-log.ts] [validationUpdateInput]';
        const deliveryLogId = Number(req.params.id);
        const pickSchema = pick(schema, ['params', 'query', 'body']);
        const pickRequest = pick(req, Object.keys(pickSchema));
        const dealType = req.body.dealType;

        const checkLogInDB = await deliveryLogRepository.findOneCustom({where: {id: deliveryLogId}});

        if(!checkLogInDB) {
            const message = HTTP_RESPONSE.DELIVERY_LOG.NOT_FOUND.message;
            logger.error(`${labelLog} ${message} - log not found`);
            return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        }
        // // deny to change from approved to un approved
        // if(checkLogInDB.approved !== isApprove) {
        //     if(checkLogInDB.approved) {
        //         const message = HTTP_RESPONSE.DELIVERY_LOG.CANT_CHANGE_TO_UN_APPROVED.message;
        //         logger.error(`${labelLog} ${message}`);
        //         return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        //     }
        // }
        //validate o day 
        let messagesMap: Record<string, string[]> = {};
        const { value, error } = Joi.compile(pickSchema)
            .prefs({ errors: { label: 'key'}, abortEarly: false })
            .validate(pickRequest);
        
        if(!Object.values(DeliveryDealType).includes(dealType as DeliveryDealType)) {
            const message = HTTP_RESPONSE.DELIVERY_LOG.DEALTYPE_INVALID.message;
            logger.error(`${labelLog} ${message} - invalid deal type`);
            if(!messagesMap[dealType]) messagesMap[dealType] = [];
            messagesMap[dealType].push(message);
        }
        if(error) {
            const path = req.baseUrl.split('/')[2];
            const messageJoi = formatJoiErrors(error, path);
            if(Object.keys(messagesMap).length > 0) {
                for(const [field, messages] of Object.entries(messageJoi.messagesMap)) {
                    if(!messagesMap[field]) messagesMap[field] = [];
                    for(const ms of messages) {
                        if(!messagesMap[field].includes(ms)) {
                            messagesMap[field].push(ms);
                        }
                    }
                }
            }
        }
        const messagesString: string[] = [];
        if(Object.keys(messagesMap).length > 0) {
            for (const field in messagesMap) {
                const group = messagesMap[field];
                const joined = group.join(', ') + '.';
                messagesString.push(joined);
            }
            const errorMessage = messagesString.join(' ');
            logger.error(`${labelLog} ${errorMessage}`);
            return res.badRequest(errorMessage, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
        }
        Object.assign(req, value);
        return next();
    });

// export const validationCreateInput = ()
// handleRequest(async (req: Request, res: Response, next: NextFunction) => {
//     const labelLog = '[middleware/delivery-log.ts] [validationUpdateInput]';
//     const deliveryLogId = Number(req.params.id);

//     const checkLogInDB = await deliveryLogRepository.findOneCustom({where: {id: deliveryLogId}});

//     if(!checkLogInDB) {
//         const message = HTTP_RESPONSE.DELIVERY_LOG.NOT_FOUND.message;
//         logger.error(`${labelLog} ${message} - log not found`);
//         return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
//     }
//     if(!Object.values(DeliveryDealType).includes(dealType as DeliveryDealType)) {
//         const message = HTTP_RESPONSE.DELIVERY_LOG.DEALTYPE_INVALID.message;
//         logger.error(`${labelLog} ${message} - invalid deal type`);
//         return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
//     }

//     // // deny to change from approved to un approved
//     // if(checkLogInDB.approved !== isApprove) {
//     //     if(checkLogInDB.approved) {
//     //         const message = HTTP_RESPONSE.DELIVERY_LOG.CANT_CHANGE_TO_UN_APPROVED.message;
//     //         logger.error(`${labelLog} ${message}`);
//     //         return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
//     //     }
//     // }
//     return next();
// });

export const validationApprove = 
handleRequest(async (req: Request, res: Response, next: NextFunction) => {
    const labelLog = '[middleware/delivery-log.ts] [validationUpdateInput]';
    const deliveryLogId = Number(req.params.id);

    const checkLogInDB = await deliveryLogRepository.findOneCustom({where: {id: deliveryLogId}});

    if(!checkLogInDB) {
        const message = HTTP_RESPONSE.DELIVERY_LOG.NOT_FOUND.message;
        logger.error(`${labelLog} ${message} - log not found`);
        return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
    }
    return next();
});

export const validateInPutAddOns = (paramsName: string = 'id') => 
handleRequest(async (req: Request, res: Response, next: NextFunction) => {
    const labelLog = '[middleware/delivery-log.ts] [validateInPutAddOns]';
    const addOnsId = Number(req.params.id);
    const dealershipId = Number(req.session.account?.dealershipId);

    if(!dealershipId) {
        const message = HTTP_RESPONSE.DEALERSHIP.NOT_FOUND.message;
        logger.error(`${labelLog} ${message} - dealership not found`);
        return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
    }
    const addOns = await shieldUnitRepository.findOneCustom({
        where: {id: addOnsId}
    });

    if(!addOns) {
        const message = HTTP_RESPONSE.ADD_ONS.NOT_FOUND.message + ' ' + addOnsId;
        logger.error(`${labelLog} ${message} - not found add ons by id ${addOnsId}`);
        return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
    }
    if(Number(addOns.dealershipId) !== Number(dealershipId)) {
        const message = "You are not a admin dealership or memmer of this dealership!";
        logger.error(`${labelLog} - ${message}`);
        return res.badRequest(message, HTTP_RESPONSE.COMMON.BAD_REQUEST.code);
    }

    return next();
});