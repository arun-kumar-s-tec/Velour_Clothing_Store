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
        items: [
          ...state.items,
          { productId: product.id, size, color, quantity, product }
        ],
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
      VELOUR10: 10,
      FIRST15: 15,
      STYLE20: 20,
    };

    const discount = coupons[code.toUpperCase()];
    if (discount) {
      set({ appliedCoupon: code.toUpperCase(), couponDiscount: discount });
      return true;
    }

    return false;
  },

  removeCoupon: () => set({ appliedCoupon: null, couponDiscount: 0 }),

  getSubtotal: () =>
    get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

  getTotal: () => {
    const subtotal = get().getSubtotal();
    return subtotal - (subtotal * get().couponDiscount) / 100;
  },

  getItemCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),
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
        items: [
          ...state.items,
          {
            productId: product.id,
            product,
            addedAt: new Date().toISOString(),
          },
        ],
      }));
    }
  },

  removeItem: (productId) => {
    set(state => ({
      items: state.items.filter(i => i.productId !== productId),
    }));
  },

  isWishlisted: (productId) =>
    get().items.some(i => i.productId === productId),

  toggleWishlist: (product) => {
    if (get().isWishlisted(product.id)) {
      get().removeItem(product.id);
    } else {
      get().addItem(product);
    }
  },
}));

// ─── UI STORE ───────────────────────────────────────────────────────────────
interface UIStore {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isCartDrawerOpen: boolean;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  openSearch: () => void;
  closeSearch: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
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

  toggleMobileMenu: () =>
    set(state => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  openCartDrawer: () => set({ isCartDrawerOpen: true }),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),

  showToast: (message, type = 'success') => {
    set({ toast: { message, type } });
    setTimeout(() => set({ toast: null }), 3000);
  },

  hideToast: () => set({ toast: null }),
}));

// ─── USER STORE (FIXED AUTH VERSION) ─────────────────────────────────────────
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
}

interface UserStore {
  user: User | null;
  addresses: Address[];
  orders: Order[];

  login: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null, // ✅ IMPORTANT: no dummy user

  addresses: [],
  orders: [],

  login: (user) => set({ user }),

  logout: () => set({ user: null }),
}));