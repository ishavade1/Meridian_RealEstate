import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X, Phone, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function MobileDrawer({ open, onClose }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-[70]"
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed top-0 right-0 h-full w-[82%] max-w-sm bg-background dark:bg-dark-bg z-[80] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-primary/10 dark:border-white/10">
              <span className="font-heading text-xl tracking-wide text-primary dark:text-white">Meridian</span>
              <button onClick={onClose} aria-label="Close menu" className="p-2 text-primary dark:text-white">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-1 px-6 py-8" aria-label="Mobile">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <NavLink
                    to={link.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block py-3 text-2xl font-heading border-b border-primary/5 dark:border-white/5 ${
                        isActive ? 'text-gold' : 'text-primary dark:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto px-6 py-8 space-y-4 border-t border-primary/10 dark:border-white/10">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-sm text-secondary dark:text-slate-400"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
                {isDark ? 'Light mode' : 'Dark mode'}
              </button>
              <a href="tel:+12125550148" className="flex items-center gap-2 text-primary dark:text-white font-medium">
                <Phone size={18} className="text-gold" />
                +1 (212) 555-0148
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
