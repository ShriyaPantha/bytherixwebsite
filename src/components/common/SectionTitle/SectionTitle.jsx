import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';

/**
 * SectionTitle
 * Reusable heading block: optional eyebrow label + large heading + subtext.
 * Animates in with a fade-up reveal when scrolled into view.
 */
export default function SectionTitle({
  eyebrow,
  heading,
  subtext,
  align = 'left',
  light = false,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'inline-block font-display text-xs font-semibold uppercase tracking-[0.2em] mb-3',
            light ? 'text-brand-teal-400' : 'text-brand-teal-500'
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance',
          light ? 'text-white' : 'text-brand-navy-950'
        )}
      >
        {heading}
      </h2>
      {subtext && (
        <p className={cn('mt-4 text-base sm:text-lg', light ? 'text-white/70' : 'text-brand-navy-700/80')}>
          {subtext}
        </p>
      )}
    </motion.div>
  );
}
