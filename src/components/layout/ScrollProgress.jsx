import { motion } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[60] bg-transparent" aria-hidden="true">
      <motion.div
        className="h-full bg-gradient-to-r from-gold to-gold-dark origin-left"
        style={{ width: `${progress}%` }}
        transition={{ ease: 'linear' }}
      />
    </div>
  );
}
