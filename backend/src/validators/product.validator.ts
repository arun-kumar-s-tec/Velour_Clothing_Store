import { z } from 'zod';

// ─── Shared primitives ────────────────────────────────────────────────────────

const priceField = z
  .string()
  .regex(/^\d+(\.\d{1,2})?$/, 'Must be a valid price (e.g. 3490 or 3490.00)')
  .transform(Number);

// ─── Query schemas ────────────────────────────────────────────────────────────

export const productListQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .default('1')
    .transform(Number)
    .refine(n => n >= 1, 'Page must be ≥ 1'),

  limit: z
    .string()
    .optional()
    .default('12')
    .transform(Number)
    .refine(n => n >= 1 && n <= 50, 'Limit must be between 1 and 50'),

  search: z.string().trim().min(1).max(100).optional(),

  categorySlug: z.string().trim().optional(),

  minPrice: z
    .string()
    .optional()
    .transform(v => (v ? Number(v) : undefined)),

  maxPrice: z
    .string()
    .optional()
    .transform(v => (v ? Number(v) : undefined)),

  sizes: z
    .string()
    .optional()
    .transform(v => (v ? v.split(',').map(s => s.trim()) : undefined)),

  isNew: z
    .enum(['true', 'false'])
    .optional()
    .transform(v => (v === undefined ? undefined : v === 'true')),

  isBestSeller: z
    .enum(['true', 'false'])
    .optional()
    .transform(v => (v === undefined ? undefined : v === 'true')),

  isTrending: z
    .enum(['true', 'false'])
    .optional()
    .transform(v => (v === undefined ? undefined : v === 'true')),

  sortBy: z
    .enum(['price', 'rating', 'newest', 'discount', 'name'])
    .optional()
    .default('newest'),

  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type ProductListQuery = z.infer<typeof productListQuerySchema>;

// ─── Param schemas ────────────────────────────────────────────────────────────

export const productSlugParamSchema = z.object({
  slug: z.string().min(1, 'Slug is required'),
});

export const productIdParamSchema = z.object({
  id: z.string().cuid('Invalid product ID'),
});

// ─── Mutation schemas (reserved for admin phase) ──────────────────────────────

const productImageSchema = z.object({
  url: z.string().url('Must be a valid URL'),
  altText: z.string().max(200).optional(),
  sortOrder: z.number().int().min(0).optional().default(0),
  isPrimary: z.boolean().optional().default(false),
});

const productVariantSchema = z.object({
  size: z.string().min(1).max(10),
  color: z.string().max(50).optional(),
  colorHex: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid hex colour, e.g. #C4B8A8')
    .optional(),
  sku: z.string().min(1).max(100),
  stock: z.number().int().min(0).default(0),
  price: priceField.optional(),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(5000),
  material: z.string().trim().max(500).optional(),
  fit: z.string().trim().max(300).optional(),
  brand: z.string().trim().max(100).optional(),
  categoryId: z.string().cuid('Invalid category ID'),
  basePrice: priceField,
  comparePrice: priceField.optional(),
  costPrice: priceField.optional(),
  discountPercent: z.number().int().min(0).max(100).optional(),
  sku: z.string().trim().min(1).max(100),
  isNew: z.boolean().optional().default(false),
  isBestSeller: z.boolean().optional().default(false),
  isTrending: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(false),
  images: z.array(productImageSchema).min(1, 'At least one image is required'),
  variants: z.array(productVariantSchema).min(1, 'At least one variant is required'),
  tags: z.array(z.string().trim().min(1).max(50)).optional().default([]),
  careInstructions: z
    .array(z.object({ instruction: z.string().trim().min(1), sortOrder: z.number().int().min(0) }))
    .optional()
    .default([]),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;

export const updateProductSchema = createProductSchema.partial();
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
