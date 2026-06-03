import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { config } from './config/env';
import { requestLogger } from './middlewares/requestLogger';
import { globalLimiter } from './middlewares/rateLimiter';
import { errorHandler } from './middlewares/errorHandler';
import { notFoundHandler } from './middlewares/notFound';
import healthRoutes from './routes/health.routes';
import apiRoutes from './routes/index';

export const createApp = (): Application => {
  const app = express();

  // ─── Trust proxy (Nginx / reverse proxy / Railway / Render) ──────────────
  app.set('trust proxy', 1);

  // ─── Security headers ─────────────────────────────────────────────────────
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  // ─── CORS ─────────────────────────────────────────────────────────────────
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (curl, Postman, mobile apps)
        if (!origin) return callback(null, true);
        if (config.cors.allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        callback(new Error(`CORS: Origin "${origin}" is not permitted.`));
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-User-Id'],
      credentials: true,
    })
  );

  // ─── Compression ──────────────────────────────────────────────────────────
  app.use(compression());

  // ─── Body parsers ─────────────────────────────────────────────────────────
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // ─── HTTP request logger ──────────────────────────────────────────────────
  app.use(requestLogger);

  // ─── Global rate limiter ──────────────────────────────────────────────────
  app.use(globalLimiter);

  // ─── Routes ───────────────────────────────────────────────────────────────

  // Health — intentionally outside the versioned prefix so load
  // balancers can reach it without API versioning knowledge.
  app.use('/health', healthRoutes);

  // Versioned REST API
  app.use(`/api/${config.server.apiVersion}`, apiRoutes);

  // ─── 404 for unknown routes ───────────────────────────────────────────────
  app.use(notFoundHandler);

  // ─── Global error handler ─────────────────────────────────────────────────
  // Must be last; four parameters required by Express error handler signature.
  app.use(errorHandler);

  return app;
};
