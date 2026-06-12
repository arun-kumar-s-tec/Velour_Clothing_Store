import { config as envConfig } from './env';

// Fail hard at startup if secrets are missing
const requireSecret = (key: string): string => {
  const val = process.env[key];
  if (!val) throw new Error(`Missing required environment variable: ${key}`);
  return val;
};

export const jwtConfig = {
  access: {
    secret: requireSecret('JWT_SECRET'),
    expiresIn: (process.env['JWT_EXPIRES_IN'] ?? '15m') as string,
  },
  refresh: {
    secret: requireSecret('JWT_REFRESH_SECRET'),
    expiresIn: (process.env['JWT_REFRESH_EXPIRES_IN'] ?? '30d') as string,
  },
  bcryptRounds: parseInt(process.env['BCRYPT_SALT_ROUNDS'] ?? '12', 10),
} as const;

// Re-export so callers don't need to import two config files
export { envConfig };
