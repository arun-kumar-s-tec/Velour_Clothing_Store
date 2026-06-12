import morgan from 'morgan';
import { logger } from '../config/logger';
import { config } from '../config/env';

const stream = {
  write: (message: string) => logger.http(message.trim()),
};

const skip = (req: any) =>
  config.isProd ? false : req.url === '/health';

export const requestLogger = morgan(
  'combined' as any,
  {
    stream,
    skip,
  }
);