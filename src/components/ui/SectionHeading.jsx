import FadeUp from './FadeUp';
import clsx from 'clsx';

export default function SectionHeading({ eyebrow, title, description, align = 'center', light = false }) {
  return (
    <div
      className={clsx(
        'max-w-2xl mb-14',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      {eyebrow && (
        <FadeUp>
          <span className="inline-flex items-center gap-2 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="w-6 h-px bg-gold" />
            {eyebrow}
          </span>
        </FadeUp>
      )}
      <FadeUp delay={0.1}>
        <h2
          className={clsx(
            'font-heading text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight',
            light ? 'text-white' : 'text-primary dark:text-white'
          )}
        >
          {title}
        </h2>
      </FadeUp>
      {description && (
        <FadeUp delay={0.2}>
          <p className={clsx('mt-4 text-base leading-relaxed', light ? 'text-white/70' : 'text-secondary dark:text-slate-400')}>
            {description}
          </p>
        </FadeUp>
      )}
    </div>
  );
}
