import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    showToast('Welcome aboard — check your inbox for a confirmation.', 'success');
    setEmail('');
  };

  return (
    <section className="px-5 sm:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden bg-primary px-8 py-16 sm:px-16 sm:py-20 text-center"
      >
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <div className="absolute -top-10 -left-10 w-64 h-64 rounded-full bg-gold blur-3xl animate-float-slow" />
          <div className="absolute -bottom-10 -right-10 w-72 h-72 rounded-full bg-gold blur-3xl animate-float" />
        </div>
        <div className="relative">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-6">
            <Mail size={22} className="text-gold" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white max-w-xl mx-auto">
            Stay Ahead of the Market
          </h2>
          <p className="text-white/70 mt-4 max-w-md mx-auto">
            Join our newsletter for early access to new listings, price changes, and quarterly market reports.
          </p>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-3"
          >
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-invalid={!!error}
              aria-describedby={error ? 'newsletter-error' : undefined}
              className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 outline-none focus:border-gold text-sm"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-gold text-primary font-semibold text-sm hover:bg-gold-light transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
          {error && (
            <p id="newsletter-error" role="alert" className="text-red-300 text-sm mt-3">
              {error}
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
