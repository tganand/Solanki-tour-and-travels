import { ArrowUpRight } from 'lucide-react';
import { type CategoryId } from '../data/services';
import { CategoryIconBar } from './CategoryIconBar';

interface CategoryPortalSectionProps {
  onOpenCategory: (categoryId: CategoryId) => void;
  selectedTripCount: number;
}

export function CategoryPortalSection({
  onOpenCategory,
  selectedTripCount,
}: CategoryPortalSectionProps) {
  return (
    <section id="services" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
              Curated Jaisalmer &amp; Rajasthan Divisions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
              Choose an experience to explore its full collection.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
              Tap any of our eight divisions below to open its dedicated page with multi-photo
              guides, timings, Shekhawat insider tips, and instant WhatsApp or call booking.
            </p>
          </div>

          {selectedTripCount > 0 && (
            <a
              href="#plan-trip"
              data-testid="home-trip-selection-jump"
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E1A16] text-[#FDFBF7] text-xs font-semibold hover:bg-[#352E27] transition-colors whitespace-nowrap"
            >
              <span>
                {selectedTripCount} {selectedTripCount === 1 ? 'Place' : 'Places'} in Your Trip Plan
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Clean Soft-UI 8-Category Portal Card — clicking any tile opens its dedicated page */}
        <div className="soft-card rounded-[30px] px-5 py-8 sm:px-8 sm:py-10">
          <CategoryIconBar onSelectCategory={onOpenCategory} />
        </div>
      </div>
    </section>
  );
}
