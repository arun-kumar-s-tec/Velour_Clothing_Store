import bcrypt from 'bcryptjs';
import { jwtConfig } from '../config/jwt';

/**
 * Hash a plain-text password using bcrypt.
 * Salt rounds are configured via BCRYPT_SALT_ROUNDS env (default 12).
 */
export const hashPassword = async (plain: string): Promise<string> =>
  bcrypt.hash(plain, jwtConfig.bcryptRounds);

/**
 * Compare a plain-text password against a stored bcrypt hash.
 * Returns true on match, false otherwise. Never throws.
 */
export const verifyPassword = async (
  plain: string,
  hash: string
): Promise<boolean> => bcrypt.compare(plain, hash);
