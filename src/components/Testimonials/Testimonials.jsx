import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Rating from '@/components/Common/Rating';
import SectionHeader from '@/components/Common/SectionHeader';
import { TESTIMONIALS } from '@/data';
import { fadeUp, staggerContainer } from '@/utils/motion';

export default function Testimonials() {
  return (
    <section className="bg-sand-100 py-24 dark:bg-charcoal-800">
      <div className="container-px">
        <SectionHeader eyebrow="Reviews" title="What Our Customers Say" />
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="relative rounded-3xl bg-white p-8 shadow-soft dark:bg-charcoal-700"
            >
              <Quote className="mb-4 text-clay/30" size={40} />
              <Rating value={t.rating} className="mb-4" />
              <blockquote className="text-sm leading-relaxed text-charcoal/80 dark:text-sand-100/80">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-clay font-semibold text-sand-50">
                  {t.avatar}
                </span>
                <span>
                  <span className="block font-semibold text-charcoal dark:text-sand-100">
                    {t.name}
                  </span>
                  <span className="block text-xs text-charcoal/50 dark:text-sand-100/50">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
