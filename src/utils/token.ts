import jwt, { SignOptions, JwtPayload } from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { jwtConfig } from '../config/jwt';
import { AppError, ErrorCode } from './AppError';
import { StatusCodes } from 'http-status-codes';

// ─── Payload shapes ───────────────────────────────────────────────────────────

export interface AccessTokenPayload {
  sub: string;       // userId
  email: string;
  role: Role;
  type: 'access';
}

export interface RefreshTokenPayload {
  sub: string;       // userId
  jti: string;       // token ID — matches RefreshToken.id in DB
  type: 'refresh';
}

export type TokenPayload = AccessTokenPayload | RefreshTokenPayload;

// ─── Sign ─────────────────────────────────────────────────────────────────────

export const signAccessToken = (
  userId: string,
  email: string,
  role: Role
): string => {
  const payload: Omit<AccessTokenPayload, 'iat' | 'exp'> = {
    sub: userId,
    email,
    role,
    type: 'access',
  };

  return jwt.sign(payload, jwtConfig.access.secret, {
    expiresIn: jwtConfig.access.expiresIn,
  } as SignOptions);
};

export const signRefreshToken = (userId: string, tokenId: string): string => {
  const payload: Omit<RefreshTokenPayload, 'iat' | 'exp'> = {
    sub: userId,
    jti: tokenId,
    type: 'refresh',
  };

  return jwt.sign(payload, jwtConfig.refresh.secret, {
    expiresIn: jwtConfig.refresh.expiresIn,
  } as SignOptions);
};

// ─── Verify ───────────────────────────────────────────────────────────────────

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  try {
    const decoded = jwt.verify(token, jwtConfig.access.secret) as JwtPayload &
      AccessTokenPayload;

    if (decoded.type !== 'access') {
      throw new Error('Wrong token type');
    }

    return decoded;
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw new AppError(
        'Access token has expired.',
        StatusCodes.UNAUTHORIZED,
        ErrorCode.TOKEN_EXPIRED
      );
    }
    throw new AppError(
      'Invalid access token.',
      StatusCodes.UNAUTHORIZED,
      ErrorCode.TOKEN_INVALID
    );
  }
};

export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  try {
    const decoded = jwt.verify(token, jwtConfig.refresh.secret) as JwtPayload &
      RefreshTokenPayload;

    if (decoded.type !== 'refresh') {
      throw new Error('Wrong token type');
    }

    return decoded;
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw new AppError(
        'Refresh token has expired. Please log in again.',
        StatusCodes.UNAUTHORIZED,
        ErrorCode.TOKEN_EXPIRED
      );
    }
    throw new AppError(
      'Invalid refresh token.',
      StatusCodes.UNAUTHORIZED,
      ErrorCode.TOKEN_INVALID
    );
  }
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Parse the refresh token expiry string into a JS Date.
 * Used to persist the expiresAt field in the RefreshToken table.
 */
export const refreshTokenExpiresAt = (): Date => {
  const raw = jwtConfig.refresh.expiresIn; // e.g. "30d", "7d", "1h"
  const match = raw.match(/^(\d+)([smhd])$/);

  if (!match) throw new Error(`Cannot parse JWT expiry: "${raw}"`);

  const value = parseInt(match[1]!, 10);
  const unit  = match[2]!;

  const ms: Record<string, number> = {
    s: 1_000,
    m: 60_000,
    h: 3_600_000,
    d: 86_400_000,
  };

  return new Date(Date.now() + value * ms[unit]!);
};
