import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import { Helmet } from '../components/ui/Helmet';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Helmet title="Page Not Found | Meridian Estates" description="The page you're looking for could not be found." />
      <section className="min-h-[90vh] flex items-center justify-center px-5 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-[15%] w-2 h-2 rounded-full bg-gold/50 animate-float" />
          <div className="absolute bottom-1/3 right-[20%] w-3 h-3 rounded-full bg-gold/30 animate-float-slow" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <p className="font-heading text-[8rem] sm:text-[11rem] font-bold leading-none text-gold/20">404</p>
          <h1 className="font-heading text-2xl sm:text-4xl font-semibold text-primary dark:text-white -mt-6 sm:-mt-10">
            This Address Doesn't Exist
          </h1>
          <p className="text-secondary dark:text-slate-400 mt-4 max-w-md mx-auto leading-relaxed">
            The page you're looking for may have been sold, moved, or never listed at all.
            Let's get you back on track.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button as={Link} to="/" variant="primary" size="lg">
              <Home size={17} /> Back to Home
            </Button>
            <Button as={Link} to="/properties" variant="outline" size="lg">
              <Search size={17} /> Browse Properties
            </Button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
