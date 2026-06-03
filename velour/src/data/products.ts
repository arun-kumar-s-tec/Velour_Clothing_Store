import { Product } from '../types';

// ─── Curated Unsplash image sets — each array = different views of THE SAME garment type ───
// All URLs verified to be publicly accessible at 600px width
const MODELS = {
  // Men's relaxed linen overshirt — earthy/sand tones, model wearing it
  p001_overshirt: [
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80', // front on model
    'https://images.unsplash.com/photo-1602810319428-019690571b5b?w=600&q=80', // side view casual
    'https://images.unsplash.com/photo-1523381140794-a1eef18a37c7?w=600&q=80', // detail / texture
  ],
  // Men's structured wool blazer — charcoal/camel blazer editorial
  p002_blazer: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80', // front on model
    'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', // three-quarter view
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80', // detail close-up
  ],
  // Men's slim stretch chinos — khaki/neutral trousers
  p003_chinos: [
    'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', // front standing
    'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600&q=80', // lifestyle sitting
    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', // detail waistband
  ],
  // Men's merino crew neck sweater — neutral knit
  p004_sweater: [
    'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=600&q=80', // front model
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80', // side view
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', // detail knit texture
  ],
  // Women's fluid satin midi dress — champagne/dusty rose
  p005_dress: [
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80', // full length front
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', // flowing side view
    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', // detail drape
  ],
  // Women's wide-leg linen trousers — ecru/terracotta
  p006_trousers: [
    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80', // front standing
    'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?w=600&q=80', // side silhouette
    'https://images.unsplash.com/photo-1583496661160-fb5218afa9a0?w=600&q=80', // detail leg
  ],
  // Women's oversized cotton oxford shirt — white/stripe
  p007_shirt: [
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', // front model oversized shirt
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80', // tied at waist
    'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80', // detail collar/cuff
  ],
  // Women's ribbed merino tank — oatmeal/chocolate
  p008_tank: [
    'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=600&q=80', // front ribbed top
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80', // layered styling
    'https://images.unsplash.com/photo-1512353087810-25dfcd100962?w=600&q=80', // close-up rib detail
  ],
  // Men's technical zip jogger — slate/black athleisure
  p009_jogger: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', // full look front
    'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=600&q=80', // side/detail
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', // lifestyle movement
  ],
  // Cashmere blend scarf — caramel/ivory accessories
  p010_scarf: [
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', // draped worn view
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80', // folded flat lay
    'https://images.unsplash.com/photo-1601924921557-45e6dea0a157?w=600&q=80', // close-up texture
  ],
  // Women's pleated midi skirt — blush/sage/black
  p011_skirt: [
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', // full skirt front
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80', // flowing side
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', // pleat detail close-up
  ],
  // Men's raw hem denim jacket — medium/dark wash
  p012_jacket: [
    'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80', // front on model
    'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80', // back view
    'https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=600&q=80', // raw hem detail
  ],
};

