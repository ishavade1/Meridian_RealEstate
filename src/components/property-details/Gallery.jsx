import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';

export default function Gallery({ images, title }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const next = () => setLightboxIndex((i) => (i + 1) % images.length);
  const prev = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[60vh] min-h-[380px] rounded-2xl overflow-hidden">
        <button
          onClick={() => openLightbox(0)}
          className="relative col-span-4 sm:col-span-2 row-span-2 group overflow-hidden"
          aria-label={`View larger image 1 of ${title}`}
        >
          <img
            src={images[0]}
            alt={`${title} — main view`}
            loading="eager"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>
        {images.slice(1, 5).map((img, i) => (
          <button
            key={img}
            onClick={() => openLightbox(i + 1)}
            className="relative hidden sm:block overflow-hidden group"
            aria-label={`View larger image ${i + 2} of ${title}`}
          >
            <img
              src={img}
              alt={`${title} — view ${i + 2}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {i === 2 && images.length > 4 && (
              <div className="absolute inset-0 bg-primary/60 flex items-center justify-center text-white font-semibold">
                +{images.length - 4} more
              </div>
            )}
          </button>
        ))}
      </div>
      <button
        onClick={() => openLightbox(0)}
        className="mt-3 inline-flex items-center gap-2 text-sm text-primary dark:text-white hover:text-gold transition-colors"
      >
        <Expand size={15} /> View all {images.length} photos
      </button>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 text-white/80 hover:text-white z-10"
            >
              <X size={28} />
            </button>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 text-white/80 hover:text-gold z-10 p-2"
            >
              <ChevronLeft size={32} />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={images[lightboxIndex]}
              alt={`${title} — full view ${lightboxIndex + 1}`}
              className="max-w-full max-h-[85vh] rounded-lg object-contain"
            />
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 text-white/80 hover:text-gold z-10 p-2"
            >
              <ChevronRight size={32} />
            </button>
            <span className="absolute bottom-6 text-white/60 text-sm">
              {lightboxIndex + 1} / {images.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
