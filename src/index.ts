import express, { Application } from 'express';
import morgan from 'morgan';

import { env, Logger } from '@config/index.js';
import {
  requestLogger,
  errorHandler,
  notFoundHandler,
} from '@middlewares/index.js';
import { initializeDatabase } from '@models/index.js';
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

// Initialize database and start server
const startServer = async (): Promise<void> => {
  try {
    // Initialize database connection
    await initializeDatabase();

    // Start server
    app.listen(env.PORT, () => {
      Logger.info(`Server started at port ${env.PORT}`);
      console.info(`Server is running on port ${env.PORT}`);
    });
  } catch (error) {
    Logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer().catch((error: unknown) => {
  Logger.error('Unhandled error:', error);
  process.exit(1);
});
