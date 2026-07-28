import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Moon, Sun, Heart, Scale } from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useCompare } from '../../context/CompareContext';
import MobileDrawer from './MobileDrawer';

const links = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const { compareList } = useCompare();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={clsx(
          'fixed top-0 left-0 w-full z-50 glass border-b transition-all duration-300',
          scrolled ? 'border-primary/10 dark:border-white/10 py-2' : 'border-transparent py-4'
        )}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group" aria-label="Meridian Estates home">
            <span
              className={clsx(
                'font-heading tracking-wide text-primary dark:text-white transition-all duration-300',
                scrolled ? 'text-xl' : 'text-2xl'
              )}
            >
              Meridian
              <span className="text-gold"> Estates</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  clsx(
                    'relative text-sm font-medium tracking-wide transition-colors py-1',
                    isActive ? 'text-gold' : 'text-primary dark:text-white hover:text-gold'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 -bottom-1 w-full h-[2px] bg-gold"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full text-primary dark:text-white hover:text-gold transition-colors"
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <Link
              to="/properties?compare=1"
              aria-label={`Compare list, ${compareList.length} properties`}
              className="hidden sm:flex relative w-9 h-9 items-center justify-center rounded-full text-primary dark:text-white hover:text-gold transition-colors"
            >
              <Scale size={19} />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold text-primary text-[10px] font-bold flex items-center justify-center">
                  {compareList.length}
                </span>
              )}
            </Link>

            <Link
              to="/properties?favorites=1"
              aria-label={`Favorites, ${favorites.length} properties saved`}
              className="hidden sm:flex relative w-9 h-9 items-center justify-center rounded-full text-primary dark:text-white hover:text-gold transition-colors"
            >
              <Heart size={19} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold text-primary text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-primary text-white dark:bg-gold dark:text-primary text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Book a Consultation
            </Link>

            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 flex items-center justify-center text-primary dark:text-white"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
