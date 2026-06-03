import { create } from 'zustand';
import { CartItem, WishlistItem, Product, Address, Order } from '../types';

// ─── Cart Store ───────────────────────────────────────────────────────────────
interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string, color: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  appliedCoupon: string | null;
  couponDiscount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  getTotal: () => number;
  getSubtotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  appliedCoupon: null,
  couponDiscount: 0,

  addItem: (product, size, color, quantity = 1) => {
    set(state => {
      const existing = state.items.find(
        item => item.productId === product.id && item.size === size
      );
      if (existing) {
        return {
          items: state.items.map(item =>
            item.productId === product.id && item.size === size
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { productId: product.id, size, color, quantity, product }],
      };
    });
  },

  removeItem: (productId, size) => {
    set(state => ({
      items: state.items.filter(
        item => !(item.productId === productId && item.size === size)
      ),
    }));
  },

  updateQuantity: (productId, size, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId, size);
      return;
    }
    set(state => ({
      items: state.items.map(item =>
        item.productId === productId && item.size === size
          ? { ...item, quantity }
          : item
      ),
    }));
  },

  clearCart: () => set({ items: [], appliedCoupon: null, couponDiscount: 0 }),

  applyCoupon: (code) => {
    const coupons: Record<string, number> = {
      'VELOUR10': 10,
      'FIRST15': 15,
      'STYLE20': 20,
    };
    const discount = coupons[code.toUpperCase()];
    if (discount) {
      set({ appliedCoupon: code.toUpperCase(), couponDiscount: discount });
      return true;
    }
    return false;
  },

  removeCoupon: () => set({ appliedCoupon: null, couponDiscount: 0 }),

  getSubtotal: () => {
    return get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const discount = get().couponDiscount;
    return subtotal - (subtotal * discount) / 100;
  },

  getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
}));

// ─── Wishlist Store ───────────────────────────────────────────────────────────
interface WishlistStore {
  items: WishlistItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],

  addItem: (product) => {
    if (!get().isWishlisted(product.id)) {
      set(state => ({
        items: [...state.items, {
          productId: product.id,
          product,
          addedAt: new Date().toISOString(),
        }],
      }));
    }
  },

  removeItem: (productId) => {
    set(state => ({ items: state.items.filter(i => i.productId !== productId) }));
  },

  isWishlisted: (productId) => {
    return get().items.some(i => i.productId === productId);
  },

  toggleWishlist: (product) => {
    if (get().isWishlisted(product.id)) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },
}));

// ─── UI Store ─────────────────────────────────────────────────────────────────
interface UIStore {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isCartDrawerOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isSearchOpen: false,
  isMobileMenuOpen: false,
  isCartDrawerOpen: false,
  toast: null,

  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleMobileMenu: () => set(state => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  openCartDrawer: () => set({ isCartDrawerOpen: true }),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),

  showToast: (message, type = 'success') => {
    set({ toast: { message, type } });
    setTimeout(() => set({ toast: null }), 3000);
  },
  hideToast: () => set({ toast: null }),
}));

// ─── User Store ───────────────────────────────────────────────────────────────
interface UserStore {
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    joinedAt: string;
  };
  addresses: Address[];
  orders: Order[];
}

export const useUserStore = create<UserStore>(() => ({
  user: {
    id: 'u001',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@email.com',
    phone: '+91 98765 43210',
    joinedAt: '2023-09-15',
  },
  addresses: [
    {
      id: 'a001',
      label: 'Home',
      name: 'Aarav Mehta',
      line1: '14, Sunrise Apartments, Park Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400 016',
      phone: '+91 98765 43210',
      isDefault: true,
    },
    {
      id: 'a002',
      label: 'Office',
      name: 'Aarav Mehta',
      line1: 'WeWork, Level 4, One BKC',
      line2: 'Bandra Kurla Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400 051',
      phone: '+91 98765 43210',
      isDefault: false,
    },
  ],
  orders: [
    {
      id: 'VL-2024-08741',
      date: '2024-12-01',
      status: 'Delivered',
      items: [],
      total: 6480,
      trackingId: 'BD1234567890IN',
    },
    {
      id: 'VL-2024-08612',
      date: '2024-11-18',
      status: 'Delivered',
      items: [],
      total: 4990,
      trackingId: 'BD9876543210IN',
    },
    {
      id: 'VL-2024-09120',
      date: '2024-12-12',
      status: 'Shipped',
      items: [],
      total: 8990,
      trackingId: 'BD1122334455IN',
    },
  ],
}));
