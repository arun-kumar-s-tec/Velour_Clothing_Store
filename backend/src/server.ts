import { createApp } from './app';
import { config } from './config/env';
import { logger } from './config/logger';
import prisma from './config/prisma';

const app = createApp();

// ─── Start server ─────────────────────────────────────────────────────────────
const server = app.listen(config.server.port, async () => {
  try {
    // Verify database connection before accepting traffic
    await prisma.$connect();
    logger.info('✅ Database connection established.');
  } catch (err) {
    logger.error('❌ Database connection failed.', { error: err });
    process.exit(1);
  }

  logger.info(
    `🚀 VELOUR API running on http://localhost:${config.server.port}/api/${config.server.apiVersion}`
  );
  logger.info(`   Environment : ${config.env}`);
  logger.info(`   Health check: http://localhost:${config.server.port}/health`);
});

// ─── Graceful shutdown ────────────────────────────────────────────────────────

const shutdown = async (signal: string) => {
  logger.info(`${signal} received — shutting down gracefully...`);

  // Stop accepting new connections
  server.close(async () => {
    logger.info('HTTP server closed.');

    try {
      await prisma.$disconnect();
      logger.info('Database connection closed.');
    } catch (err) {
      logger.error('Error closing database connection.', { error: err });
    }

    logger.info('Goodbye. 👋');
    process.exit(0);
  });

  // Force kill after 10 s if graceful shutdown hangs
  setTimeout(() => {
    logger.error('Graceful shutdown timed out — forcing exit.');
    process.exit(1);
  }, 10_000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT',  () => shutdown('SIGINT'));

// ─── Unhandled rejection / exception guards ───────────────────────────────────

process.on('unhandledRejection', (reason: unknown) => {
  logger.error('Unhandled promise rejection', { reason });
  // Let the process crash so the container restarts cleanly
  process.exit(1);
});

process.on('uncaughtException', (err: Error) => {
  logger.error('Uncaught exception', { message: err.message, stack: err.stack });
  process.exit(1);
});

export default server;
