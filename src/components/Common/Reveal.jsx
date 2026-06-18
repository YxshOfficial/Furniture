import { motion } from 'framer-motion';
import { fadeUp } from '@/utils/motion';

// Simple scroll-reveal wrapper for one-off elements.
export default function Reveal({ children, delay = 0, className, variants = fadeUp }) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
