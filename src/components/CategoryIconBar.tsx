import { motion } from 'motion/react';
import { CATEGORIES, type CategoryId } from '../data/services';

interface CategoryIconBarProps {
  activeCategory?: CategoryId | null;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoryIllustration({ id }: { id: CategoryId }) {
  const stroke = '#231E19';
  const crimson = '#B91C1C';
  const ochre = '#C68B2C';

  switch (id) {
    case 'camel-safari':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M8 52C20 48 44 48 56 52" stroke={ochre} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          <path
            d="M17 50L19 36C19 31 23 26 27 25C29 24.5 31 21 34 21C37.5 21 39.5 25.5 42.5 27.5C45 29 47.5 25 49 21.5C50 19.2 52.5 18.5 54.5 19.5C56 20.2 56.2 22 54.5 23L51.5 24C50 28.5 48.5 34.5 44.5 36.5L45.5 50"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M22 38L23.5 50M39.5 37.5L41 50M17 34C14 35.5 13 38 14 41" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path
            d="M27.5 25.5C30 22 36 22 39 26.5L38 34.5H27L27.5 25.5Z"
            fill={crimson}
            fillOpacity="0.16"
            stroke={crimson}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M29 31.5H36M29.5 34.5V37M35.5 34.5V37" stroke={crimson} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'desert-camp':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M46 13C43.2 13.8 41.8 16.8 42.8 19.5C43.6 21.7 45.8 23 48.2 22.8C45.6 23.8 42.4 22.5 41.2 19.8C40 17 41.4 13.8 44.2 12.8C44.8 12.6 45.4 12.7 46 13Z"
            fill={ochre}
            stroke={ochre}
            strokeWidth="1.1"
          />
          <circle cx="17" cy="18" r="1.4" fill={ochre} />
          <circle cx="24" cy="14" r="1.1" fill={ochre} />
          <path d="M32 23V16L39 18.5L32 21" fill={crimson} fillOpacity="0.2" stroke={crimson} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M11 50L32 23L53 50H11Z" stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
          <path
            d="M26 50L32 36L38 50"
            fill={crimson}
            fillOpacity="0.13"
            stroke={crimson}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M8 50H56" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'sightseeing':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M14 25C14 19 20 15 26 15C32 15 38 19 38 25"
            stroke={ochre}
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="22" cy="24" r="4.2" stroke={stroke} strokeWidth="2" />
          <path
            d="M14.5 49V35.5C14.5 32.5 17 30.5 20 30.5H24C27 30.5 29.5 32.5 29.5 35.5V49"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M18 32L26 39M25 32L18 39" stroke={crimson} strokeWidth="1.7" strokeLinecap="round" />
          <rect x="19" y="36.5" width="7" height="5" rx="1.2" fill={crimson} fillOpacity="0.18" stroke={crimson} strokeWidth="1.6" />
          <path d="M35 20.5H49" stroke={crimson} strokeWidth="2" strokeLinecap="round" />
          <path d="M38 20.5C38 17.5 40 16 42 16C44 16 46 17.5 46 20.5" stroke={crimson} strokeWidth="1.8" />
          <circle cx="42" cy="25" r="3.8" stroke={stroke} strokeWidth="2" />
          <path
            d="M35 49V36C35 33.2 37.3 31 40 31H44C46.7 31 49 33.2 49 36V49"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'adventure':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M8 50C20 43 38 43 56 49" stroke={ochre} strokeWidth="2" strokeLinecap="round" />
          <g transform="rotate(-6 32 34)">
            <path
              d="M15 38V28L23 27L28 19H43L46 27H50C51.5 27 52.5 28 52.5 29.5V38H15Z"
              stroke={stroke}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M29 27L31.5 19M38 19V27" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
            <rect x="11" y="28" width="3.5" height="8" rx="1.2" fill={crimson} fillOpacity="0.25" stroke={crimson} strokeWidth="1.6" />
            <path d="M18 33H48" stroke={crimson} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="23" cy="40" r="5" fill="#FAF4E8" stroke={stroke} strokeWidth="2.1" />
            <circle cx="23" cy="40" r="1.8" fill={crimson} />
            <circle cx="44" cy="40" r="5" fill="#FAF4E8" stroke={stroke} strokeWidth="2.1" />
            <circle cx="44" cy="40" r="1.8" fill={crimson} />
          </g>
        </svg>
      );

    case 'exotic-tours':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="44" cy="20" r="6.5" fill={crimson} fillOpacity="0.16" stroke={crimson} strokeWidth="1.9" />
          <path d="M44 10V11.5M53.5 20H55M50.5 13.5L51.8 12.2M37.5 13.5L36.2 12.2" stroke={ochre} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13 33V25H17V27H21V24H25V27H29V33" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 41C18 34 29 34 39 40C46 44 51 41 56 38" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M8 49C18 44 27 45 36 49C44 52 50 49 56 46" stroke={ochre} strokeWidth="2" strokeLinecap="round" />
          <path d="M29 49C31 44 35 42 40 40" stroke={crimson} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2.5 2.5" />
        </svg>
      );

