import { ISessionAccount } from '../../interfaces/auth';

declare global {
  namespace Express {
    interface Request {
      session: {
        account?: ISessionAccount;
      };
      stepPermissions?: {
        canView: boolean;
        canEditMove: boolean;
      };
    }
  }
}
