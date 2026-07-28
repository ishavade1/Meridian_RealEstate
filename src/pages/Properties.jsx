import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Helmet } from '../components/ui/Helmet';
import { properties } from '../data/properties';
import FilterSidebar from '../components/properties/FilterSidebar';
import PropertiesToolbar from '../components/properties/PropertiesToolbar';
import PropertyCard from '../components/properties/PropertyCard';
import Pagination from '../components/properties/Pagination';
import CompareBar from '../components/properties/CompareBar';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';
import { useDebounce } from '../hooks/useDebounce';
import { useFavorites } from '../context/FavoritesContext';
import { Home } from 'lucide-react';

const PAGE_SIZE = 9;

const defaultFilters = {
  status: 'All',
  maxPrice: 9000000,
  beds: 0,
  baths: 0,
  types: [],
  city: '',
};

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useFavorites();

  const [filters, setFilters] = useState(() => ({
    ...defaultFilters,
    status: searchParams.get('status') || 'All',
    city: searchParams.get('city') || '',
    types: searchParams.get('type') ? [searchParams.get('type')] : [],
  }));
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search, 300);

  const showOnlyFavorites = searchParams.get('favorites') === '1';

  // Simulate a brief load so skeleton loaders have purpose on filter/page changes
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [filters, debouncedSearch, sort, page, showOnlyFavorites]);

  const filtered = useMemo(() => {
    let list = properties.filter((p) => {
      if (showOnlyFavorites && !favorites.includes(p.id)) return false;
      if (filters.status !== 'All' && p.status !== filters.status) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.beds && p.beds < filters.beds) return false;
      if (filters.baths && p.baths < filters.baths) return false;
      if (filters.types.length && !filters.types.includes(p.type)) return false;
      if (filters.city && p.city !== filters.city) return false;
      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.city.toLowerCase().includes(q) &&
          !p.address.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list = [...list].sort((a, b) => b.yearBuilt - a.yearBuilt);
        break;
      case 'beds':
        list = [...list].sort((a, b) => b.beds - a.beds);
        break;
      default:
        list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }, [filters, debouncedSearch, sort, showOnlyFavorites, favorites]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setPage(1), [filters, debouncedSearch, sort, showOnlyFavorites]);

  const resetFilters = () => {
    setFilters(defaultFilters);
    setSearch('');
    setSearchParams({});
  };

  return (
    <>
      <Helmet
        title="Properties | Meridian Estates"
        description="Browse our full portfolio of homes, penthouses, and estates for sale and rent across the country."
      />
      <section className="pt-32 pb-10 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
            {showOnlyFavorites ? 'Your Saved Homes' : 'Our Portfolio'}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-primary dark:text-white mt-3">
            {showOnlyFavorites ? 'Favorite Properties' : 'Explore Properties'}
          </h1>
          {showOnlyFavorites && (
            <button
              onClick={() => setSearchParams({})}
              className="text-sm text-gold hover:underline mt-2"
            >
              &larr; View all properties
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            resultCount={filtered.length}
            onReset={resetFilters}
            className="hidden lg:block sticky top-28 self-start"
          />

          <div>
            <PropertiesToolbar
              search={search}
              setSearch={setSearch}
              sort={sort}
              setSort={setSort}
              view={view}
              setView={setView}
              resultCount={filtered.length}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />

            {loading ? (
              <div className={view === 'grid' ? 'grid sm:grid-cols-2 xl:grid-cols-3 gap-6' : 'flex flex-col gap-6'}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))}
              </div>
            ) : paginated.length > 0 ? (
              <motion.div
                layout
                className={view === 'grid' ? 'grid sm:grid-cols-2 xl:grid-cols-3 gap-6' : 'flex flex-col gap-6'}
              >
                <AnimatePresence mode="popLayout">
                  {paginated.map((property, i) => (
                    <PropertyCard key={property.id} property={property} index={i} layout={view} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="text-center py-24">
                <Home className="mx-auto text-secondary/40 mb-4" size={48} />
                <p className="text-secondary dark:text-slate-400">
                  No properties match your filters. Try broadening your search.
                </p>
              </div>
            )}

            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      </section>

      {/* Mobile filters drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-[70]"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-background dark:bg-dark-bg z-[80] overflow-y-auto p-6"
              role="dialog"
              aria-modal="true"
              aria-label="Filter properties"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-xl font-semibold text-primary dark:text-white">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <X size={22} className="text-primary dark:text-white" />
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                resultCount={filtered.length}
                onReset={resetFilters}
              />
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full mt-6 py-3 rounded-full bg-gold text-primary font-semibold"
              >
                Show {filtered.length} results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CompareBar />
    </>
  );
}
