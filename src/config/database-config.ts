import { Sequelize, Options } from 'sequelize';

import { env } from './server-config.js';

type DatabaseConfig = Record<string, Options>;

const config: DatabaseConfig = {
  development: {
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    host: env.DB_HOST,
    port: env.DB_PORT,
    dialect: 'mysql',
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true,
    },
    logging: console.log,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
  test: {
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: `${env.DB_NAME}_test`,
    host: env.DB_HOST,
    port: env.DB_PORT,
    dialect: 'mysql',
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true,
    },
    logging: false,
  },
  production: {
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    host: env.DB_HOST,
    port: env.DB_PORT,
    dialect: 'mysql',
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true,
    },
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
};

export const dbConfig = config[env.NODE_ENV];
export const sequelize = new Sequelize(dbConfig);
