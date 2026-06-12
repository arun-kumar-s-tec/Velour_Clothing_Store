import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { reviewController } from '../controllers/review.controller';
import { validate } from '../middlewares/validate';
import { strictLimiter } from '../middlewares/rateLimiter';
import {
  productListQuerySchema,
  productSlugParamSchema,
} from '../validators/product.validator';
import {
  createReviewSchema,
  reviewListQuerySchema,
  productIdForReviewSchema,
} from '../validators/review.validator';

const router = Router();

// ─── Named collection endpoints ───────────────────────────────────────────────
// These must be declared BEFORE /:slug to avoid slug capturing them
router.get('/new-arrivals', productController.newArrivals);
router.get('/best-sellers', productController.bestSellers);
router.get('/trending',     productController.trending);
router.get('/featured',     productController.featured);

// ─── Main listing ─────────────────────────────────────────────────────────────
router.get(
  '/',
  validate(productListQuerySchema, 'query'),
  productController.list
);

// ─── Single product by slug ───────────────────────────────────────────────────
router.get(
  '/:slug',
  validate(productSlugParamSchema, 'params'),
  productController.detail
);

// ─── Reviews sub-resource: /products/:productId/reviews ──────────────────────
router.get(
  '/:productId/reviews',
  validate(productIdForReviewSchema, 'params'),
  validate(reviewListQuerySchema, 'query'),
  reviewController.list
);

router.post(
  '/:productId/reviews',
  strictLimiter,
  validate(productIdForReviewSchema, 'params'),
  validate(createReviewSchema, 'body'),
  reviewController.create
);

export default router;
