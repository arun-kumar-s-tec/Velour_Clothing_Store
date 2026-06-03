import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { asyncHandler } from '../utils/asyncHandler';
import { reviewService } from '../services/review.service';
import { success } from '../types/api.types';
import { ReviewListQuery } from '../validators/review.validator';

export const reviewController = {
  /**
   * GET /api/v1/products/:productId/reviews
   * Approved reviews with rating breakdown summary.
   */
  list: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.params as { productId: string };
    const query = req.query as unknown as ReviewListQuery;
    const result = await reviewService.findByProduct(productId, query);

    res.status(StatusCodes.OK).json(
      success('Reviews retrieved successfully.', result, result.meta)
    );
  }),

  /**
   * POST /api/v1/products/:productId/reviews
   * Create a new review.
   * NOTE: userId is hardcoded here until Phase 2 auth is wired.
   * Replace STUB_USER_ID with req.user.id once JWT middleware is added.
   */
  create: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.params as { productId: string };

    // ── Phase 2: replace with → const userId = req.user.id ──
    const userId = (req.headers['x-user-id'] as string) ?? 'STUB_USER_ID';

    const review = await reviewService.create(productId, userId, req.body);

    res.status(StatusCodes.CREATED).json(
      success(
        'Review submitted successfully. It will be visible after moderation.',
        review
      )
    );
  }),
};
