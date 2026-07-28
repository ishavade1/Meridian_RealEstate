import { Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'beds', label: 'Most Bedrooms' },
];

export default function PropertiesToolbar({
  search,
  setSearch,
  sort,
  setSort,
  view,
  setView,
  resultCount,
  onOpenMobileFilters,
}) {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" />
          <label htmlFor="properties-search" className="sr-only">Search properties</label>
          <input
            id="properties-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city, or address..."
            className="w-full pl-11 pr-4 py-3 rounded-full bg-card dark:bg-dark-card shadow-soft text-sm text-primary dark:text-white placeholder:text-secondary/60 outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <button
          onClick={onOpenMobileFilters}
          className="lg:hidden flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-white dark:bg-gold dark:text-primary text-sm font-medium shrink-0"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-secondary dark:text-slate-400">
          <span className="font-semibold text-primary dark:text-white">{resultCount}</span> properties found
        </p>
        <div className="flex items-center gap-3">
          <label htmlFor="sort-select" className="sr-only">Sort properties</label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 rounded-lg border border-primary/15 dark:border-white/15 bg-transparent text-sm text-primary dark:text-white outline-none focus:border-gold cursor-pointer"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <div className="flex bg-card dark:bg-dark-card rounded-lg p-1 shadow-soft" role="group" aria-label="Toggle view">
            <button
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
              aria-label="Grid view"
              className={`p-2 rounded-md transition-colors ${view === 'grid' ? 'bg-primary text-white dark:bg-gold dark:text-primary' : 'text-secondary'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView('list')}
              aria-pressed={view === 'list'}
              aria-label="List view"
              className={`p-2 rounded-md transition-colors ${view === 'list' ? 'bg-primary text-white dark:bg-gold dark:text-primary' : 'text-secondary'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
