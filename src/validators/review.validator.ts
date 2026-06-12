import { z } from 'zod';

export const createReviewSchema = z.object({
  rating: z
    .number()
    .int('Rating must be a whole number')
    .min(1, 'Minimum rating is 1')
    .max(5, 'Maximum rating is 5'),
  title: z.string().trim().min(3).max(150).optional(),
  body: z.string().trim().min(10, 'Review must be at least 10 characters').max(2000),
  size: z.string().trim().max(10).optional(),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;

export const reviewListQuerySchema = z.object({
  page: z.string().optional().default('1').transform(Number),
  limit: z.string().optional().default('10').transform(Number),
  sortBy: z.enum(['rating', 'helpful', 'newest']).optional().default('newest'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type ReviewListQuery = z.infer<typeof reviewListQuerySchema>;

export const productIdForReviewSchema = z.object({
  productId: z.string().cuid('Invalid product ID'),
});
