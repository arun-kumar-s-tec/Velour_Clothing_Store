import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import prisma from '../config/prisma';
import { config } from '../config/env';

export const healthController = {
  /**
   * GET /health
   * Lightweight ping — load balancers use this.
   */
  ping: (_req: Request, res: Response): void => {
    res.status(StatusCodes.OK).json({ status: 'ok' });
  },

  /**
   * GET /health/detailed
   * Full status including DB connectivity and process info.
   */
  detailed: async (_req: Request, res: Response): Promise<void> => {
    let dbStatus: 'connected' | 'disconnected' = 'disconnected';
    let dbLatencyMs: number | null = null;

    try {
      const t0 = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      dbLatencyMs = Date.now() - t0;
      dbStatus = 'connected';
    } catch {
      // DB check failed — still return 200 with degraded status
    }

    const isHealthy = dbStatus === 'connected';

    res.status(isHealthy ? StatusCodes.OK : StatusCodes.SERVICE_UNAVAILABLE).json({
      status: isHealthy ? 'healthy' : 'degraded',
      timestamp: new Date().toISOString(),
      env: config.env,
      uptime: Math.floor(process.uptime()),
      database: {
        status: dbStatus,
        latencyMs: dbLatencyMs,
      },
      process: {
        nodeVersion: process.version,
        memoryMB: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      },
    });
  },
};
