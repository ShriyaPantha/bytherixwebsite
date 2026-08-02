import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { NAV_LINKS } from '../../../constants/navigation';
import { scrollToSection } from '../../../utils/scrollToSection';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { x: '100%' },
  visible: { x: 0 },
};

const listVariants = {
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
};

/**
 * MobileMenu
 * Full-height slide-in panel from the right, shown below `lg`.
 */
export default function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-brand-navy-950/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 z-50 h-screen w-[80%] max-w-xs bg-white shadow-2xl lg:hidden flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-end px-5 py-5">
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="p-2 rounded-full hover:bg-brand-navy-950/5 transition-colors"
              >
                <X className="h-6 w-6 text-brand-navy-950" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1 px-6 mt-4"
              >
                {NAV_LINKS.map((link) => (
                  <motion.li key={link.href} variants={itemVariants}>
                    <button
                      onClick={() => {
                        scrollToSection(link.href);
                        onClose();
                      }}
                      className="w-full text-left py-3 text-lg font-display font-semibold text-brand-navy-950 border-b border-brand-navy-950/5"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
