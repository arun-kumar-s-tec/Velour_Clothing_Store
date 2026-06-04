import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { asyncHandler } from '../utils/asyncHandler';
import { authService } from '../services/auth.service';
import { success } from '../types/api.types';
import {
  RegisterInput,
  LoginInput,
  RefreshTokenInput,
  ChangePasswordInput,
} from '../validators/auth.validator';

export const authController = {
  /**
   * POST /api/v1/auth/register
   * Create a new customer account and return tokens.
   */
  register: asyncHandler(async (req: Request, res: Response) => {
    const input = req.body as RegisterInput;
    const { user, tokens } = await authService.register(input);

    res.status(StatusCodes.CREATED).json(
      success('Account created successfully.', { user, tokens })
    );
  }),

  /**
   * POST /api/v1/auth/login
   * Authenticate and return tokens.
   */
  login: asyncHandler(async (req: Request, res: Response) => {
    const input = req.body as LoginInput;
    const { user, tokens } = await authService.login(input);

    res.status(StatusCodes.OK).json(
      success('Logged in successfully.', { user, tokens })
    );
  }),

  /**
   * POST /api/v1/auth/refresh
   * Exchange a valid refresh token for a new token pair.
   */
  refresh: asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.body as RefreshTokenInput;
    const tokens = await authService.refreshTokens(refreshToken);

    res.status(StatusCodes.OK).json(
      success('Tokens refreshed successfully.', { tokens })
    );
  }),

  /**
   * POST /api/v1/auth/logout
   * Invalidate the current device's refresh token.
   * Requires a valid access token (requireAuth) so the refresh token
   * can be associated with the correct user session.
   */
  logout: asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.body as RefreshTokenInput;
    await authService.logout(refreshToken);

    res.status(StatusCodes.OK).json(
      success('Logged out successfully.')
    );
  }),

  /**
   * POST /api/v1/auth/logout-all
   * Invalidate ALL refresh tokens for the authenticated user.
   */
  logoutAll: asyncHandler(async (req: Request, res: Response) => {
    // req.user is guaranteed by requireAuth middleware
    await authService.logoutAll(req.user!.id);

    res.status(StatusCodes.OK).json(
      success('Logged out from all devices.')
    );
  }),

  /**
   * GET /api/v1/auth/me
   * Return the authenticated user's own profile.
   */
  me: asyncHandler(async (req: Request, res: Response) => {
    const user = await authService.getMe(req.user!.id);

    res.status(StatusCodes.OK).json(
      success('Profile retrieved successfully.', { user })
    );
  }),

  updateProfile: asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.updateProfile(req.user!.id, req.body);

  res.status(StatusCodes.OK).json(
    success("Profile updated successfully", { user })
  );
}),

  /**
   * PATCH /api/v1/auth/change-password
   * Change the authenticated user's password and revoke all sessions.
   */
  changePassword: asyncHandler(async (req: Request, res: Response) => {
    const { currentPassword, newPassword } = req.body as ChangePasswordInput;
    await authService.changePassword(req.user!.id, currentPassword, newPassword);

    res.status(StatusCodes.OK).json(
      success('Password changed successfully. Please log in again.')
    );
  }),
};
