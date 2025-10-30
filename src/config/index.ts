import dotenv from 'dotenv';
import config from './config.json';

dotenv.config();

type Env = 'development' | 'test' | 'production';

const env: Env = (process.env.NODE_ENV as Env) || 'development';

const appConfig = {
  port: process.env.PORT || 3000,
  db: config[env],
  jwt: {
    secret: config[env].jwtSecret,
    expiresIn: '1d', // Expira em 1 dia
  }
};

export default appConfig;
