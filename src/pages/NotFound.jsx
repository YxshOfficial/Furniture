import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';

export default function NotFound() {
  return (
    <PageWrapper>
      <Seo title="Page Not Found" />
      <section className="container-px flex min-h-[70vh] flex-col items-center justify-center text-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[7rem] font-bold leading-none text-clay md:text-[11rem]"
        >
          404
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-2 text-2xl font-semibold"
        >
          This room is empty
        </motion.p>
        <p className="mt-3 max-w-md text-charcoal/60 dark:text-sand-100/60">
          The page you’re looking for has moved or never existed. Let’s get you back to the good stuff.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Link to="/" className="btn btn-primary btn-lg"><Home size={18} /> Back Home</Link>
          <Link to="/products" className="btn btn-outline btn-lg"><Search size={18} /> Browse Shop</Link>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
