import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';
import { stats } from '../../data/content';
import { formatNumber } from '../../utils/format';

function StatItem({ stat, index }) {
  const { ref, value } = useCountUp(stat.value, 1800);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <p className="font-heading text-4xl sm:text-5xl font-bold text-gold">
        {formatNumber(value)}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm sm:text-base text-white/70 tracking-wide">{stat.label}</p>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section className="bg-primary dark:bg-[#070b16] py-20 px-5 sm:px-8" aria-label="Our track record in numbers">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((stat, i) => (
          <StatItem key={stat.id} stat={stat} index={i} />
        ))}
      </div>
    </section>
  );
}
