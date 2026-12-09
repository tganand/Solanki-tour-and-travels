import { MessageCircle, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES, type CategoryId } from '../data/services';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/booking';

interface FooterProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const handleJumpCategory = (categoryId: CategoryId) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('services');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="mt-10 border-t border-[#E5DDD0] bg-[#EFE9DF]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-semibold tracking-tight text-[#1E1A16]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 text-sm text-[#5C5247] leading-relaxed max-w-sm">
              Trusted Jaisalmer hospitality for camel safaris, desert camps, heritage sightseeing,
              4x4 adventures, exotic Rajasthan tours, weddings, havelis, and private AC taxis.
            </p>
            <p className="mt-4 text-xs text-[#6B5F52]">{BUSINESS_INFO.address}</p>
            <p className="mt-1 text-xs text-[#6B5F52]">{BUSINESS_INFO.hours}</p>
          </div>

          {/* 8 Categories Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#8E5B13] mb-3.5">Explore Services</h3>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#5C5247]">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleJumpCategory(category.id)}
                  className="text-left hover:text-[#1E1A16] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact Actions */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#8E5B13] mb-3.5">Direct Travel Desk</h3>
            <p className="text-base font-semibold text-[#1E1A16] tabular-nums">
              {BUSINESS_INFO.phoneDisplay}
            </p>
            <p className="mt-1 text-xs text-[#6B5F52]">{BUSINESS_INFO.email}</p>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
              <a
                href={buildPhoneUrl()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1E1A16] bg-[#FDFBF7] hover:bg-[#E5DDD0] rounded-xl shadow-sm transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 shrink-0 text-[#8E5B13]" aria-hidden="true" />
                <span>Call Travel Desk</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2D8C9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#7C7165]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Jaisalmer · The Golden City of Rajasthan</p>
        </div>
      </div>
    </footer>
  );
}
