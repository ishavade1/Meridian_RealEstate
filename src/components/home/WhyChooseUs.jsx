import { motion } from 'framer-motion';
import { ShieldCheck, Gem, Handshake, TrendingUp } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { whyChooseUs } from '../../data/content';

const icons = { ShieldCheck, Gem, Handshake, TrendingUp };

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto" aria-labelledby="why-heading">
      <SectionHeading
        eyebrow="Our Difference"
        title={<span id="why-heading">Why Clients Choose Us</span>}
        description="Real estate is personal. We built our practice around the details that make the process feel that way."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {whyChooseUs.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-2xl bg-card dark:bg-dark-card shadow-soft"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                <Icon size={24} className="text-gold" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-secondary dark:text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
