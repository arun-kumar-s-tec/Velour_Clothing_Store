import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { failure } from '../types/api.types';
import { ErrorCode } from '../utils/AppError';

export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  res.status(StatusCodes.NOT_FOUND).json(
    failure(
      `Route ${req.method} ${req.originalUrl} not found.`,
      ErrorCode.NOT_FOUND
    )
  );
};
