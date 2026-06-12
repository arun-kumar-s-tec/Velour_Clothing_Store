import { Role } from '@prisma/client';

// ─── Authenticated user attached to every protected request ───────────────────

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

// ─── Augment Express Request globally ────────────────────────────────────────
// This makes req.user available throughout the app without casting.

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

// ─── Token pair returned to clients ───────────────────────────────────────────

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

// ─── Public user profile shape (never exposes passwordHash) ──────────────────

export type SafeUser = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null; // ✅ ADD THIS
  avatar: string | null;
  role: "CUSTOMER" | "ADMIN";
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
};
