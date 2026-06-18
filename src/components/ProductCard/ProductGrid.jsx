import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { staggerContainer } from '@/utils/motion';
import { cn } from '@/utils/format';

// Staggered, responsive grid of product cards.
export default function ProductGrid({ products, className }) {
  return (
    <motion.div
      variants={staggerContainer(0.07)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={cn(
        'grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </motion.div>
  );
}
