import { Request, Response } from 'express';
import { Inject, Service } from 'typedi';
import UserService from '../services/user';
import logger from '../utils/config/logger';
import { HTTP_RESPONSE } from '../utils/constants/http-response';
import ProfileService from '../services/profile';

@Service()
export default class UserController {
  @Inject() userService: UserService;
  @Inject() profileService: ProfileService;

  /**
   * @param {Request} req
   * @param {Response} res
   * @param {ICreateUser} req.body
   * @returns
   */
  createUser = async (req: Request, res: Response) => {
    const labelLog = '[controllers/user.ts] [createUser]';

    logger.info(`${labelLog} body -> ${JSON.stringify(req.body)}`);

    const result = await this.userService.createUser(req);
    if(result.data.id) {
      const pro5 = await this.profileService.createProfile(
        req,
        result.data.id
      );
      result.data.profile = pro5;
    }
    logger.debug(`${labelLog} result -> ${JSON.stringify(result)}`);
    const mappedResult = {
      ...result,
      firstName: result.data.profile.firstName,
      lastName: result.data.profile.lastName,
    }
    return res.created(HTTP_RESPONSE.USER.CREATED.message, HTTP_RESPONSE.USER.CREATED.code, mappedResult);
  };

  /**
   * @param {Request} req
   * @param {Response} res
   * @param {IQueryGetListUsers} req.query
   * @returns
   */
  getListUsers = async (req: Request, res: Response) => {
    const labelLog = '[controllers/user.ts] [getListUsers]';

    const query = req.query;
    logger.info(`${labelLog} query -> ${JSON.stringify(query)}`);

    const result = await this.userService.getListUsers({ query });
    logger.debug(`${labelLog} result -> ${JSON.stringify(result)}`);

    return res.success(
      HTTP_RESPONSE.USER.GET_LIST_SUCCESS.message,
      HTTP_RESPONSE.USER.GET_LIST_SUCCESS.code,
      result
    );
  };

  /**
   * @param {Request} req
   * @param {Response} res
   * @returns
   */
    showById = async (req: Request, res: Response) => {
      const result = await this.userService.findUserById(req);
  
      return res.success(
        HTTP_RESPONSE.USER.GET_USER_BY_ID.message,
        HTTP_RESPONSE.USER.GET_USER_BY_ID.code,
        result
      );
    };

  /**
   * @param {Request} req
   * @param {Response} res
   * @returns
   */
  updateById = async (req: Request, res: Response) => {
    const result = await this.userService.updateUserById(req);

    return res.success(
      HTTP_RESPONSE.USER.UPDATE_BY_ID.message,
      HTTP_RESPONSE.USER.UPDATE_BY_ID.code,
      result
    );
  };

  updateProfileById = async (req: Request, res: Response) => {
    const result = await this.userService.updateProfileByAccountId(req);
    if(!result) {
      return res.error(
        HTTP_RESPONSE.USER.UPDATE_FAIL.message,
        HTTP_RESPONSE.USER.UPDATE_FAIL.code
      );
    }
    return res.success(
      HTTP_RESPONSE.USER.UPDATE_BY_ID.message,
      HTTP_RESPONSE.USER.UPDATE_BY_ID.code,
      result
    );
  };

  /**
   * @param {Request} req
   * @param {Response} res
   * @returns
   */
  delete = async (req: Request, res: Response) => {
    const result = await this.userService.deleteUserByIds(req);

    return res.success(
      HTTP_RESPONSE.USER.DELETE.message,
      HTTP_RESPONSE.USER.DELETE.code,
      result
    );
  };

}
