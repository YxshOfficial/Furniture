import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Heart, Menu, X } from 'lucide-react';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { cn } from '@/utils/format';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop All' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function Badge({ count }) {
  if (!count) return null;
  return (
    <motion.span
      key={count}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-clay px-1 text-[10px] font-bold text-sand-50"
    >
      {count}
    </motion.span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while mobile menu open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => (document.body.style.overflow = '');
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    cn(
      'relative text-sm font-medium transition-colors hover:text-clay',
      isActive ? 'text-clay' : 'text-charcoal dark:text-sand-100'
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'glass shadow-glass' : 'bg-transparent'
      )}
    >
      <nav className="container-px flex h-20 items-center gap-4 py-4">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-clay font-serif text-lg font-bold text-sand-50">
            A
          </span>
          <span className="font-serif text-xl font-bold text-charcoal dark:text-sand-100">
            Artisan<span className="text-clay">Home</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="ml-6 hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass} end={l.to === '/'}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Search (desktop) */}
        <div className="ml-auto hidden w-64 xl:block">
          <SearchBar />
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          <ThemeToggle />
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-sand-200 text-charcoal transition hover:border-clay hover:text-clay dark:border-charcoal-600 dark:text-sand-100"
          >
            <Heart size={18} />
            <Badge count={wishCount} />
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-sand-200 text-charcoal transition hover:border-clay hover:text-clay dark:border-charcoal-600 dark:text-sand-100"
          >
            <ShoppingBag size={18} />
            <Badge count={cartCount} />
          </Link>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-sand-200 text-charcoal lg:hidden dark:border-charcoal-600 dark:text-sand-100"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden glass lg:hidden"
          >
            <div className="container-px flex flex-col gap-1 py-4">
              <div className="mb-3">
                <SearchBar onNavigate={() => setMenuOpen(false)} />
              </div>
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-base font-medium transition',
                      isActive
                        ? 'bg-clay/10 text-clay'
                        : 'text-charcoal hover:bg-sand-100 dark:text-sand-100 dark:hover:bg-charcoal-700'
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
