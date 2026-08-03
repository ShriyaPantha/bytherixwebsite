// src/components/layout/Navbar/MobileMenu.jsx
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, Bell, User, ChevronRight } from 'lucide-react';
import { NAV_LINKS } from '../../../constants/navigation';
import { scrollToSection } from '../../../utils/scrollToSection';
import { cn } from '../../../utils/cn';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { x: '100%' },
  visible: { x: 0 },
};

const listVariants = {
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 },
};

// Quick Access actions — same items as the desktop icon cluster.
const QUICK_ACCESS_ITEMS = [
  { key: 'wishlist', label: 'Wishlist', icon: Heart },
  { key: 'notifications', label: 'Notifications', icon: Bell, badge: true },
  { key: 'demon-hunter', label: 'Demon Hunter', image: '/demon hunter.png' },
  { key: 'account', label: 'My Account', icon: User },
];

/**
 * MobileMenu
 * Premium slide-out drawer, shown below `lg`. Two labeled sections:
 * MENU (primary nav links) and QUICK ACCESS (account actions), the
 * latter wrapped in its own rounded card. Functionality — scrollToSection
 * on nav clicks, onClose on any tap, backdrop dismiss — is unchanged.
 * Desktop Navbar is untouched.
 */
export default function MobileMenu({ open, onClose }) {
  const [activeKey, setActiveKey] = useState(null);

  const handleNavClick = (href) => {
    setActiveKey(href);
    scrollToSection(href);
    onClose();
  };

  const handleQuickAccessClick = (key) => {
    setActiveKey(key);
    onClose();
  };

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
            className="fixed inset-0 z-40 bg-brand-navy-950/50 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="fixed right-0 top-0 z-50 h-screen w-[86%] max-w-sm rounded-l-[24px] bg-white shadow-[-16px_0_48px_-12px_rgba(10,18,48,0.25)] lg:hidden flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-brand-navy-950">
                <span className="text-blue-700">BY</span>
                <span className="text-green-500">THE</span>
                <span className="text-brand-red-500">RIX</span>
              </span>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full text-brand-navy-950/70 transition-colors duration-200 hover:bg-brand-navy-950/5 active:bg-brand-navy-950/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8">
              {/* Section 1 — MENU */}
              <p className="mt-6 mb-3 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-navy-950/40">
                Menu
              </p>
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activeKey === link.href;
                  return (
                    <motion.li key={link.href} variants={itemVariants} className="relative">
                      {/* Active accent bar */}
                      <motion.span
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-[#2563EB]"
                      />
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className={cn(
                          'group flex w-full items-center justify-between rounded-xl py-3.5 pl-4 pr-3 text-[16px] font-display font-semibold transition-colors duration-200',
                          isActive
                            ? 'bg-[#2563EB]/[0.07] text-brand-navy-950'
                            : 'text-brand-navy-950/85 hover:bg-[#2563EB]/[0.05] active:bg-[#2563EB]/[0.09]'
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-brand-navy-950/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-navy-950/50" />
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* Section 2 — QUICK ACCESS */}
              <p className="mt-8 mb-3 px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-navy-950/40">
                Quick Access
              </p>
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1 rounded-2xl bg-[#F8FAFC] p-2 shadow-[0_4px_20px_-8px_rgba(10,18,48,0.10)]"
              >
                {QUICK_ACCESS_ITEMS.map(({ key, label, icon: Icon, image, badge }) => {
                  const isActive = activeKey === key;
                  return (
                    <motion.li key={key} variants={itemVariants} className="relative">
                      <motion.span
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-[#2563EB]"
                      />
                      <button
                        onClick={() => handleQuickAccessClick(key)}
                        aria-label={label}
                        className={cn(
                          'group flex w-full items-center gap-3 rounded-xl py-2.5 pl-3 pr-3 transition-colors duration-200',
                          isActive
                            ? 'bg-[#2563EB]/[0.08]'
                            : 'hover:bg-[#2563EB]/[0.06] active:bg-[#2563EB]/[0.10]'
                        )}
                      >
                        <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(10,18,48,0.15)]">
                          {image ? (
                            <img src={image} alt="" className="h-5 w-8 object-contain" />
                          ) : (
                            <Icon className="h-[18px] w-[18px] text-brand-navy-950/75" />
                          )}
                          {badge && (
                            <span className="absolute top-1 right-1 flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red-500 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full border border-white bg-brand-red-500" />
                            </span>
                          )}
                        </span>

                        <span className="flex-1 text-left text-[15px] font-display font-semibold text-brand-navy-950/90">
                          {label}
                        </span>

                        <ChevronRight className="h-4 w-4 shrink-0 text-brand-navy-950/25 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-navy-950/45" />
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}