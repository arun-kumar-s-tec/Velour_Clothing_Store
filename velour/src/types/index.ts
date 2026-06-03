export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpful: number;
  size?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  images: ProductImage[];
  description: string;
  material: string;
  fit: string;
  care: string[];
  sizes: string[];
  availableSizes: string[];
  colors: ProductColor[];
  tags: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  stock: number;
  reviews: ProductReview[];
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
  product: Product;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: CartItem[];
  total: number;
  trackingId?: string;
}

export interface FilterState {
  categories: string[];
  brands: string[];
  sizes: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  availability: 'all' | 'inStock';
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'discount';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  joinedAt: string;
}
