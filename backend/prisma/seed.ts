import { PrismaClient, Role, DiscountType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Categories ──────────────────────────────────────────────────────────
  const menCat = await prisma.category.upsert({
    where: { slug: 'men' },
    update: {},
    create: {
      name: 'Men',
      slug: 'men',
      description: 'Premium menswear — shirts, blazers, trousers and more.',
      imageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
      sortOrder: 1,
    },
  });

  const womenCat = await prisma.category.upsert({
    where: { slug: 'women' },
    update: {},
    create: {
      name: 'Women',
      slug: 'women',
      description: 'Premium womenswear — dresses, tops, skirts and more.',
      imageUrl: 'https://images.unsplash.com/photo-1485518882345-15568b007407?w=800&q=80',
      sortOrder: 2,
    },
  });

  const accessoriesCat = await prisma.category.upsert({
    where: { slug: 'accessories' },
    update: {},
    create: {
      name: 'Accessories',
      slug: 'accessories',
      description: 'Scarves, bags and curated essentials.',
      imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
      sortOrder: 3,
    },
  });

  // Sub-categories under Men
  const shirtsCat = await prisma.category.upsert({
    where: { slug: 'men-shirts' },
    update: {},
    create: {
      name: 'Shirts',
      slug: 'men-shirts',
      parentId: menCat.id,
      sortOrder: 1,
    },
  });

  const blazersCat = await prisma.category.upsert({
    where: { slug: 'men-blazers' },
    update: {},
    create: {
      name: 'Blazers',
      slug: 'men-blazers',
      parentId: menCat.id,
      sortOrder: 2,
    },
  });

  const dressesCat = await prisma.category.upsert({
    where: { slug: 'women-dresses' },
    update: {},
    create: {
      name: 'Dresses',
      slug: 'women-dresses',
      parentId: womenCat.id,
      sortOrder: 1,
    },
  });

  console.log('  ✓ Categories seeded');

  // ─── Coupons ─────────────────────────────────────────────────────────────
  const coupons = [
    {
      code: 'VELOUR10',
      description: '10% off on all orders',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 10,
      usageLimit: 1000,
    },
    {
      code: 'FIRST15',
      description: '15% off for first-time buyers',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 15,
      minOrderAmount: 1999,
      usageLimit: 500,
    },
    {
      code: 'STYLE20',
      description: '20% off on orders above ₹4,999',
      discountType: DiscountType.PERCENTAGE,
      discountValue: 20,
      minOrderAmount: 4999,
      maxDiscount: 1500,
      usageLimit: 200,
    },
    {
      code: 'FLAT500',
      description: '₹500 flat off on orders above ₹3,999',
      discountType: DiscountType.FIXED,
      discountValue: 500,
      minOrderAmount: 3999,
      usageLimit: 300,
    },
  ];

  for (const coupon of coupons) {
    await prisma.coupon.upsert({
      where: { code: coupon.code },
      update: {},
      create: {
        ...coupon,
        discountValue: coupon.discountValue,
        minOrderAmount: coupon.minOrderAmount,
        maxDiscount: coupon.maxDiscount,
      },
    });
  }

  console.log('  ✓ Coupons seeded');

  // ─── Sample Product: Relaxed Linen Overshirt ─────────────────────────────
  const linenShirt = await prisma.product.upsert({
    where: { sku: 'VL-MS-001' },
    update: {},
    create: {
      name: 'Relaxed Linen Overshirt',
      slug: 'relaxed-linen-overshirt',
      description:
        'Crafted from 100% enzyme-washed Belgian linen, this overshirt drapes with an effortless ease that only improves with each wear.',
      material: '100% Belgian Linen. Enzyme-washed for a lived-in softness.',
      fit: "Relaxed fit. Model is 6'1\" and wears size M.",
      brand: 'VELOUR',
      categoryId: shirtsCat.id,
      sku: 'VL-MS-001',
      basePrice: 3490,
      comparePrice: 4999,
      discountPercent: 30,
      isNew: false,
      isBestSeller: true,
      isTrending: true,
      isFeatured: true,
      avgRating: 4.6,
      reviewCount: 214,
      totalStock: 0, // Will be summed from variants
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&q=80',
            altText: 'Relaxed Linen Overshirt front',
            sortOrder: 0,
            isPrimary: true,
          },
          {
            url: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80',
            altText: 'Relaxed Linen Overshirt styled',
            sortOrder: 1,
          },
        ],
      },
      careInstructions: {
        create: [
          { instruction: 'Machine wash cold', sortOrder: 0 },
          { instruction: 'Do not tumble dry', sortOrder: 1 },
          { instruction: 'Cool iron if needed', sortOrder: 2 },
          { instruction: 'Do not bleach', sortOrder: 3 },
        ],
      },
      tags: {
        create: [
          { tag: 'linen' },
          { tag: 'overshirt' },
          { tag: 'summer' },
          { tag: 'relaxed' },
        ],
      },
      variants: {
        create: [
          { size: 'S', color: 'Stone', colorHex: '#C4B8A8', sku: 'VL-MS-001-S-STN', stock: 12 },
          { size: 'M', color: 'Stone', colorHex: '#C4B8A8', sku: 'VL-MS-001-M-STN', stock: 18 },
          { size: 'L', color: 'Stone', colorHex: '#C4B8A8', sku: 'VL-MS-001-L-STN', stock: 8 },
          { size: 'XL', color: 'Stone', colorHex: '#C4B8A8', sku: 'VL-MS-001-XL-STN', stock: 4 },
          { size: 'S', color: 'Ecru', colorHex: '#F5F0E8', sku: 'VL-MS-001-S-ECR', stock: 10 },
          { size: 'M', color: 'Ecru', colorHex: '#F5F0E8', sku: 'VL-MS-001-M-ECR', stock: 14 },
          { size: 'L', color: 'Ecru', colorHex: '#F5F0E8', sku: 'VL-MS-001-L-ECR', stock: 0, isAvailable: false },
          { size: 'XS', color: 'Stone', colorHex: '#C4B8A8', sku: 'VL-MS-001-XS-STN', stock: 0, isAvailable: false },
        ],
      },
    },
  });

  // Update totalStock
  const linenShirtStock = await prisma.productVariant.aggregate({
    where: { productId: linenShirt.id },
    _sum: { stock: true },
  });
  await prisma.product.update({
    where: { id: linenShirt.id },
    data: { totalStock: linenShirtStock._sum.stock ?? 0 },
  });

  console.log('  ✓ Products seeded');
  console.log('\n✅ Seeding complete.');
}

main()
  .catch(e => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
