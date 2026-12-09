import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MessageCircle, PhoneCall, X } from 'lucide-react';
import { CATEGORIES, type ServiceItem } from '../data/services';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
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
          className="fixed inset-0 z-50 bg-[#19140E]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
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
            {/* Header Photo */}
            <div className="relative h-52 sm:h-60 shrink-0 bg-[#ECE4D8]">
              <ResilientImage
                src={service.image}
                alt={service.title}
                fallbackTitle={service.title}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#19140E]/75 via-[#19140E]/20 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FDFBF7]/90 hover:bg-[#FDFBF7] text-[#1E1A16] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-[#FDFBF7]">
                <p className="text-xs font-medium text-[#F4D9A7]">
                  {category?.name ?? 'Jaisalmer'} · {service.subCategory} · {service.duration}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-semibold leading-tight"
                >
                  {service.title}
                </h3>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFE9DF] text-sm">
                <div>
                  <span className="block text-xs text-[#7C7165]">Starting Tariff</span>
                  <span className="text-lg font-semibold text-[#1E1A16] tabular-nums">
                    {service.priceFrom}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#7C7165]">Best Time</span>
                  <span className="font-medium text-[#1E1A16]">{service.bestTime}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#7C7165]">Duration</span>
                  <span className="font-medium text-[#1E1A16]">{service.duration}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#5C5247] leading-relaxed">
                {service.description}
              </p>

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
                  <span>Book on WhatsApp</span>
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
