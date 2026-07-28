import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { timeline } from '../../data/content';

export default function Timeline() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-5xl mx-auto" aria-labelledby="timeline-heading">
      <SectionHeading
        eyebrow="Our Journey"
        title={<span id="timeline-heading">Milestones Along the Way</span>}
        description="Two decades of growth, guided by the same founding principle: put the client first."
      />
      <div className="relative pl-8 sm:pl-0">
        <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px bg-gold/30 sm:-translate-x-1/2" aria-hidden="true" />
        <ol className="space-y-12">
          {timeline.map((item, i) => (
            <motion.li
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 ${
                i % 2 === 1 ? 'sm:flex-row-reverse' : ''
              }`}
            >
              <span className="absolute left-8 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold ring-4 ring-background dark:ring-dark-bg" />
              <div className={`sm:w-1/2 ${i % 2 === 1 ? 'sm:text-left sm:pl-10' : 'sm:text-right sm:pr-10'} pl-10 sm:pl-0`}>
                <span className="font-heading text-2xl font-bold text-gold">{item.year}</span>
              </div>
              <div className="sm:w-1/2 pl-10 sm:pl-0">
                <div className="bg-card dark:bg-dark-card rounded-xl p-5 shadow-soft">
                  <h3 className="font-heading text-lg font-semibold text-primary dark:text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-secondary dark:text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
