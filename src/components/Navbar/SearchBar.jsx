import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { searchProducts } from '@/data/selectors';
import { useDebounce } from '@/hooks/useDebounce';
import { formatPrice } from '@/utils/format';

export default function SearchBar({ onNavigate }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(query, 200);
  const results = debounced ? searchProducts(debounced).slice(0, 5) : [];
  const wrapRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/products?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      <form onSubmit={submit} className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 dark:text-sand-100/40"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search furniture..."
          aria-label="Search furniture"
          className="w-full rounded-full border border-sand-200 bg-white/70 py-2.5 pl-11 pr-10 text-sm outline-none transition focus:border-clay dark:border-charcoal-600 dark:bg-charcoal-800/70 dark:text-sand-100"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-clay dark:text-sand-100/40"
          >
            <X size={16} />
          </button>
        )}
      </form>

      <AnimatePresence>
        {open && debounced && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-2xl glass p-2"
          >
            {results.length === 0 ? (
              <p className="px-4 py-3 text-sm text-charcoal/60 dark:text-sand-100/60">
                No results for “{debounced}”.
              </p>
            ) : (
              results.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  onClick={() => {
                    setOpen(false);
                    setQuery('');
                    onNavigate?.();
                  }}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-clay/10"
                >
                  <img src={p.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-charcoal/50 dark:text-sand-100/50">
                      {p.categoryLabel}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-clay">{formatPrice(p.price)}</span>
                </Link>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
