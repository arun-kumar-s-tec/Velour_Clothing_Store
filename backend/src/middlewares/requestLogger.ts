import morgan, { StreamOptions } from 'morgan';
import { logger } from '../config/logger';
import { config } from '../config/env';

// Pipe Morgan output into Winston
const stream: StreamOptions = {
  write: (message: string) => logger.http(message.trim()),
};

// Skip health-check and asset requests in logs
const skip = (req: { url: string }) =>
  config.isProd ? false : req.url === '/health';

// Use concise format in dev, combined (Apache-style) in prod
const format = config.isDev ? 'dev' : 'combined';

export const requestLogger = morgan(format, { stream, skip });
