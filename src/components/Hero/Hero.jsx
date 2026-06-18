import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Counter from '@/components/Common/Counter';
import { staggerContainer, fadeUp } from '@/utils/motion';

const STATS = [
  { value: 25, suffix: '+', label: 'Years Crafting' },
  { value: 20000, suffix: '+', label: 'Happy Homes' },
  { value: 500, suffix: '+', label: 'Unique Designs' },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-10"
      >
        <img
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=2400&q=85&auto=format&fit=crop"
          alt="Luxury modern living room interior"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-transparent" />
      </motion.div>

      <div className="container-px w-full pt-24">
        <motion.div
          variants={staggerContainer(0.14, 0.2)}
          initial="hidden"
          animate="show"
          className="max-w-2xl text-sand-50"
        >
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-wider backdrop-blur"
          >
            <Sparkles size={14} className="text-clay-400" /> Handcrafted Since 1998
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Modern Furniture for{' '}
            <span className="shimmer-text">Every Room</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-lg text-sand-100/80"
          >
            Discover timeless pieces crafted from premium materials. Elevate your space with
            furniture designed to last a lifetime.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link to="/products" className="btn btn-primary btn-lg">
                Shop Collection <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/about"
                className="btn btn-lg border border-white/30 bg-white/10 text-sand-50 backdrop-blur hover:bg-white/20"
              >
                Our Story
              </Link>
            </motion.div>
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-14 flex flex-wrap gap-10">
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="font-serif text-3xl font-bold sm:text-4xl">
                  <Counter to={s.value} />
                  {s.suffix}
                </dd>
                <dt className="mt-1 text-sm text-sand-100/60">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-sand-100/40 pt-2">
          <span className="h-2 w-1 rounded-full bg-sand-100/60" />
        </div>
      </motion.div>
    </section>
  );
}
