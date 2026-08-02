import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { FaYoutube } from 'react-icons/fa';

/**
 * HeroStats
 * The original bottom contact strip — Call Us / phone number and
 * the YouTube handle — restored exactly, just modernized as a
 * floating glass card over a soft gray band beneath the hero.
 */
export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-10 gap-y-5 rounded-2xl border border-brand-navy-950/10 bg-white px-10 py-6 shadow-[0_24px_60px_-20px_rgba(10,18,48,0.28)] backdrop-blur-md sm:gap-x-14 sm:px-12 sm:py-7"
    >
      <a
        href="tel:9861165413"
        className="group flex items-center gap-3 text-left"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-navy-950 text-white transition-transform duration-300 group-hover:scale-105">
          <Phone className="h-[18px] w-[18px]" strokeWidth={2} />
        </span>
        <span>
          <span className="block text-xs font-medium text-brand-navy-900/55">
            Call us
          </span>
          <span className="block font-display text-[15px] font-bold text-brand-navy-950">
            9861165413
          </span>
        </span>
      </a>

      <span className="hidden h-10 w-px bg-brand-navy-950/10 sm:block" />

      <a
        href="https://www.youtube.com/@Bytherix_1"
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-3 text-left"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-red-500 text-white transition-transform duration-300 group-hover:scale-105">
          <FaYoutube className="h-[18px] w-[18px]" />
        </span>
        <span>
          <span className="block text-xs font-medium text-brand-navy-900/55">
            YouTube
          </span>
          <span className="block font-display text-[15px] font-bold text-brand-navy-950">
            Bytherix_1
          </span>
        </span>
      </a>
    </motion.div>
  );
}