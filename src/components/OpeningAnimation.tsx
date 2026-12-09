import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/services';

interface OpeningAnimationProps {
  visible: boolean;
  onComplete: () => void;
}

export function OpeningAnimation({ visible, onComplete }: OpeningAnimationProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2100);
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
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4EFE5] text-[#1E1A16] overflow-hidden select-none"
          aria-label="Welcome to Shekhawat Tours and Travels"
        >
          {/* Ambient warm desert sun glow */}
          <motion.div
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1.12, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(202,144,54,0.24)_0%,rgba(202,144,54,0.06)_48%,transparent_72%)]"
          />

          {/* Subtle golden sandstone crest & rising sun motif */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-3xl">
            <div className="relative w-48 h-22 mb-6 overflow-hidden flex items-end justify-center">
              {/* Rising golden sun disc */}
              <motion.div
                initial={{ y: 44, opacity: 0, scale: 0.85 }}
                animate={{ y: 4, opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                aria-hidden="true"
                className="w-16 h-16 rounded-full bg-gradient-to-b from-[#DF9F3B] to-[#A56A14] shadow-[0_0_44px_rgba(181,123,32,0.38)]"
              />
              {/* Sweeping golden dune foreground silhouette */}
              <motion.svg
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
                viewBox="0 0 220 56"
                fill="none"
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-11"
              >
                <path
                  d="M0 44C36 22 72 18 112 31C148 42 184 26 220 14V56H0V44Z"
                  fill="#E8DFCF"
                />
                <path
                  d="M0 50C44 36 88 30 132 41C166 49 194 40 220 34V56H0V50Z"
                  fill="#F4EFE5"
                />
              </motion.svg>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#8E5B13] mb-3"
            >
              Jaisalmer · Rajasthan
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1E1A16] [text-wrap:balance]"
            >
              {BUSINESS_INFO.name}
            </motion.h1>

            {/* Expanding golden horizon line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.65 }}
              aria-hidden="true"
              className="mt-6 h-[1.5px] w-40 origin-center bg-gradient-to-r from-transparent via-[#A56A14] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.92 }}
              className="mt-4 text-sm text-[#6B5F52]"
            >
              Desert Safaris · Luxury Camps · Heritage Tours · Private Fleet
            </motion.p>
          </div>

          {/* Non-blocking skip affordance */}
          <motion.button
            type="button"
            onClick={onComplete}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="absolute bottom-8 right-8 px-4 py-2 text-xs font-medium text-[#5C5247] hover:text-[#1E1A16] rounded-full bg-[#FDFBF7]/80 shadow-sm cursor-pointer transition-colors whitespace-nowrap"
          >
            Enter Website
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
