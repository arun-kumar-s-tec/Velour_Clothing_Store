import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlistStore, useCartStore, useUIStore } from '../store';
import { formatPrice } from '../utils';
import { StarRating } from '../components/ui/StarRating';

export const WishlistPage: React.FC = () => {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();
  const { showToast } = useUIStore();

  const handleMoveToCart = (productId: string) => {
    const item = items.find(i => i.productId === productId);
    if (item) {
      addItem(item.product, item.product.availableSizes[0], item.product.colors[0].name);
      removeItem(productId);
      showToast(`${item.product.name} moved to bag`);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-velour-sand">
          <Heart size={64} strokeWidth={1} />
        </div>
        <div className="text-center">
          <h2 className="font-display text-3xl font-light text-velour-ink mb-2">Your wishlist is empty</h2>
          <p className="font-body text-sm text-velour-stone mb-6">
            Save pieces you love for later. They'll be right here when you're ready.
          </p>
        </div>
        <Link to="/products" className="btn-primary">Explore Collection</Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-10">
      <div className="mb-8">
        <p className="section-label mb-1">Saved</p>
        <h1 className="section-title">My Wishlist</h1>
        <p className="font-body text-sm text-velour-stone mt-1">{items.length} item{items.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
        {items.map(({ product, productId }) => (
          <div key={productId} className="group relative">
            <Link to={`/product/${productId}`} className="block">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-velour-sand mb-3">
                <img
                  src={product.images[0]?.url}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Remove */}
                <button
                  onClick={e => { e.preventDefault(); removeItem(productId); showToast('Removed from wishlist', 'info'); }}
                  className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-velour-cream/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-velour-rust hover:text-white"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={14} />
                </button>

                {/* Move to cart overlay */}
                <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button
                    onClick={e => { e.preventDefault(); handleMoveToCart(productId); }}
                    className="w-full bg-velour-ink text-velour-cream py-2.5 font-body text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-velour-espresso transition-colors"
                  >
                    <ShoppingBag size={14} />
                    Move to Bag
                  </button>
                </div>
              </div>

              {/* Info */}
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-velour-stone mb-0.5">{product.subcategory}</p>
                <h3 className="font-body text-sm font-medium text-velour-ink line-clamp-1">{product.name}</h3>
                <StarRating rating={product.rating} size={11} />
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-body text-sm font-medium text-velour-ink">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="font-body text-xs text-velour-stone line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
