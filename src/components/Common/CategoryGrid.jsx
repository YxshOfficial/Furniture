import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '@/data';
import { fadeUp, staggerContainer } from '@/utils/motion';

export default function CategoryGrid() {
  return (
    <motion.div
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="grid auto-rows-[220px] grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3"
    >
      {CATEGORIES.map((c, i) => (
        <motion.div
          key={c.id}
          variants={fadeUp}
          className={i === 0 || i === 3 ? 'sm:row-span-2 sm:row-end-auto lg:row-span-2' : ''}
        >
          <Link
            to={`/products?cat=${c.id}`}
            className="group relative block h-full overflow-hidden rounded-3xl"
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <div>
                <h3 className="text-xl font-semibold text-sand-50">{c.name}</h3>
                <p className="text-sm text-sand-100/70">{c.count} items</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-sand-50/90 text-charcoal transition-transform duration-300 group-hover:rotate-45 group-hover:bg-clay group-hover:text-sand-50">
                <ArrowUpRight size={20} />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
