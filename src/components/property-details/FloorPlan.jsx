import { useState } from 'react';
import { Ruler } from 'lucide-react';

const floors = [
  { id: 'ground', label: 'Ground Floor', sqft: '1,850 sqft' },
  { id: 'upper', label: 'Upper Floor', sqft: '1,420 sqft' },
];

export default function FloorPlan() {
  const [active, setActive] = useState('ground');

  return (
    <div>
      <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white mb-6">Floor Plan</h2>
      <div className="flex gap-2 mb-6">
        {floors.map((f) => (
          <button
            key={f.id}
            onClick={() => setActive(f.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              active === f.id
                ? 'bg-primary text-white border-primary dark:bg-gold dark:text-primary dark:border-gold'
                : 'border-primary/15 text-secondary dark:border-white/15 hover:border-gold hover:text-gold'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-10">
        {/* Illustrative floor plan diagram — schematic, not to exact architectural scale */}
        <svg viewBox="0 0 500 320" className="w-full h-auto" role="img" aria-label={`Schematic floor plan of the ${active === 'ground' ? 'ground' : 'upper'} floor`}>
          <rect x="10" y="10" width="480" height="300" fill="none" stroke="#C9A14A" strokeWidth="3" />
          {active === 'ground' ? (
            <>
              <line x1="230" y1="10" x2="230" y2="180" stroke="#C9A14A" strokeWidth="2" />
              <line x1="10" y1="180" x2="500" y2="180" stroke="#C9A14A" strokeWidth="2" />
              <line x1="340" y1="180" x2="340" y2="310" stroke="#C9A14A" strokeWidth="2" />
              <text x="115" y="100" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Living Room</text>
              <text x="365" y="100" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Kitchen</text>
              <text x="175" y="250" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Dining</text>
              <text x="420" y="250" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Study</text>
            </>
          ) : (
            <>
              <line x1="170" y1="10" x2="170" y2="310" stroke="#C9A14A" strokeWidth="2" />
              <line x1="170" y1="160" x2="500" y2="160" stroke="#C9A14A" strokeWidth="2" />
              <line x1="330" y1="10" x2="330" y2="160" stroke="#C9A14A" strokeWidth="2" />
              <text x="90" y="165" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Primary Suite</text>
              <text x="250" y="90" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Bedroom 2</text>
              <text x="415" y="90" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Bedroom 3</text>
              <text x="335" y="240" textAnchor="middle" className="fill-primary dark:fill-white text-[13px]" fontFamily="Inter">Terrace</text>
            </>
          )}
        </svg>
        <p className="flex items-center gap-2 text-sm text-secondary dark:text-slate-400 mt-4">
          <Ruler size={15} className="text-gold" />
          {floors.find((f) => f.id === active)?.sqft} on this level
        </p>
      </div>
    </div>
  );
}