    case 'special-events':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M46 12.5C43.5 13.2 42.3 15.8 43.2 18.2C44 20.2 46 21.3 48 21C45.6 22 42.7 20.8 41.6 18.4C40.5 16 41.8 13.1 44.2 12.3C44.8 12.1 45.4 12.2 46 12.5Z"
            fill={ochre}
          />
          <circle cx="19" cy="17" r="1.4" fill={ochre} />
          <path d="M32 23C33.8 25.2 33.8 27.4 32 28.6C30.2 27.4 30.2 25.2 32 23Z" fill={crimson} />
          <rect x="30.4" y="29" width="3.2" height="5.5" rx="0.8" stroke={stroke} strokeWidth="1.6" />
          <path d="M18 35H46" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M21 35H43L41 44H23L21 35Z"
            fill={crimson}
            fillOpacity="0.16"
            stroke={crimson}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M32 44V51M25 51H39" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M12 31V51M12 42H18V51" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 31V51M52 42H46V51" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'hotel':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M14 27C18 16 26 13 32 13C38 13 46 16 50 27"
            stroke={ochre}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path d="M12 29V49M52 34V49" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="16" y="30" width="10" height="6" rx="2.5" fill={crimson} fillOpacity="0.18" stroke={crimson} strokeWidth="1.8" />
          <path d="M12 37H52V45H12V37Z" stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
          <path
            d="M28 37H52V43H28V37Z"
            fill={crimson}
            fillOpacity="0.16"
            stroke={crimson}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 45H52" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'taxi':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="25" y="16" width="14" height="5.5" rx="1.6" fill={crimson} fillOpacity="0.2" stroke={crimson} strokeWidth="1.8" />
          <path
            d="M14 33L19 22.5C19.8 21.6 21 21.5 22.5 21.5H41.5C43 21.5 44.2 21.6 45 22.5L50 33"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <rect x="10" y="32.5" width="44" height="12.5" rx="3.5" stroke={stroke} strokeWidth="2.1" />
          <circle cx="17" cy="38.5" r="2.2" fill={crimson} />
          <circle cx="47" cy="38.5" r="2.2" fill={crimson} />
          <path d="M25 38.5H39" stroke={ochre} strokeWidth="2" strokeLinecap="round" />
          <path d="M15 45V49.5H21V45M43 45V49.5H49V45" stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function CategoryIconBar({ activeCategory = null, onSelectCategory }: CategoryIconBarProps) {
  return (
    <div
      role="navigation"
      aria-label="Explore Service Categories"
      className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-5 gap-y-7 sm:gap-x-6 lg:gap-x-4"
    >
      {CATEGORIES.map((category) => {
        const isSelected = activeCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            data-testid={`category-tile-${category.id}`}
            className="group flex flex-col items-center justify-start text-center cursor-pointer focus-visible:outline-none"
          >
            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className={`relative w-20 h-20 sm:w-[78px] sm:h-[78px] xl:w-20 xl:h-20 rounded-[22px] flex items-center justify-center transition-all duration-200 ${
                isSelected
                  ? 'bg-[#FDFBF7] ring-2 ring-[#B91C1C]/80 shadow-[0_14px_26px_-10px_rgba(165,106,20,0.42),inset_0_1px_0_rgba(255,255,255,0.95)]'
                  : 'bg-[#FAF4E8] group-hover:bg-[#FDFBF7] shadow-[8px_8px_18px_rgba(196,184,166,0.42),-6px_-6px_14px_rgba(255,253,249,0.92)] ring-1 ring-[#E9DFCF]/75 group-hover:ring-[#C68B2C]/65'
              }`}
            >
              <CategoryIllustration id={category.id} />
            </motion.div>

            <span
              className={`mt-3 font-display text-xs lg:text-[11px] xl:text-xs font-semibold tracking-[0.06em] uppercase leading-none whitespace-nowrap pb-1.5 border-b-[1.5px] transition-colors ${
                isSelected
                  ? 'text-[#B91C1C] border-[#B91C1C]'
                  : 'text-[#1E1A16] border-[#C68B2C]/75 group-hover:text-[#8E5B13] group-hover:border-[#8E5B13]'
              }`}
            >
              {category.shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
