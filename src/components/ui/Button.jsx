import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

/**
 * Premium button with hover-lift and a click ripple micro-interaction.
 * variant: 'primary' (gold fill) | 'outline' (bordered) | 'ghost' (text only) | 'dark' (navy fill)
 */
const Button = forwardRef(
  ({ children, variant = 'primary', size = 'md', className = '', onClick, as: Tag = 'button', ...props }, ref) => {
    const [ripples, setRipples] = useState([]);

    const handleClick = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x, y, size }]);
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
      onClick?.(e);
    };

    const variants = {
      primary: 'bg-gold text-primary hover:bg-gold-dark shadow-gold',
      outline: 'border border-primary/20 dark:border-white/20 text-primary dark:text-white hover:border-gold hover:text-gold',
      ghost: 'text-primary dark:text-white hover:text-gold',
      dark: 'bg-primary text-white hover:bg-primary/90',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    };

    return (
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-block"
      >
        <Tag
          ref={ref}
          onClick={handleClick}
          className={clsx(
            'btn-ripple relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-colors duration-300 focus:outline-none',
            variants[variant],
            sizes[size],
            className
          )}
          {...props}
        >
          {children}
          {ripples.map((r) => (
            <span
              key={r.id}
              className="ripple-span"
              style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
            />
          ))}
        </Tag>
      </motion.div>
    );
  }
);

Button.displayName = 'Button';
export default Button;
