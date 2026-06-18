import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Seo from '@/components/Common/Seo';
import PageWrapper from '@/components/Common/PageWrapper';
import SectionHeader from '@/components/Common/SectionHeader';
import { useToast } from '@/context/ToastContext';
import { fadeUp, staggerContainer } from '@/utils/motion';

const INFO = [
  { Icon: MapPin, title: 'Showroom', lines: ['142 Maker Street', 'Brooklyn, NY 11201'] },
  { Icon: Phone, title: 'Call Us', lines: ['+1 (555) 018-2049', 'Mon–Sat, 9am–7pm'] },
  { Icon: Mail, title: 'Email', lines: ['hello@artisanhome.com', 'trade@artisanhome.com'] },
  { Icon: Clock, title: 'Hours', lines: ['Mon–Fri: 9am–8pm', 'Sat–Sun: 10am–6pm'] },
];

export default function Contact() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast('Message sent! We’ll reply within 24 hours.');
      e.target.reset();
    }, 800);
  };

  const field =
    'w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-clay dark:border-charcoal-600 dark:bg-charcoal-800';

  return (
    <PageWrapper>
      <Seo title="Contact Us" description="Get in touch with Artisan Home — showroom, support and trade enquiries." />

      <section className="container-px py-16">
        <SectionHeader eyebrow="Get in Touch" title="We’d Love to Hear From You" desc="Questions about a piece, an order, or a trade project? Reach out." />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          {/* Info cards */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
          >
            {INFO.map(({ Icon, title, lines }) => (
              <motion.div key={title} variants={fadeUp} className="card-surface flex gap-4 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-clay/10 text-clay">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  {lines.map((l) => (
                    <p key={l} className="text-sm text-charcoal/60 dark:text-sand-100/60">{l}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            onSubmit={submit}
            className="card-surface space-y-4 p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="First name" className={field} />
              <input required placeholder="Last name" className={field} />
            </div>
            <input required type="email" placeholder="Email address" className={field} />
            <input placeholder="Subject" className={field} />
            <textarea required rows={5} placeholder="Your message" className={field} />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={sending}
              className="btn btn-primary btn-lg w-full"
            >
              {sending ? 'Sending…' : <>Send Message <Send size={18} /></>}
            </motion.button>
          </motion.form>
        </div>
      </section>
    </PageWrapper>
  );
}
