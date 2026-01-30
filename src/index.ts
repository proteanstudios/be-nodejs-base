import 'reflect-metadata';
import http from 'http';
import createApp from './app';
import env from './utils/config/env';
import logger from './utils/config/logger';
import database from './utils/config/database';
import openWebSocket from './thirdParties/websocket';
import CronJobModule from './thirdParties/cronjob';
import * as fs from 'fs';

const startServer = async () => {
  try {
    // Automatically create folders assets.
    const pathStorage = env.FILE_STORAGE_PATH;
    if (!fs.existsSync(pathStorage)) {
      fs.mkdirSync(pathStorage);
    }

    const server = http.createServer(await createApp());
    const port = env.SERVER_PORT;

    // Connect database.
    database.connect();

    // Run Cronjob.
    // CronJobModule.runAllJob();

    // Open WebSocket
    openWebSocket;

    server.listen(port, () => {
      logger.info(`Server listening on port ${port}`);
    });
  } catch (error: any) {
    logger.error(`Server crashed due to cause ${error.message}`);
    process.exit(1);
  }
};

startServer();
