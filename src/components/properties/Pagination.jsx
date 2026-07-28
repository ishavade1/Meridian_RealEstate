import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex items-center justify-center gap-2 mt-14" aria-label="Pagination">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="w-10 h-10 rounded-full flex items-center justify-center border border-primary/15 dark:border-white/15 text-primary dark:text-white disabled:opacity-30 hover:border-gold hover:text-gold transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? 'page' : undefined}
          className={clsx(
            'w-10 h-10 rounded-full text-sm font-medium transition-colors',
            p === currentPage
              ? 'bg-gold text-primary'
              : 'text-secondary dark:text-slate-400 hover:text-gold border border-transparent'
          )}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="w-10 h-10 rounded-full flex items-center justify-center border border-primary/15 dark:border-white/15 text-primary dark:text-white disabled:opacity-30 hover:border-gold hover:text-gold transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
