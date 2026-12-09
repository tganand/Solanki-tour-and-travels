import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, PhoneCall, Search, X } from 'lucide-react';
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
import { ResilientImage } from './ResilientImage';

interface ServiceCatalogProps {
  activeCategory: CategoryId | 'all';
  onSelectCategory: (categoryId: CategoryId | 'all') => void;
  onInspectService: (service: ServiceItem) => void;
}

export function ServiceCatalog({
  activeCategory,
  onSelectCategory,
  onInspectService,
}: ServiceCatalogProps) {
  const [activeSubCategory, setActiveSubCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryMap = useMemo(() => {
    const map = new Map<CategoryId, CategoryMeta>();
    for (const cat of CATEGORIES) {
      map.set(cat.id, cat);
    }
    return map;
  }, []);

  const currentCategoryMeta =
    activeCategory !== 'all' ? categoryMap.get(activeCategory) ?? null : null;

  const subCategories = useMemo(() => {
    if (activeCategory === 'all') return [];
    return getSubCategoriesForCategory(SERVICES, activeCategory);
  }, [activeCategory]);

  const filteredServices = useMemo(
    () =>
      filterServices(SERVICES, {
        categoryId: activeCategory,
        subCategory: activeSubCategory,
        searchQuery,
      }),
    [activeCategory, activeSubCategory, searchQuery]
  );

  const handleCategoryChange = (next: CategoryId | 'all') => {
    onSelectCategory(next);
    setActiveSubCategory('All');
  };

  return (
    <section id="services" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading + Clean Soft-Inset Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
              Curated Jaisalmer Experiences
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
              Eight divisions of desert travel, tailored by sub-category.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
              Select a category below to explore specialized sub-categories. Every offering connects
              you directly to our Jaisalmer desk on WhatsApp or phone.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <label htmlFor="service-search" className="sr-only">
              Search Jaisalmer tours, camps, hotels, or taxis
            </label>
            <Search
              className="w-4 h-4 text-[#7C7165] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search safari, Longewala, haveli..."
              className="w-full soft-inset rounded-2xl pl-10 pr-10 py-3 text-sm text-[#1E1A16] placeholder:text-[#8A7E70] border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#6B5F52] hover:bg-[#E5DDD0] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Soft-UI 8-Category Tactile Navigation Bar */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="soft-inset rounded-2xl p-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`relative px-4 py-2.5 text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'text-[#1E1A16]'
                : 'text-[#6B5F52] hover:text-[#1E1A16]'
            }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="activeCategorySurface"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-xl soft-pill-active"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">All Services</span>
          </button>

          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category.id)}
                className={`relative px-4 py-2.5 text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected ? 'text-[#1E1A16]' : 'text-[#6B5F52] hover:text-[#1E1A16]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeCategorySurface"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl soft-pill-active"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Category Editorial Spotlight + Sub-Category Filter Strip */}
        <AnimatePresence mode="wait">
          {currentCategoryMeta && (
            <motion.div
              key={currentCategoryMeta.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 soft-card rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px]">
                <ResilientImage
                  src={currentCategoryMeta.image}
                  alt={`${currentCategoryMeta.name} in Jaisalmer`}
                  fallbackTitle={currentCategoryMeta.name}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-t ${currentCategoryMeta.accentTone} lg:hidden`}
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#8E5B13]">
                    {currentCategoryMeta.number}. {currentCategoryMeta.name} ·{' '}
                    {currentCategoryMeta.locationNote}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16] [text-wrap:balance]">
                    {currentCategoryMeta.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#5C5247] leading-relaxed">
                    {currentCategoryMeta.description}
                  </p>
                </div>

                {/* Sub-Category Filter Bar inside this Category */}
                <div className="pt-5 border-t border-[#ECE4D8] space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#7C7165] mb-3">
                      Sub-Categories in {currentCategoryMeta.name}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveSubCategory('All')}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                          activeSubCategory === 'All'
                            ? 'bg-[#1E1A16] text-[#FDFBF7] shadow-sm'
                            : 'bg-[#EFE9DF] text-[#5C5247] hover:bg-[#E5DDD0] hover:text-[#1E1A16]'
                        }`}
                      >
                        All {currentCategoryMeta.name}
                      </button>

                      {subCategories.map((sub) => {
                        const active = activeSubCategory === sub;
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => setActiveSubCategory(sub)}
                            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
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
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildWhatsAppUrl({ categoryName: currentCategoryMeta.name })}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp for ${currentCategoryMeta.name} packages`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp for {currentCategoryMeta.name}</span>
                    </a>
                    <a
                      href={buildPhoneUrl()}
                      aria-label={`Call for ${currentCategoryMeta.name} inquiry`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <PhoneCall className="w-4 h-4 shrink-0 text-[#8E5B13]" aria-hidden="true" />
                      <span>Call Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Result Count Summary */}
        <div className="mt-7 mb-5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#6B5F52]">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#1E1A16]">{filteredServices.length}</span>{' '}
            {filteredServices.length === 1 ? 'experience' : 'experiences'}
            {currentCategoryMeta ? ` in ${currentCategoryMeta.name}` : ' across all 8 Jaisalmer categories'}
            {activeSubCategory !== 'All' ? ` · ${activeSubCategory}` : ''}
          </p>
          {(activeCategory !== 'all' || searchQuery.trim().length > 0) && (
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('all');
                setSearchQuery('');
              }}
              className="text-xs font-medium text-[#8E5B13] hover:text-[#1E1A16] underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Service Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="soft-card rounded-3xl p-10 text-center">
            <p className="font-display text-2xl text-[#1E1A16]">No matching services found</p>
            <p className="mt-2 text-sm text-[#5C5247]">
              Try clearing your search or contact our Jaisalmer travel desk directly on WhatsApp for
              a bespoke itinerary.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveSubCategory('All');
                }}
                className="px-5 py-2.5 text-sm font-medium rounded-xl bg-[#EFE9DF] text-[#1E1A16] hover:bg-[#E5DDD0] transition-colors cursor-pointer"
              >
                Show All Experiences
              </button>
              <a
                href={buildWhatsAppUrl({ customNote: `Looking for: ${searchQuery}` })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <motion.div
            layout
            data-testid="services-grid"
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 ${
              activeCategory === 'all' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => {
                const cat = categoryMap.get(service.categoryId);
                const categoryName = cat?.name ?? 'Jaisalmer Service';
                const whatsappHref = buildWhatsAppUrl({
                  serviceTitle: service.title,
                  categoryName,
                  subCategory: service.subCategory,
                });
                const phoneHref = buildPhoneUrl();

                return (
                  <motion.article
                    key={service.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="soft-card soft-card-hover rounded-[24px] overflow-hidden flex flex-col"
                  >
                    {/* Card Media */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE4D8]">
                      <ResilientImage
                        src={service.image}
                        alt={`${service.title} — ${categoryName} by Shekhawat Tours and Travels`}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-1">
                      {/* Clean unboxed metadata (zero-pill rule) */}
                      <div className="flex items-center gap-2 text-xs text-[#7C7165] flex-wrap">
                        <span className="font-medium text-[#8E5B13]">{categoryName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.subCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.duration}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold text-[#1E1A16] leading-snug">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#5C5247] leading-relaxed">
                        {service.description}
                      </p>

                      {/* Key highlight line & price */}
                      <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex items-baseline justify-between gap-4">
                        <div>
                          <span className="block text-[11px] text-[#7C7165]">Starting Tariff</span>
                          <span className="text-base font-semibold text-[#1E1A16] tabular-nums">
                            {service.priceFrom}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onInspectService(service)}
                          aria-label={`View itinerary and details for ${service.title}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E5B13] hover:text-[#1E1A16] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Mandatory WhatsApp & Phone Call Actions on EVERY service */}
                      <div className="mt-4 grid grid-cols-2 gap-2.5 pt-1">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp about ${service.title}`}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl shadow-[0_6px_14px_-6px_rgba(21,128,61,0.5)] transition-colors whitespace-nowrap"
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
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
