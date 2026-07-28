import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from './Button';

export default function CTASection({
  title = 'Ready to Find Your Next Address?',
  description = 'Speak with an agent today and let us guide you through every step, from first tour to closing day.',
  primaryLabel = 'Book a Consultation',
  primaryTo = '/contact',
  secondaryLabel = 'Browse Properties',
  secondaryTo = '/properties',
}) {
  return (
    <section className="px-5 sm:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-primary dark:text-white">
          {title}
        </h2>
        <p className="mt-4 text-secondary dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button as={Link} to={primaryTo} variant="primary" size="lg">
            {primaryLabel}
          </Button>
          <Button as={Link} to={secondaryTo} variant="outline" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
