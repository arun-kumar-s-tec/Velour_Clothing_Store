import { PrismaClient } from '@prisma/client';
import { config } from './env';

// Prevent multiple Prisma instances in development (Next.js / tsx watch hot reload)
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const createPrismaClient = () =>
  new PrismaClient({
    log: config.isDev
      ? ['query', 'info', 'warn', 'error']
      : ['warn', 'error'],
  });

export const prisma: PrismaClient =
  global.__prisma ?? createPrismaClient();

if (config.isDev) {
  global.__prisma = prisma;
}

export default prisma;
