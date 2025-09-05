import { ModelStatic, Model } from 'sequelize';

import { sequelize } from '@config/database-config.js';

import { User } from './user-model.js';

// Define types for models with associations
interface ModelWithAssociation extends ModelStatic<Model> {
  associate?: (models: Record<string, ModelStatic<Model>>) => void;
}

// Initialize models
const models: Record<string, ModelWithAssociation> = {
  User: User as ModelWithAssociation,
};

// Run associations if any
Object.values(models).forEach((model) => {
  if (model.associate) {
    model.associate(models);
  }
});

// Initialize database connection
export const initializeDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error;
  }
};

export { sequelize };
export * from './user-model.js';
