import prisma from '../config/prisma';
import { NotFoundError, ConflictError } from '../utils/AppError';
import { ErrorCode } from '../utils/AppError';

const categorySelect = {
  id: true,
  name: true,
  slug: true,
  description: true,
  imageUrl: true,
  sortOrder: true,
  parentId: true,
  parent: { select: { id: true, name: true, slug: true } },
  children: {
    where: { isActive: true },
    select: { id: true, name: true, slug: true, sortOrder: true },
    orderBy: { sortOrder: 'asc' as const },
  },
  _count: { select: { products: true } },
};

export class CategoryService {
  /**
   * All top-level categories with their sub-categories.
   */
  async findAll() {
    return prisma.category.findMany({
      where: { isActive: true, parentId: null },
      select: categorySelect,
      orderBy: { sortOrder: 'asc' },
    });
  }

  /**
   * Single category by slug, including sub-categories.
   */
  async findBySlug(slug: string) {
    const category = await prisma.category.findFirst({
      where: { slug, isActive: true },
      select: categorySelect,
    });

    if (!category) {
      throw new NotFoundError('Category', ErrorCode.CATEGORY_NOT_FOUND);
    }

    return category;
  }

  /**
   * Ensure a category slug is not already taken before creation.
   */
  async assertSlugUnique(slug: string) {
    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictError(
        `Category with slug "${slug}" already exists.`,
        ErrorCode.CONFLICT
      );
    }
  }
}

export const categoryService = new CategoryService();
