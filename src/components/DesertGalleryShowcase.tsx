import { motion } from 'motion/react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { IMAGES, type CategoryId } from '../data/services';
import { type LightboxState } from './PhotoLightbox';
import { ResilientImage } from './ResilientImage';

interface GalleryPostcard {
  id: string;
  title: string;
  location: string;
  src: string;
  fallbackSrc: string;
  categoryId: CategoryId;
  categoryLabel: string;
  layoutClass: string;
}

const POSTCARDS: GalleryPostcard[] = [
  {
    id: 'gal-sonar-quila',
    title: 'Jaisalmer Fort (Sonar Quila)',
    location: 'Trikuta Hill · Living Sandstone Citadel',
    src: '/assets/places/jsm-0-1.jpg',
    fallbackSrc: IMAGES.sightseeing,
    categoryId: 'sightseeing',
    categoryLabel: 'Sightseeing',
    layoutClass:
      'sm:col-span-2 lg:col-span-7 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[380px]',
  },
  {
    id: 'gal-candlelight',
    title: 'Private Candlelight Dunes',
    location: 'Sam & Khuri · Lantern-Lit Dining',
    src: '/assets/places/thar-0-1.jpg',
    fallbackSrc: IMAGES.heritage,
    categoryId: 'special-events',
    categoryLabel: 'Special Events',
    layoutClass:
      'lg:col-span-5 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[380px]',
  },
  {
    id: 'gal-gadisar',
    title: 'Gadisar Lake Pavilion',
    location: 'Tilon Ki Pol · Sunrise Boating',
    src: '/assets/places/jsm-4-1.jpg',
    fallbackSrc: IMAGES.sightseeing,
    categoryId: 'sightseeing',
    categoryLabel: 'Sightseeing',
    layoutClass:
      'lg:col-span-4 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[290px]',
  },
  {
    id: 'gal-bada-bagh',
    title: 'Bada Bagh Ki Chhatriyan',
    location: 'Royal Bhati Sandstone Cenotaphs',
    src: '/assets/places/jsm-5-1.jpg',
    fallbackSrc: IMAGES.sightseeing,
    categoryId: 'sightseeing',
    categoryLabel: 'Sightseeing',
    layoutClass:
      'lg:col-span-4 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[290px]',
  },
  {
    id: 'gal-adventure',
    title: '4x4 Thar Jeep & Dunes',
    location: 'Sam Adventure Zone · Sunset Ridges',
    src: '/assets/places/thar-2-1.jpg',
    fallbackSrc: IMAGES.adventure,
    categoryId: 'adventure',
    categoryLabel: 'Adventure',
    layoutClass:
      'lg:col-span-4 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[290px]',
  },
  {
    id: 'gal-patwon',
    title: 'Patwon Ki Haveli Carvings',
    location: 'Old City Lanes · 60+ Jharokhas',
    src: '/assets/places/jsm-1-1.jpg',
    fallbackSrc: IMAGES.heritage,
    categoryId: 'sightseeing',
    categoryLabel: 'Sightseeing',
    layoutClass:
      'lg:col-span-5 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[360px]',
  },
  {
    id: 'gal-bonfire-camp',
    title: 'Starlit Folk Nights & Luxury Camps',
    location: 'Thar Desert · Manganiyar Music & Bonfires',
    src: '/assets/places/thar-3-1.jpg',
    fallbackSrc: IMAGES.desertCamp,
    categoryId: 'desert-camp',
    categoryLabel: 'Desert Camp',
    layoutClass:
      'lg:col-span-7 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[360px]',
  },
];

interface DesertGalleryShowcaseProps {
  onOpenCategory: (categoryId: CategoryId) => void;
  onOpenLightbox: (lightbox: LightboxState) => void;
}

export function DesertGalleryShowcase({
  onOpenCategory,
  onOpenLightbox,
}: DesertGalleryShowcaseProps) {
  const allPhotos = POSTCARDS.map((p) => p.src);

  return (
    <section id="gallery" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
              Real Moments Across the Thar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
              Postcards from the Golden City &amp; quiet dunes.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
              Tap any photograph to inspect it full-screen, or jump directly into its experience
              division to plan your visit.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCategory('sightseeing')}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Open Sightseeing Collection</span>
            <ArrowUpRight className="w-4 h-4 text-[#8E5B13]" aria-hidden="true" />
          </button>
        </div>

        {/* Mathematically aligned responsive photo mosaic: 1-col mobile, 1+2+2+2 tablet, 12-col editorial desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {POSTCARDS.map((card, idx) => (
            <motion.figure
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative w-full min-w-0 m-0 overflow-hidden rounded-[24px] soft-card ${card.layoutClass}`}
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: `${card.title} — ${card.location}`,
                    photos: allPhotos,
                    index: idx,
                    fallbackSrc: card.fallbackSrc,
                  })
                }
                aria-label={`Inspect ${card.title} in full-screen gallery`}
                className="absolute inset-0 block w-full h-full cursor-zoom-in focus-visible:outline-none"
              >
                <ResilientImage
                  src={card.src}
                  alt={`${card.title} in Jaisalmer`}
                  fallbackTitle={card.title}
                  fallbackSrc={card.fallbackSrc}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </button>

              {/* Editorial Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18130D]/90 via-[#18130D]/20 to-transparent"
              />

              {/* Top-left category jump link + top-right fullscreen expand button */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                <button
                  type="button"
                  onClick={() => onOpenCategory(card.categoryId)}
                  className="pointer-events-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#18130D]/55 hover:bg-[#18130D]/80 backdrop-blur-xs text-[11px] font-semibold text-[#FDFBF7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{card.categoryLabel}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#F4D9A7]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: `${card.title} — ${card.location}`,
                      photos: allPhotos,
                      index: idx,
                      fallbackSrc: card.fallbackSrc,
                    })
                  }
                  aria-label={`Expand ${card.title}`}
                  className="pointer-events-auto w-8 h-8 rounded-full bg-[#18130D]/55 hover:bg-[#18130D]/80 backdrop-blur-xs text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Clean full-width bottom caption so titles never truncate awkwardly */}
              <figcaption className="pointer-events-none absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5">
                <p className="text-[11px] font-medium text-[#F4D9A7] leading-snug">
                  {card.location}
                </p>
                <p className="mt-0.5 font-display text-lg sm:text-xl font-semibold text-[#FDFBF7] leading-tight">
                  {card.title}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
