import { Prisma } from '@prisma/client';
import prisma from '../config/prisma';
import { NotFoundError, BadRequestError } from '../utils/AppError';
import { ErrorCode } from '../utils/AppError';
import { paginate } from '../types/api.types';
import { ProductListQuery } from '../validators/product.validator';

// ─── Reusable select shape for list views (no heavy relations) ────────────────
const productListSelect = {
  id: true,
  name: true,
  slug: true,
  brand: true,
  basePrice: true,
  comparePrice: true,
  discountPercent: true,
  isNew: true,
  isBestSeller: true,
  isTrending: true,
  avgRating: true,
  reviewCount: true,
  totalStock: true,
  category: { select: { id: true, name: true, slug: true } },
  images: {
    where: { isPrimary: true },
    select: { url: true, altText: true },
    take: 1,
  },
  variants: {
    select: { size: true, color: true, colorHex: true, stock: true, isAvailable: true },
    orderBy: { size: 'asc' as const },
  },
  tags: { select: { tag: true } },
} satisfies Prisma.ProductSelect;

// ─── Full detail select (used for single product page) ────────────────────────
const productDetailSelect = {
  ...productListSelect,
  description: true,
  material: true,
  fit: true,
  sku: true,
  isFeatured: true,
  images: {
    select: { id: true, url: true, altText: true, sortOrder: true, isPrimary: true },
    orderBy: { sortOrder: 'asc' as const },
  },
  careInstructions: {
    select: { instruction: true, sortOrder: true },
    orderBy: { sortOrder: 'asc' as const },
  },
} satisfies Prisma.ProductSelect;

// ─── Service ──────────────────────────────────────────────────────────────────

export class ProductService {
  /**
   * Paginated product listing with filtering and sorting.
   */
  async findMany(query: ProductListQuery) {
    const { page, limit, search, categorySlug, minPrice, maxPrice,
            sizes, isNew, isBestSeller, isTrending, sortBy, sortOrder } = query;

    const skip = (page - 1) * limit;

    // ─── Build where clause ───────────────────────────────────────────────
    const where: Prisma.ProductWhereInput = {
      isActive: true,
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
          { tags: { some: { tag: { contains: search, mode: 'insensitive' } } } },
          { brand: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(categorySlug && {
        category: { slug: categorySlug },
      }),
      ...(minPrice !== undefined || maxPrice !== undefined
        ? { basePrice: { ...(minPrice !== undefined && { gte: minPrice }), ...(maxPrice !== undefined && { lte: maxPrice }) } }
        : {}),
      ...(sizes?.length && {
        variants: { some: { size: { in: sizes }, isAvailable: true, stock: { gt: 0 } } },
      }),
      ...(isNew !== undefined && { isNew }),
      ...(isBestSeller !== undefined && { isBestSeller }),
      ...(isTrending !== undefined && { isTrending }),
    };

    // ─── Build orderBy ────────────────────────────────────────────────────
    const orderBy: Prisma.ProductOrderByWithRelationInput = (() => {
      switch (sortBy) {
        case 'price':     return { basePrice: sortOrder };
        case 'rating':    return { avgRating: sortOrder };
        case 'discount':  return { discountPercent: sortOrder };
        case 'name':      return { name: sortOrder };
        case 'newest':
        default:          return { createdAt: sortOrder };
      }
    })();

    const [total, items] = await prisma.$transaction([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        select: productListSelect,
        orderBy,
        skip,
        take: limit,
      }),
    ]);

    return {
      items: items.map(normaliseProduct),
      meta: paginate(page, limit, total),
    };
  }

  /**
   * Single product by slug — full detail including care and full image gallery.
   */
  async findBySlug(slug: string) {
    const product = await prisma.product.findFirst({
      where: { slug, isActive: true },
      select: productDetailSelect,
    });

    if (!product) {
      throw new NotFoundError('Product', ErrorCode.PRODUCT_NOT_FOUND);
    }

    return normaliseProduct(product);
  }

  /**
   * Single product by ID — used internally (e.g. cart validation).
   */
  async findById(id: string) {
    const product = await prisma.product.findFirst({
      where: { id, isActive: true },
      select: productDetailSelect,
    });

    if (!product) {
      throw new NotFoundError('Product', ErrorCode.PRODUCT_NOT_FOUND);
    }

    return normaliseProduct(product);
  }

  /**
   * Products in the same category, excluding the current product.
   */
  async findSimilar(productId: string, categoryId: string, limit = 4) {
    const items = await prisma.product.findMany({
      where: {
        isActive: true,
        categoryId,
        id: { not: productId },
      },
      select: productListSelect,
      orderBy: { avgRating: 'desc' },
      take: limit,
    });

    return items.map(normaliseProduct);
  }

  /**
   * Validate that a specific variant exists and has enough stock.
   * Throws descriptive errors — used by cart service.
   */
  async validateVariantStock(variantId: string, quantity: number) {
    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { product: { select: { name: true, isActive: true } } },
    });

    if (!variant || !variant.product.isActive) {
      throw new NotFoundError('Product variant', ErrorCode.VARIANT_NOT_FOUND);
    }
    if (!variant.isAvailable || variant.stock < quantity) {
      throw new BadRequestError(
        `Only ${variant.stock} unit(s) available for this size.`,
        ErrorCode.PRODUCT_OUT_OF_STOCK
      );
    }

    return variant;
  }
}

// ─── Normalise helper — convert Decimal → number, tags → string[] ─────────────
type RawProduct = Prisma.ProductGetPayload<{ select: typeof productListSelect }>;

const normaliseProduct = (p: RawProduct) => ({
  ...p,
  basePrice: Number(p.basePrice),
  comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
  avgRating: Number(p.avgRating),
  tags: p.tags.map(t => t.tag),
  images: p.images,
});

export const productService = new ProductService();
