import { motion } from 'framer-motion';

// Full-screen branded loading animation (used as Suspense fallback).
export default function Loader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5">
      <motion.div
        className="grid h-16 w-16 place-items-center rounded-2xl bg-clay text-2xl font-serif font-bold text-sand-50"
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        A
      </motion.div>
      <motion.p
        className="text-sm tracking-[0.3em] text-charcoal/50 dark:text-sand-100/50"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        ARTISAN HOME
      </motion.p>
    </div>
  );
}
