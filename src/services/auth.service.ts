import { User } from '@prisma/client';
import prisma from '../config/prisma';
import { jwtConfig } from '../config/jwt';
import { hashPassword, verifyPassword } from '../utils/hash';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  refreshTokenExpiresAt,
} from '../utils/token';
import {
  AppError,
  NotFoundError,
  ConflictError,
  BadRequestError,
  ErrorCode,
} from '../utils/AppError';
import { StatusCodes } from 'http-status-codes';
import { RegisterInput, LoginInput } from '../validators/auth.validator';
import { TokenPair, SafeUser } from '../types/auth.types';

// ─────────────────────────────────────────────
// SAFE USER SELECT
// ─────────────────────────────────────────────
const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  address: true,
  avatar: true,
  role: true,
  isVerified: true,
  isActive: true,
  createdAt: true,
} as const;

// ─────────────────────────────────────────────
// SAFE USER MAPPER
// ─────────────────────────────────────────────
const toSafeUser = (user: any): SafeUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone ?? null,
  address: user.address ?? null,
  avatar: user.avatar ?? null,
  role: user.role,
  isVerified: user.isVerified,
  isActive: user.isActive,
  createdAt: user.createdAt,
});

// ─────────────────────────────────────────────
// TOKEN GENERATOR
// ─────────────────────────────────────────────
const buildTokenPair = async (
  userId: string,
  email: string,
  role: User['role']
): Promise<TokenPair> => {
  const tokenRecord = await prisma.refreshToken.create({
    data: {
      userId,
      token: 'pending',
      expiresAt: refreshTokenExpiresAt(),
    },
  });

  const accessToken = signAccessToken(userId, email, role);
  const refreshToken = signRefreshToken(userId, tokenRecord.id);

  await prisma.refreshToken.update({
    where: { id: tokenRecord.id },
    data: { token: refreshToken },
  });

  return {
    accessToken,
    refreshToken,
    expiresIn: jwtConfig.access.expiresIn,
  };
};

// ─────────────────────────────────────────────
// AUTH SERVICE CLASS
// ─────────────────────────────────────────────
export class AuthService {

  // REGISTER
  async register(input: RegisterInput) {
    const existing = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existing) {
      throw new ConflictError('Email already exists', ErrorCode.CONFLICT);
    }

    if (input.phone) {
      const phoneExists = await prisma.user.findUnique({
        where: { phone: input.phone },
      });

      if (phoneExists) {
        throw new ConflictError('Phone already exists', ErrorCode.CONFLICT);
      }
    }

    const passwordHash = await hashPassword(input.password);

    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone ?? null,
        address: input.address ?? null,
        passwordHash,
        role: 'CUSTOMER',
      },
      select: safeUserSelect,
    });

    const tokens = await buildTokenPair(user.id, user.email, user.role);

    return {
      user: toSafeUser(user),
      tokens,
    };
  }

  // LOGIN
  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
    });

    const authError = new AppError(
      'Invalid email or password',
      StatusCodes.UNAUTHORIZED,
      ErrorCode.UNAUTHORIZED
    );

    if (!user || !user.isActive) throw authError;

    const isValid = await verifyPassword(input.password, user.passwordHash);

    if (!isValid) throw authError;

    const tokens = await buildTokenPair(user.id, user.email, user.role);

    return {
      user: toSafeUser(user),
      tokens,
    };
  }

  // GET PROFILE
  async getMe(userId: string): Promise<SafeUser> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: safeUserSelect,
    });

    if (!user) {
      throw new NotFoundError('User not found', ErrorCode.USER_NOT_FOUND);
    }

    return toSafeUser(user);
  }

  // REFRESH TOKEN
  async refreshTokens(incomingToken: string) {
    const payload = verifyRefreshToken(incomingToken);

    const stored = await prisma.refreshToken.findUnique({
      where: { id: payload.jti },
      include: {
        user: {
          select: { id: true, email: true, role: true, isActive: true },
        },
      },
    });

    if (!stored || stored.token !== incomingToken) {
      if (stored) {
        await prisma.refreshToken.deleteMany({
          where: { userId: stored.userId },
        });
      }

      throw new AppError(
        'Invalid refresh token',
        StatusCodes.UNAUTHORIZED,
        ErrorCode.TOKEN_INVALID
      );
    }

    if (!stored.user.isActive) {
      throw new AppError(
        'Account disabled',
        StatusCodes.UNAUTHORIZED,
        ErrorCode.UNAUTHORIZED
      );
    }

    await prisma.refreshToken.delete({ where: { id: stored.id } });

    return buildTokenPair(
      stored.user.id,
      stored.user.email,
      stored.user.role
    );
  }

  // LOGOUT
  async logout(refreshToken: string) {
    try {
      const payload = verifyRefreshToken(refreshToken);
      await prisma.refreshToken.deleteMany({
        where: { id: payload.jti },
      });
    } catch {}
  }

  // LOGOUT ALL
  async logoutAll(userId: string) {
    await prisma.refreshToken.deleteMany({ where: { userId } });
  }
  
  async updateProfile(
  userId: string,
  data: { name?: string; phone?: string; address?: string }
): Promise<SafeUser> {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: data.name,
      phone: data.phone,
      address: data.address,
    },
    select: safeUserSelect,
  });

  return toSafeUser(user);
}
  // CHANGE PASSWORD (✅ FIXED - IMPORTANT)
  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundError('User not found', ErrorCode.USER_NOT_FOUND);
    }

    const isValid = await verifyPassword(currentPassword, user.passwordHash);

    if (!isValid) {
      throw new BadRequestError(
        'Current password is incorrect',
        ErrorCode.BAD_REQUEST
      );
    }

    const newHash = await hashPassword(newPassword);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: userId },
        data: { passwordHash: newHash },
      }),

      prisma.refreshToken.deleteMany({
        where: { userId },
      }),
    ]);

    
  }
}

export const authService = new AuthService();