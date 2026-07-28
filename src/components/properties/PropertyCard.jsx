import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BedDouble, Bath, Ruler, MapPin, Scale } from 'lucide-react';
import { formatPrice } from '../../utils/format';
import { FavoriteButton } from '../ui/Misc';
import { Badge } from '../ui/Misc';
import { useCompare } from '../../context/CompareContext';
import { useToast } from '../../context/ToastContext';

/**
 * Property card. `layout="list"` renders a horizontal variant for list view.
 */
export default function PropertyCard({ property, index = 0, layout = 'grid' }) {
  const { isComparing, toggleCompare, compareList, maxCompare } = useCompare();
  const { showToast } = useToast();
  const comparing = isComparing(property.id);

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!comparing && compareList.length >= maxCompare) {
      showToast(`You can compare up to ${maxCompare} properties at a time`, 'info');
      return;
    }
    toggleCompare(property.id);
    showToast(comparing ? 'Removed from comparison' : 'Added to comparison', 'success');
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.4), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`group relative bg-card dark:bg-dark-card rounded-2xl overflow-hidden shadow-soft ${
        layout === 'list' ? 'flex flex-col sm:flex-row' : ''
      }`}
    >
      <Link
        to={`/properties/${property.id}`}
        className={`relative block overflow-hidden ${layout === 'list' ? 'sm:w-80 shrink-0 h-56 sm:h-auto' : 'h-56 sm:h-64'}`}
        aria-label={`View details for ${property.title}`}
      >
        <img
          src={property.images[0]}
          alt={`${property.title} — ${property.type} in ${property.city}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={property.status === 'For Sale' ? 'bg-primary/90' : 'bg-gold text-primary'}>
            {property.status}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <FavoriteButton id={property.id} />
          <button
            onClick={handleCompare}
            aria-pressed={comparing}
            aria-label={comparing ? 'Remove from comparison' : 'Add to comparison'}
            className={`w-10 h-10 rounded-full backdrop-blur shadow-soft flex items-center justify-center transition-transform hover:scale-110 active:scale-95 ${
              comparing ? 'bg-gold text-primary' : 'bg-white/90 dark:bg-dark-card/90 text-primary dark:text-white'
            }`}
          >
            <Scale size={16} />
          </button>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/properties/${property.id}`} className="group/title">
            <h3 className="font-heading text-lg font-semibold text-primary dark:text-white group-hover/title:text-gold transition-colors line-clamp-2">
              {property.title}
            </h3>
          </Link>
        </div>
        <p className="flex items-center gap-1.5 text-secondary dark:text-slate-400 text-sm mt-1.5">
          <MapPin size={14} className="text-gold shrink-0" />
          {property.city}
        </p>

        <div className="flex items-center gap-4 mt-4 text-sm text-secondary dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <BedDouble size={16} className="text-gold" /> {property.beds}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={16} className="text-gold" /> {property.baths}
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler size={16} className="text-gold" /> {property.area.toLocaleString()} sqft
          </span>
        </div>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-primary/5 dark:border-white/5">
          <span className="font-heading text-xl font-semibold text-primary dark:text-white">
            {formatPrice(property.price, property.priceUnit)}
          </span>
          <Link
            to={`/properties/${property.id}`}
            className="text-sm font-medium text-gold hover:text-gold-dark transition-colors"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
