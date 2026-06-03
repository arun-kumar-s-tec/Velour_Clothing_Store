import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { useCartStore, useWishlistStore, useUIStore } from '../../store';

const NAV_LINKS = [
  { label: 'Men', href: '/products?category=Men' },
  { label: 'Women', href: '/products?category=Women' },
  { label: 'Accessories', href: '/products?category=Accessories' },
  { label: 'New Arrivals', href: '/products?filter=new' },
  { label: 'Sale', href: '/products?filter=sale' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const { getItemCount } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();
  const navigate = useNavigate();
  const cartCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchActive(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-velour-ink text-velour-cream text-center py-2 px-4">
        <p className="font-mono text-xs tracking-widest uppercase">
          Free shipping on orders above ₹2,999 — Use code <span className="text-velour-gold font-medium">VELOUR10</span> for 10% off
        </p>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-velour-cream/95 backdrop-blur-md shadow-sm' : 'bg-velour-cream'
      }`}>
        <nav className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 -ml-2 text-velour-ink"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="nav-link"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Logo */}
            <Link
              to="/"
              className="absolute left-1/2 -translate-x-1/2 font-display text-2xl md:text-3xl font-light tracking-widest2 text-velour-ink hover:text-velour-mocha transition-colors duration-300"
            >
              VELOUR
            </Link>

            {/* Right Icons */}
            <div className="flex items-center gap-3 md:gap-4">
              {/* Search */}
              <button
                className="p-1.5 text-velour-ink/70 hover:text-velour-ink transition-colors"
                onClick={() => setIsSearchActive(!isSearchActive)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-1.5 text-velour-ink/70 hover:text-velour-ink transition-colors"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-velour-rust text-white text-[9px] font-mono w-4 h-4 flex items-center justify-center rounded-full">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-1.5 text-velour-ink/70 hover:text-velour-ink transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-velour-ink text-velour-cream text-[9px] font-mono w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Profile */}
              <Link
                to="/profile"
                className="hidden md:block p-1.5 text-velour-ink/70 hover:text-velour-ink transition-colors"
                aria-label="Profile"
              >
                <User size={20} />
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchActive && (
            <div className="border-t border-velour-sand py-4 animate-slide-up">
              <form onSubmit={handleSearch} className="flex items-center gap-3 max-w-lg mx-auto">
                <Search size={18} className="text-velour-stone shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for linen shirts, merino wool, blazers..."
                  className="flex-1 bg-transparent font-body text-sm text-velour-ink placeholder-velour-stone outline-none"
                  autoFocus
                />
                <button type="button" onClick={() => setIsSearchActive(false)}>
                  <X size={16} className="text-velour-stone hover:text-velour-ink transition-colors" />
                </button>
              </form>
            </div>
          )}
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-velour-sand bg-velour-cream animate-slide-up">
            <div className="px-4 py-6 flex flex-col gap-5">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="font-body text-base tracking-wider uppercase text-velour-ink"
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-velour-sand pt-4">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 font-body text-sm text-velour-mocha"
                  onClick={closeMobileMenu}
                >
                  <User size={16} /> My Account
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
