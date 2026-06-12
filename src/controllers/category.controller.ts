import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { asyncHandler } from '../utils/asyncHandler';
import { categoryService } from '../services/category.service';
import { success } from '../types/api.types';

export const categoryController = {
  /**
   * GET /api/v1/categories
   * All active top-level categories with their children.
   */
  list: asyncHandler(async (_req: Request, res: Response) => {
    const categories = await categoryService.findAll();
    res.status(StatusCodes.OK).json(
      success('Categories retrieved successfully.', categories)
    );
  }),

  /**
   * GET /api/v1/categories/:slug
   * Single category with child categories and product count.
   */
  detail: asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params as { slug: string };
    const category = await categoryService.findBySlug(slug);
    res.status(StatusCodes.OK).json(
      success('Category retrieved successfully.', category)
    );
  }),
};
