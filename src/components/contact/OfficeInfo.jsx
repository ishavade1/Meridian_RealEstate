import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { InstagramIcon, FacebookIcon, TwitterIcon, LinkedinIcon } from '../ui/SocialIcons';

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '10:00 AM – 5:00 PM' },
  { day: 'Sunday', time: 'By appointment' },
];

const socials = [
  { Icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
  { Icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
  { Icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com' },
  { Icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com' },
];

export default function OfficeInfo() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-primary dark:text-white text-sm">Headquarters</p>
            <p className="text-secondary dark:text-slate-400 text-sm mt-0.5">
              488 Madison Avenue, Suite 1900
              <br />
              New York, NY 10022
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone size={18} className="text-gold shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-primary dark:text-white text-sm">Phone</p>
            <a href="tel:+12125550148" className="text-secondary dark:text-slate-400 text-sm hover:text-gold transition-colors">
              +1 (212) 555-0148
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Mail size={18} className="text-gold shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-primary dark:text-white text-sm">Email</p>
            <a href="mailto:hello@meridianestates.com" className="text-secondary dark:text-slate-400 text-sm hover:text-gold transition-colors">
              hello@meridianestates.com
            </a>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={18} className="text-gold" />
          <h3 className="font-heading text-lg font-semibold text-primary dark:text-white">Working Hours</h3>
        </div>
        <ul className="space-y-2.5">
          {hours.map((h) => (
            <li key={h.day} className="flex justify-between text-sm">
              <span className="text-secondary dark:text-slate-400">{h.day}</span>
              <span className="font-medium text-primary dark:text-white">{h.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-8">
        <h3 className="font-heading text-lg font-semibold text-primary dark:text-white mb-4">Follow Along</h3>
        <div className="flex gap-3">
          {socials.map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full border border-primary/15 dark:border-white/15 flex items-center justify-center text-primary dark:text-white hover:bg-gold hover:border-gold hover:text-primary transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
