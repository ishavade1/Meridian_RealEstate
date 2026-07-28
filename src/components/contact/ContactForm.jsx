import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' });
  const { showToast } = useToast();

  const onSubmit = async (data) => {
    // Simulate network request — replace with a real API call when available.
    await new Promise((r) => setTimeout(r, 900));
    showToast(`Thank you, ${data.name.split(' ')[0]} — we'll be in touch within one business day.`, 'success');
    reset();
  };

  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl border bg-transparent text-sm text-primary dark:text-white placeholder:text-secondary/60 outline-none transition-colors ${
      hasError ? 'border-red-400 focus:border-red-400' : 'border-primary/15 dark:border-white/15 focus:border-gold'
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Contact form">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-primary dark:text-white mb-2">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Jane Cooper"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass(errors.name)}
            {...register('name', { required: 'Please enter your name.' })}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="text-red-500 text-xs mt-1.5">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-primary dark:text-white mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="jane@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass(errors.email)}
            {...register('email', {
              required: 'Please enter your email.',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Please enter a valid email address.' },
            })}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-primary dark:text-white mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            aria-invalid={!!errors.phone}
            className={inputClass(errors.phone)}
            {...register('phone', {
              pattern: { value: /^[\d\s()+-]{7,}$/, message: 'Please enter a valid phone number.' },
            })}
          />
          {errors.phone && (
            <p role="alert" className="text-red-500 text-xs mt-1.5">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="interest" className="block text-sm font-medium text-primary dark:text-white mb-2">
            I'm interested in
          </label>
          <select
            id="interest"
            className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/15 bg-transparent text-sm text-primary dark:text-white outline-none focus:border-gold"
            {...register('interest')}
          >
            <option>Buying a home</option>
            <option>Selling a home</option>
            <option>Renting a property</option>
            <option>General inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-primary dark:text-white mb-2">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us a bit about what you're looking for..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={inputClass(errors.message)}
          {...register('message', {
            required: 'Please share a short message.',
            minLength: { value: 10, message: 'Please provide a bit more detail (at least 10 characters).' },
          })}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="text-red-500 text-xs mt-1.5">{errors.message.message}</p>
        )}
      </div>

      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gold text-primary font-semibold text-sm hover:bg-gold-dark transition-colors disabled:opacity-60"
      >
        {isSubmitting ? 'Sending...' : (
          <>
            <Send size={16} /> Send Message
          </>
        )}
      </motion.button>
    </form>
  );
}
