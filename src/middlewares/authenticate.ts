import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { verifyAccessToken } from '../utils/token';
import { AppError, ErrorCode } from '../utils/AppError';
import prisma from '../config/prisma';

/**
 * requireAuth
 * ──────────
 * Verifies the Authorization: Bearer <token> header.
 * On success, attaches { id, email, role } to req.user.
 * On failure, responds 401 — never calls next(err) for auth failures
 * so downstream error formatting is consistent.
 */
export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    res.status(StatusCodes.UNAUTHORIZED).json({
      success: false,
      message: 'Authentication required. Please provide a Bearer token.',
      error: { code: ErrorCode.UNAUTHORIZED },
    });
    return;
  }

  const token = authHeader.slice(7); // strip "Bearer "

  try {
    const payload = verifyAccessToken(token);

    // Lightweight DB check — confirms user still active and not deleted.
    // Use a Redis cache here in production to avoid a DB hit per request.
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, role: true, isActive: true },
    });

    if (!user || !user.isActive) {
      res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: 'Account not found or has been deactivated.',
        error: { code: ErrorCode.UNAUTHORIZED },
      });
      return;
    }

    req.user = { id: user.id, email: user.email, role: user.role };
    next();
  } catch (err) {
    if (err instanceof AppError) {
      res.status(err.statusCode).json({
        success: false,
        message: err.message,
        error: { code: err.code },
      });
      return;
    }
    next(err);
  }
};

/**
 * optionalAuth
 * ────────────
 * Same as requireAuth but never blocks the request.
 * Attaches req.user if a valid token is present; otherwise continues silently.
 * Use on public endpoints that behave differently for logged-in users
 * (e.g. product detail — show "already wishlisted" state).
 */
export const optionalAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return next();

  try {
    const token   = authHeader.slice(7);
    const payload = verifyAccessToken(token);
    const user    = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, role: true, isActive: true },
    });
    if (user?.isActive) {
      req.user = { id: user.id, email: user.email, role: user.role };
    }
  } catch {
    // Silently ignore invalid tokens on optional routes
  }

  next();
};
