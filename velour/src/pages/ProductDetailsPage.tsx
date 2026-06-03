import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, ChevronRight, ChevronDown, ChevronUp, RotateCcw, Shield, Truck } from 'lucide-react';
import { getProductById, getSimilarProducts } from '../data/products';
import { useCartStore, useWishlistStore, useUIStore } from '../store';
import { formatPrice, formatDate } from '../utils';
import { StarRating } from '../components/ui/StarRating';
import { ProductCard } from '../components/product/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState<string | null>('description');

  const { addItem } = useCartStore();
  const { isWishlisted, toggleWishlist } = useWishlistStore();
  const { showToast } = useUIStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(0);
    setSelectedSize('');
    setSizeError(false);
    if (product) setSelectedColor(product.colors[0].name);
  }, [id, product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="font-display text-4xl font-light text-velour-stone">Product not found</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  const similar = getSimilarProducts(product, 4);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    addItem(product, selectedSize, selectedColor);
    showToast(`${product.name} added to bag`);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    showToast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', wishlisted ? 'info' : 'success');
  };

  const AccordionItem: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
    <div className="border-t border-velour-sand">
      <button
        className="flex items-center justify-between w-full py-4 font-body text-sm font-medium text-velour-ink"
        onClick={() => setAccordionOpen(accordionOpen === id ? null : id)}
      >
        {title}
        {accordionOpen === id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {accordionOpen === id && (
        <div className="pb-4 font-body text-sm text-velour-mocha leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 pt-6">
        <nav className="flex items-center gap-1.5 font-mono text-xs text-velour-stone">
          <Link to="/" className="hover:text-velour-ink">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-velour-ink">Products</Link>
          <ChevronRight size={12} />
          <Link to={`/products?category=${product.category}`} className="hover:text-velour-ink">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-velour-ink">{product.name}</span>
        </nav>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

        {/* ─── Images ─────────────────────────────────────────────────── */}
        <div className="space-y-3">
          {/* Main Image — fade transition when activeImage changes */}
          <div className="aspect-[4/5] overflow-hidden bg-velour-sand relative">
            <img
              key={activeImage}
              src={product.images[activeImage]?.url}
              alt={product.images[activeImage]?.alt}
              className="w-full h-full object-cover"
              style={{ animation: 'imgFadeIn 0.4s ease-out' }}
            />
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square w-24 overflow-hidden bg-velour-sand flex-shrink-0 transition-all duration-200 ${
                    activeImage === i
                      ? 'ring-2 ring-velour-ink ring-offset-1'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ─── Product Info ────────────────────────────────────────────── */}
        <div className="lg:pt-4">
          {/* Brand + Badges */}
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs tracking-widest uppercase text-velour-mocha">{product.brand}</span>
            {product.isNew && <span className="badge-new">New</span>}
            {product.isBestSeller && <span className="bg-velour-mocha text-white text-xs font-mono tracking-wider px-2 py-0.5">Bestseller</span>}
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-light text-velour-ink mb-3 leading-snug">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating} size={14} />
            <span className="font-body text-sm text-velour-stone">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-3xl font-light text-velour-ink">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="price-old text-lg">{formatPrice(product.originalPrice)}</span>
                <span className="badge-discount">{product.discount}% off</span>
              </>
            )}
          </div>

          {/* Color Selector */}
          <div className="mb-5">
            <p className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-3">
              Colour: <span className="text-velour-ink">{selectedColor}</span>
            </p>
            <div className="flex items-center gap-2">
              {product.colors.map(color => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  title={color.name}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColor === color.name ? 'border-velour-ink scale-110' : 'border-velour-sand hover:border-velour-stone'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="font-mono text-xs tracking-widest uppercase text-velour-stone">
                Size {selectedSize && <span className="text-velour-ink">: {selectedSize}</span>}
              </p>
              <button className="font-mono text-xs tracking-wider text-velour-mocha hover:text-velour-ink underline transition-colors">
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => {
                const available = product.availableSizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() => {
                      if (available) {
                        setSelectedSize(size);
                        setSizeError(false);
                      }
                    }}
                    className={`h-11 min-w-[44px] px-3 font-mono text-sm border transition-all duration-150 ${
                      !available
                        ? 'border-velour-sand/50 text-velour-stone/40 line-through cursor-not-allowed relative'
                        : selectedSize === size
                          ? 'bg-velour-ink text-velour-cream border-velour-ink'
                          : 'border-velour-sand text-velour-ink hover:border-velour-ink'
                    }`}
                    disabled={!available}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {sizeError && (
              <p className="font-body text-xs text-velour-rust mt-2">Please select a size to continue</p>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn-primary flex items-center justify-center gap-2 py-4"
            >
              <ShoppingBag size={18} />
              Add to Bag
            </button>
            <button
              onClick={handleWishlist}
              className={`w-14 h-14 flex items-center justify-center border transition-all ${
                wishlisted
                  ? 'bg-velour-rust border-velour-rust text-white'
                  : 'border-velour-sand text-velour-ink hover:border-velour-ink'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart size={18} className={wishlisted ? 'fill-white' : ''} />
            </button>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-3 gap-3 mb-6 pb-6 border-b border-velour-sand">
            {[
              { icon: <Truck size={16} />, label: 'Free Shipping', sub: 'on ₹2,999+' },
              { icon: <RotateCcw size={16} />, label: 'Easy Returns', sub: '15 days' },
              { icon: <Shield size={16} />, label: 'Authentic', sub: '100% genuine' },
            ].map(item => (
              <div key={item.label} className="text-center">
                <div className="flex justify-center text-velour-mocha mb-1">{item.icon}</div>
                <p className="font-body text-xs font-medium text-velour-ink">{item.label}</p>
                <p className="font-mono text-[10px] text-velour-stone">{item.sub}</p>
              </div>
            ))}
          </div>

          {/* Accordion */}
          <AccordionItem id="description" title="Description & Fit">
            <p className="mb-3">{product.description}</p>
            <p className="text-velour-stone"><strong className="text-velour-ink">Fit:</strong> {product.fit}</p>
          </AccordionItem>

          <AccordionItem id="material" title="Material & Composition">
            <p>{product.material}</p>
          </AccordionItem>

          <AccordionItem id="care" title="Care Instructions">
            <ul className="space-y-1">
              {product.care.map((c, i) => <li key={i}>— {c}</li>)}
            </ul>
          </AccordionItem>
        </div>
      </div>

      {/* ─── Reviews ──────────────────────────────────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-4 md:px-8 py-12 border-t border-velour-sand">
        <div className="mb-8">
          <p className="section-label mb-2">What People Are Saying</p>
          <div className="flex items-baseline gap-4">
            <h2 className="font-display text-3xl font-light">Customer Reviews</h2>
            <div className="flex items-center gap-2">
              <StarRating rating={product.rating} size={14} />
              <span className="font-body text-sm text-velour-stone">{product.rating} out of 5 ({product.reviewCount})</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {product.reviews.map(review => (
            <div key={review.id} className="bg-velour-sand/40 p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <StarRating rating={review.rating} size={12} />
                    {review.verified && (
                      <span className="font-mono text-[10px] text-velour-sage bg-velour-sage/10 px-1.5 py-0.5 tracking-wider">Verified</span>
                    )}
                  </div>
                  <h3 className="font-body text-sm font-medium text-velour-ink">{review.title}</h3>
                </div>
              </div>
              <p className="font-body text-sm text-velour-mocha leading-relaxed mb-3">{review.body}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-body text-xs font-medium text-velour-ink">{review.author}</span>
                  {review.size && (
                    <span className="font-mono text-[10px] text-velour-stone border border-velour-sand px-1.5 py-0.5">Size: {review.size}</span>
                  )}
                </div>
                <span className="font-mono text-[10px] text-velour-stone">{formatDate(review.date)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Similar Products ─────────────────────────────────────────── */}
      {similar.length > 0 && (
        <section className="max-w-screen-xl mx-auto px-4 md:px-8 pb-16">
          <div className="border-t border-velour-sand pt-12 mb-8">
            <p className="section-label mb-2">Complete The Look</p>
            <h2 className="section-title">You May Also Like</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
            {similar.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};
