import { motion } from 'motion/react';
import { Check, MessageCircle, PhoneCall, Plus } from 'lucide-react';
import { IMAGES } from '../data/services';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface SignaturePackage {
  id: string;
  title: string;
  meta: string;
  summary: string;
  image: string;
}

const PACKAGES: SignaturePackage[] = [
  {
    id: 'pkg-complete-jaisalmer',
    title: 'Complete Jaisalmer Heritage & Desert Escape',
    meta: '2 Nights / 3 Days · Fort Haveli + Sam Luxury Camp + AC Cab',
    summary:
      'One night in a carved fort-view heritage haveli and one night in a lantern-lit Swiss desert camp, complete with Sonar Quila sightseeing, sunset camel ride, 4x4 dune bashing, and station or airport pickup.',
    image: '/assets/places/thar-1-1.jpg',
  },
  {
    id: 'pkg-sam-day-evening',
    title: 'Sam Dunes Sunset, Jeep & Folk Dinner',
    meta: 'Half Day · 3:00 PM – 9:30 PM · Ideal for Short Stays',
    summary:
      'Private AC cab from Jaisalmer city to Sam Dunes, open-jeep ridge ride, golden-hour camel safari, live Kalbeliya dance, and Rajasthani buffet dinner before returning comfortably to your hotel.',
    image: '/assets/places/thar-2-1.jpg',
  },
  {
    id: 'pkg-border-heritage',
    title: 'Longewala Border, Tanot Mata & Kuldhara Circuit',
    meta: 'Full Day · Private AC Innova or Sedan · Local Chauffeur',
    summary:
      'Explore the 1971 Longewala War Memorial, sacred Tanot Mata Temple, and the quiet stone lanes of Kuldhara with unhurried desert highway stops and door-to-door pickup.',
    image: '/assets/places/jsm-13-1.jpg',
  },
];

interface SignatureJourneysProps {
  selectedTripItems: string[];
  onToggleTripItem: (title: string) => void;
}

export function SignatureJourneys({
  selectedTripItems,
  onToggleTripItem,
}: SignatureJourneysProps) {
  const [primaryPkg, ...secondaryPkgs] = PACKAGES;
  const primaryIncluded = selectedTripItems.includes(primaryPkg.title);

  return (
    <section id="signature-tours" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
            Signature Jaisalmer Combinations
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
            Ready-to-book desert journeys handled end to end.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
            Prefer everything coordinated in a single message? These three traveler-favorite
            combinations bundle private transport, handpicked stays, and desert hospitality around
            your exact travel dates.
          </p>
        </div>

        {/* Balanced Asymmetric Bento: 7-col marquee package + 5-col stacked secondary packages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 soft-card soft-card-hover rounded-[26px] overflow-hidden flex flex-col"
          >
            <div className="relative overflow-hidden bg-[#ECE4D8] aspect-[16/10] lg:flex-1 lg:min-h-[300px]">
              <ResilientImage
                src={primaryPkg.image}
                alt={primaryPkg.title}
                fallbackTitle={primaryPkg.title}
                fallbackSrc={IMAGES.desertCamp}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#8E5B13]">{primaryPkg.meta}</p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16] leading-snug">
                  {primaryPkg.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
                  {primaryPkg.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFE9DF] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTripItem(primaryPkg.title)}
                  aria-pressed={primaryIncluded}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    primaryIncluded
                      ? 'bg-[#1E1A16] text-[#FDFBF7]'
                      : 'bg-[#F3E7D1] text-[#7A4B0C] hover:bg-[#E8D5B3]'
                  }`}
                >
                  {primaryIncluded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Included in Trip</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Include in Trip</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl({
                      serviceTitle: primaryPkg.title,
                      categoryName: 'Signature Package',
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp about ${primaryPkg.title}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={buildPhoneUrl()}
                    aria-label={`Call about ${primaryPkg.title}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0 text-[#8E5B13]" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryPkgs.map((pkg, idx) => {
              const included = selectedTripItems.includes(pkg.title);
              return (
                <motion.article
                  key={pkg.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx + 1) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex-1 soft-card soft-card-hover rounded-[26px] overflow-hidden flex flex-col"
                >
                  <div className="relative overflow-hidden bg-[#ECE4D8] aspect-[16/8]">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.title}
                      fallbackTitle={pkg.title}
                      fallbackSrc={IMAGES.sightseeing}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#8E5B13]">{pkg.meta}</p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1E1A16] leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5C5247] leading-relaxed">{pkg.summary}</p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => onToggleTripItem(pkg.title)}
                        aria-pressed={included}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                          included
                            ? 'bg-[#1E1A16] text-[#FDFBF7]'
                            : 'bg-[#F3E7D1] text-[#7A4B0C] hover:bg-[#E8D5B3]'
                        }`}
                      >
                        {included ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Included</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Include in Trip</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppUrl({
                            serviceTitle: pkg.title,
                            categoryName: 'Signature Package',
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp about ${pkg.title}`}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>

                        <a
                          href={buildPhoneUrl()}
                          aria-label={`Call about ${pkg.title}`}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors whitespace-nowrap"
                        >
                          <PhoneCall className="w-3.5 h-3.5 shrink-0 text-[#8E5B13]" aria-hidden="true" />
                          <span>Call</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
