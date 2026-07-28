import { Phone, Mail, BadgeCheck } from 'lucide-react';
import { StarRating } from '../ui/Misc';

export default function AgentCard({ agent }) {
  if (!agent) return null;
  return (
    <div className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <img
          src={agent.photo}
          alt={agent.name}
          loading="lazy"
          className="w-16 h-16 rounded-full object-cover shrink-0"
        />
        <div>
          <p className="font-heading text-lg font-semibold text-primary dark:text-white flex items-center gap-1.5">
            {agent.name}
            <BadgeCheck size={16} className="text-gold" />
          </p>
          <p className="text-secondary dark:text-slate-400 text-sm">{agent.role}</p>
          <StarRating rating={agent.rating} size={12} />
        </div>
      </div>

      <p className="text-sm text-secondary dark:text-slate-400 mt-5 leading-relaxed">{agent.bio}</p>

      <div className="flex flex-col gap-3 mt-6">
        <a
          href={`tel:${agent.phone.replace(/[^+\d]/g, '')}`}
          className="flex items-center justify-center gap-2 py-3 rounded-full bg-primary text-white dark:bg-gold dark:text-primary text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Phone size={16} /> {agent.phone}
        </a>
        <a
          href={`mailto:${agent.email}`}
          className="flex items-center justify-center gap-2 py-3 rounded-full border border-primary/15 dark:border-white/15 text-primary dark:text-white text-sm font-medium hover:border-gold hover:text-gold transition-colors"
        >
          <Mail size={16} /> Email Agent
        </a>
      </div>
    </div>
  );
}
