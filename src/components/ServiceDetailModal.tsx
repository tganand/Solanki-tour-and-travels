import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  MapPin,
  MessageCircle,
  PhoneCall,
  Plus,
  X,
} from 'lucide-react';
import { CATEGORIES, type ServiceItem } from '../data/services';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  isIncluded: boolean;
  onToggleTripItem: (title: string) => void;
  onClose: () => void;
}

export function ServiceDetailModal({
  service,
  isIncluded,
  onToggleTripItem,
  onClose,
}: ServiceDetailModalProps) {
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    setPhotoIdx(0);
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  const category = service ? CATEGORIES.find((c) => c.id === service.categoryId) : null;
  const photos = service ? (service.photos.length > 0 ? service.photos : [service.image]) : [];
  const safeIdx = photoIdx < photos.length ? photoIdx : 0;

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          key="service-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#19140E]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-[28px] overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
          >
            {/* Multi-Photo Header Carousel */}
            <div className="relative h-56 sm:h-64 shrink-0 bg-[#ECE4D8]">
              <ResilientImage
                src={photos[safeIdx] ?? service.image}
                alt={service.title}
                fallbackTitle={service.title}
                fallbackSrc={service.fallbackImage}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#19140E]/82 via-[#19140E]/20 to-transparent"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FDFBF7]/90 hover:bg-[#FDFBF7] text-[#1E1A16] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setPhotoIdx((p) => (p - 1 + photos.length) % photos.length)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1A140E]/70 hover:bg-[#1A140E] text-[#FDFBF7] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoIdx((p) => (p + 1) % photos.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1A140E]/70 hover:bg-[#1A140E] text-[#FDFBF7] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-[#1A140E]/72 text-[11px] font-medium text-[#FDFBF7] tabular-nums">
                    {safeIdx + 1} / {photos.length}
                  </span>
                </>
              )}

              <div className="absolute bottom-5 left-6 right-6 text-[#FDFBF7]">
                <p className="text-xs font-medium text-[#F4D9A7]">
                  {category?.name ?? 'Jaisalmer'} · {service.badgeLabel} · {service.duration}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-semibold leading-tight"
                >
                  {service.title}
                </h3>
              </div>
            </div>

            {/* Scrollable Body (Zero Prices) */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              <p className="font-display italic text-base text-[#8E5B13] leading-snug">
                {service.tagline}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EFE9DF] text-sm">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4B4136]">
                  <MapPin className="w-4 h-4 text-[#A56A14] shrink-0" aria-hidden="true" />
                  <span className="font-medium text-[#1E1A16]">{service.location}</span>
                </div>
                <div className="text-xs sm:text-sm text-[#5C5247]">
                  <span className="text-[#7C7165]">Duration: </span>
                  <span className="font-medium text-[#1E1A16]">{service.duration}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleTripItem(service.title)}
                  aria-pressed={isIncluded}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    isIncluded
                      ? 'bg-[#1E1A16] text-[#FDFBF7]'
                      : 'bg-[#F3E7D1] text-[#7A4B0C] hover:bg-[#E8D5B3]'
                  }`}
                >
                  {isIncluded ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Included in Trip</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Include in Trip</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#5C5247] leading-relaxed">
                {service.description}
              </p>

              {/* Timings & Shekhawat Insider Tip */}
              <div className="rounded-2xl bg-[#F4EFE5] p-4 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#A56A14] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[#4B4136]">
                    <span className="font-semibold text-[#1E1A16]">Timings &amp; Best Time: </span>
                    {service.timings}
                  </p>
                </div>
                <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#E6DBC7]">
                  <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[#4B4136]">
                    <span className="font-semibold text-[#8E5B13]">Shekhawat Insider Tip: </span>
                    {service.insiderTip}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-semibold text-[#8E5B13] mb-3">
                    Experience Highlights
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#1E1A16]">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#A56A14] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#8E5B13] mb-3">What Is Included</h4>
                  <ul className="space-y-2.5 text-sm text-[#5C5247]">
                    {service.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sticky Footer with Direct WhatsApp & Call Actions */}
            <div className="p-5 sm:px-8 border-t border-[#EFE9DF] bg-[#F7F4EE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <p className="text-xs text-[#6B5F52]">
                Instant confirmation with Shekhawat Tours and Travels, Jaisalmer.
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl({
                    serviceTitle: service.title,
                    categoryName: category?.name,
                    subCategory: service.subCategory,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={buildPhoneUrl()}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1E1A16] bg-[#FDFBF7] hover:bg-[#EFE9DF] rounded-xl shadow-sm transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 shrink-0 text-[#8E5B13]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
