import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../../constants/navigation';
import { scrollToSection } from '../../../utils/scrollToSection';

export default function NavLinks({ className = '' }) {
  return (
    <ul className={`hidden lg:flex items-center gap-2 ${className}`}>
      {NAV_LINKS.map((link) => (
        <li key={link.href} className="relative group">
          <motion.button
            onClick={() => scrollToSection(link.href)}
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="relative px-4 py-2 font-body text-[15px] font-medium text-brand-navy-900/85 transition-colors duration-200 group-hover:text-brand-navy-950"
          >
            {/* Pill background */}
            <motion.span
              variants={{
                rest: { opacity: 0, scale: 0.85 },
                hover: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-0 rounded-pill bg-brand-teal-500/10 -z-10"
            />

            {/* Label with subtle lift */}
            <motion.span
              variants={{
                rest: { y: 0 },
                hover: { y: -1 },
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="relative inline-block"
            >
              {link.label}
            </motion.span>
          </motion.button>

          {/* Animated underline with spring bounce */}
          <motion.span
            className="absolute left-4 right-4 -bottom-0.5 h-[2px] bg-brand-teal-500 rounded-full origin-left"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          />
        </li>
      ))}
    </ul>
  );
}