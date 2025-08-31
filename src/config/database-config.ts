// Database configuration for Sequelize

interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string | null;
  // Sequelize-specific options
  options?: Record<string, any>;
}

interface ConfigEnvironments {
  development: DatabaseConfig;
  test: DatabaseConfig;
  production: DatabaseConfig;
}

const config: ConfigEnvironments = {
  development: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    database: process.env.DB_NAME || 'nodejs_starter_dev',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || null,
    options: {
      // Add any Sequelize-specific options here
    },
  },
  test: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    database: process.env.DB_NAME || 'nodejs_starter_test',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || null,
    options: {},
  },
  production: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    database: process.env.DB_NAME || 'nodejs_starter_prod',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || null,
    options: {},
  },
};

export default config;
