import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import ProductGrid from '@/components/ProductCard/ProductGrid';
import { PRODUCTS, CATEGORIES } from '@/data';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

const PRICE_BANDS = [
  { id: 'all', label: 'All Prices', test: () => true },
  { id: 'u500', label: 'Under $500', test: (p) => p.price < 500 },
  { id: '500-1000', label: '$500 – $1,000', test: (p) => p.price >= 500 && p.price <= 1000 },
  { id: '1000-2000', label: '$1,000 – $2,000', test: (p) => p.price > 1000 && p.price <= 2000 },
  { id: 'o2000', label: 'Over $2,000', test: (p) => p.price > 2000 },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const activeCat = params.get('cat') || 'all';
  const query = params.get('q') || '';

  const [sort, setSort] = useState('featured');
  const [price, setPrice] = useState('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const setCat = (cat) => {
    const next = new URLSearchParams(params);
    if (cat === 'all') next.delete('cat');
    else next.set('cat', cat);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    let list = [...PRODUCTS];

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }
    if (activeCat !== 'all') list = list.filter((p) => p.category === activeCat);

    const band = PRICE_BANDS.find((b) => b.id === price);
    if (band) list = list.filter(band.test);

    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'newest': list.sort((a, b) => Number(b.isNew) - Number(a.isNew)); break;
      default: list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }
    return list;
  }, [query, activeCat, price, sort]);

  const Filters = () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Category</h3>
        <ul className="space-y-1">
          {[{ id: 'all', name: 'All Furniture' }, ...CATEGORIES].map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setCat(c.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                  activeCat === c.id
                    ? 'bg-clay/10 font-semibold text-clay'
                    : 'text-charcoal/70 hover:bg-sand-100 dark:text-sand-100/70 dark:hover:bg-charcoal-700'
                }`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Price</h3>
        <ul className="space-y-1">
          {PRICE_BANDS.map((b) => (
            <li key={b.id}>
              <button
                onClick={() => setPrice(b.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                  price === b.id
                    ? 'bg-clay/10 font-semibold text-clay'
                    : 'text-charcoal/70 hover:bg-sand-100 dark:text-sand-100/70 dark:hover:bg-charcoal-700'
                }`}
              >
                {b.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <PageWrapper>
      <Seo title="Shop All Furniture" description="Browse the full Artisan Home collection — filter by category and price." />

      <div className="container-px py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold md:text-4xl">
            {query ? `Results for “${query}”` : activeCat === 'all' ? 'Shop All' : CATEGORIES.find((c) => c.id === activeCat)?.name}
          </h1>
          <p className="mt-2 text-charcoal/60 dark:text-sand-100/60">
            {results.length} {results.length === 1 ? 'product' : 'products'}
          </p>
        </header>

        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => setFiltersOpen(true)}
            className="btn btn-outline lg:hidden"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          <label className="ml-auto flex items-center gap-2 text-sm">
            <span className="text-charcoal/60 dark:text-sand-100/60">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-sand-200 bg-white px-4 py-2 text-sm outline-none focus:border-clay dark:border-charcoal-600 dark:bg-charcoal-800"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <Filters />
            </div>
          </aside>

          {/* Results */}
          <div>
            {results.length ? (
              <ProductGrid products={results} className="lg:grid-cols-2 xl:grid-cols-3" />
            ) : (
              <div className="card-surface flex flex-col items-center gap-3 py-24 text-center">
                <p className="text-lg font-semibold">No products found</p>
                <p className="text-sm text-charcoal/60 dark:text-sand-100/60">
                  Try a different category or price range.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85%] overflow-y-auto bg-sand-50 p-6 dark:bg-charcoal-800 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                  <X size={22} />
                </button>
              </div>
              <Filters />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
