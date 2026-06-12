import { Router } from 'express';
import { categoryController } from '../controllers/category.controller';
import { validate } from '../middlewares/validate';
import { categorySlugParamSchema } from '../validators/category.validator';

const router = Router();

// GET /api/v1/categories
router.get('/', categoryController.list);

// GET /api/v1/categories/:slug
router.get(
  '/:slug',
  validate(categorySlugParamSchema, 'params'),
  categoryController.detail
);

export default router;
