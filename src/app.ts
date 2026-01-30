import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import expressSession from 'express-session';
import helmet from 'helmet';
import morgan from 'morgan';
import router from './routes';
import swaggerApiDocs from './thirdParties/swagger';
import configServer from './utils/config/config-server';
import env from './utils/config/env';
import middleware from './utils/middleware';
import { requestError, requestNotFound } from './utils/middleware/request';

const createApp = async () => {
  const app = express();

  // Swagger API Docs
  if (configServer.isLocalEnv || configServer.isDevelopmentEnv) {
    swaggerApiDocs(app);
  }

  // Helmet.
  app.use(
    helmet({
      crossOriginResourcePolicy: false,
    })
  );

  // Compression.
  app.use(compression());

  // Middleware.
  app.use(middleware.cors);
  app.use(middleware.response);

  // Body parser.
  app.use(
    express.json({
      limit: env.LIMIT_REQUEST_SIZE,
    })
  );
  app.use(
    express.urlencoded({
      limit: env.LIMIT_REQUEST_SIZE,
      extended: true,
    })
  );

  // Cookie parser.
  app.use(cookieParser());

  // Cors.
  app.use(cors());

  // Session.
  app.set('trust proxy', 1); // Trust first proxy.
  app.use(
    expressSession({
      secret: env.SESSION_SECRET_KEY,
      resave: false,
      saveUninitialized: true,
      cookie: {
        secure: true,
        httpOnly: true,
      },
    })
  );

  // Morgan.
  app.use(morgan('dev'));

  // Static file.
  app.use('/api/assets', express.static(env.FILE_STORAGE_PATH));

  // Route.
  app.use('/api', router);

  // Unhandled route.
  app.all('*', requestNotFound);

  // Global error handle.
  app.use(requestError);

  return app;
};

export default createApp;
