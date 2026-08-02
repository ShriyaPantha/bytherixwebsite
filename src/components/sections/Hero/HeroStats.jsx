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
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: [0, -5, 0], scale: 1, transition: { duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] } }}
      whileHover={{ y: -4, scale: 1.02, boxShadow: "0 24px 70px -24px rgba(10, 18, 48, 0.32)" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 ml-[-1.5rem] flex w-fit max-w-full flex-wrap items-center justify-center gap-x-10 gap-y-5 rounded-2xl border border-white/70 bg-white/85 px-10 py-6 shadow-[0_16px_40px_-20px_rgba(10,18,48,0.24)] backdrop-blur-xl sm:ml-[-2rem] sm:gap-x-14 sm:px-12 sm:py-7"
    >
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-8%', '8%', '-8%'], opacity: [0.55, 0.8, 0.55], scale: [0.97, 1.02, 0.97] }}
        transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: 'linear-gradient(90deg, rgba(34,211,238,0.24) 0%, rgba(255,255,255,0.25) 45%, rgba(248,113,113,0.16) 100%)',
          filter: 'blur(22px)',
          transform: 'translateZ(0)',
        }}
      />
      <div className="pointer-events-none absolute inset-[1px] rounded-[15px] border border-white/45" />
      <a
        href="tel:9861165413"
        className="group flex items-center gap-3 text-left"
      >
        <motion.span
          whileHover={{ scale: 1.05, y: -1, boxShadow: '0 0 0 6px rgba(37, 99, 235, 0.08)' }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-navy-950 text-white"
        >
          <Phone className="h-[18px] w-[18px]" strokeWidth={2} />
        </motion.span>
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
        <motion.span
          whileHover={{ scale: 1.05, y: -1, boxShadow: '0 0 0 6px rgba(248, 113, 113, 0.12)' }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-red-500 text-white"
        >
          <FaYoutube className="h-[18px] w-[18px]" />
        </motion.span>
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