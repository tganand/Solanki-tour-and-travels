import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/services';

interface OpeningAnimationProps {
  visible: boolean;
  onComplete: () => void;
}

const STAR_POINTS = [
  { cx: 48, cy: 26, r: 1.2, delay: 0.15 },
  { cx: 112, cy: 16, r: 1.5, delay: 0.28 },
  { cx: 244, cy: 20, r: 1.4, delay: 0.22 },
  { cx: 306, cy: 32, r: 1.1, delay: 0.36 },
  { cx: 76, cy: 48, r: 1, delay: 0.42 },
  { cx: 282, cy: 46, r: 1.2, delay: 0.3 },
];

export function OpeningAnimation({ visible, onComplete }: OpeningAnimationProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-curtain"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.88, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed -inset-1 z-50 flex flex-col items-center justify-center bg-[#1A130D] text-[#FDFBF7] overflow-hidden select-none"
          aria-label="Welcome to Shekhawat Tours and Travels"
        >
          {/* Warm Rajasthani twilight-to-dawn radial sky */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1.15 }}
            transition={{ duration: 1.75, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(229,165,67,0.34)_0%,rgba(176,104,24,0.14)_44%,transparent_72%)]"
          />

          {/* Subtle golden horizon glow band */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: 0.85, scaleX: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-3xl h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(241,196,115,0.22)_0%,transparent_70%)]"
          />

          {/* Cinematic Jaisalmer Dawn Crest */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-3xl w-full">
            <div className="relative w-full max-w-[360px] h-32 sm:h-36 mb-7 overflow-hidden flex items-end justify-center">
              {/* Twinkling desert dusk stars */}
              <svg
                viewBox="0 0 360 120"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full"
              >
                {STAR_POINTS.map((star, idx) => (
                  <motion.circle
                    key={idx}
                    cx={star.cx}
                    cy={star.cy}
                    r={star.r}
                    fill="#F4D9A7"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: [0, 0.85, 0.35], scale: [0.6, 1.2, 0.9] }}
                    transition={{ duration: 1.8, delay: star.delay, ease: 'easeOut' }}
                  />
                ))}
              </svg>

              {/* Rotating subtle sun halo ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.65, rotate: -18 }}
                animate={{ opacity: 0.55, scale: 1, rotate: 18 }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="absolute bottom-5 w-32 h-32 rounded-full border border-[#E7B764]/35"
              />

              {/* Rising Liquid-Gold Thar Sun */}
              <motion.div
                initial={{ y: 64, opacity: 0, scale: 0.82 }}
                animate={{ y: 12, opacity: 1, scale: 1 }}
                transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                aria-hidden="true"
                className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-full bg-gradient-to-b from-[#FCE0A2] via-[#E5A33C] to-[#A56A14] shadow-[0_0_64px_rgba(229,163,60,0.62)]"
              />

              {/* Sonar Quila (Jaisalmer Fort) Silhouette + Layered Parallax Sand Dunes */}
              <motion.svg
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
                viewBox="0 0 360 92"
                fill="none"
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-22 sm:h-24"
              >
                {/* Distant Jaisalmer Fort battlements silhouette */}
                <motion.path
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0.9, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  d="M126 56L134 40H144V34H150V40H162V31L168 25L174 31V40H186V31L192 25L198 31V40H210V34H216V40H226L234 56H126Z"
                  fill="#4B341E"
                />
                {/* Mid-ground sweeping golden-brown dune */}
                <path
                  d="M0 72C54 46 112 42 178 58C236 72 296 50 360 36V92H0V72Z"
                  fill="#2E2014"
                />
                {/* Foreground camel caravan silhouette crest */}
                <path
                  d="M0 82C68 62 138 58 214 73C272 84 318 72 360 62V92H0V82Z"
                  fill="#1A130D"
                />
              </motion.svg>
            </div>

            {/* Eyebrow Location */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#E7B764] mb-3"
            >
              Jaisalmer · Royal Rajasthan
            </motion.p>

            {/* Brand Title with Golden Reveal */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.44 }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-[#FDFBF7] [text-wrap:balance] leading-[1.1]"
            >
              {BUSINESS_INFO.name}
            </motion.h1>

            {/* Ornamental Expanding Rajasthani Horizon Rule */}
            <div className="mt-6 flex items-center justify-center gap-3 w-full max-w-xs" aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
                className="h-[1px] flex-1 origin-right bg-gradient-to-l from-[#E5A33C] to-transparent"
              />
              <motion.span
                initial={{ scale: 0, rotate: 45, opacity: 0 }}
                animate={{ scale: 1, rotate: 45, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="w-2 h-2 bg-[#E5A33C]"
              />
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
                className="h-[1px] flex-1 origin-left bg-gradient-to-r from-[#E5A33C] to-transparent"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.98 }}
              className="mt-4 text-xs sm:text-sm text-[#D8CBB8] tracking-wide"
            >
              Desert Safaris · Luxury Camps · 15 Heritage Landmarks · All-Rajasthan Fleet
            </motion.p>
          </div>

          {/* Non-blocking skip affordance */}
          <motion.button
            type="button"
            onClick={onComplete}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.55 }}
            className="absolute bottom-7 right-6 sm:bottom-8 sm:right-8 px-4 py-2 text-xs font-medium text-[#EFE6D7] hover:text-white rounded-full bg-[#FDFBF7]/12 hover:bg-[#FDFBF7]/20 border border-[#E7B764]/30 backdrop-blur-xs cursor-pointer transition-colors whitespace-nowrap"
          >
            Enter Website
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
