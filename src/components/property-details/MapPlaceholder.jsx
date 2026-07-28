import { MapPin, Maximize2 } from 'lucide-react';

/**
 * A styled map placeholder (no live Google Maps API key wired in this build).
 * Swap the inner div for a real <iframe src="https://www.google.com/maps/embed?...">
 * once an API key / embed URL is available.
 */
export default function MapPlaceholder({ address, lat, lng, height = 'h-80' }) {
  return (
    <div>
      <div className={`relative ${height} rounded-2xl overflow-hidden bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10`}>
        {/* Decorative grid to suggest a map without live tiles */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(#C9A14A22 1px, transparent 1px), linear-gradient(90deg, #C9A14A22 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
          <span className="w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-gold animate-float">
            <MapPin size={24} className="text-primary" />
          </span>
          <p className="font-heading text-lg font-semibold text-primary dark:text-white">{address}</p>
          <p className="text-xs text-secondary dark:text-slate-400">
            Lat {lat?.toFixed(4)}, Lng {lng?.toFixed(4)}
          </p>
        </div>
        <button
          aria-label="Expand map"
          className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 dark:bg-dark-card/90 flex items-center justify-center shadow-soft text-primary dark:text-white hover:text-gold transition-colors"
        >
          <Maximize2 size={15} />
        </button>
      </div>
    </div>
  );
}
