import { Router } from 'express';
import productRoutes  from './product.routes';
import categoryRoutes from './category.routes';

const router = Router();

// ─── Phase 1: Public catalogue ─────────────────────────────────────────────
router.use('/products',   productRoutes);
router.use('/categories', categoryRoutes);

// ─── Phase 2: Auth ────────────────────────────────────────────── (stub) ────
// import authRoutes from './auth.routes';
// router.use('/auth', authRoutes);

// ─── Phase 3: User account ─────────────────────────────────────── (stub) ────
// import userRoutes from './user.routes';
// router.use('/users', userRoutes);

// ─── Phase 4: Cart & Wishlist ──────────────────────────────────── (stub) ────
// import cartRoutes     from './cart.routes';
// import wishlistRoutes from './wishlist.routes';
// router.use('/cart',     cartRoutes);
// router.use('/wishlist', wishlistRoutes);

// ─── Phase 5: Orders & Payments ────────────────────────────────── (stub) ────
// import orderRoutes   from './order.routes';
// import paymentRoutes from './payment.routes';
// router.use('/orders',   orderRoutes);
// router.use('/payments', paymentRoutes);

// ─── Phase 6: Admin ───────────────────────────────────────────── (stub) ─────
// import adminRoutes from './admin.routes';
// router.use('/admin', adminRoutes);

export default router;
