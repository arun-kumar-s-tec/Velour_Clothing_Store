import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { products, newArrivals, bestSellers, trending } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Marquee } from '../components/home/Marquee';

const marqueeItems = [
  'New Season Essentials',
  'Premium Merino Wool',
  'Sustainable Fashion',
  'Belgian Linen',
  'Italian Craftsmanship',
  'Limited Edition Pieces',
  'Considered Wardrobe',
  'Free Shipping on ₹2,999+',
];

const CATEGORIES = [
  {
    label: 'Men',
    sub: 'Shirts, Blazers, Trousers & More',
    href: '/products?category=Men',
    img: 'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=800&q=80',
  },
  {
    label: 'Women',
    sub: 'Dresses, Tops, Skirts & More',
    href: '/products?category=Women',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80',
  },
  {
    label: 'Accessories',
    sub: 'Scarves, Bags & Essentials',
    href: '/products?category=Accessories',
    img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
  },
];

const ProductRow: React.FC<{ title: string; label: string; items: typeof products; viewAllHref: string }> = ({
  title, label, items, viewAllHref,
}) => (
  <section className="max-w-screen-xl mx-auto px-4 md:px-8 py-16">
    <div className="flex items-end justify-between mb-8">
      <div>
        <p className="section-label mb-2">{label}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      <Link to={viewAllHref} className="btn-ghost hidden md:flex items-center gap-1.5 text-sm">
        View All <ChevronRight size={14} />
      </Link>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
      {items.slice(0, 4).map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
    <div className="mt-8 text-center md:hidden">
      <Link to={viewAllHref} className="btn-secondary inline-flex items-center gap-2">
        View All <ChevronRight size={14} />
      </Link>
    </div>
  </section>
);

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div>
      {/* ─── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[560px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/hero-elegant.png"
            alt="VELOUR Hero"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 20%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-velour-ink/55 via-velour-ink/25 to-transparent" />
        </div>

        <div className="relative h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 max-w-screen-xl mx-auto">
          <p className="section-label text-velour-cream/80 mb-4">New Collection — Winter 2024</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light text-velour-cream leading-[0.92] mb-6 max-w-2xl">
            Dress with
            <br />
            <em>intention.</em>
          </h1>
          <p className="font-body text-velour-cream/80 text-base md:text-lg max-w-md mb-8 leading-relaxed">
            Considered essentials in premium fabrics. Built to last, styled to transcend seasons.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/products')}
              className="btn-primary bg-velour-cream text-velour-ink hover:bg-velour-sand inline-flex items-center gap-2"
            >
              Shop the Collection <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate('/products?filter=new')}
              className="border border-velour-cream/60 text-velour-cream px-6 py-3 text-sm tracking-widest uppercase font-body font-medium transition-all duration-300 hover:bg-velour-cream/10"
            >
              New Arrivals
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-widest uppercase text-velour-cream/60 rotate-90 mb-4">Scroll</span>
          <div className="w-px h-16 bg-gradient-to-b from-velour-cream/60 to-transparent" />
        </div>
      </section>

      {/* ─── Marquee ──────────────────────────────────────────────────── */}
      <Marquee items={marqueeItems} className="my-0" />

      {/* ─── New Arrivals ─────────────────────────────────────────────── */}
      <ProductRow
        label="Just In"
        title="New Arrivals"
        items={newArrivals}
        viewAllHref="/products?filter=new"
      />

      {/* ─── Featured Categories ───────────────────────────────────────── */}
      <section className="bg-velour-sand py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="mb-10">
            <p className="section-label mb-2">Explore</p>
            <h2 className="section-title">Shop by Category</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.label}
                to={cat.href}
                className="group relative overflow-hidden block"
                style={{ height: 'clamp(280px, 40vw, 480px)' }}
              >
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-velour-ink/70 via-velour-ink/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-mono text-[10px] tracking-widest uppercase text-velour-cream/70 mb-1">{cat.sub}</p>
                  <h3 className="font-display text-3xl font-light text-velour-cream mb-3">{cat.label}</h3>
                  <span className="inline-flex items-center gap-1.5 font-body text-xs tracking-widest uppercase text-velour-cream border-b border-velour-cream/60 pb-0.5">
                    Shop Now <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Trending ─────────────────────────────────────────────────── */}
      <ProductRow
        label="What's Hot"
        title="Trending Now"
        items={trending}
        viewAllHref="/products?filter=trending"
      />

      {/* ─── Offer Banner ─────────────────────────────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-4 md:px-8 py-4 pb-16">
        <div className="relative overflow-hidden bg-velour-espresso text-velour-cream p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-velour-mocha/20 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-16 w-32 h-32 bg-velour-gold/10 rounded-full translate-y-1/2 pointer-events-none" />

          <div className="relative text-center md:text-left">
            <p className="font-mono text-xs tracking-widest uppercase text-velour-gold mb-3">Limited Time</p>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-3">
              Up to <span className="text-velour-gold italic">30% off</span><br />
              on Winter Essentials
            </h2>
            <p className="font-body text-velour-stone text-sm">Use code <span className="font-mono text-velour-gold tracking-wider">STYLE20</span> for an extra 20% off.</p>
          </div>
          <button
            onClick={() => navigate('/products?filter=sale')}
            className="relative shrink-0 bg-velour-gold text-velour-ink px-8 py-4 font-body text-sm tracking-widest uppercase font-medium hover:bg-velour-cream transition-colors"
          >
            Shop Sale
          </button>
        </div>
      </section>

      {/* ─── Best Sellers ─────────────────────────────────────────────── */}
      <ProductRow
        label="Community Picks"
        title="Best Sellers"
        items={bestSellers}
        viewAllHref="/products?filter=bestsellers"
      />

      {/* ─── Marquee 2 ────────────────────────────────────────────────── */}
      <Marquee items={marqueeItems.slice().reverse()} reverse className="my-0" />

      {/* ─── Newsletter ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <p className="section-label mb-4">The Inner Circle</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-velour-ink mb-4 leading-tight">
            Curated Style,<br />
            <em>Delivered Weekly.</em>
          </h2>
          <p className="font-body text-velour-mocha text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Early access to new collections, member-only offers, and wardrobe inspiration from our stylists. No spam. Ever.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-velour-sand px-6 py-4 text-velour-ink">
              <span className="font-mono text-sm tracking-wider">✓ You're in. Welcome to the circle.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
              </button>
            </form>
          )}

          <p className="font-mono text-xs text-velour-stone mt-4 tracking-wide">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
};
