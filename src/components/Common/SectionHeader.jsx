import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/motion';
import { cn } from '@/utils/format';

export default function SectionHeader({ eyebrow, title, desc, align = 'center', className }) {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={cn(
        'mb-12 max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <motion.p variants={fadeUp} className="eyebrow mb-3">
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base text-charcoal/60 dark:text-sand-100/60"
        >
          {desc}
        </motion.p>
      )}
    </motion.div>
  );
}
