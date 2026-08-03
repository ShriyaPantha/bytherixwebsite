// src/components/layout/Navbar/Navbar.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Bell, User, Menu, X } from 'lucide-react';
import NavLinks from './NavLinks';
import MobileMenu from './MobileMenu';
import Container from '../../common/Container';
import { useScrollPosition } from '../../../hooks/useScrollPosition';
import { cn } from '../../../utils/cn';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const scrolled = useScrollPosition(24);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_4px_24px_-8px_rgba(10,18,48,0.15)] py-2'
          : 'bg-white py-4'
      )}
    >
      <Container className="flex h-10 items-center justify-between gap-4 lg:gap-10">
        {/* Logo — shrinks its label slightly when mobile search is open so it never collides */}
        <motion.a
          href="#home"
          className="flex items-center gap-2 shrink-0"
          aria-label="Bytherix home"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <img
            src="/bytherix.png"
            alt="Bytherix"
            className="h-8 w-auto"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span
            className={cn(
              'font-display text-xl font-extrabold tracking-tight text-brand-navy-950 transition-opacity duration-200',
              mobileSearchOpen && 'opacity-0 sm:opacity-100'
            )}
          >
            <span className="text-blue-700">BY</span><span className="text-green-500">THE</span>
            <span className="text-brand-red-500">RIX</span>
          </span>
        </motion.a>

        {/* Center: nav links — desktop/tablet-landscape only */}
        <div className="hidden flex-1 justify-center lg:flex">
          <NavLinks />
        </div>

        {/* Right cluster: search + icons + hamburger, one aligned row */}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:flex-none">
          {/* Full search field — desktop only, fixed width */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="hidden w-52 items-center rounded-pill border border-brand-navy-950/15 pl-4 pr-2 py-2 transition-all duration-300 focus-within:border-brand-teal-500 focus-within:shadow-[0_0_0_4px_rgba(20,184,166,0.12)] lg:flex xl:w-64"
          >
            <input
              type="search"
              placeholder="Search"
              aria-label="Search Bytherix"
              className="w-full bg-transparent text-sm outline-none placeholder:text-brand-navy-950/40"
            />
            <motion.span
              whileHover={{ scale: 1.12, rotate: -8 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-navy-950 text-white"
            >
              <Search className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>

          {/* Mobile / tablet: icon that expands into an inline search field */}
          <div className="flex items-center lg:hidden">
            <AnimatePresence initial={false}>
              {mobileSearchOpen && (
                <motion.div
                  key="mobile-search"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 168, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="mr-2 flex items-center overflow-hidden rounded-pill border border-brand-navy-950/15 bg-white pl-3 pr-1 py-1.5 focus-within:border-brand-teal-500"
                >
                  <input
                    autoFocus
                    type="search"
                    placeholder="Search"
                    aria-label="Search Bytherix"
                    className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-brand-navy-950/40"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
              whileHover={{ scale: 1.08, backgroundColor: 'rgba(10,18,48,0.06)' }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-brand-navy-950/80 transition-colors"
            >
              {mobileSearchOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Search className="h-4.5 w-4.5" />
              )}
            </motion.button>
          </div>

          {/* Action icons — desktop/tablet-landscape only */}
          <div className="hidden items-center gap-1 border-l border-brand-navy-950/10 pl-2 lg:flex">
            <IconButton label="Wishlist" icon={Heart} />

            <IconButton label="Notifications" icon={Bell} dot />

            {/* Demon Hunters Logo — artwork only, no avatar container */}
            <motion.button
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              aria-label="Demon Hunters"
              className="grid h-10 w-10 place-items-center"
            >
              <img
                src="/demon hunter.png"
                alt="Demon Hunters"
                className="h-8 w-10 object-contain"
              />
            </motion.button>

            <IconButton label="Account" icon={User} />
          </div>

          {/* Mobile hamburger */}
          <motion.button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            whileHover={{ scale: 1.08, backgroundColor: 'rgba(10,18,48,0.06)' }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="shrink-0 rounded-full p-2 -mr-2 transition-colors lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {mobileOpen ? (
                  <X className="h-6 w-6 text-brand-navy-950" />
                ) : (
                  <Menu className="h-6 w-6 text-brand-navy-950" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </Container>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </motion.header>
  );
}

function IconButton({ icon: Icon, label, dot = false }) {
  return (
    <motion.button
      whileHover={{ scale: 1.12, y: -2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      aria-label={label}
      className="relative grid h-10 w-10 place-items-center rounded-full text-brand-navy-950/80 transition-colors duration-200 hover:bg-brand-navy-950/5 hover:text-brand-red-500"
    >
      <Icon className="h-4.75 w-4.75" />
      {dot && (
        <span className="absolute top-2 right-2.5 flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red-500 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-red-500" />
        </span>
      )}
    </motion.button>
  );
}