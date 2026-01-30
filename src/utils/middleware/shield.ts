import { NextFunction, Request, Response } from "express";
import logger from "../config/logger";
import { HTTP_RESPONSE } from "../constants/http-response";
import { DeliveryDealType } from "../enum/common";
import { handleRequest } from "./request";
import Container from "typedi";
import DealershipEntity from "../../entities/dealership";
import DealershipRepository from "../../repositories/dealership";

const dealershipRepository = Container.get(DealershipRepository);


// export const validateInput = 
//     handleRequest(async (req: Request, res: Response, next: NextFunction) => {
//         const labelLog = '[middleware/delivery-log.ts] [validationUpdateInput]';
//         const dealershipId = Number(req.session.account?.dealershipId);
//         //validate dealershipId
//         if(!dealershipId) {
//             //loi khong tim thay dealership id hoac khong phai chu 
//         }
        
//         return next();
//     });
