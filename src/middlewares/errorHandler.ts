import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { StatusCodes } from 'http-status-codes';
import { AppError, ErrorCode } from '../utils/AppError';
import { failure } from '../types/api.types';
import { logger } from '../config/logger';
import { config } from '../config/env';

// ─── Prisma error → AppError mapper ──────────────────────────────────────────

const handlePrismaError = (err: Prisma.PrismaClientKnownRequestError): AppError => {
  switch (err.code) {
    case 'P2002': {
      // Unique constraint violation
      const field = (err.meta?.target as string[])?.join(', ') ?? 'field';
      return new AppError(
        `A record with this ${field} already exists.`,
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }
    case 'P2025':
      // Record not found (e.g. update/delete on non-existent row)
      return new AppError(
        'The requested record does not exist.',
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    case 'P2003':
      // Foreign key constraint failure
      return new AppError(
        'Operation failed due to a related record constraint.',
        StatusCodes.BAD_REQUEST,
        ErrorCode.BAD_REQUEST
      );
    case 'P2014':
      return new AppError(
        'The change would violate a required relation.',
        StatusCodes.BAD_REQUEST,
        ErrorCode.BAD_REQUEST
      );
    default:
      return new AppError(
        'A database error occurred.',
        StatusCodes.INTERNAL_SERVER_ERROR,
        ErrorCode.INTERNAL_ERROR
      );
  }
};

// ─── Global error handler ─────────────────────────────────────────────────────

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void => {
  // Normalise to AppError
  let appError: AppError;

  if (err instanceof AppError) {
    appError = err;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    appError = handlePrismaError(err);
  } else if (err instanceof Prisma.PrismaClientValidationError) {
    appError = new AppError(
      'Invalid data supplied to the database.',
      StatusCodes.BAD_REQUEST,
      ErrorCode.VALIDATION_ERROR
    );
  } else {
    // Unknown / programmer error — always 500
    appError = new AppError(
      'An unexpected error occurred.',
      StatusCodes.INTERNAL_SERVER_ERROR,
      ErrorCode.INTERNAL_ERROR,
      undefined,
      false
    );
  }

  // Log appropriately
  if (!appError.isOperational || appError.statusCode >= 500) {
    logger.error('Unhandled error', {
      message: err.message,
      stack: err.stack,
      url: req.originalUrl,
      method: req.method,
      ip: req.ip,
    });
  } else {
    logger.warn('Operational error', {
      code: appError.code,
      message: appError.message,
      url: req.originalUrl,
      method: req.method,
    });
  }

  // Build response — never leak stack traces in production
  const body = failure(
    appError.message,
    appError.code,
    config.isDev && !appError.isOperational ? appError.stack : appError.details
  );

  res.status(appError.statusCode).json(body);
};
