import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import Rating from '@/components/Common/Rating';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { formatPrice, getDiscountPercent, cn } from '@/utils/format';
import { fadeUp } from '@/utils/motion';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();
  const { toast } = useToast();
  const wished = has(product.id);
  const discount = product.discount || getDiscountPercent(product.price, product.originalPrice);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
    toast(`${product.name} added to cart`);
  };

  const handleWish = (e) => {
    e.preventDefault();
    toggle(product.id);
    toast(wished ? 'Removed from wishlist' : 'Saved to wishlist');
  };

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group card-surface overflow-hidden"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand-100 dark:bg-charcoal-700">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="rounded-full bg-charcoal px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sand-50">
                New
              </span>
            )}
            {discount && (
              <span className="rounded-full bg-clay px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sand-50">
                -{discount}%
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWish}
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wished}
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full glass text-charcoal transition-transform hover:scale-110 dark:text-sand-100"
          >
            <Heart size={18} className={cn(wished && 'fill-clay text-clay')} />
          </button>

          {/* Quick add */}
          <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button onClick={handleAdd} className="btn btn-dark w-full">
              <ShoppingBag size={16} /> Add to Cart
            </button>
          </div>
        </div>

        <div className="p-5">
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-clay">
            {product.categoryLabel}
          </p>
          <h3 className="line-clamp-1 text-lg font-semibold text-charcoal dark:text-sand-100">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <Rating value={product.rating} size={14} />
            <span className="text-xs text-charcoal/50 dark:text-sand-100/50">
              ({product.reviewCount})
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-xl font-semibold text-charcoal dark:text-sand-100">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-charcoal/40 line-through dark:text-sand-100/40">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default memo(ProductCard);
