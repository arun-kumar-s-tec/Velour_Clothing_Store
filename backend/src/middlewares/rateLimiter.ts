import rateLimit from 'express-rate-limit';
import { StatusCodes } from 'http-status-codes';
import { failure } from '../types/api.types';
import { ErrorCode } from '../utils/AppError';
import { config } from '../config/env';

const rateLimitResponse = failure(
  'Too many requests. Please try again later.',
  ErrorCode.RATE_LIMITED
);

/** Standard limiter — applied globally */
export const globalLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,   // default 15 min
  max: config.rateLimit.max,             // default 100 req / window
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(StatusCodes.TOO_MANY_REQUESTS).json(rateLimitResponse);
  },
});

/** Strict limiter — for write operations (create review, place order, etc.) */
export const strictLimiter = rateLimit({
  windowMs: 60 * 1000,  // 1 minute
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(StatusCodes.TOO_MANY_REQUESTS).json(rateLimitResponse);
  },
});
