import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Scale, Check } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { properties } from '../../data/properties';
import { formatPrice } from '../../utils/format';

export default function CompareBar() {
  const { compareList, toggleCompare, clearCompare } = useCompare();
  const [open, setOpen] = useState(false);

  const items = properties.filter((p) => compareList.includes(p.id));

  if (items.length === 0) return null;

  const rows = [
    { label: 'Price', render: (p) => formatPrice(p.price, p.priceUnit) },
    { label: 'Type', render: (p) => p.type },
    { label: 'Status', render: (p) => p.status },
    { label: 'City', render: (p) => p.city },
    { label: 'Bedrooms', render: (p) => p.beds },
    { label: 'Bathrooms', render: (p) => p.baths },
    { label: 'Area', render: (p) => `${p.area.toLocaleString()} sqft` },
    { label: 'Year Built', render: (p) => p.yearBuilt },
  ];

  return (
    <>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-primary dark:bg-dark-card text-white rounded-full shadow-2xl px-5 py-3 flex items-center gap-4"
      >
        <div className="flex -space-x-3">
          {items.map((p) => (
            <img
              key={p.id}
              src={p.images[0]}
              alt=""
              className="w-9 h-9 rounded-full object-cover border-2 border-primary dark:border-dark-card"
            />
          ))}
        </div>
        <span className="text-sm hidden sm:inline">{items.length} selected to compare</span>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 bg-gold text-primary px-4 py-2 rounded-full text-sm font-semibold hover:bg-gold-light transition-colors"
        >
          <Scale size={15} /> Compare
        </button>
        <button onClick={clearCompare} aria-label="Clear comparison list" className="text-white/60 hover:text-white">
          <X size={18} />
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-primary/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Property comparison"
              className="bg-background dark:bg-dark-bg rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-auto shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-primary/10 dark:border-white/10 sticky top-0 bg-background dark:bg-dark-bg z-10">
                <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white">Compare Properties</h2>
                <button onClick={() => setOpen(false)} aria-label="Close comparison" className="p-2 text-primary dark:text-white">
                  <X size={22} />
                </button>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left text-xs text-secondary uppercase tracking-wide pb-4 w-32">Feature</th>
                      {items.map((p) => (
                        <th key={p.id} className="pb-4 px-3 text-left">
                          <img src={p.images[0]} alt="" className="w-full h-24 object-cover rounded-lg mb-2" />
                          <span className="font-heading text-sm font-semibold text-primary dark:text-white block">{p.title}</span>
                          <button
                            onClick={() => toggleCompare(p.id)}
                            className="text-xs text-red-400 hover:underline mt-1"
                          >
                            Remove
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.label} className="border-t border-primary/10 dark:border-white/10">
                        <td className="py-3 text-sm font-medium text-secondary dark:text-slate-400">{row.label}</td>
                        {items.map((p) => (
                          <td key={p.id} className="py-3 px-3 text-sm text-primary dark:text-white">
                            {row.render(p)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="border-t border-primary/10 dark:border-white/10">
                      <td className="py-3 text-sm font-medium text-secondary dark:text-slate-400">Amenities</td>
                      {items.map((p) => (
                        <td key={p.id} className="py-3 px-3 text-xs text-primary dark:text-white">
                          <ul className="space-y-1">
                            {p.amenities.slice(0, 5).map((a) => (
                              <li key={a} className="flex items-center gap-1.5">
                                <Check size={12} className="text-gold shrink-0" /> {a}
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
