import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { agents } from '../../data/agents';

export default function Agents() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto" aria-labelledby="agents-heading">
      <SectionHeading
        eyebrow="Our People"
        title={<span id="agents-heading">Meet Our Agents</span>}
        description="Every listing is backed by an agent who knows the neighborhood, the paperwork, and the people."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {agents.map((agent, i) => (
          <motion.article
            key={agent.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group bg-card dark:bg-dark-card rounded-2xl overflow-hidden shadow-soft"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={agent.photo}
                alt={agent.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center gap-3 pb-5">
                <a
                  href={`tel:${agent.phone.replace(/[^+\d]/g, '')}`}
                  aria-label={`Call ${agent.name}`}
                  className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-primary hover:bg-gold transition-colors"
                >
                  <Phone size={16} />
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  aria-label={`Email ${agent.name}`}
                  className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-primary hover:bg-gold transition-colors"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
            <div className="p-5 text-center">
              <h3 className="font-heading text-lg font-semibold text-primary dark:text-white">{agent.name}</h3>
              <p className="text-gold text-sm mt-1">{agent.role}</p>
              <p className="text-secondary dark:text-slate-400 text-xs mt-3">
                {agent.deals} deals closed &middot; {agent.rating}★ rating
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
