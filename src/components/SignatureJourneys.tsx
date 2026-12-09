import { motion } from 'motion/react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { IMAGES } from '../data/services';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface SignaturePackage {
  id: string;
  title: string;
  meta: string;
  summary: string;
  price: string;
  image: string;
  featuredWide?: boolean;
}

const PACKAGES: SignaturePackage[] = [
  {
    id: 'pkg-complete-jaisalmer',
    title: 'Complete Jaisalmer Heritage & Desert Escape',
    meta: '2 Nights / 3 Days · Fort Haveli + Sam Luxury Camp + AC Cab',
    summary:
      'One night in a carved fort-view heritage haveli and one night in a lantern-lit Swiss desert camp, complete with Sonar Quila sightseeing, sunset camel ride, 4x4 dune bashing, and station or airport pickup.',
    price: 'From ₹9,800 / guest',
    image: IMAGES.desertCamp,
    featuredWide: true,
  },
  {
    id: 'pkg-sam-day-evening',
    title: 'Sam Dunes Sunset, Jeep & Folk Dinner',
    meta: 'Half Day · 3:00 PM – 9:30 PM · Ideal for Short Stays',
    summary:
      'Private AC cab from Jaisalmer city to Sam Dunes, open-jeep ridge ride, golden-hour camel safari, live Kalbeliya dance, and Rajasthani buffet dinner before returning comfortably to your hotel.',
    price: 'From ₹3,400 / guest',
    image: IMAGES.adventure,
  },
  {
    id: 'pkg-border-heritage',
    title: 'Longewala Border, Tanot Mata & Kuldhara Circuit',
    meta: 'Full Day · Private AC Innova or Sedan · Local Chauffeur',
    summary:
      'Explore the 1971 Longewala War Memorial, sacred Tanot Mata Temple, and the quiet stone lanes of Kuldhara with unhurried desert highway stops and door-to-door pickup.',
    price: 'From ₹4,200 / cab',
    image: IMAGES.sightseeing,
  },
];

export function SignatureJourneys() {
  const [primaryPkg, ...secondaryPkgs] = PACKAGES;

  return (
    <section id="signature-tours" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
            Signature Jaisalmer Packages
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
            Ready-to-book desert combinations handled end to end.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
            Prefer everything coordinated in a single message? These three traveler-favorite
            combinations bundle transport, stays, and desert experiences with transparent pricing.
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
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#7C7165]">{primaryPkg.meta}</p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16] leading-snug">
                  {primaryPkg.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#5C5247] leading-relaxed">
                  {primaryPkg.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFE9DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-base font-semibold text-[#1E1A16] tabular-nums">
                  {primaryPkg.price}
                </span>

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
            {secondaryPkgs.map((pkg, idx) => (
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
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#7C7165]">{pkg.meta}</p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1E1A16] leading-snug">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C5247] leading-relaxed">{pkg.summary}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EFE9DF] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm sm:text-base font-semibold text-[#1E1A16] tabular-nums">
                      {pkg.price}
                    </span>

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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