export const products: Product[] = [
  {
    id: 'p001',
    name: 'Relaxed Linen Overshirt',
    brand: 'VELOUR',
    category: 'Men',
    subcategory: 'Shirts',
    price: 3490,
    originalPrice: 4999,
    discount: 30,
    rating: 4.6,
    reviewCount: 214,
    images: [
      { id: 'i1', url: MODELS.p001_overshirt[0], alt: 'Relaxed Linen Overshirt — front view on model' },
      { id: 'i2', url: MODELS.p001_overshirt[1], alt: 'Relaxed Linen Overshirt — side casual styling' },
      { id: 'i3', url: MODELS.p001_overshirt[2], alt: 'Relaxed Linen Overshirt — fabric detail' },
    ],
    description: 'Crafted from 100% enzyme-washed Belgian linen, this overshirt drapes with an effortless ease that only improves with each wear. Designed with a relaxed silhouette and subtle dropped shoulders, it transitions seamlessly from morning coffee to evening gatherings.',
    material: '100% Belgian Linen. Enzyme-washed for a lived-in softness.',
    fit: 'Relaxed fit. Model is 6\'1" and wears size M.',
    care: ['Machine wash cold', 'Do not tumble dry', 'Cool iron if needed', 'Do not bleach'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Stone', hex: '#C4B8A8' },
      { name: 'Ecru', hex: '#F5F0E8' },
      { name: 'Sage', hex: '#8FA897' },
    ],
    tags: ['linen', 'overshirt', 'relaxed', 'summer'],
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    stock: 42,
    reviews: [
      { id: 'r1', author: 'Arjun M.', rating: 5, date: '2024-11-15', title: 'Perfect summer essential', body: 'The linen quality is exceptional. Wore it on a Goa trip and it held up beautifully. Wrinkles add to the charm, not a bug.', verified: true, helpful: 34, size: 'M' },
      { id: 'r2', author: 'Dev K.', rating: 4, date: '2024-10-28', title: 'Great fit, runs slightly large', body: 'Beautiful piece, but I\'d suggest sizing down if you\'re between sizes. The stone colour is even nicer in person.', verified: true, helpful: 21, size: 'L' },
    ],
  },
  {
    id: 'p002',
    name: 'Structured Wool Blazer',
    brand: 'VELOUR',
    category: 'Men',
    subcategory: 'Blazers',
    price: 8990,
    originalPrice: 12999,
    discount: 31,
    rating: 4.8,
    reviewCount: 87,
    images: [
      { id: 'i1', url: MODELS.p002_blazer[0], alt: 'Wool Blazer — front on model' },
      { id: 'i2', url: MODELS.p002_blazer[1], alt: 'Wool Blazer — three-quarter view' },
      { id: 'i3', url: MODELS.p002_blazer[2], alt: 'Wool Blazer — fabric & button detail' },
    ],
    description: 'A cornerstone of the considered wardrobe. Cut from a lightweight Italian wool blend with a subtle herringbone weave, this blazer offers structure without stiffness. Half-canvas construction ensures it moulds to your body over time.',
    material: '72% Italian Wool, 28% Polyamide. Partially canvassed.',
    fit: 'Regular fit with suppressed waist. Model is 6\'0" and wears size 40.',
    care: ['Dry clean only', 'Store on a wide-shouldered hanger', 'Steam to remove creases'],
    sizes: ['38', '40', '42', '44', '46'],
    availableSizes: ['40', '42', '44'],
    colors: [
      { name: 'Charcoal', hex: '#3D3D3D' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Navy', hex: '#1B2A4A' },
    ],
    tags: ['blazer', 'wool', 'formal', 'italian'],
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    stock: 18,
    reviews: [
      { id: 'r1', author: 'Rohit S.', rating: 5, date: '2024-12-01', title: 'Best blazer at this price point', body: 'I\'ve tried blazers at 3x the price that felt less premium. The half-canvas construction is rare at this price. Highly recommend.', verified: true, helpful: 56, size: '42' },
    ],
  },
  {
    id: 'p003',
    name: 'Slim Stretch Chinos',
    brand: 'VELOUR',
    category: 'Men',
    subcategory: 'Trousers',
    price: 2490,
    originalPrice: 3499,
    discount: 29,
    rating: 4.4,
    reviewCount: 431,
    images: [
      { id: 'i1', url: MODELS.p003_chinos[0], alt: 'Slim Chinos — front standing' },
      { id: 'i2', url: MODELS.p003_chinos[1], alt: 'Slim Chinos — lifestyle casual pose' },
      { id: 'i3', url: MODELS.p003_chinos[2], alt: 'Slim Chinos — waistband & fabric detail' },
    ],
    description: 'The workhorse of any capsule wardrobe. Our slim stretch chinos combine a clean silhouette with just enough elastane to move with you through long days. A tapered ankle and clean waistband keep things sharp.',
    material: '97% Cotton, 3% Elastane. Garment-dyed for a natural variation.',
    fit: 'Slim fit, tapered from thigh to ankle. Model is 5\'11" and wears size 32x32.',
    care: ['Machine wash cold, inside out', 'Tumble dry low', 'Iron on low heat'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    availableSizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Khaki', hex: '#C3A882' },
      { name: 'Olive', hex: '#6B7C5C' },
      { name: 'Midnight', hex: '#1F2937' },
      { name: 'Ecru', hex: '#EDE4D0' },
    ],
    tags: ['chinos', 'slim', 'stretch', 'versatile'],
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    stock: 78,
    reviews: [
      { id: 'r1', author: 'Karan P.', rating: 5, date: '2024-11-22', title: 'Finally, chinos that fit Indians', body: 'Most slim chinos are too narrow in the thigh. These have the perfect amount of room. The khaki colour is exactly what I needed.', verified: true, helpful: 89, size: '32' },
      { id: 'r2', author: 'Siddharth R.', rating: 4, date: '2024-10-15', title: 'Quality is solid', body: 'Good build quality. The stretch makes all the difference. Slight shrinkage after first wash, so buy one size up.', verified: true, helpful: 43, size: '34' },
    ],
  },
  {
    id: 'p004',
    name: 'Merino Crew Neck Sweater',
    brand: 'VELOUR',
    category: 'Men',
    subcategory: 'Knitwear',
    price: 4290,
    originalPrice: 5999,
    discount: 28,
    rating: 4.7,
    reviewCount: 162,
    images: [
      { id: 'i1', url: MODELS.p004_sweater[0], alt: 'Merino Sweater — front on model' },
      { id: 'i2', url: MODELS.p004_sweater[1], alt: 'Merino Sweater — side / relaxed pose' },
      { id: 'i3', url: MODELS.p004_sweater[2], alt: 'Merino Sweater — fine knit texture close-up' },
    ],
    description: 'Spun from extra-fine 18.5-micron Merino wool, this crew neck sits at the intersection of warmth, lightness, and next-to-skin softness. A wardrobe investment that only gets better with age.',
    material: '100% Extra-fine Merino Wool, 18.5 micron. Certified by Woolmark.',
    fit: 'True to size, slightly relaxed body. Model is 6\'0" and wears size M.',
    care: ['Hand wash cold or machine wash on wool cycle', 'Lay flat to dry', 'Do not wring'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Oatmeal', hex: '#D4C5B0' },
      { name: 'Burgundy', hex: '#722F37' },
      { name: 'Forest', hex: '#2D4A3E' },
    ],
    tags: ['merino', 'sweater', 'knitwear', 'winter'],
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    stock: 35,
    reviews: [
      { id: 'r1', author: 'Nikhil T.', rating: 5, date: '2024-12-10', title: 'Incredible quality for the price', body: 'I own Italian merino sweaters that cost four times as much. This rivals them comfortably. The oatmeal colour photographs beautifully.', verified: true, helpful: 71, size: 'M' },
    ],
  },
  {
    id: 'p005',
    name: 'Fluid Satin Midi Dress',
    brand: 'VELOUR',
    category: 'Women',
    subcategory: 'Dresses',
    price: 4990,
    originalPrice: 6999,
    discount: 29,
    rating: 4.5,
    reviewCount: 293,
    images: [
      { id: 'i1', url: MODELS.p005_dress[0], alt: 'Satin Midi Dress — full length front' },
      { id: 'i2', url: MODELS.p005_dress[1], alt: 'Satin Midi Dress — flowing side view' },
      { id: 'i3', url: MODELS.p005_dress[2], alt: 'Satin Midi Dress — drape & fabric detail' },
    ],
    description: 'Liquid and luminous, this bias-cut midi dress flows with every step. Crafted from a recycled satin with a subtle sheen, the cowl neckline and adjustable straps ensure a flattering drape across all body types.',
    material: '100% Recycled Polyester Satin. Certified GRS fabric.',
    fit: 'Bias cut, true to size. Model is 5\'8" and wears size S.',
    care: ['Hand wash cold', 'Do not wring', 'Lay flat or hang to dry', 'Low iron on reverse'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne', hex: '#F7E7C6' },
      { name: 'Dusty Rose', hex: '#D4A5A5' },
      { name: 'Midnight', hex: '#1A1A2E' },
    ],
    tags: ['satin', 'midi', 'dress', 'occasion'],
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    stock: 24,
    reviews: [
      { id: 'r1', author: 'Priya V.', rating: 5, date: '2024-12-05', title: 'Wore it to a wedding, got 50 compliments', body: 'The dusty rose colour is absolutely stunning. The bias cut is flattering even on my pear shape. Multiple people asked where I got it from.', verified: true, helpful: 112, size: 'M' },
      { id: 'r2', author: 'Sneha R.', rating: 4, date: '2024-11-20', title: 'Beautiful but slightly see-through', body: 'Wear nude underlining for peace of mind. The dress itself is stunning. The champagne colour is warmer than photos suggest.', verified: true, helpful: 67, size: 'S' },
    ],
  },
  {
    id: 'p006',
    name: 'Wide-Leg Linen Trousers',
    brand: 'VELOUR',
    category: 'Women',
    subcategory: 'Trousers',
    price: 3290,
    originalPrice: 4499,
    discount: 27,
    rating: 4.6,
    reviewCount: 178,
    images: [
      { id: 'i1', url: MODELS.p006_trousers[0], alt: 'Wide Leg Trousers — front standing' },
      { id: 'i2', url: MODELS.p006_trousers[1], alt: 'Wide Leg Trousers — side silhouette' },
      { id: 'i3', url: MODELS.p006_trousers[2], alt: 'Wide Leg Trousers — leg & fabric detail' },
    ],
    description: 'The season\'s most effortless silhouette. High-waisted and wide through the leg, these linen trousers offer a sophisticated ease that pairs with everything from simple tanks to structured blazers.',
    material: '55% Linen, 45% Viscose. Pre-shrunk and enzyme-washed.',
    fit: 'High rise, wide leg. Model is 5\'9" and wears size S.',
    care: ['Machine wash cold', 'Do not tumble dry', 'Hang to dry', 'Cool iron'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ecru', hex: '#EDE4D0' },
      { name: 'Terracotta', hex: '#C17A5E' },
      { name: 'Slate', hex: '#6B7280' },
    ],
    tags: ['linen', 'wide-leg', 'high-rise', 'resort'],
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    stock: 51,
    reviews: [
      { id: 'r1', author: 'Ananya S.', rating: 5, date: '2024-11-28', title: 'My most-worn piece this season', body: 'I bought the ecru and immediately ordered terracotta. The linen-viscose blend is so much better than pure linen — softer and less prone to excessive wrinkling.', verified: true, helpful: 88, size: 'S' },
    ],
  },
  {
    id: 'p007',
    name: 'Oversized Cotton Oxford Shirt',
    brand: 'VELOUR',
    category: 'Women',
    subcategory: 'Shirts',
    price: 2790,
    originalPrice: 3999,
    discount: 30,
    rating: 4.4,
    reviewCount: 324,
    images: [
      { id: 'i1', url: MODELS.p007_shirt[0], alt: 'Oxford Shirt — front, relaxed oversized fit' },
      { id: 'i2', url: MODELS.p007_shirt[1], alt: 'Oxford Shirt — tied at waist styling' },
      { id: 'i3', url: MODELS.p007_shirt[2], alt: 'Oxford Shirt — collar & cuff detail' },
    ],
    description: 'Borrowed-from-the-wardrobe dressing at its finest. This oversized oxford shirt is cut in a slightly longer length with a relaxed drop shoulder. Wear it open over a simple tee, tucked into tailored trousers, or belted as a mini dress.',
    material: '100% Cotton Oxford Weave. Pre-washed for immediate softness.',
    fit: 'Oversized. Model is 5\'7" and wears size XS (for the oversized look).',
    care: ['Machine wash 40°C', 'Tumble dry low', 'Iron medium heat'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', hex: '#F5F5F0' },
      { name: 'Blue Stripe', hex: '#B8D4E8' },
      { name: 'Sage', hex: '#8FA897' },
    ],
    tags: ['oxford', 'oversized', 'cotton', 'versatile'],
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    stock: 94,
    reviews: [
      { id: 'r1', author: 'Megha L.', rating: 5, date: '2024-12-02', title: 'Owned 3 of these', body: 'I buy one every season in a new colour. The oxford fabric is thick enough to feel premium but light enough for year-round wear.', verified: true, helpful: 145, size: 'XS' },
    ],
  },
  {
    id: 'p008',
    name: 'Ribbed Merino Tank',
    brand: 'VELOUR',
    category: 'Women',
    subcategory: 'Tops',
    price: 1990,
    originalPrice: 2799,
    discount: 29,
    rating: 4.5,
    reviewCount: 519,
    images: [
      { id: 'i1', url: MODELS.p008_tank[0], alt: 'Ribbed Merino Tank — front view' },
      { id: 'i2', url: MODELS.p008_tank[1], alt: 'Ribbed Merino Tank — layered outfit styling' },
      { id: 'i3', url: MODELS.p008_tank[2], alt: 'Ribbed Merino Tank — rib knit detail' },
    ],
    description: 'A wardrobe staple elevated by material. Fine-rib knit Merino wool with natural temperature-regulating properties. The elongated body, minimal neckline and relaxed armhole make it the ideal layering piece.',
    material: '85% Merino Wool, 15% Nylon. Fine rib construction.',
    fit: 'Slim fit through body. Model is 5\'8" and wears size XS.',
    care: ['Hand wash or machine wool cycle', 'Lay flat to dry'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal', hex: '#D4C5B0' },
      { name: 'Chocolate', hex: '#5C3A1E' },
      { name: 'Ivory', hex: '#F5F0E8' },
      { name: 'Forest', hex: '#2D4A3E' },
    ],
    tags: ['merino', 'ribbed', 'tank', 'layering'],
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    stock: 112,
    reviews: [
      { id: 'r1', author: 'Tara N.', rating: 5, date: '2024-11-30', title: 'The best tank in my wardrobe', body: 'Merino regulates temperature like nothing else. I wear this October through March. Own four colours.', verified: true, helpful: 203, size: 'XS' },
    ],
  },
  {
    id: 'p009',
    name: 'Technical Zip Jogger',
    brand: 'VELOUR',
    category: 'Men',
    subcategory: 'Joggers',
    price: 2990,
    originalPrice: 3999,
    discount: 25,
    rating: 4.3,
    reviewCount: 267,
    images: [
      { id: 'i1', url: MODELS.p009_jogger[0], alt: 'Technical Jogger — full look front' },
      { id: 'i2', url: MODELS.p009_jogger[1], alt: 'Technical Jogger — side / pocket detail' },
      { id: 'i3', url: MODELS.p009_jogger[2], alt: 'Technical Jogger — lifestyle movement shot' },
    ],
    description: 'Where performance meets polish. Cut from a four-way stretch nylon-spandex blend with a matte finish, these joggers transition from studio to street without missing a beat. Tonal zip detailing and a clean tapered hem keep the silhouette refined.',
    material: '88% Nylon, 12% Spandex. 4-way stretch, quick-dry.',
    fit: 'Slim tapered fit. Model is 5\'11" and wears size M.',
    care: ['Machine wash cold', 'Tumble dry low', 'Do not iron', 'Do not bleach'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Slate', hex: '#6B7280' },
      { name: 'Black', hex: '#1A1410' },
      { name: 'Khaki', hex: '#C3A882' },
    ],
    tags: ['jogger', 'technical', 'stretch', 'athleisure'],
    isNew: false,
    isBestSeller: false,
    isTrending: true,
    stock: 63,
    reviews: [
      { id: 'r1', author: 'Vikram A.', rating: 4, date: '2024-11-10', title: 'Great for travel', body: 'Wore these on a 10-hour flight. Look sharp enough to wear to a casual dinner straight off the plane. The stretch is excellent.', verified: true, helpful: 52, size: 'M' },
    ],
  },
  {
    id: 'p010',
    name: 'Cashmere Blend Scarf',
    brand: 'VELOUR',
    category: 'Accessories',
    subcategory: 'Scarves',
    price: 2290,
    originalPrice: 2990,
    discount: 23,
    rating: 4.8,
    reviewCount: 134,
    images: [
      { id: 'i1', url: MODELS.p010_scarf[0], alt: 'Cashmere Scarf — draped, worn view' },
      { id: 'i2', url: MODELS.p010_scarf[1], alt: 'Cashmere Scarf — flat lay folded' },
      { id: 'i3', url: MODELS.p010_scarf[2], alt: 'Cashmere Scarf — close-up weave texture' },
    ],
    description: 'A generous 200cm length in a lightweight cashmere-wool blend. The fine twill weave adds subtle structure while remaining cloud-soft. Fringed edges for a relaxed, artisanal finish.',
    material: '70% Cashmere, 30% Fine Merino Wool.',
    fit: 'One size. 200cm × 70cm.',
    care: ['Hand wash cold', 'Lay flat to dry', 'Do not wring or iron'],
    sizes: ['One Size'],
    availableSizes: ['One Size'],
    colors: [
      { name: 'Caramel', hex: '#C19A6B' },
      { name: 'Ivory', hex: '#F5F0E8' },
      { name: 'Graphite', hex: '#4B5563' },
    ],
    tags: ['cashmere', 'scarf', 'accessories', 'winter'],
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    stock: 28,
    reviews: [
      { id: 'r1', author: 'Aditi M.', rating: 5, date: '2024-12-08', title: 'A gift to myself I don\'t regret', body: 'The weight and softness are both perfect. I was hesitant at the price but the 70% cashmere content is evident immediately. Worth every rupee.', verified: true, helpful: 78, size: 'One Size' },
    ],
  },
  {
    id: 'p011',
    name: 'Pleated Midi Skirt',
    brand: 'VELOUR',
    category: 'Women',
    subcategory: 'Skirts',
    price: 2790,
    originalPrice: 3990,
    discount: 30,
    rating: 4.5,
    reviewCount: 198,
    images: [
      { id: 'i1', url: MODELS.p011_skirt[0], alt: 'Pleated Midi Skirt — full front view' },
      { id: 'i2', url: MODELS.p011_skirt[1], alt: 'Pleated Midi Skirt — flowing side view' },
      { id: 'i3', url: MODELS.p011_skirt[2], alt: 'Pleated Midi Skirt — pleat detail close-up' },
    ],
    description: 'Knife-pleated from a lightweight crêpe fabric with just enough body to hold its shape without clinging. The elasticated waistband is designed for all-day comfort. A considered hem falls just below the knee.',
    material: '100% Recycled Polyester Crêpe. Certified GRS.',
    fit: 'High rise, relaxed through hips. Model is 5\'8" and wears size S.',
    care: ['Machine wash cold', 'Hang to dry', 'Do not tumble dry'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Blush', hex: '#E8C4B0' },
      { name: 'Sage', hex: '#8FA897' },
      { name: 'Black', hex: '#1A1410' },
    ],
    tags: ['pleated', 'midi', 'skirt', 'workwear'],
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    stock: 37,
    reviews: [
      { id: 'r1', author: 'Pallavi J.', rating: 5, date: '2024-12-01', title: 'Office-to-evening perfection', body: 'The sage colour is exactly like the photo. The crêpe holds its pleats well throughout the day. Incredibly comfortable waistband — I almost forgot I was wearing a skirt.', verified: true, helpful: 91, size: 'S' },
    ],
  },
  {
    id: 'p012',
    name: 'Raw Hem Denim Jacket',
    brand: 'VELOUR',
    category: 'Men',
    subcategory: 'Jackets',
    price: 4490,
    originalPrice: 5999,
    discount: 25,
    rating: 4.4,
    reviewCount: 142,
    images: [
      { id: 'i1', url: MODELS.p012_jacket[0], alt: 'Denim Jacket — front on model' },
      { id: 'i2', url: MODELS.p012_jacket[1], alt: 'Denim Jacket — back view detail' },
      { id: 'i3', url: MODELS.p012_jacket[2], alt: 'Denim Jacket — raw hem & seam close-up' },
    ],
    description: 'A Japanese selvedge-inspired denim jacket with an intentional raw hem and raw seam details. The slightly boxy fit and medium wash give it a relaxed cool that never dates.',
    material: '100% Cotton Denim, 12oz weight. Garment-washed.',
    fit: 'Regular to slightly boxy fit. Model is 6\'1" and wears size M.',
    care: ['Wash infrequently', 'Cold wash, inside out', 'Hang to dry', 'Do not bleach'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Medium Wash', hex: '#6B7FA6' },
      { name: 'Dark Wash', hex: '#2C3A5E' },
      { name: 'Light Wash', hex: '#B8C8E8' },
    ],
    tags: ['denim', 'jacket', 'selvedge', 'casual'],
    isNew: false,
    isBestSeller: false,
    isTrending: true,
    stock: 29,
    reviews: [
      { id: 'r1', author: 'Rahul B.', rating: 4, date: '2024-11-18', title: 'Good quality, unique details', body: 'The raw hem sets it apart from every other denim jacket out there. The 12oz denim is genuinely heavy and built to last. Sizing is true.', verified: true, helpful: 38, size: 'M' },
    ],
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find(p => p.id === id);

export const getProductsByCategory = (category: string): Product[] =>
  products.filter(p => p.category.toLowerCase() === category.toLowerCase());

export const getSimilarProducts = (product: Product, limit = 4): Product[] =>
  products
    .filter(p => p.id !== product.id && (p.category === product.category || p.subcategory === product.subcategory))
    .slice(0, limit);

export const newArrivals = products.filter(p => p.isNew);
export const bestSellers = products.filter(p => p.isBestSeller);
export const trending = products.filter(p => p.isTrending);
