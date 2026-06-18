import { motion } from 'framer-motion';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import SectionHeader from '@/components/Common/SectionHeader';
import Counter from '@/components/Common/Counter';
import Testimonials from '@/components/Testimonials/Testimonials';
import { fadeUp, staggerContainer } from '@/utils/motion';

const VALUES = [
  { title: 'Sustainably Sourced', desc: 'Responsibly harvested solid woods and certified materials in every build.' },
  { title: 'Built to Last', desc: 'Traditional joinery and premium hardware engineered for decades of use.' },
  { title: 'Designed In-House', desc: 'Every silhouette is drawn, prototyped and refined in our own workshop.' },
];

const STATS = [
  { value: 25, suffix: '+', label: 'Years Crafting' },
  { value: 20000, suffix: '+', label: 'Happy Homes' },
  { value: 500, suffix: '+', label: 'Unique Designs' },
  { value: 98, suffix: '%', label: 'Would Recommend' },
];

export default function About() {
  return (
    <PageWrapper>
      <Seo title="About Us" description="The story behind Artisan Home — handcrafted modern furniture since 1998." />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=2000&q=85&auto=format&fit=crop"
          alt="Artisan Home workshop"
          className="h-[60vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 to-charcoal/30" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="container-px absolute inset-x-0 bottom-0 pb-14 text-sand-50"
        >
          <p className="eyebrow text-clay-400">Our Story</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
            Crafting timeless furniture since 1998
          </h1>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="container-px grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <p className="eyebrow mb-3">Who We Are</p>
          <h2 className="text-3xl font-semibold md:text-4xl">From a small workshop to thousands of homes</h2>
          <p className="mt-5 leading-relaxed text-charcoal/70 dark:text-sand-100/70">
            Artisan Home began with a simple belief: furniture should be made to last, not to be
            replaced. What started as a two-person workshop is now a team of craftspeople,
            designers and makers obsessed with detail.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/70 dark:text-sand-100/70">
            We still cut, finish and inspect every piece by hand — pairing time-honoured techniques
            with modern design so each item feels both fresh and forever.
          </p>
        </motion.div>
        <motion.img
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1400&q=85&auto=format&fit=crop"
          alt="Craftsperson at work"
          className="aspect-[4/3] w-full rounded-4xl object-cover shadow-soft-lg"
        />
      </section>

      {/* Stats */}
      <section className="bg-charcoal py-16 text-sand-50">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="container-px grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <p className="font-serif text-4xl font-bold text-clay-400 md:text-5xl">
                <Counter to={s.value} />{s.suffix}
              </p>
              <p className="mt-2 text-sm text-sand-100/60">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Values */}
      <section className="container-px py-20">
        <SectionHeader eyebrow="What We Stand For" title="Our Values" />
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-3"
        >
          {VALUES.map((v, i) => (
            <motion.div key={v.title} variants={fadeUp} className="card-surface p-8">
              <span className="mb-4 block font-serif text-4xl font-bold text-clay/30">0{i + 1}</span>
              <h3 className="mb-2 text-xl font-semibold">{v.title}</h3>
              <p className="text-sm text-charcoal/60 dark:text-sand-100/60">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <Testimonials />
    </PageWrapper>
  );
}
