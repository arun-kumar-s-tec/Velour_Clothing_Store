import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore, useWishlistStore, useUIStore } from '../../store';
import { formatPrice } from '../../utils';
import { StarRating } from '../ui/StarRating';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCartStore();
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const { showToast } = useUIStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const size = selectedSize || product.availableSizes[0];
    addItem(product, size, product.colors[0].name);
    showToast(`${product.name} added to bag`);
  };

  // Rotate images while hovered
  useEffect(() => {
    if (!isHovered) return;
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % product.images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isHovered, product.images.length]);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
    showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', wishlisted ? 'info' : 'success');
  };

  return (
    <div className={`group product-card relative ${className}`}>
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-[3/4] bg-velour-sand mb-3" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => { setIsHovered(false); setImgIndex(0); }}>
          <img
            src={product.images[imgIndex]?.url}
            alt={product.images[imgIndex]?.alt}
            className="product-card-img"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
            {product.isNew && <span className="badge-new">New</span>}
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="badge-discount">-{product.discount}%</span>
            )}
            {product.isBestSeller && !product.isNew && (
              <span className="bg-velour-mocha text-white text-xs font-mono tracking-wider px-2 py-0.5">Bestseller</span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-velour-cream/90 backdrop-blur-sm transition-all duration-200 ${
              wishlisted ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart
              size={16}
              className={wishlisted ? 'fill-velour-rust text-velour-rust' : 'text-velour-ink'}
            />
          </button>

          {/* Quick Add */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            {/* Size Selector */}
            <div className="bg-velour-cream/95 backdrop-blur-sm px-3 pt-3 pb-1 flex flex-wrap gap-1.5 justify-center">
              {product.sizes.map(size => {
                const available = product.availableSizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={e => { e.preventDefault(); available && setSelectedSize(size); }}
                    className={`w-8 h-7 font-mono text-[10px] tracking-wider transition-all duration-150 ${
                      selectedSize === size
                        ? 'bg-velour-ink text-velour-cream'
                        : available
                          ? 'border border-velour-sand hover:border-velour-ink text-velour-ink'
                          : 'border border-velour-sand/50 text-velour-stone/50 line-through cursor-not-allowed'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full bg-velour-ink text-velour-cream py-2.5 font-body text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-velour-espresso transition-colors"
            >
              <ShoppingBag size={14} />
              Add to Bag
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-1">
          <p className="font-mono text-[10px] tracking-widest uppercase text-velour-stone">
            {product.subcategory}
          </p>
          <h3 className="font-body text-sm font-medium text-velour-ink leading-snug line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} size={11} />
            <span className="font-mono text-[10px] text-velour-stone">({product.reviewCount})</span>
          </div>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="price-tag">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="price-old text-sm">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          {/* Color dots */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1 pt-0.5">
              {product.colors.slice(0, 4).map(color => (
                <div
                  key={color.name}
                  className="w-3 h-3 rounded-full border border-velour-sand"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="font-mono text-[10px] text-velour-stone">+{product.colors.length - 4}</span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};
