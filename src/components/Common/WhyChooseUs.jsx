import { motion } from 'framer-motion';
import { Truck, RefreshCw, ShieldCheck, Hammer } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { fadeUp, staggerContainer } from '@/utils/motion';

const FEATURES = [
  { Icon: Truck, title: 'Free Delivery', desc: 'On all orders over $499, delivered to your door.' },
  { Icon: RefreshCw, title: '30-Day Returns', desc: 'Changed your mind? Easy and free returns.' },
  { Icon: ShieldCheck, title: 'Secure Payment', desc: 'SSL-encrypted, certified checkout you can trust.' },
  { Icon: Hammer, title: 'Free Assembly', desc: 'Professional installation support on request.' },
];

export default function WhyChooseUs() {
  return (
    <section className="container-px py-24">
      <SectionHeader
        eyebrow="Why Artisan Home"
        title="Crafted for the Way You Live"
        desc="Every piece is built to a higher standard — and backed by service that matches."
      />
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {FEATURES.map(({ Icon, title, desc }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="card-surface p-8 text-center"
          >
            <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-clay/10 text-clay">
              <Icon size={26} />
            </span>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="text-sm text-charcoal/60 dark:text-sand-100/60">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
