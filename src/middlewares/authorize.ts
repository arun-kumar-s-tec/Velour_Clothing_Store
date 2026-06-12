import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';
import { StatusCodes } from 'http-status-codes';
import { ErrorCode } from '../utils/AppError';

/**
 * requireRole(...roles)
 * ─────────────────────
 * Role-based access guard. Must be placed AFTER requireAuth in the middleware
 * chain — it assumes req.user is already populated.
 *
 * Usage:
 *   router.delete('/products/:id',
 *     requireAuth,
 *     requireRole('ADMIN'),
 *     productController.delete
 *   );
 */
export const requireRole = (...roles: Role[]) =>
  (req: Request, res: Response, next: NextFunction): void => {
    // requireAuth guarantees req.user exists; this is a safety net
    if (!req.user) {
      res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: 'Authentication required.',
        error: { code: ErrorCode.UNAUTHORIZED },
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(StatusCodes.FORBIDDEN).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(' or ')}.`,
        error: { code: ErrorCode.FORBIDDEN },
      });
      return;
    }

    next();
  };

/**
 * requireOwnerOrAdmin
 * ────────────────────
 * Allows access when req.user.id === resourceUserId OR role is ADMIN.
 * The caller is responsible for extracting resourceUserId from params/body
 * and passing it to this factory.
 *
 * Usage:
 *   router.get('/users/:userId/orders',
 *     requireAuth,
 *     (req, res, next) => requireOwnerOrAdmin(req.params.userId)(req, res, next)
 *   );
 */
export const requireOwnerOrAdmin =
  (resourceUserId: string) =>
  (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: 'Authentication required.',
        error: { code: ErrorCode.UNAUTHORIZED },
      });
      return;
    }

    const isOwner = req.user.id === resourceUserId;
    const isAdmin = req.user.role === 'ADMIN';

    if (!isOwner && !isAdmin) {
      res.status(StatusCodes.FORBIDDEN).json({
        success: false,
        message: 'You do not have permission to access this resource.',
        error: { code: ErrorCode.FORBIDDEN },
      });
      return;
    }

    next();
  };
