import { motion } from 'framer-motion';
import { pageTransition } from '@/utils/motion';
import { cn } from '@/utils/format';

// Wraps each page to apply enter/exit transitions and basic top padding.
export default function PageWrapper({ children, className, topPad = true }) {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className={cn(topPad && 'pt-20', className)}
    >
      {children}
    </motion.div>
  );
}
