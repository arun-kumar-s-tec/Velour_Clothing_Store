import prisma from '../config/prisma';
import { NotFoundError, ConflictError } from '../utils/AppError';
import { ErrorCode } from '../utils/AppError';
import { paginate } from '../types/api.types';
import { ReviewListQuery } from '../validators/review.validator';

export class ReviewService {
  /**
   * Paginated approved reviews for a product.
   */
  async findByProduct(productId: string, query: ReviewListQuery) {
    const { page, limit, sortBy, sortOrder } = query;
    const skip = (page - 1) * limit;

    // Verify product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true, avgRating: true, reviewCount: true },
    });
    if (!product) throw new NotFoundError('Product', ErrorCode.PRODUCT_NOT_FOUND);

    const orderBy = (() => {
      switch (sortBy) {
        case 'rating':  return { rating: sortOrder };
        case 'helpful': return { helpfulCount: sortOrder };
        default:        return { createdAt: sortOrder };
      }
    })();

    const where = { productId, isApproved: true };

    const [total, reviews, distribution] = await prisma.$transaction([
      prisma.review.count({ where }),
      prisma.review.findMany({
        where,
        select: {
          id: true,
          rating: true,
          title: true,
          body: true,
          size: true,
          isVerified: true,
          helpfulCount: true,
          createdAt: true,
          user: { select: { name: true } },
        },
        orderBy,
        skip,
        take: limit,
      }),
      // Rating breakdown: [{ rating, _count }]
      prisma.review.groupBy({
        by: ['rating'],
        where,
        _count: { rating: true },
        orderBy: { rating: 'desc' },
      }),
    ]);
const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
  const item = distribution.find((d) => d.rating === star);

  return {
    star,
    count: item ? ((item as any)._count?.rating ?? 0) : 0,
  };
});

    return {
      summary: {
        avgRating: Number(product.avgRating),
        totalReviews: product.reviewCount,
        ratingBreakdown,
      },
      reviews,
      meta: paginate(page, limit, total),
    };
  }

  /**
   * Create a review.
   * In Phase 2 (auth), userId will come from req.user.
   * Stub userId accepted for now so the service is complete.
   */
  async create(productId: string, userId: string, data: {
    rating: number;
    title?: string;
    body: string;
    size?: string;
    orderId?: string;
  }) {
    // Prevent duplicate reviews per user per order
    const existing = await prisma.review.findFirst({
      where: { productId, userId },
    });
    if (existing) {
      throw new ConflictError(
        'You have already reviewed this product.',
        ErrorCode.REVIEW_ALREADY_EXISTS
      );
    }

    const review = await prisma.review.create({
      data: {
        productId,
        userId,
        rating: data.rating,
        title: data.title,
        body: data.body,
        size: data.size,
        orderId: data.orderId,
        isApproved: false, // Requires moderation
      },
      select: {
        id: true,
        rating: true,
        title: true,
        body: true,
        isApproved: true,
        createdAt: true,
      },
    });

    // Recalculate avgRating and reviewCount on the product
    await this.recalculateProductRating(productId);

    return review;
  }

  /**
   * Recompute and persist a product's aggregate rating.
   * Called after any review create / delete / approve.
   */
  async recalculateProductRating(productId: string) {
    const agg = await prisma.review.aggregate({
      where: { productId, isApproved: true },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await prisma.product.update({
      where: { id: productId },
      data: {
        avgRating: agg._avg.rating ?? 0,
        reviewCount: agg._count.rating,
      },
    });
  }
}

export const reviewService = new ReviewService();
