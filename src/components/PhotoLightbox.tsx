import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxState {
  title: string;
  photos: string[];
  index: number;
  fallbackSrc?: string;
}

interface PhotoLightboxProps {
  lightbox: LightboxState | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({ lightbox, onClose, onChangeIndex }: PhotoLightboxProps) {
  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && lightbox.photos.length > 1) {
        onChangeIndex((lightbox.index + 1) % lightbox.photos.length);
      } else if (e.key === 'ArrowLeft' && lightbox.photos.length > 1) {
        onChangeIndex((lightbox.index - 1 + lightbox.photos.length) % lightbox.photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {lightbox && (
        <motion.div
          key="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery for ${lightbox.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#14100B]/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-4 text-[#FDFBF7]"
          >
            <div className="min-w-0">
              <p className="font-display text-lg sm:text-xl font-semibold truncate">
                {lightbox.title}
              </p>
              <p className="text-xs text-[#D9CEBE] tabular-nums">
                Photo {lightbox.index + 1} of {lightbox.photos.length}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo gallery"
              className="w-10 h-10 rounded-full bg-[#FDFBF7]/15 hover:bg-[#FDFBF7]/25 text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex items-center justify-center"
          >
            <div className="relative w-full max-h-[72vh] aspect-[16/10] rounded-2xl overflow-hidden bg-[#1E1913] shadow-2xl">
              <ResilientImage
                src={lightbox.photos[lightbox.index] ?? ''}
                alt={`${lightbox.title} photo ${lightbox.index + 1}`}
                fallbackTitle={lightbox.title}
                fallbackSrc={lightbox.fallbackSrc}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>

            {lightbox.photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex(
                      (lightbox.index - 1 + lightbox.photos.length) % lightbox.photos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1E1A16]/75 hover:bg-[#1E1A16] text-[#FDFBF7] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((lightbox.index + 1) % lightbox.photos.length)}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1E1A16]/75 hover:bg-[#1E1A16] text-[#FDFBF7] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {lightbox.photos.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex items-center justify-center gap-2.5 overflow-x-auto max-w-full py-1"
            >
              {lightbox.photos.map((photo, idx) => (
                <button
                  key={`${photo}-${idx}`}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`w-14 h-10 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                    idx === lightbox.index
                      ? 'border-[#DF9F3B] opacity-100 scale-105'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <ResilientImage
                    src={photo}
                    alt=""
                    fallbackSrc={lightbox.fallbackSrc}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
