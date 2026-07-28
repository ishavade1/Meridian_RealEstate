import { Heart, Star } from 'lucide-react';
import clsx from 'clsx';
import { useFavorites } from '../../context/FavoritesContext';
import { useToast } from '../../context/ToastContext';

export function Badge({ children, className = '' }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-primary/90 text-white backdrop-blur',
        className
      )}
    >
      {children}
    </span>
  );
}

export function StarRating({ rating = 5, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(rating) ? 'fill-gold text-gold' : 'text-secondary/30'}
        />
      ))}
    </div>
  );
}

export function FavoriteButton({ id, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const active = isFavorite(id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(id);
    showToast(active ? 'Removed from favorites' : 'Saved to favorites', 'success');
  };

  return (
    <button
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      className={clsx(
        'group flex items-center justify-center w-10 h-10 rounded-full bg-white/90 dark:bg-dark-card/90 backdrop-blur shadow-soft transition-transform hover:scale-110 active:scale-95',
        className
      )}
    >
      <Heart
        size={18}
        className={clsx(
          'transition-colors',
          active ? 'fill-gold text-gold' : 'text-primary dark:text-white group-hover:text-gold'
        )}
      />
    </button>
  );
}
