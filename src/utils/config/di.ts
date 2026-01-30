import { Container } from 'typedi';
import AuthController from '../../controllers/auth';
import UserController from '../../controllers/user';
import AccountService from '../../services/user';
import AccountRepository from '../../repositories/account';
import ProfileRepository from '../../repositories/profile';
import ProfileService from '../../services/profile';

const controllers = {
  auth: Container.get(AuthController),
  user: Container.get(UserController),
};

const services = {
  account: Container.get(AccountService),
  profile: Container.get(ProfileService),
};

const repositories = {
  account: Container.get(AccountRepository),
  profile: Container.get(ProfileRepository),
};

export { controllers, repositories, services };
