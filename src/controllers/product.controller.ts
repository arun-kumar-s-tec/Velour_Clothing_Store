import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { asyncHandler } from '../utils/asyncHandler';
import { productService } from '../services/product.service';
import { success } from '../types/api.types';
import { ProductListQuery } from '../validators/product.validator';

export const productController = {
  /**
   * GET /api/v1/products
   * Filtered, sorted, paginated product list.
   */
  list: asyncHandler(async (req: Request, res: Response) => {
    const query = req.query as unknown as ProductListQuery;
    const result = await productService.findMany(query);
    res.status(StatusCodes.OK).json(
      success('Products retrieved successfully.', result.items, result.meta)
    );
  }),

  /**
   * GET /api/v1/products/:slug
   * Full product detail by URL slug.
   */
  detail: asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params as { slug: string };
    const product = await productService.findBySlug(slug);

    // Fetch similar products in parallel
    const similar = await productService.findSimilar(product.id, product.category.id);

    res.status(StatusCodes.OK).json(
      success('Product retrieved successfully.', { product, similar })
    );
  }),

  /**
   * GET /api/v1/products/featured
   * Products flagged isFeatured=true for the homepage hero sections.
   */
  featured: asyncHandler(async (_req: Request, res: Response) => {
    const result = await productService.findMany({
      page: 1,
      limit: 12,
      sortBy: 'newest',
      sortOrder: 'desc',
    } as ProductListQuery);

    res.status(StatusCodes.OK).json(
      success('Featured products retrieved successfully.', result.items)
    );
  }),

  /**
   * GET /api/v1/products/new-arrivals
   */
  newArrivals: asyncHandler(async (_req: Request, res: Response) => {
    const result = await productService.findMany({
      page: 1,
      limit: 8,
      isNew: true,
      sortBy: 'newest',
      sortOrder: 'desc',
    } as ProductListQuery);

    res.status(StatusCodes.OK).json(
      success('New arrivals retrieved successfully.', result.items)
    );
  }),

  /**
   * GET /api/v1/products/best-sellers
   */
  bestSellers: asyncHandler(async (_req: Request, res: Response) => {
    const result = await productService.findMany({
      page: 1,
      limit: 8,
      isBestSeller: true,
      sortBy: 'rating',
      sortOrder: 'desc',
    } as ProductListQuery);

    res.status(StatusCodes.OK).json(
      success('Best sellers retrieved successfully.', result.items)
    );
  }),

  /**
   * GET /api/v1/products/trending
   */
  trending: asyncHandler(async (_req: Request, res: Response) => {
    const result = await productService.findMany({
      page: 1,
      limit: 8,
      isTrending: true,
      sortBy: 'newest',
      sortOrder: 'desc',
    } as ProductListQuery);

    res.status(StatusCodes.OK).json(
      success('Trending products retrieved successfully.', result.items)
    );
  }),
};
