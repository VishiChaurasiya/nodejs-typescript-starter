import dotenv from 'dotenv';

dotenv.config();

interface ServerConfig {
  PORT: number;
  NODE_ENV: string;
  DB_SYNC: boolean | string;
}

const config: ServerConfig = {
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  DB_SYNC: process.env.DB_SYNC === 'true' || false,
};

export default config;
