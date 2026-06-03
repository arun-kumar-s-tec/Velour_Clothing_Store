import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Grid3X3, Grid2X2 } from 'lucide-react';
import { products } from '../data/products';
import { Product, FilterState } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';

const DEFAULT_FILTERS: FilterState = {
  categories: [],
  brands: [],
  sizes: [],
  minPrice: 0,
  maxPrice: 20000,
  minRating: 0,
  availability: 'all',
  sortBy: 'relevance',
};

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40', '42', '44'];
const CATEGORIES = ['Men', 'Women', 'Accessories'];
const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'discount', label: 'Biggest Discount' },
];

const AccordionSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-velour-sand py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full font-mono text-xs tracking-widest uppercase text-velour-ink mb-0"
      >
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
};

export const ProductListingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [grid, setGrid] = useState<2 | 3>(3);

  const searchQuery = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category') || '';
  const filterParam = searchParams.get('filter') || '';

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [searchParams.toString()]);

  // Sync URL params to filters
  useEffect(() => {
    if (categoryParam) {
      setFilters(f => ({ ...f, categories: [categoryParam] }));
    } else {
      setFilters(DEFAULT_FILTERS);
    }
  }, [categoryParam]);

  const filtered = useMemo(() => {
    let result: Product[] = [...products];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Filter param
    if (filterParam === 'new') result = result.filter(p => p.isNew);
    if (filterParam === 'trending') result = result.filter(p => p.isTrending);
    if (filterParam === 'bestsellers') result = result.filter(p => p.isBestSeller);
    if (filterParam === 'sale') result = result.filter(p => p.discount);

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }

    // Size filter
    if (filters.sizes.length > 0) {
      result = result.filter(p =>
        filters.sizes.some(s => p.availableSizes.includes(s))
      );
    }

    // Price filter
    result = result.filter(p =>
      p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    // Rating filter
    if (filters.minRating > 0) {
      result = result.filter(p => p.rating >= filters.minRating);
    }

    // Availability
    if (filters.availability === 'inStock') {
      result = result.filter(p => p.stock > 0);
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'discount': result.sort((a, b) => (b.discount || 0) - (a.discount || 0)); break;
    }

    return result;
  }, [filters, searchQuery, filterParam]);

  const toggleCategory = (cat: string) => {
    setFilters(f => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter(c => c !== cat)
        : [...f.categories, cat],
    }));
  };

  const toggleSize = (size: string) => {
    setFilters(f => ({
      ...f,
      sizes: f.sizes.includes(size)
        ? f.sizes.filter(s => s !== size)
        : [...f.sizes, size],
    }));
  };

  const resetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS, categories: categoryParam ? [categoryParam] : [] });
  };

  const pageTitle = searchQuery
    ? `Results for "${searchQuery}"`
    : filterParam === 'new' ? 'New Arrivals'
    : filterParam === 'trending' ? 'Trending'
    : filterParam === 'bestsellers' ? 'Best Sellers'
    : filterParam === 'sale' ? 'Sale'
    : categoryParam || 'All Products';

  const FilterPanel = () => (
    <div className="space-y-0">
      <AccordionSection title="Category">
        <div className="space-y-2.5">
          {CATEGORIES.map(cat => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-3.5 h-3.5 accent-velour-ink"
              />
              <span className="font-body text-sm text-velour-ink group-hover:text-velour-mocha transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </AccordionSection>

      <AccordionSection title="Price Range">
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={20000}
            step={500}
            value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: Number(e.target.value) }))}
            className="w-full accent-velour-ink"
          />
          <div className="flex justify-between font-mono text-xs text-velour-stone">
            <span>₹0</span>
            <span>₹{filters.maxPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </AccordionSection>

      <AccordionSection title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`min-w-[40px] h-8 px-2 font-mono text-xs border transition-all ${
                filters.sizes.includes(size)
                  ? 'bg-velour-ink text-velour-cream border-velour-ink'
                  : 'border-velour-sand text-velour-ink hover:border-velour-ink'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </AccordionSection>

      <AccordionSection title="Rating">
        <div className="space-y-2">
          {[4, 3, 0].map(rating => (
            <label key={rating} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === rating}
                onChange={() => setFilters(f => ({ ...f, minRating: rating }))}
                className="accent-velour-ink"
              />
              <span className="font-body text-sm text-velour-ink">
                {rating === 0 ? 'All Ratings' : `${rating}★ & Above`}
              </span>
            </label>
          ))}
        </div>
      </AccordionSection>

      <AccordionSection title="Availability">
        <div className="space-y-2">
          {[
            { value: 'all', label: 'All Products' },
            { value: 'inStock', label: 'In Stock Only' },
          ].map(opt => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="availability"
                checked={filters.availability === opt.value}
                onChange={() => setFilters(f => ({ ...f, availability: opt.value as FilterState['availability'] }))}
                className="accent-velour-ink"
              />
              <span className="font-body text-sm text-velour-ink">{opt.label}</span>
            </label>
          ))}
        </div>
      </AccordionSection>
    </div>
  );

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="section-label mb-2">Collection</p>
        <h1 className="section-title">{pageTitle}</h1>
        <p className="font-body text-sm text-velour-stone mt-1">{filtered.length} items</p>
      </div>

      <div className="flex gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden md:block w-56 shrink-0">
          <div className="sticky top-28">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-mono text-xs tracking-widest uppercase text-velour-ink">Filters</h2>
              <button onClick={resetFilters} className="font-mono text-[10px] tracking-wider text-velour-mocha hover:text-velour-rust transition-colors uppercase">
                Clear All
              </button>
            </div>
            <FilterPanel />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-velour-sand">
            {/* Mobile Filter */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="md:hidden flex items-center gap-2 font-body text-sm text-velour-ink"
            >
              <SlidersHorizontal size={16} />
              Filters
              {(filters.categories.length + filters.sizes.length + (filters.minRating > 0 ? 1 : 0)) > 0 && (
                <span className="bg-velour-ink text-velour-cream text-[10px] font-mono w-4 h-4 flex items-center justify-center rounded-full">
                  {filters.categories.length + filters.sizes.length + (filters.minRating > 0 ? 1 : 0)}
                </span>
              )}
            </button>

            {/* Grid Toggle */}
            <div className="flex items-center gap-2">
              <button onClick={() => setGrid(3)} className={`p-1 ${grid === 3 ? 'text-velour-ink' : 'text-velour-stone'}`}>
                <Grid3X3 size={18} />
              </button>
              <button onClick={() => setGrid(2)} className={`p-1 ${grid === 2 ? 'text-velour-ink' : 'text-velour-stone'}`}>
                <Grid2X2 size={18} />
              </button>
            </div>

            {/* Sort */}
            <select
              value={filters.sortBy}
              onChange={e => setFilters(f => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))}
              className="font-body text-sm text-velour-ink bg-transparent border border-velour-sand px-3 py-2 focus:outline-none focus:border-velour-mocha"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Active filter chips */}
          {(filters.categories.length > 0 || filters.sizes.length > 0) && (
            <div className="flex flex-wrap gap-2 mb-6">
              {filters.categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className="flex items-center gap-1.5 font-mono text-xs tracking-wider border border-velour-stone px-3 py-1.5 text-velour-mocha hover:border-velour-rust hover:text-velour-rust transition-colors"
                >
                  {cat} <X size={10} />
                </button>
              ))}
              {filters.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className="flex items-center gap-1.5 font-mono text-xs tracking-wider border border-velour-stone px-3 py-1.5 text-velour-mocha hover:border-velour-rust hover:text-velour-rust transition-colors"
                >
                  Size: {size} <X size={10} />
                </button>
              ))}
            </div>
          )}

          {/* Product Grid */}
          {loading ? (
            <div className={`grid grid-cols-2 ${grid === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-x-4 gap-y-10`}>
              {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display text-4xl font-light text-velour-stone mb-4">No results found</p>
              <p className="font-body text-sm text-velour-stone mb-6">Try adjusting your filters or search terms.</p>
              <button onClick={resetFilters} className="btn-secondary">Clear Filters</button>
            </div>
          ) : (
            <div className={`grid grid-cols-2 ${grid === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-x-4 gap-y-10`}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-velour-ink/40" onClick={() => setIsFilterOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-velour-cream rounded-t-2xl max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-velour-cream px-4 py-4 border-b border-velour-sand flex items-center justify-between">
              <h2 className="font-mono text-xs tracking-widest uppercase">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)}><X size={20} /></button>
            </div>
            <div className="px-4 pb-6">
              <FilterPanel />
            </div>
            <div className="sticky bottom-0 bg-velour-cream p-4 border-t border-velour-sand flex gap-3">
              <button onClick={resetFilters} className="btn-secondary flex-1">Reset</button>
              <button onClick={() => setIsFilterOpen(false)} className="btn-primary flex-1">
                Show {filtered.length} Items
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
