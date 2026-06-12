import dotenv from 'dotenv';

dotenv.config();

// ─── Validate required env vars at startup ────────────────────────────────────
const required = [
  'DATABASE_URL',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

// ─── Typed config object ──────────────────────────────────────────────────────
export const config = {
  env: (process.env.NODE_ENV ?? 'development') as
    | 'development'
    | 'production'
    | 'test',

  isDev: process.env.NODE_ENV === 'development',
  isProd: process.env.NODE_ENV === 'production',

  server: {
    port: parseInt(process.env.PORT ?? '5000', 10),
    apiVersion: process.env.API_VERSION ?? 'v1',
  },

  database: {
    url: process.env.DATABASE_URL!,
    poolMin: parseInt(process.env.DATABASE_POOL_MIN ?? '2', 10),
    poolMax: parseInt(process.env.DATABASE_POOL_MAX ?? '10', 10),
  },

  cors: {
    allowedOrigins: (process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173')
      .split(',')
      .map(o => o.trim()),
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '900000', 10),
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS ?? '100', 10),
  },

  logging: {
    level: process.env.LOG_LEVEL ?? 'debug',
  },

  auth: {
    jwtSecret: process.env.JWT_SECRET!,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  },
} as const;