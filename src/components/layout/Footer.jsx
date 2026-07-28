import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { InstagramIcon, FacebookIcon, TwitterIcon, LinkedinIcon } from '../ui/SocialIcons';
import { useState } from 'react';
import { useToast } from '../../context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('You’re subscribed to our newsletter', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-primary text-white dark:bg-[#070b16]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-white/10">
          <div className="lg:col-span-2">
            <span className="font-heading text-2xl tracking-wide">
              Meridian <span className="text-gold">Estates</span>
            </span>
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-sm">
              A boutique brokerage representing distinguished properties across the country
              since 2008. Discretion, expertise, and craftsmanship in every transaction.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
                { Icon: TwitterIcon, label: 'Twitter', href: 'https://twitter.com' },
                { Icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-primary transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/properties" className="hover:text-gold transition-colors">Properties</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>488 Madison Avenue, Suite 1900, New York, NY 10022</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-gold shrink-0" />
                <a href="tel:+12125550148" className="hover:text-gold transition-colors">+1 (212) 555-0148</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-gold shrink-0" />
                <a href="mailto:hello@meridianestates.com" className="hover:text-gold transition-colors">hello@meridianestates.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Newsletter</h3>
            <p className="text-sm text-white/60 mb-4">New listings and market insight, monthly.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm placeholder:text-white/40 focus:border-gold outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-full bg-gold text-primary text-sm font-semibold hover:bg-gold-light transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-white/40">
          <p>© Meridian Estates. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
