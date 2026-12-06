import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { assetUrl } from '../../utils/assetUrl';

export default function ImageModal({ item, onClose, onPrev, onNext, hasNav = false }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasNav && e.key === 'ArrowLeft' && onPrev) onPrev();
      if (hasNav && e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onPrev, onNext, hasNav]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080810]/92 p-4 backdrop-blur-xl sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080810]/80 text-white transition hover:border-[#FFD700] hover:text-[#FFD700]"
            >
              <X className="h-5 w-5" />
            </button>

            {hasNav && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080810]/80 text-white transition hover:border-[#FFD700] hover:text-[#FFD700]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080810]/80 text-white transition hover:border-[#FFD700] hover:text-[#FFD700]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="relative aspect-[16/10] w-full bg-[#080810]">
              <img
                src={assetUrl(item.image)}
                alt={item.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-2 p-6 sm:p-8">
              {item.category && (
                <span className="inline-block rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/15 px-3 py-1 text-xs font-medium text-[#FFD700]">
                  {item.category}
                </span>
              )}
              <h3 className="text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {item.description || item.caption}
              </p>
              {item.highlights && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/85"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

