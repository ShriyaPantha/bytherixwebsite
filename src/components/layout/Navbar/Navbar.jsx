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
      <Container className="flex items-center justify-between gap-4">
        <motion.a
          href="#home"
          className="flex items-center gap-2 shrink-0"
          aria-label="Bytherix home"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <img
            src="/bytherixlogo.jpg"
            alt="Bytherix"
            className="h-8 w-auto"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span className="font-display text-xl font-extrabold tracking-tight text-brand-navy-950">
            <span className="text-blue-700">BY</span><span className="text-green-500">THE</span>
            <span className="text-brand-red-500">RIX</span>
          </span>
        </motion.a>

        {/* Search bar */}
        <div className="hidden md:flex flex-1 max-w-md">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="flex items-center w-full rounded-pill border border-brand-navy-950/15 pl-4 pr-2 py-2 focus-within:border-brand-teal-500 focus-within:shadow-[0_0_0_4px_rgba(20,184,166,0.12)] transition-all duration-300"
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
              className="grid place-items-center h-7 w-7 rounded-full bg-brand-navy-950 text-white shrink-0 cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>
        </div>

        <NavLinks />

        {/* Action icons */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <IconButton label="Wishlist" icon={Heart} />
          <IconButton label="Notifications" icon={Bell} dot />
          <IconButton label="Account" icon={User} />
        </div>

        {/* Mobile hamburger */}
        <motion.button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          whileHover={{ scale: 1.08, backgroundColor: 'rgba(10,18,48,0.06)' }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="lg:hidden p-2 -mr-2 rounded-full transition-colors"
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
      className="relative grid place-items-center h-10 w-10 rounded-full text-brand-navy-950/80 hover:text-brand-red-500 hover:bg-brand-navy-950/5 transition-colors duration-200"
    >
      <Icon className="h-4.75 w-4.75" />
      {dot && (
        <span className="absolute top-2 right-2.5 flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red-500 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-red-500" />
        </span>
      )}
    </motion.button>
  );
}