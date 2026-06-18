import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Truck, RefreshCw, ShieldCheck, Check, Minus, Plus, ChevronRight } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import Rating from '@/components/Common/Rating';
import ProductGrid from '@/components/ProductCard/ProductGrid';
import SectionHeader from '@/components/Common/SectionHeader';
import NotFound from './NotFound';
import { getProductBySlug, getRelated } from '@/data/selectors';
import { PRODUCT_REVIEWS } from '@/data';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { formatPrice, getDiscountPercent, cn } from '@/utils/format';

export default function ProductDetails() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();
  const { toast } = useToast();

  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return <NotFound />;

  const wished = has(product.id);
  const discount = product.discount || getDiscountPercent(product.price, product.originalPrice);
  const related = getRelated(product);

  const add = () => {
    addToCart(product, { qty, color: product.colors[color]?.name });
    toast(`${qty} × ${product.name} added to cart`);
  };

  return (
    <PageWrapper>
      <Seo title={product.name} description={product.description.slice(0, 155)} />

      <div className="container-px py-10">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-1 text-sm text-charcoal/50 dark:text-sand-100/50">
          <Link to="/" className="hover:text-clay">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/products?cat=${product.category}`} className="hover:text-clay">
            {product.categoryLabel}
          </Link>
          <ChevronRight size={14} />
          <span className="text-charcoal dark:text-sand-100">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div
              key={activeImg}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square overflow-hidden rounded-3xl bg-sand-100 dark:bg-charcoal-700"
            >
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    'aspect-square overflow-hidden rounded-xl border-2 transition',
                    activeImg === i ? 'border-clay' : 'border-transparent opacity-70 hover:opacity-100'
                  )}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="eyebrow mb-2">{product.categoryLabel}</p>
            <h1 className="text-3xl font-semibold md:text-4xl">{product.name}</h1>

            <div className="mt-3 flex items-center gap-3">
              <Rating value={product.rating} showValue />
              <span className="text-sm text-charcoal/50 dark:text-sand-100/50">
                {product.reviewCount} reviews
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-clay">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-charcoal/40 line-through dark:text-sand-100/40">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="rounded-full bg-clay/10 px-2.5 py-1 text-xs font-semibold text-clay">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 leading-relaxed text-charcoal/70 dark:text-sand-100/70">
              {product.description}
            </p>

            {/* Colors */}
            <div className="mt-7">
              <p className="mb-3 text-sm font-semibold">
                Color: <span className="font-normal text-charcoal/60 dark:text-sand-100/60">{product.colors[color]?.name}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(i)}
                    aria-label={c.name}
                    title={c.name}
                    className={cn(
                      'h-9 w-9 rounded-full border-2 transition',
                      color === i ? 'border-clay ring-2 ring-clay/30' : 'border-sand-200 dark:border-charcoal-600'
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Qty + actions */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-full border border-sand-200 dark:border-charcoal-600">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center" aria-label="Decrease quantity">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="grid h-11 w-11 place-items-center" aria-label="Increase quantity">
                  <Plus size={16} />
                </button>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={add} className="btn btn-primary btn-lg flex-1">
                <ShoppingBag size={18} /> Add to Cart
              </motion.button>
              <button
                onClick={() => {
                  toggle(product.id);
                  toast(wished ? 'Removed from wishlist' : 'Saved to wishlist');
                }}
                aria-label="Toggle wishlist"
                aria-pressed={wished}
                className="grid h-14 w-14 place-items-center rounded-full border border-sand-200 transition hover:border-clay dark:border-charcoal-600"
              >
                <Heart size={20} className={cn(wished && 'fill-clay text-clay')} />
              </button>
            </div>

            {/* Assurances */}
            <div className="mt-8 grid gap-3 rounded-2xl bg-sand-100 p-5 text-sm dark:bg-charcoal-800">
              <span className="flex items-center gap-3"><Truck size={18} className="text-clay" /> {product.freeDelivery ? 'Free delivery' : 'Delivery available'} · ships in {product.deliveryDays} days</span>
              <span className="flex items-center gap-3"><RefreshCw size={18} className="text-clay" /> 30-day free returns</span>
              <span className="flex items-center gap-3"><ShieldCheck size={18} className="text-clay" /> {product.inStock ? 'In stock' : 'Made to order'}</span>
            </div>

            {/* Specs */}
            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold">Features & Specs</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-charcoal/70 dark:text-sand-100/70">
                    <Check size={16} className="text-clay" /> {f}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div><dt className="text-charcoal/50 dark:text-sand-100/50">Material</dt><dd className="font-medium">{product.material}</dd></div>
                <div><dt className="text-charcoal/50 dark:text-sand-100/50">Dimensions</dt><dd className="font-medium">{product.dimensions.length}×{product.dimensions.width}×{product.dimensions.height} {product.dimensions.unit}</dd></div>
                <div><dt className="text-charcoal/50 dark:text-sand-100/50">Weight</dt><dd className="font-medium">{product.weight}</dd></div>
                <div><dt className="text-charcoal/50 dark:text-sand-100/50">Capacity</dt><dd className="font-medium">{product.weightCapacity}</dd></div>
              </dl>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-20">
          <SectionHeader align="left" eyebrow="Reviews" title="What buyers say" className="mb-8" />
          <div className="grid gap-6 md:grid-cols-2">
            {PRODUCT_REVIEWS.map((r) => (
              <div key={r.name} className="card-surface p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-clay font-semibold text-sand-50">{r.avatar}</span>
                    <div>
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-xs text-charcoal/50 dark:text-sand-100/50">{r.date}</p>
                    </div>
                  </div>
                  {r.verified && (
                    <span className="flex items-center gap-1 text-xs text-clay">
                      <Check size={14} /> Verified
                    </span>
                  )}
                </div>
                <Rating value={r.rating} className="mt-4" />
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70 dark:text-sand-100/70">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <SectionHeader align="left" eyebrow="You may also like" title="Related Pieces" className="mb-8" />
            <ProductGrid products={related} />
          </section>
        )}
      </div>
    </PageWrapper>
  );
}
