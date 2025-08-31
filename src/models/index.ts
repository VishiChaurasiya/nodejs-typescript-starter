import { Logger } from '@config/index.js';
import sequelize, { testConnection } from '@config/sequelize-config.js';
import User from '@models/user-model.js';

// Initialize database connection
export const initializeDatabase = async (): Promise<void> => {
  try {
    // Test connection
    await testConnection();

    // Sync models with database
    if (process.env.DB_SYNC === 'true') {
      await sequelize.sync({ alter: true });
      Logger.info('Database synchronized');
    }
  } catch (error) {
    Logger.error('Failed to initialize database:', error);
    throw error;
  }
};

// Export models and sequelize instance
export { sequelize, User };
