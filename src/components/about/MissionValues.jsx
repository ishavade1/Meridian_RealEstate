import { Compass, HeartHandshake, Sparkles } from 'lucide-react';
import FadeUp from '../ui/FadeUp';

const values = [
  {
    icon: Compass,
    title: 'Guided Expertise',
    description: 'We navigate every transaction with market intelligence and a steady hand, so clients always know where they stand.',
  },
  {
    icon: HeartHandshake,
    title: 'Genuine Partnership',
    description: 'Buying or selling a home is personal. We listen first, and we stay long after the closing table.',
  },
  {
    icon: Sparkles,
    title: 'Uncompromising Quality',
    description: 'From the properties we list to the way we present them, we hold every detail to a higher standard.',
  },
];

export default function MissionValues() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center" aria-labelledby="mission-heading">
      <FadeUp>
        <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Our Mission</span>
        <h2 id="mission-heading" className="font-heading text-3xl sm:text-4xl font-semibold text-primary dark:text-white mt-4 leading-tight">
          To make every real estate journey feel considered, not transactional.
        </h2>
        <p className="text-secondary dark:text-slate-400 mt-5 leading-relaxed">
          Meridian Estates was founded on a simple belief: that the process of finding, selling, or
          leasing a home deserves the same care as the home itself. We built a firm around agents
          who slow down, listen closely, and treat every client's timeline as their own.
        </p>
      </FadeUp>

      <div className="space-y-6">
        {values.map((v, i) => (
          <FadeUp key={v.title} delay={i * 0.1} className="flex gap-5 p-6 rounded-2xl bg-card dark:bg-dark-card shadow-soft">
            <span className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
              <v.icon size={22} className="text-gold" />
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-primary dark:text-white">{v.title}</h3>
              <p className="text-sm text-secondary dark:text-slate-400 mt-1 leading-relaxed">{v.description}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
