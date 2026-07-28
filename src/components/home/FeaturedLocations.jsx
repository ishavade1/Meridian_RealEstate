import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { featuredLocations } from '../../data/content';

export default function FeaturedLocations() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto" aria-labelledby="locations-heading">
      <SectionHeading
        eyebrow="Where We Work"
        title={<span id="locations-heading">Featured Locations</span>}
        description="From coastal retreats to metropolitan skylines, our reach spans the country's most desirable addresses."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {featuredLocations.map((loc, i) => (
          <motion.div
            key={loc.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to={`/properties?city=${encodeURIComponent(loc.city)}`}
              className="group relative block h-72 sm:h-96 rounded-2xl overflow-hidden"
            >
              <img
                src={loc.image}
                alt={loc.city}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                <div>
                  <h3 className="font-heading text-white text-lg sm:text-xl font-semibold">{loc.city}</h3>
                  <p className="text-white/70 text-sm mt-1">{loc.count} listings</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-gold text-primary flex items-center justify-center shrink-0 transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
