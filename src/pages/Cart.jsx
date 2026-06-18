import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { formatPrice } from '@/utils/format';

export default function Cart() {
  const { items, subtotal, shipping, total, setQty, removeFromCart, clearCart } = useCart();
  const { toast } = useToast();

  const checkout = () => {
    clearCart();
    toast('Order placed! Thank you for shopping with us.');
  };

  return (
    <PageWrapper>
      <Seo title="Shopping Cart" description="Review your Artisan Home cart and checkout." />
      <section className="container-px py-12">
        <h1 className="mb-8 text-3xl font-semibold md:text-4xl">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="card-surface flex flex-col items-center gap-4 py-24 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-clay/10 text-clay">
              <ShoppingBag size={28} />
            </span>
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="max-w-sm text-sm text-charcoal/60 dark:text-sand-100/60">
              Looks like you haven’t added anything yet.
            </p>
            <Link to="/products" className="btn btn-primary mt-2">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            {/* Items */}
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={`${item.id}-${item.color}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="card-surface flex gap-4 p-4"
                  >
                    <Link to={`/product/${item.slug}`} className="shrink-0">
                      <img src={item.image} alt={item.name} className="h-28 w-28 rounded-2xl object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link to={`/product/${item.slug}`} className="font-semibold hover:text-clay">
                            {item.name}
                          </Link>
                          {item.color && (
                            <p className="text-xs text-charcoal/50 dark:text-sand-100/50">{item.color}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.color)}
                          aria-label="Remove item"
                          className="text-charcoal/40 transition hover:text-clay dark:text-sand-100/40"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-sand-200 dark:border-charcoal-600">
                          <button onClick={() => setQty(item.id, item.color, item.qty - 1)} className="grid h-9 w-9 place-items-center" aria-label="Decrease">
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                          <button onClick={() => setQty(item.id, item.color, item.qty + 1)} className="grid h-9 w-9 place-items-center" aria-label="Increase">
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-semibold text-clay">{formatPrice(item.price * item.qty)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <button onClick={clearCart} className="text-sm font-medium text-charcoal/50 hover:text-clay dark:text-sand-100/50">
                Clear cart
              </button>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="card-surface space-y-4 p-6">
                <h2 className="text-lg font-semibold">Order Summary</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-charcoal/60 dark:text-sand-100/60">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal/60 dark:text-sand-100/60">Shipping</span>
                    <span className="font-medium">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-clay">Add {formatPrice(499 - subtotal)} more for free delivery.</p>
                  )}
                </div>
                <div className="flex justify-between border-t border-sand-200 pt-4 text-lg font-semibold dark:border-charcoal-600">
                  <span>Total</span>
                  <span className="text-clay">{formatPrice(total)}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={checkout}
                  className="btn btn-primary btn-lg w-full"
                >
                  Checkout <ArrowRight size={18} />
                </motion.button>
                <Link to="/products" className="block text-center text-sm font-medium text-charcoal/60 hover:text-clay dark:text-sand-100/60">
                  Continue shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>
    </PageWrapper>
  );
}
