import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/services';

const PILLARS = [
  {
    number: '01.',
    title: 'Zero-Commission Honest Touring',
    copy: 'Unlike ordinary operators, we never force commission-based shops or tourist traps. You explore authentic Jaisalmer heritage, handicrafts, and food at your own free will.',
  },
  {
    number: '02.',
    title: 'English-Speaking Storyteller Chauffeurs',
    copy: 'Our uniformed, verified local drivers speak fluent English & Hindi, know every hidden photo spot, and ensure complete safety for solo women and international guests.',
  },
  {
    number: '03.',
    title: 'In-Car Royal Comfort Kit',
    copy: 'Every vehicle is sanitized daily and stocked with complimentary chilled mineral water, wet tissues, mobile charging ports, first-aid kit, and on-demand portable Wi-Fi.',
  },
  {
    number: '04.',
    title: 'Private Non-Touristy Desert Access',
    copy: 'Skip noisy commercial crowds. We arrange private sunset camel safaris, serene untouched dunes, authentic Rajasthani folk evenings, and handpicked boutique havelis.',
  },
  {
    number: '05.',
    title: 'VIP Airport & Railway Placard Pickup',
    copy: 'Our representative welcomes you right at the arrival gate with your name placard, luggage assistance, and traditional Rajasthani welcome — zero waiting, zero stress.',
  },
  {
    number: '06.',
    title: '24/7 Direct Owner Support',
    copy: 'Direct personal assistance on +91 63679 31284 throughout your journey. Need a restaurant tip, border permit help, or route adjustment? We are always one call away.',
  },
];

export function WhySolanki() {
  return (
    <section id="why-shekhawat" className="scroll-mt-20 sm:scroll-mt-24 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Story & 4 Numbered Pillars */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
              Why Travelers Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
              Hospitality rooted in the Golden City, not a call center.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C5247] leading-relaxed">
              For over a decade, Shekhawat Tours and Travels has welcomed solo explorers, families,
              and wedding hosts to the Thar Desert with unhurried care and honest local guidance.
            </p>

            <div className="mt-8 space-y-6">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="pt-5 border-t border-[#E5DDD0] first:pt-0 first:border-t-0">
                  <h3 className="font-display text-lg font-semibold text-[#1E1A16]">
                    <span className="text-[#A56A14] mr-2 tabular-nums">{pillar.number}</span>
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C5247] leading-relaxed">{pillar.copy}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Adjacent Guest Proof / Attributable Testimonials */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="soft-card rounded-[24px] p-6 sm:p-8"
              >
                <p className="text-xs font-medium text-[#8E5B13] mb-3">{item.service}</p>
                <p className="text-base sm:text-[17px] text-[#1E1A16] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="mt-5 pt-4 border-t border-[#EFE9DF] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-[#1E1A16]">{item.name}</span>
                  <span className="text-[#7C7165]">{item.role}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
