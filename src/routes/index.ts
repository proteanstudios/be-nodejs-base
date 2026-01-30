import express, { Request, Response } from 'express';
import packageJson from '../../package.json';
import { HTTP_RESPONSE } from '../utils/constants/http-response';
import { handleRequest } from '../utils/middleware/request';
import authRoute from './auth';
import userRoute from './user';
import { checkLogin } from '../utils/middleware/auth';
const router = express.Router();

router.use('/auth', authRoute);
router.use('/users', checkLogin, userRoute);
router.get(
  '/version',
  handleRequest(async (req: Request, res: Response) => {
    const message = `Version: ${packageJson.version}`;
    return res.success(message, HTTP_RESPONSE.COMMON.SUCCESS.code);
  })
);

export default router;
