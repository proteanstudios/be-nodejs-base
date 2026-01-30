import { Inject, Service } from "typedi";
import ProfileRepository from "../repositories/profile";
import AppError from "../utils/config/app-error";
import { HTTP_RESPONSE } from "../utils/constants/http-response";
import database from "../utils/config/database";
import { EntityManager } from "typeorm";
import ProfileEntity from "../entities/profile";
import AccountRepository from "../repositories/account";
import logger from "../utils/config/logger";
import { Request } from "express";

@Service()
export default class ProfileService {
    @Inject() profileRepository: ProfileRepository;
    @Inject() accountRepository: AccountRepository;

    createProfile = async (req: Request, accountId: number) => {
        const labelLog = '[services/profile.ts] [createProfile]';
        const account = await this.accountRepository.findOneCustom({where: {id: accountId}});
        if (!account) {
            logger.error(`${labelLog} - create user fail`)
            throw new AppError(
                HTTP_RESPONSE.COMMON.BAD_REQUEST.code,
                HTTP_RESPONSE.USER.CREATE_FAIL.message,
                HTTP_RESPONSE.USER.CREATE_FAIL.code
            );
        }
        logger.info(`${labelLog} - create user success with - ${account}`);
        return database.transaction(async (entityManager: EntityManager) => {
            const profileTransaction = entityManager.getRepository(ProfileEntity);
            return await this.profileRepository.create({
                accountId: accountId,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                // phoneNumber: req.body.phone
            });
        });
    }
}