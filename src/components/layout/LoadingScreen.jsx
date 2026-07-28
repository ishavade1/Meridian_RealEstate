import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-primary flex flex-col items-center justify-center"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="font-heading text-3xl md:text-4xl text-white tracking-[0.35em] uppercase"
          >
            Meridian
          </motion.span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: 'easeInOut' }}
            className="h-px w-40 bg-gold mt-5 origin-center"
          />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/50 text-xs tracking-[0.3em] uppercase mt-4"
          >
            Estates
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
