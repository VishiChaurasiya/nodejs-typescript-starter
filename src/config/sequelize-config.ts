import { Sequelize } from 'sequelize';

import databaseConfig from '@config/database-config.js';
import { Logger } from '@config/index.js';

const env = process.env.NODE_ENV || 'development';
const config = databaseConfig[env as keyof typeof databaseConfig];

// Create Sequelize instance
const sequelize = new Sequelize({
  database: config.database,
  username: config.username,
  password: config.password || undefined,
  host: config.host,
  port: config.port,
  dialect: 'mysql',
  logging: (msg: string) => Logger.debug(msg),
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  define: {
    timestamps: true,
    underscored: true,
    freezeTableName: true,
  },
  ...config.options,
});

// Test database connection
export const testConnection = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    Logger.info('Database connection has been established successfully.');
  } catch (error) {
    Logger.error('Unable to connect to the database:', error);
    throw error;
  }
};

export default sequelize;
