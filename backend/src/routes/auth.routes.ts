import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate';
import { requireAuth } from '../middlewares/authenticate';
import { strictLimiter } from '../middlewares/rateLimiter';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
} from '../validators/auth.validator';

const router = Router();

// ─── Public routes ────────────────────────────────────────────────────────────

/**
 * POST /api/v1/auth/register
 * Rate-limited to prevent account-spam.
 */
router.post(
  '/register',
  strictLimiter,
  validate(registerSchema, 'body'),
  authController.register
);

/**
 * POST /api/v1/auth/login
 * Rate-limited to slow brute-force attempts.
 */
router.post(
  '/login',
  strictLimiter,
  validate(loginSchema, 'body'),
  authController.login
);

/**
 * POST /api/v1/auth/refresh
 * Accepts a refresh token, issues a new token pair (rotation).
 */
router.post(
  '/refresh',
  validate(refreshTokenSchema, 'body'),
  authController.refresh
);

// ─── Protected routes (valid access token required) ──────────────────────────

/**
 * GET /api/v1/auth/me
 */
router.get('/me', requireAuth, authController.me);

/**
 * POST /api/v1/auth/logout
 * Revokes the supplied refresh token.
 */
router.post(
  '/logout',
  requireAuth,
  validate(refreshTokenSchema, 'body'),
  authController.logout
);

/**
 * POST /api/v1/auth/logout-all
 * Revokes every refresh token for the authenticated user.
 */
router.post('/logout-all', requireAuth, authController.logoutAll);

/**
 * PATCH /api/v1/auth/change-password
 */
router.patch(
  '/change-password',
  requireAuth,
  validate(changePasswordSchema, 'body'),
  authController.changePassword
);

router.patch(
  "/me",
  requireAuth,
  authController.updateProfile
);

export default router;
