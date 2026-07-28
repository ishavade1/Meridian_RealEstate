import { Award } from 'lucide-react';
import FadeUp from '../ui/FadeUp';
import SectionHeading from '../ui/SectionHeading';
import { awards } from '../../data/content';

export default function Awards() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto" aria-labelledby="awards-heading">
      <SectionHeading
        eyebrow="Recognition"
        title={<span id="awards-heading">Awards & Accolades</span>}
        description="Industry recognition for the work our team does every day, on behalf of our clients."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {awards.map((a, i) => (
          <FadeUp
            key={a.id}
            delay={i * 0.1}
            className="text-center p-8 rounded-2xl bg-card dark:bg-dark-card shadow-soft"
          >
            <Award className="mx-auto text-gold mb-4" size={30} />
            <h3 className="font-heading text-base font-semibold text-primary dark:text-white leading-snug">
              {a.title}
            </h3>
            <p className="text-xs text-secondary dark:text-slate-400 mt-2">{a.org}</p>
            <p className="text-gold text-sm font-semibold mt-1">{a.year}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
