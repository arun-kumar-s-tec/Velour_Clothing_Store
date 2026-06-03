import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ChevronRight, ShoppingBag, Lock } from 'lucide-react';
import { useCartStore } from '../store';
import { formatPrice } from '../utils';

export const CartPage: React.FC = () => {
  const {
    items, removeItem, updateQuantity,
    getSubtotal, getTotal, getItemCount,
    appliedCoupon, couponDiscount, applyCoupon, removeCoupon,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponSuccess(`Code applied! You save ${couponDiscount || 10}%.`);
    } else {
      setCouponError('Invalid or expired coupon code.');
    }
  };

  const subtotal = getSubtotal();
  const total = getTotal();
  const savings = subtotal - total;
  const shipping = subtotal >= 2999 ? 0 : 149;
  const finalTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-velour-sand">
          <ShoppingBag size={64} strokeWidth={1} />
        </div>
        <div className="text-center">
          <h2 className="font-display text-3xl font-light text-velour-ink mb-2">Your bag is empty</h2>
          <p className="font-body text-sm text-velour-stone mb-6">Add items from your wishlist or browse the collection.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/products" className="btn-primary">Shop Now</Link>
          <Link to="/wishlist" className="btn-secondary">View Wishlist</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-10">
      {/* Page Header */}
      <div className="mb-10 border-b border-velour-sand pb-6">
        <p className="section-label mb-1">Your</p>
        <h1 className="font-display text-4xl md:text-5xl font-light text-velour-ink">Shopping Bag</h1>
        <p className="font-body text-sm text-velour-stone mt-2">{getItemCount()} item{getItemCount() !== 1 ? 's' : ''} in your bag</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
        {/* ─── Cart Items ─────────────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-0 divide-y divide-velour-sand">
          {items.map(item => (
            <div key={`${item.productId}-${item.size}`} className="flex gap-4 md:gap-6 py-6">
              {/* Image */}
              <Link to={`/product/${item.productId}`} className="shrink-0">
                <div className="w-24 md:w-28 aspect-[3/4] overflow-hidden bg-velour-sand">
                  <img
                    src={item.product.images[0]?.url}
                    alt={item.product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p className="font-mono text-[10px] tracking-widest uppercase text-velour-stone mb-0.5">
                        {item.product.brand} · {item.product.subcategory}
                      </p>
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-body text-sm md:text-base font-medium text-velour-ink hover:text-velour-mocha transition-colors"
                      >
                        {item.product.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size)}
                      className="text-velour-stone hover:text-velour-rust transition-colors shrink-0 mt-0.5 p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-mono text-[10px] tracking-widest uppercase border border-velour-sand/80 px-2 py-1 text-velour-stone">
                      Size {item.size}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest uppercase border border-velour-sand/80 px-2 py-1 text-velour-stone">
                      {item.color}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  {/* Quantity stepper */}
                  <div className="flex items-center border border-velour-sand">
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-velour-ink hover:bg-velour-sand transition-colors"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="w-9 text-center font-mono text-sm text-velour-ink">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-velour-ink hover:bg-velour-sand transition-colors"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <p className="font-display text-lg font-light text-velour-ink">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="font-mono text-[10px] text-velour-stone">
                        {formatPrice(item.product.price)} each
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Coupon */}
          <div className="pt-6">
            <p className="font-body text-sm font-medium text-velour-ink mb-3 flex items-center gap-2">
              <Tag size={14} className="text-velour-mocha" />
              Apply Promo Code
            </p>
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-velour-sage/10 border border-velour-sage/30 px-4 py-3">
                <div>
                  <p className="font-mono text-sm text-velour-sage font-medium tracking-wider">{appliedCoupon}</p>
                  <p className="font-body text-xs text-velour-sage/80 mt-0.5">
                    {couponDiscount}% discount applied — saving {formatPrice(savings)}
                  </p>
                </div>
                <button onClick={removeCoupon} className="font-body text-xs text-velour-rust hover:underline">Remove</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={e => { setCouponInput(e.target.value.toUpperCase()); setCouponError(''); }}
                  placeholder="Enter promo code"
                  className="input-field flex-1 font-mono tracking-widest text-sm"
                  onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                />
                <button onClick={handleApplyCoupon} className="btn-secondary px-5 shrink-0 text-xs">Apply</button>
              </div>
            )}
            {couponError && <p className="font-body text-xs text-velour-rust mt-2">{couponError}</p>}
            {couponSuccess && <p className="font-body text-xs text-velour-sage mt-2">{couponSuccess}</p>}
            {!appliedCoupon && (
              <p className="font-mono text-[10px] text-velour-stone/80 mt-2 tracking-wider">
                Try: <span className="text-velour-mocha">VELOUR10</span> · <span className="text-velour-mocha">FIRST15</span> · <span className="text-velour-mocha">STYLE20</span>
              </p>
            )}
          </div>
        </div>

        {/* ─── Order Summary ───────────────────────────────────────────── */}
        <div className="lg:col-span-1">
          <div className="bg-velour-espresso/5 border border-velour-sand p-6 md:p-8 sticky top-28">
            {/* Summary heading */}
            <h2 className="font-display text-2xl font-light text-velour-ink mb-6 pb-4 border-b border-velour-sand">
              Order Summary
            </h2>

            <div className="space-y-3.5 mb-5">
              <div className="flex justify-between">
                <span className="font-body text-sm text-velour-mocha">Subtotal ({getItemCount()} {getItemCount() === 1 ? 'item' : 'items'})</span>
                <span className="font-body text-sm font-medium text-velour-ink">{formatPrice(subtotal)}</span>
              </div>

              {appliedCoupon && savings > 0 && (
                <div className="flex justify-between">
                  <span className="font-body text-sm text-velour-sage">Discount ({couponDiscount}% off)</span>
                  <span className="font-body text-sm text-velour-sage font-medium">−{formatPrice(savings)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="font-body text-sm text-velour-mocha">Shipping</span>
                <span className={`font-body text-sm font-medium ${shipping === 0 ? 'text-velour-sage' : 'text-velour-ink'}`}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>

              {shipping > 0 && (
                <p className="font-mono text-[10px] text-velour-stone leading-relaxed">
                  Add {formatPrice(2999 - subtotal)} more for free shipping
                </p>
              )}
            </div>

            <div className="border-t border-velour-stone/20 pt-5 mb-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-mono text-[10px] tracking-widest uppercase text-velour-stone mb-1">Total Payable</p>
                  <p className="font-body text-sm text-velour-mocha">Incl. all taxes</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl font-light text-velour-ink">{formatPrice(finalTotal)}</p>
                </div>
              </div>
            </div>

            <button className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-sm tracking-widest">
              <Lock size={14} />
              Proceed to Checkout
            </button>

            {/* Payment methods */}
            <div className="mt-5 pt-4 border-t border-velour-sand/60">
              <p className="font-mono text-[10px] text-velour-stone tracking-widest uppercase text-center mb-3">Secure Payment via</p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                {[
                  { label: 'Visa', bg: '#1a1f71', color: '#fff' },
                  { label: 'Mastercard', bg: '#eb001b', color: '#fff' },
                  { label: 'UPI', bg: '#097939', color: '#fff' },
                  { label: 'COD', bg: '#4A3728', color: '#F7F4EF' },
                ].map(m => (
                  <span
                    key={m.label}
                    className="font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-sm"
                    style={{ backgroundColor: m.bg, color: m.color }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
