import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import { formatPrice } from '../../utils/format';

export default function StickyContactCTA({ property, agent }) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-primary/10 dark:border-white/10 px-5 sm:px-8 py-3.5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="text-xs text-secondary dark:text-slate-400">{property.status}</p>
          <p className="font-heading text-lg font-semibold text-primary dark:text-white">
            {formatPrice(property.price, property.priceUnit)}
          </p>
        </div>
        <p className="sm:hidden font-heading text-base font-semibold text-primary dark:text-white">
          {formatPrice(property.price, property.priceUnit)}
        </p>
        <div className="flex items-center gap-3 flex-1 sm:flex-none justify-end">
          <a
            href={`mailto:${agent?.email}`}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/15 dark:border-white/15 text-primary dark:text-white text-sm font-medium hover:border-gold hover:text-gold transition-colors"
          >
            <Mail size={16} /> Email
          </a>
          <a
            href={`tel:${agent?.phone.replace(/[^+\d]/g, '')}`}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gold text-primary text-sm font-semibold hover:bg-gold-dark transition-colors"
          >
            <Phone size={16} /> Call Agent
          </a>
        </div>
      </div>
    </motion.div>
  );
}
