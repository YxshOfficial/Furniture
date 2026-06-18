import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Send } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

const COLUMNS = [
  {
    heading: 'Shop',
    links: [
      { label: 'Sofas & Couches', to: '/products?cat=sofas' },
      { label: 'Beds & Mattresses', to: '/products?cat=beds' },
      { label: 'Dining & Kitchen', to: '/products?cat=dining' },
      { label: 'Office Furniture', to: '/products?cat=office' },
      { label: 'Storage', to: '/products?cat=storage' },
      { label: 'Outdoor', to: '/products?cat=outdoor' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Categories', to: '/categories' },
      { label: 'Wishlist', to: '/wishlist' },
    ],
  },
];

const SOCIALS = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Twitter, label: 'Twitter' },
];

export default function Footer() {
  const { toast } = useToast();

  const subscribe = (e) => {
    e.preventDefault();
    toast('Subscribed! Check your inbox for 10% off.');
    e.currentTarget.reset();
  };

  return (
    <footer className="mt-24 bg-charcoal text-sand-100">
      <div className="container-px py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-clay font-serif text-lg font-bold text-sand-50">
                A
              </span>
              <span className="font-serif text-xl font-bold text-sand-50">
                Artisan<span className="text-clay-400">Home</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-sand-100/60">
              Handcrafted modern furniture built to last a lifetime. Designed in our workshop,
              delivered to your door.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-charcoal-700 text-sand-100/70 transition hover:bg-clay hover:text-sand-50"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-sand-50">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-sand-100/60 transition hover:text-clay-400"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-sand-50">
              Stay Inspired
            </h4>
            <p className="mb-4 text-sm text-sand-100/60">
              Design tips, early sale access, and 10% off your first order.
            </p>
            <form onSubmit={subscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-full border border-charcoal-600 bg-charcoal-800 px-4 py-2.5 text-sm outline-none placeholder:text-sand-100/40 focus:border-clay"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-clay text-sand-50 transition hover:bg-clay-600"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-charcoal-600 pt-6 text-sm text-sand-100/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Artisan Home. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/about" className="transition hover:text-clay-400">About</Link>
            <Link to="/contact" className="transition hover:text-clay-400">Contact</Link>
            <Link to="/categories" className="transition hover:text-clay-400">Shop</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
