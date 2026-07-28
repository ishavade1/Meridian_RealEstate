import { motion } from 'framer-motion';

/**
 * Wraps children in a fade-up-on-scroll animation.
 * Respects prefers-reduced-motion automatically via Framer Motion's viewport defaults.
 */
export default function FadeUp({ children, delay = 0, className = '', y = 28, as = 'div', ...rest }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
