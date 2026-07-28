import { CheckCircle2 } from 'lucide-react';
import FadeUp from '../ui/FadeUp';

export default function Amenities({ amenities }) {
  return (
    <div>
      <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white mb-6">Amenities & Features</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {amenities.map((item, i) => (
          <FadeUp key={item} delay={i * 0.04} className="flex items-center gap-2.5">
            <CheckCircle2 size={18} className="text-gold shrink-0" />
            <span className="text-sm text-primary dark:text-white">{item}</span>
          </FadeUp>
        ))}
      </div>
    </div>
  );
}
