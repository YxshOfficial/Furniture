import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import ProductGrid from '@/components/ProductCard/ProductGrid';
import { useWishlist } from '@/context/WishlistContext';
import { PRODUCTS } from '@/data';

export default function Wishlist() {
  const { ids, clear } = useWishlist();
  const items = PRODUCTS.filter((p) => ids.includes(p.id));

  return (
    <PageWrapper>
      <Seo title="Wishlist" description="Your saved Artisan Home pieces." />
      <section className="container-px py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold md:text-4xl">Your Wishlist</h1>
            <p className="mt-2 text-charcoal/60 dark:text-sand-100/60">
              {items.length} saved {items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          {items.length > 0 && (
            <button onClick={clear} className="text-sm font-medium text-clay hover:underline">
              Clear all
            </button>
          )}
        </div>

        {items.length ? (
          <ProductGrid products={items} />
        ) : (
          <div className="card-surface flex flex-col items-center gap-4 py-24 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-clay/10 text-clay">
              <Heart size={28} />
            </span>
            <p className="text-lg font-semibold">Your wishlist is empty</p>
            <p className="max-w-sm text-sm text-charcoal/60 dark:text-sand-100/60">
              Tap the heart on any product to save it here for later.
            </p>
            <Link to="/products" className="btn btn-primary mt-2">Discover Furniture</Link>
          </div>
        )}
      </section>
    </PageWrapper>
  );
}
