import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Lightbulb,
  MapPin,
  MessageCircle,
  PhoneCall,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  SERVICES,
  type CategoryId,
  type CategoryMeta,
  type ServiceItem,
} from '../data/services';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  filterServices,
  getSubCategoriesForCategory,
} from '../utils/booking';
import { CategoryIconBar } from './CategoryIconBar';
import { type LightboxState } from './PhotoLightbox';
import { ResilientImage } from './ResilientImage';

interface CategoryPageProps {
  categoryId: CategoryId;
  onSelectCategory: (categoryId: CategoryId) => void;
  onBackHome: (scrollToId?: string) => void;
  onInspectService: (service: ServiceItem) => void;
  selectedTripItems: string[];
  onToggleTripItem: (title: string) => void;
  onOpenLightbox: (lightbox: LightboxState) => void;
}

interface RichServiceCardProps {
  service: ServiceItem;
  categoryName: string;
  isIncluded: boolean;
  onToggleTripItem: (title: string) => void;
  onInspectService: (service: ServiceItem) => void;
  onOpenLightbox: (lightbox: LightboxState) => void;
}

function RichServiceCard({
  service,
  categoryName,
  isIncluded,
  onToggleTripItem,
  onInspectService,
  onOpenLightbox,
}: RichServiceCardProps) {
  const photos = service.photos.length > 0 ? service.photos : [service.image];
  const [photoIdx, setPhotoIdx] = useState(0);

  const safeIdx = photoIdx < photos.length ? photoIdx : 0;
  const activePhoto = photos[safeIdx];
  const hasCarousel = photos.length > 1;

  const whatsappHref = buildWhatsAppUrl({
    serviceTitle: service.title,
    categoryName,
    subCategory: service.subCategory,
  });
  const phoneHref = buildPhoneUrl();

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      data-testid={`service-card-${service.id}`}
      className="soft-card soft-card-hover rounded-[26px] overflow-hidden flex flex-col"
    >
      {/* Multi-Photo Carousel Stage */}
      <div className="relative aspect-[16/11] overflow-hidden bg-[#ECE4D8] group">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              title: service.title,
              photos,
              index: safeIdx,
              fallbackSrc: service.fallbackImage,
            })
          }
          aria-label={`Open full photo gallery for ${service.title}`}
          className="block w-full h-full cursor-zoom-in focus-visible:outline-none"
        >
          <ResilientImage
            src={activePhoto}
            alt={`${service.title} — ${categoryName} by Shekhawat Tours and Travels (photo ${safeIdx + 1})`}
            fallbackTitle={service.title}
            fallbackSrc={service.fallbackImage}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#17120C]/55 to-transparent"
        />

        <div className="pointer-events-none absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-[#1A140E]/72 backdrop-blur-xs text-[11px] font-medium tracking-wide text-[#FDFBF7]">
            {service.badgeLabel}
          </span>
          <span
            data-testid={`photo-counter-${service.id}`}
            className="px-2.5 py-1 rounded-lg bg-[#1A140E]/72 backdrop-blur-xs text-[11px] font-medium text-[#FDFBF7] tabular-nums inline-flex items-center gap-1.5"
          >
            <span>
              {safeIdx + 1} / {photos.length}
            </span>
            <Expand className="w-3 h-3 opacity-80" aria-hidden="true" />
          </span>
        </div>

        {hasCarousel && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous photo of ${service.title}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1A140E]/68 hover:bg-[#1A140E]/90 text-[#FDFBF7] flex items-center justify-center shadow-md transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next photo of ${service.title}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1A140E]/68 hover:bg-[#1A140E]/90 text-[#FDFBF7] flex items-center justify-center shadow-md transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-1.5">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIdx(idx);
                  }}
                  aria-label={`Show photo ${idx + 1} of ${service.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIdx ? 'w-5 bg-[#FDFBF7]' : 'w-1.5 bg-[#FDFBF7]/55 hover:bg-[#FDFBF7]/85'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Rich Editorial Card Body (Zero Prices) */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-[#7C7165]">
          <span className="font-semibold text-[#8E5B13] truncate">{service.subCategory}</span>
          <span className="text-[#6B5F52] shrink-0">{service.duration}</span>
        </div>

        <h3 className="mt-2 font-display text-xl sm:text-[22px] font-semibold text-[#1E1A16] leading-snug">
          {service.title}
        </h3>

        <p className="mt-1.5 font-display italic text-sm text-[#8E5B13] leading-snug">
          {service.tagline}
        </p>

        <p className="mt-3 text-sm text-[#5C5247] leading-relaxed">{service.description}</p>

        {/* Highlights, Timings & Shekhawat Insider Tip */}
        <div className="mt-4 rounded-2xl bg-[#F4EFE5]/85 p-4 space-y-2.5 text-xs sm:text-[13px] leading-relaxed">
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#A56A14] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[#4B4136]">
              <span className="font-semibold text-[#1E1A16]">Highlights: </span>
              {service.highlightsText}
            </p>
          </div>

          <div className="flex items-start gap-2.5 pt-2 border-t border-[#E8DEC9]/75">
            <Clock className="w-3.5 h-3.5 text-[#A56A14] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[#4B4136]">
              <span className="font-semibold text-[#1E1A16]">Timings &amp; Best Time: </span>
              {service.timings}
            </p>
          </div>

          <div className="flex items-start gap-2.5 pt-2 border-t border-[#E8DEC9]/75">
            <Lightbulb className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[#4B4136]">
              <span className="font-semibold text-[#8E5B13]">Shekhawat Insider Tip: </span>
              {service.insiderTip}
            </p>
          </div>
        </div>

        {/* Location + Details + Include in Trip */}
        <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#EFE9DF]">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5247] min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#A56A14] shrink-0" aria-hidden="true" />
            <span className="truncate">{service.location}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onInspectService(service)}
              aria-label={`View full details for ${service.title}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#7C7165] hover:text-[#1E1A16] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onToggleTripItem(service.title)}
              aria-pressed={isIncluded}
              data-testid={`include-trip-${service.id}`}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                isIncluded
                  ? 'bg-[#1E1A16] text-[#FDFBF7] shadow-sm'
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
        </div>

        {/* Direct WhatsApp & Phone Call Actions on EVERY service */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp about ${service.title}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl shadow-[0_6px_14px_-6px_rgba(21,128,61,0.45)] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href={phoneHref}
            aria-label={`Call about ${service.title}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4 shrink-0 text-[#8E5B13]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function CategoryPage({
  categoryId,
  onSelectCategory,
  onBackHome,
  onInspectService,
  selectedTripItems,
  onToggleTripItem,
  onOpenLightbox,
}: CategoryPageProps) {
  const [activeSubCategory, setActiveSubCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryMap = useMemo(() => {
    const map = new Map<CategoryId, CategoryMeta>();
    for (const cat of CATEGORIES) {
      map.set(cat.id, cat);
    }
    return map;
  }, []);

  const currentCategory = categoryMap.get(categoryId) ?? CATEGORIES[0];

  const subCategories = useMemo(
    () => getSubCategoriesForCategory(SERVICES, currentCategory.id),
    [currentCategory.id]
  );

  const filteredServices = useMemo(
    () =>
      filterServices(SERVICES, {
        categoryId: currentCategory.id,
        subCategory: activeSubCategory,
        searchQuery,
      }),
    [currentCategory.id, activeSubCategory, searchQuery]
  );

  const handleSwitchCategory = (nextId: CategoryId) => {
    setActiveSubCategory('All');
    setSearchQuery('');
    onSelectCategory(nextId);
  };

  return (
    <section
      data-testid={`category-page-${currentCategory.id}`}
      className="pt-6 pb-16 sm:pt-10 sm:pb-20 min-h-[75vh]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Back Bar & Trip Plan Jump */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => onBackHome()}
            data-testid="back-to-home-btn"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#FDFBF7] hover:bg-[#EFE9DF] rounded-xl shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#8E5B13]" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          {selectedTripItems.length > 0 && (
            <button
              type="button"
              onClick={() => onBackHome('plan-trip')}
              data-testid="category-trip-selection-jump"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1E1A16] text-[#FDFBF7] text-xs font-semibold hover:bg-[#352E27] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {selectedTripItems.length}{' '}
                {selectedTripItems.length === 1 ? 'Place' : 'Places'} in Trip Plan · Request Quote
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Dedicated Category Editorial Banner */}
        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="soft-card rounded-[30px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px]">
            <ResilientImage
              src={currentCategory.image}
              alt={`${currentCategory.name} by Shekhawat Tours and Travels`}
              fallbackTitle={currentCategory.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-t ${currentCategory.accentTone} lg:hidden`}
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#8E5B13]">
                Division {currentCategory.number} · {currentCategory.locationNote}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
                {currentCategory.name}: {currentCategory.headline}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#5C5247] leading-relaxed">
                {currentCategory.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#ECE4D8]">
              <a
                href={buildWhatsAppUrl({ categoryName: currentCategory.name })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp for {currentCategory.name}</span>
              </a>
              <a
                href={buildPhoneUrl()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 shrink-0 text-[#8E5B13]" aria-hidden="true" />
                <span>Call Travel Desk</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Sub-Category Filter Strip & Scoped Search */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSubCategory('All')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                activeSubCategory === 'All'
                  ? 'bg-[#1E1A16] text-[#FDFBF7] shadow-sm'
                  : 'bg-[#EFE9DF] text-[#5C5247] hover:bg-[#E5DDD0] hover:text-[#1E1A16]'
              }`}
            >
              All {currentCategory.name}
            </button>
            {subCategories.map((sub) => {
              const active = activeSubCategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveSubCategory(sub)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#A56A14] text-white shadow-sm'
                      : 'bg-[#EFE9DF] text-[#5C5247] hover:bg-[#E5DDD0] hover:text-[#1E1A16]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <label htmlFor="category-service-search" className="sr-only">
              Search within {currentCategory.name}
            </label>
            <Search
              className="w-4 h-4 text-[#7C7165] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="category-service-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search in ${currentCategory.name}...`}
              className="w-full soft-inset rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#1E1A16] placeholder:text-[#8A7E70] border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#6B5F52] hover:bg-[#E5DDD0] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-5 mb-5 text-xs sm:text-sm text-[#6B5F52] tabular-nums">
          Showing <span className="font-semibold text-[#1E1A16]">{filteredServices.length}</span>{' '}
          {filteredServices.length === 1 ? 'experience' : 'experiences'} in {currentCategory.name}
          {activeSubCategory !== 'All' ? ` · ${activeSubCategory}` : ''}
        </p>

        {/* Rich Multi-Photo Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="soft-card rounded-3xl p-10 text-center">
            <p className="font-display text-2xl text-[#1E1A16]">No matching results</p>
            <p className="mt-2 text-sm text-[#5C5247]">
              Try clearing your filter or message Shekhawat Tours and Travels on WhatsApp for a
              custom arrangement.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveSubCategory('All');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-medium rounded-xl bg-[#EFE9DF] text-[#1E1A16] hover:bg-[#E5DDD0] transition-colors cursor-pointer"
            >
              Show All {currentCategory.name}
            </button>
          </div>
        ) : (
          <motion.div
            layout
            data-testid="services-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <RichServiceCard
                  key={service.id}
                  service={service}
                  categoryName={currentCategory.name}
                  isIncluded={selectedTripItems.includes(service.title)}
                  onToggleTripItem={onToggleTripItem}
                  onInspectService={onInspectService}
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Explore Other Divisions Switcher at Bottom of Category Page */}
        <div className="mt-16 pt-12 border-t border-[#E5DDD0]">
          <div className="mb-7">
            <p className="text-xs font-medium text-[#8E5B13] mb-1.5">Continue Exploring</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16]">
              Switch to another Jaisalmer division
            </h2>
          </div>
          <div className="soft-card rounded-[28px] px-5 py-7 sm:px-8 sm:py-9">
            <CategoryIconBar
              activeCategory={currentCategory.id}
              onSelectCategory={handleSwitchCategory}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
