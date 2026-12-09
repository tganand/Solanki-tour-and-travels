import { motion } from 'motion/react';
import { ArrowDownRight, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, type CategoryId } from '../data/services';
import { buildPhoneUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  ready: boolean;
  onSelectCategory: (categoryId: CategoryId) => void;
}

const QUICK_HIGHLIGHTS: { label: string; detail: string; categoryId: CategoryId }[] = [
  {
    label: 'Camel & Jeep Safaris',
    detail: 'Sam & quiet Khuri sunset dunes',
    categoryId: 'camel-safari',
  },
  {
    label: 'Luxury Desert Camps',
    detail: 'Swiss tents, folk nights & dining',
    categoryId: 'desert-camp',
  },
  {
    label: 'Forts, Havelis & Border',
    detail: 'Sonar Quila, Kuldhara & Longewala',
    categoryId: 'sightseeing',
  },
  {
    label: 'Hotels, Events & Taxis',
    detail: 'Heritage stays & 24/7 AC fleet',
    categoryId: 'taxi',
  },
];

export function Hero({ ready, onSelectCategory }: HeroProps) {
  const handleQuickJump = (categoryId: CategoryId) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('services');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="pt-6 pb-10 sm:pt-8 sm:pb-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Dominant editorial 16:9 golden Jaisalmer hero stage */}
        <motion.div
          initial={{ opacity: 0.92, scale: 0.985 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0.92, scale: 0.985 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] soft-card min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-end"
        >
          <motion.div
            initial={{ scale: 1.07 }}
            animate={ready ? { scale: 1 } : { scale: 1.07 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={IMAGES.hero}
              alt="Golden sunset over Jaisalmer Sonar Quila fort and sweeping Thar Desert sand dunes with camel riders"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Measured contrast scrim for crisp WCAG AA readability across mobile and desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#18130D]/95 via-[#18130D]/68 to-[#18130D]/38 sm:via-[#18130D]/48 sm:to-[#18130D]/14"
          />

          <div className="relative z-10 w-full px-6 pt-16 pb-8 sm:p-12 lg:p-14">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium text-[#F4D9A7] tracking-wide mb-3"
            >
              Jaisalmer, Rajasthan · Local Family-Run Travel Desk Since 2011
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.25rem,4.3vw,3.85rem)] leading-[1.08] font-semibold text-[#FDFBF7] max-w-3xl [text-wrap:balance]"
            >
              Experience the Golden City with warmth, calm, and local mastery.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-sm sm:text-base text-[#EFE8DC] max-w-2xl leading-relaxed"
            >
              Shekhawat Tours and Travels curates camel safaris, lantern-lit desert camps, heritage
              sightseeing, 4x4 adventures, exotic Rajasthan circuits, weddings, haveli hotels, and
              private AC taxis — with direct WhatsApp and call booking on every service.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1E1A16] bg-[#FDFBF7] hover:bg-[#F3E7D1] rounded-xl shadow-md transition-colors whitespace-nowrap"
              >
                <span>Explore All 8 Categories</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildPhoneUrl()}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FDFBF7] bg-[#1E1A16]/60 hover:bg-[#1E1A16]/80 backdrop-blur-sm border border-[#FDFBF7]/25 rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Full-width 4-column Soft UI Quick-Access Strip below the hero */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_HIGHLIGHTS.map((item, idx) => (
            <motion.button
              key={item.label}
              type="button"
              onClick={() => handleQuickJump(item.categoryId)}
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{
                duration: 0.55,
                delay: 0.32 + idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group text-left soft-card soft-card-hover rounded-2xl px-5 py-4 cursor-pointer flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1E1A16] group-hover:text-[#8E5B13] transition-colors truncate">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-[#6B5F52] truncate">{item.detail}</p>
              </div>
              <ArrowDownRight
                className="w-4 h-4 text-[#A56A14] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
