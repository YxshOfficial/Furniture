import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import Hero from '@/components/Hero/Hero';
import SectionHeader from '@/components/Common/SectionHeader';
import CategoryGrid from '@/components/Common/CategoryGrid';
import WhyChooseUs from '@/components/Common/WhyChooseUs';
import Testimonials from '@/components/Testimonials/Testimonials';
import ProductGrid from '@/components/ProductCard/ProductGrid';
import { getBestSellers, getNewArrivals, getFeatured } from '@/data/selectors';

function SectionLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-clay transition hover:gap-3"
    >
      {children}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export default function Home() {
  return (
    <PageWrapper topPad={false}>
      <Seo
        title="Premium Modern Furniture"
        description="Handcrafted modern furniture for every room. Sofas, beds, dining, office and more with free delivery and 30-day returns."
      />

      <Hero />

      {/* Categories */}
      <section className="container-px py-24">
        <SectionHeader
          eyebrow="Browse"
          title="Shop by Category"
          desc="Find the perfect piece for every corner of your home."
        />
        <CategoryGrid />
      </section>

      {/* Featured */}
      <section className="container-px py-12">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-2">On Sale</p>
            <h2 className="text-3xl font-semibold md:text-4xl">Featured Deals</h2>
          </div>
          <SectionLink to="/products">View all</SectionLink>
        </div>
        <ProductGrid products={getFeatured()} />
      </section>

      {/* Best Sellers */}
      <section className="bg-sand-100 py-24 dark:bg-charcoal-800">
        <div className="container-px">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="eyebrow mb-2">Most Loved</p>
              <h2 className="text-3xl font-semibold md:text-4xl">Best Sellers</h2>
            </div>
            <SectionLink to="/products">View all</SectionLink>
          </div>
          <ProductGrid products={getBestSellers()} />
        </div>
      </section>

      {/* CTA banner */}
      <section className="container-px py-24">
        <div className="relative overflow-hidden rounded-4xl">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=2000&q=85&auto=format&fit=crop"
            alt="Dining setup"
            loading="lazy"
            className="h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 to-charcoal/20" />
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex flex-col justify-center gap-5 p-10 text-sand-50 md:p-16"
          >
            <p className="eyebrow text-clay-400">Limited Time</p>
            <h2 className="max-w-md text-3xl font-semibold leading-tight md:text-5xl">
              Up to 20% Off Dining Collections
            </h2>
            <p className="max-w-md text-sand-100/80">
              Refresh your dining space with our curated marble and oak collections.
            </p>
            <Link to="/products?cat=dining" className="btn btn-primary btn-lg w-fit">
              Shop Dining <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container-px pb-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-2">Just In</p>
            <h2 className="text-3xl font-semibold md:text-4xl">New Arrivals</h2>
          </div>
          <SectionLink to="/products">View all</SectionLink>
        </div>
        <ProductGrid products={getNewArrivals()} />
      </section>

      <WhyChooseUs />
      <Testimonials />
    </PageWrapper>
  );
}
