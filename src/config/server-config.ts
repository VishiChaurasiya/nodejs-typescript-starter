import dotenv from 'dotenv';

// Load environment variables once
dotenv.config();

// Export all environment variables with defaults and type conversions
export const env = {
  // Server
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  DB_HOST: process.env.DB_HOST || '127.0.0.1',
  DB_PORT: parseInt(process.env.DB_PORT || '3306', 10),
  DB_NAME: process.env.DB_NAME || 'nodejs_starter',
  DB_USER: process.env.DB_USER || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || undefined,
  DB_SYNC: process.env.DB_SYNC === 'true',

  // Add more environment variables as needed
  // JWT
  // JWT_SECRET: process.env.JWT_SECRET || 'default-secret',
  // JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  // Email
  // EMAIL_HOST: process.env.EMAIL_HOST || 'smtp.gmail.com',
  // EMAIL_PORT: parseInt(process.env.EMAIL_PORT || '587', 10),
  // EMAIL_USER: process.env.EMAIL_USER,
  // EMAIL_PASS: process.env.EMAIL_PASS,

  // AWS
  // AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
  // AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
  // AWS_REGION: process.env.AWS_REGION || 'us-east-1',

  // Redis
  // REDIS_HOST: process.env.REDIS_HOST || 'localhost',
  // REDIS_PORT: parseInt(process.env.REDIS_PORT || '6379', 10),
  // REDIS_PASSWORD: process.env.REDIS_PASSWORD,
} as const;

// Helper functions
export const isDevelopment = env.NODE_ENV === 'development';
export const isProduction = env.NODE_ENV === 'production';
export const isTest = env.NODE_ENV === 'test';
