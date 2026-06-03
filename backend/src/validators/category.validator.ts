import { z } from 'zod';

export const categorySlugParamSchema = z.object({
  slug: z.string().min(1, 'Slug is required'),
});

export const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(1000).optional(),
  imageUrl: z.string().url('Must be a valid URL').optional(),
  parentId: z.string().cuid('Invalid parent category ID').optional(),
  sortOrder: z.number().int().min(0).optional().default(0),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
