import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { StatusCodes } from 'http-status-codes';
import { failure } from '../types/api.types';
import { ErrorCode } from '../utils/AppError';

type Target = 'body' | 'query' | 'params';

interface ZodIssueFormatted {
  field: string;
  message: string;
}

const formatZodError = (err: ZodError): ZodIssueFormatted[] =>
  err.issues.map(issue => ({
    field: issue.path.join('.') || 'root',
    message: issue.message,
  }));

/**
 * Factory that returns an Express middleware validating the specified
 * part of the request against a Zod schema.
 *
 * Usage:
 *   router.post('/products', validate(createProductSchema, 'body'), controller)
 */
export const validate =
  (schema: ZodSchema, target: Target = 'body') =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      res.status(StatusCodes.UNPROCESSABLE_ENTITY).json(
        failure(
          'Validation failed. Please check your input.',
          ErrorCode.VALIDATION_ERROR,
          formatZodError(result.error)
        )
      );
      return;
    }

    // Replace with parsed (coerced, stripped) data
    req[target] = result.data;
    next();
  };
