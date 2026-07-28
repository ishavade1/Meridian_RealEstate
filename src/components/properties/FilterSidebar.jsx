import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { propertyTypes, propertyCities } from '../../data/properties';

function FilterGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-primary/10 dark:border-white/10 py-5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left"
        aria-expanded={open}
      >
        <span className="font-heading text-base font-semibold text-primary dark:text-white">{title}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={16} className="text-secondary" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const bedBathOptions = [1, 2, 3, 4, 5];

export default function FilterSidebar({ filters, setFilters, resultCount, onReset, className = '' }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <aside className={className} aria-label="Property filters">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-heading text-xl font-semibold text-primary dark:text-white">Filters</h2>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs text-secondary hover:text-gold transition-colors"
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>
      <p className="text-xs text-secondary dark:text-slate-400 mb-2">{resultCount} results match your filters</p>

      <FilterGroup title="Status">
        <div className="flex gap-2">
          {['All', 'For Sale', 'For Rent'].map((s) => (
            <button
              key={s}
              onClick={() => update('status', s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                filters.status === s
                  ? 'bg-primary text-white border-primary dark:bg-gold dark:text-primary dark:border-gold'
                  : 'border-primary/15 text-secondary dark:border-white/15 hover:border-gold hover:text-gold'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price Range">
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={9000000}
            step={50000}
            value={filters.maxPrice}
            onChange={(e) => update('maxPrice', Number(e.target.value))}
            className="w-full accent-gold"
            aria-label="Maximum price"
          />
          <div className="flex justify-between text-xs text-secondary dark:text-slate-400">
            <span>$0</span>
            <span className="font-semibold text-primary dark:text-white">
              Up to ${filters.maxPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </FilterGroup>

      <FilterGroup title="Bedrooms">
        <div className="flex flex-wrap gap-2">
          {bedBathOptions.map((n) => (
            <button
              key={n}
              onClick={() => update('beds', filters.beds === n ? 0 : n)}
              className={`w-10 h-10 rounded-full text-xs font-medium border transition-colors ${
                filters.beds === n
                  ? 'bg-primary text-white border-primary dark:bg-gold dark:text-primary dark:border-gold'
                  : 'border-primary/15 text-secondary dark:border-white/15 hover:border-gold hover:text-gold'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Bathrooms">
        <div className="flex flex-wrap gap-2">
          {bedBathOptions.map((n) => (
            <button
              key={n}
              onClick={() => update('baths', filters.baths === n ? 0 : n)}
              className={`w-10 h-10 rounded-full text-xs font-medium border transition-colors ${
                filters.baths === n
                  ? 'bg-primary text-white border-primary dark:bg-gold dark:text-primary dark:border-gold'
                  : 'border-primary/15 text-secondary dark:border-white/15 hover:border-gold hover:text-gold'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Property Type">
        <div className="flex flex-col gap-2">
          {propertyTypes.map((t) => (
            <label key={t} className="flex items-center gap-2.5 text-sm text-secondary dark:text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.types.includes(t)}
                onChange={() =>
                  update(
                    'types',
                    filters.types.includes(t) ? filters.types.filter((x) => x !== t) : [...filters.types, t]
                  )
                }
                className="w-4 h-4 accent-gold rounded"
              />
              {t}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="City" defaultOpen={false}>
        <select
          value={filters.city}
          onChange={(e) => update('city', e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border border-primary/15 dark:border-white/15 bg-transparent text-sm text-primary dark:text-white outline-none focus:border-gold"
        >
          <option value="">All cities</option>
          {propertyCities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FilterGroup>
    </aside>
  );
}
