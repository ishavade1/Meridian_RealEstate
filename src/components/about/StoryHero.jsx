import { motion } from 'framer-motion';

const storyImage =
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=85';

export default function StoryHero() {
  return (
    <section className="pt-32 pb-20 px-5 sm:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
      <div>
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-5"
        >
          <span className="w-6 h-px bg-gold" /> Our Story
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl font-semibold text-primary dark:text-white leading-tight"
        >
          Built on Trust. Refined by Time.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-secondary dark:text-slate-400 leading-relaxed"
        >
          Meridian Estates began in 2008 with three agents and a shared conviction: that the finest
          real estate experience comes from expertise paired with genuine care. What started as a
          single office in Manhattan has grown into a boutique brokerage spanning six states —
          without ever losing the personal touch our first clients recognized.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-4 text-secondary dark:text-slate-400 leading-relaxed"
        >
          Today, our team of specialists represents some of the most distinguished properties in
          the country, from architectural landmarks to family homes passed through generations.
          Every listing carries the same standard of care that defined our very first sale.
        </motion.p>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="relative rounded-2xl overflow-hidden h-80 sm:h-[28rem]"
      >
        <img
          src={storyImage}
          alt="Meridian Estates office team reviewing property plans"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-dark-card/90 backdrop-blur rounded-xl p-5 shadow-soft">
          <p className="font-heading text-2xl font-bold text-gold">18 Years</p>
          <p className="text-xs text-secondary dark:text-slate-400 mt-0.5">Serving discerning clients nationwide</p>
        </div>
      </motion.div>
    </section>
  );
}
