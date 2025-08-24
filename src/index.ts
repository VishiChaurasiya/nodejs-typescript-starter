import express, { Application } from 'express';
import morgan from 'morgan';

import { ServerConfig, Logger } from '@config/index.js';
import {
  requestLogger,
  errorHandler,
  notFoundHandler,
} from '@middlewares/index.js';
import apiRoutes from '@routes/index.js';

const app: Application = express();

app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.use('/api', apiRoutes);

// Handle 404 errors
app.use(notFoundHandler);

// Handle all other errors
app.use(errorHandler);

app.listen(ServerConfig.PORT, () => {
  Logger.info(`Server started at port ${ServerConfig.PORT}`);
  console.info(`Server is running on port ${ServerConfig.PORT}`);
});
