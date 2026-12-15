import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Compass, MessageCircle, Sun, Sunset, Sunrise } from 'lucide-react';
import { IMAGES, type CategoryId } from '../data/services';
import { buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface DayStop {
  slot: 'Morning' | 'Afternoon' | 'Evening';
  title: string;
  detail: string;
}

interface DayPlan {
  id: string;
  dayNumber: string;
  label: string;
  headline: string;
  subtitle: string;
  image: string;
  fallbackImage: string;
  targetCategory: CategoryId;
  targetCategoryLabel: string;
  insiderNote: string;
  stops: DayStop[];
}

const DAY_PLANS: DayPlan[] = [
  {
    id: 'day-1',
    dayNumber: 'Day 01',
    label: 'Fort, Havelis & Gadisar',
    headline: 'Living Fort, Carved Havelis & Gadisar Dusk',
    subtitle: 'Begin at the golden heart of Jaisalmer with nine centuries of royal sandstone artistry.',
    image: '/assets/places/jsm-0-1.jpg',
    fallbackImage: IMAGES.sightseeing,
    targetCategory: 'sightseeing',
    targetCategoryLabel: 'Explore All 15 Sightseeing Places',
    insiderNote:
      'Start Patwon Ki Haveli early when morning sun illuminates the carved jharokhas, and finish at Vyas Chhatri or Cannon Point as the fort glows liquid gold.',
    stops: [
      {
        slot: 'Morning',
        title: 'Sonar Quila & 7 Carved Jain Temples',
        detail: 'Walk the living fort lanes, Raj Mahal Palace, and 12th-century carved limestone shrines.',
      },
      {
        slot: 'Afternoon',
        title: 'Patwon, Nathmal & Salim Singh Havelis',
        detail: 'Admire lace-carved balconies, twin stone elephants, and Sadar Bazaar craft workshops.',
      },
      {
        slot: 'Evening',
        title: 'Gadisar Lake Boating & Sunset Viewpoints',
        detail: 'Row past Tilon Ki Pol at golden hour and stay for the 7:30 PM musical laser show.',
      },
    ],
  },
  {
    id: 'day-2',
    dayNumber: 'Day 02',
    label: 'Ruins & Starlit Dunes',
    headline: 'Ancient Desert Ruins & Starlit Sam Sand Dunes',
    subtitle: 'Journey west past mysterious Paliwal stone villages into rolling golden sand ridges.',
    image: '/assets/places/thar-1-1.jpg',
    fallbackImage: IMAGES.desertCamp,
    targetCategory: 'desert-camp',
    targetCategoryLabel: 'Explore Desert Camps & Safaris',
    insiderNote:
      'We time your Kuldhara and Khaba Fort stops so you roll onto Sam or quiet Khuri dunes right as the afternoon heat softens into golden hour.',
    stops: [
      {
        slot: 'Morning',
        title: 'Bada Bagh, Amar Sagar & Lodurva Temple',
        detail: 'Explore royal Bhati cenotaphs and the ornate carved sandstone Toran of ancient Lodurva.',
      },
      {
        slot: 'Afternoon',
        title: 'Kuldhara Heritage Village & Khaba Fort',
        detail: 'Step through 13th-century abandoned lanes, marine fossils, and wild peacock ramparts.',
      },
      {
        slot: 'Evening',
        title: 'Camel Safari, 4x4 Jeep & Luxury Desert Camp',
        detail: 'Watch sunset over golden ridges, then enjoy Manganiyar folk music, Kalbeliya dance & bonfire.',
      },
    ],
  },
  {
    id: 'day-3',
    dayNumber: 'Day 03',
    label: 'Tanot & Longewala Border',
    headline: 'Sacred Desert Frontier & 1971 War Heritage',
    subtitle: 'Cruise endless Thar highways in a private AC vehicle to India’s western desert frontier.',
    image: '/assets/places/jsm-13-1.jpg',
    fallbackImage: IMAGES.hero,
    targetCategory: 'taxi',
    targetCategoryLabel: 'View Chauffeur-Driven Fleet',
    insiderNote:
      'Carry original Aadhaar Card or Passport for BSF Zero Line clearance — our driver handles timing and permit steps seamlessly from a 7:30 AM start.',
    stops: [
      {
        slot: 'Morning',
        title: 'Shri Tanot Mata Temple Darshan',
        detail: 'Visit the revered BSF-maintained desert miracle shrine and 1965 unexploded shells gallery.',
      },
      {
        slot: 'Afternoon',
        title: 'Indo-Pak Border Zero Line & Longewala Memorial',
        detail: 'Stand by the international border pillar and walk authentic 1971 desert bunkers & battle tanks.',
      },
      {
        slot: 'Evening',
        title: 'Smooth Return or Onward Jodhpur / Jaipur Drop',
        detail: 'Relax back in Jaisalmer’s bazaars or continue seamlessly across Rajasthan in one trusted car.',
      },
    ],
  },
];

const SEASONS = [
  {
    period: 'October – February',
    title: 'Golden Desert Winter',
    temp: '10°C – 26°C',
    copy: 'Crisp blue skies, comfortable midday sightseeing, bonfire evenings under clear Milky Way stars, and February’s iconic Desert Festival.',
  },
  {
    period: 'March – April',
    title: 'Warm Spring & Quiet Dunes',
    temp: '18°C – 35°C',
    copy: 'Uncluttered heritage havelis, vivid Holi celebrations, golden sunrise camel rides, and serene evenings on private Sam and Khuri ridges.',
  },
  {
    period: 'July – September',
    title: 'Monsoon Oasis & Heritage',
    temp: '24°C – 36°C',
    copy: 'Dramatic desert clouds over Gadisar Lake, emerald-fringed Bada Bagh gardens, wild peacocks at Khaba Fort, and peaceful haveli stays.',
  },
];

interface GoldenCityItineraryProps {
  onOpenCategory: (categoryId: CategoryId) => void;
}

export function GoldenCityItinerary({ onOpenCategory }: GoldenCityItineraryProps) {
  const [activeDayId, setActiveDayId] = useState<string>('day-1');
  const currentDay = DAY_PLANS.find((d) => d.id === activeDayId) ?? DAY_PLANS[0];

  const renderSlotIcon = (slot: DayStop['slot']) => {
    if (slot === 'Morning') return <Sunrise className="w-4 h-4 text-[#A56A14]" aria-hidden="true" />;
    if (slot === 'Afternoon') return <Sun className="w-4 h-4 text-[#A56A14]" aria-hidden="true" />;
    return <Sunset className="w-4 h-4 text-[#A56A14]" aria-hidden="true" />;
  };

  return (
    <section id="jaisalmer-guide" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading + Day Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
              Local Jaisalmer Blueprint
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
              Three golden days, paced like a local insider.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
              Not sure how to connect forts, havelis, dunes, and Longewala without rushing? Explore
              our signature 3-day rhythm — customizable for couples, families, or multi-city
              Rajasthan road trips.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Jaisalmer 3-day itinerary tabs"
            className="soft-inset rounded-2xl p-1.5 inline-grid grid-cols-3 gap-1.5 self-start lg:self-auto w-full sm:w-auto"
          >
            {DAY_PLANS.map((day) => {
              const selected = day.id === currentDay.id;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDayId(day.id)}
                  className={`px-3.5 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#FDFBF7] text-[#1E1A16] shadow-sm'
                      : 'text-[#6B5F52] hover:text-[#1E1A16]'
                  }`}
                >
                  {day.dayNumber}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Day Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDay.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="soft-card rounded-[30px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Left Editorial Photo */}
            <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[320px] bg-[#ECE4D8]">
              <ResilientImage
                src={currentDay.image}
                alt={currentDay.headline}
                fallbackTitle={currentDay.headline}
                fallbackSrc={currentDay.fallbackImage}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#19140E]/80 via-[#19140E]/18 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 text-[#FDFBF7]">
                <p className="text-xs font-medium text-[#F4D9A7] uppercase tracking-wider">
                  {currentDay.dayNumber} · {currentDay.label}
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-semibold leading-snug">
                  {currentDay.headline}
                </p>
              </div>
            </div>

            {/* Right Morning / Afternoon / Evening Flow */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-sm sm:text-base text-[#5C5247] leading-relaxed">
                  {currentDay.subtitle}
                </p>

                <div className="mt-6 space-y-4">
                  {currentDay.stops.map((stop) => (
                    <div
                      key={stop.slot}
                      className="rounded-2xl bg-[#F4EFE5]/85 p-4 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#FDFBF7] shadow-xs flex items-center justify-center shrink-0 mt-0.5">
                        {renderSlotIcon(stop.slot)}
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E5B13]">
                          {stop.slot}
                        </p>
                        <h3 className="mt-0.5 font-display text-base sm:text-lg font-semibold text-[#1E1A16]">
                          {stop.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#5C5247] leading-relaxed">
                          {stop.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs sm:text-sm text-[#5C5247] leading-relaxed flex items-start gap-2">
                  <Compass className="w-4 h-4 text-[#A56A14] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1E1A16]">Shekhawat Pacing Tip: </strong>
                    {currentDay.insiderNote}
                  </span>
                </p>
              </div>

              <div className="pt-5 border-t border-[#ECE4D8] flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl({
                    customNote: `I would like to customize the 3-Day Jaisalmer Itinerary starting with ${currentDay.dayNumber} (${currentDay.label}).`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Customize on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenCategory(currentDay.targetCategory)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{currentDay.targetCategoryLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8E5B13]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Thar Desert Seasons Almanac */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SEASONS.map((season) => (
            <div key={season.period} className="soft-card rounded-[24px] p-6">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#8E5B13]">{season.period}</span>
                <span className="font-medium text-[#6B5F52] tabular-nums">{season.temp}</span>
              </div>
              <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#1E1A16]">
                {season.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#5C5247] leading-relaxed">
                {season.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
