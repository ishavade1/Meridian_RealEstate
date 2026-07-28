import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home as HomeIcon, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';

const heroImage =
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85';

export default function Hero() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 220]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [mode, setMode] = useState('buy');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (mode) params.set('status', mode === 'buy' ? 'For Sale' : 'For Rent');
    if (city) params.set('city', city);
    if (type) params.set('type', type);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden" aria-label="Introduction">
      {/* Parallax background image */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 -top-16 h-[calc(100%+8rem)]"
        aria-hidden="true"
      >
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover scale-105"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
      </motion.div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-[8%] w-2 h-2 rounded-full bg-gold/70 animate-float" />
        <div className="absolute top-1/3 right-[12%] w-3 h-3 rounded-full bg-gold/50 animate-float-slow" />
        <div className="absolute bottom-1/3 left-[20%] w-1.5 h-1.5 rounded-full bg-white/60 animate-float" />
        <div className="absolute top-[60%] right-[25%] w-2 h-2 rounded-full bg-gold/40 animate-float-slow" />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-5 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 text-gold text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-6"
        >
          <span className="w-8 h-px bg-gold" />
          Est. 2008 &mdash; Boutique Brokerage
          <span className="w-8 h-px bg-gold" />
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-white text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.08] max-w-4xl"
        >
          Homes That Hold
          <br />
          <span className="text-gold">Their Story</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 text-white/80 max-w-xl text-base sm:text-lg leading-relaxed"
        >
          A curated portfolio of exceptional residences, guided by agents who treat
          every address as more than a transaction.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-9 flex flex-col sm:flex-row gap-4"
        >
          <Button as="a" href="#featured-properties" variant="primary" size="lg">
            View Featured Homes
          </Button>
          <Button as="a" href="/contact" variant="outline" size="lg" className="!text-white !border-white/40 hover:!border-gold hover:!text-gold">
            Book a Consultation
          </Button>
        </motion.div>

        {/* Search bar */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 w-full max-w-3xl bg-white/95 dark:bg-dark-card/95 backdrop-blur rounded-2xl sm:rounded-full shadow-2xl p-2 sm:p-2 flex flex-col sm:flex-row gap-2"
          role="search"
          aria-label="Property search"
        >
          <div className="flex bg-background dark:bg-dark-bg rounded-full p-1 shrink-0">
            {['buy', 'rent'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                  mode === m ? 'bg-primary text-white dark:bg-gold dark:text-primary' : 'text-secondary'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-1 px-4 border-t sm:border-t-0 sm:border-l border-primary/10 dark:border-white/10 pt-2 sm:pt-0">
            <MapPin size={17} className="text-gold shrink-0" />
            <label htmlFor="hero-city" className="sr-only">City or neighborhood</label>
            <input
              id="hero-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City or neighborhood"
              className="w-full bg-transparent text-sm text-primary dark:text-white placeholder:text-secondary/70 outline-none py-2"
            />
          </div>

          <div className="flex items-center gap-2 flex-1 px-4 border-t sm:border-t-0 sm:border-l border-primary/10 dark:border-white/10 pt-2 sm:pt-0">
            <HomeIcon size={17} className="text-gold shrink-0" />
            <label htmlFor="hero-type" className="sr-only">Property type</label>
            <select
              id="hero-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-transparent text-sm text-primary dark:text-white outline-none py-2 appearance-none cursor-pointer"
            >
              <option value="">Any type</option>
              <option>Villa</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Penthouse</option>
              <option>Townhouse</option>
              <option>Estate</option>
              <option>Condo</option>
              <option>Loft</option>
              <option>Studio</option>
            </select>
          </div>

          <button
            type="submit"
            aria-label="Search properties"
            className="flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-primary font-semibold rounded-full px-6 py-3 transition-colors shrink-0"
          >
            <Search size={17} />
            <span className="sm:hidden">Search</span>
          </button>
        </motion.form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/70 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
