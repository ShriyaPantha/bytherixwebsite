import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import founderPhoto from '../../../assets/our founder.jpeg';
import oneForAllPhoto from '../../../assets/one for all.jpeg';

export default function ProductVisual({ variant, id }) {
  const [isHovered, setIsHovered] = useState(false);

  const isGame = variant === 'game';
  const image = isGame ? founderPhoto : oneForAllPhoto;
  const alt = isGame ? 'Founder' : 'One For All';
  const layoutId = `product-photo-${id}`;

  return (
    <>
      <div
        className={`relative h-36 sm:h-44 rounded-t-card overflow-hidden ${
          isGame
            ? 'bg-gradient-to-br from-brand-red-600 via-brand-navy-950 to-surface-950'
            : 'bg-gradient-to-br from-brand-navy-900 via-surface-900 to-brand-teal-600/30'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className={`absolute inset-0 opacity-40 ${
            isGame
              ? '[background-image:radial-gradient(circle_at_30%_20%,rgba(234,69,83,0.5),transparent_45%)]'
              : '[background-image:radial-gradient(circle_at_70%_30%,rgba(23,182,167,0.45),transparent_45%)]'
          }`}
        />

        <motion.img
          layoutId={layoutId}
          src={image}
          alt={alt}
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 h-full w-full object-contain"
          style={{ opacity: isHovered ? 0 : 1, transition: 'opacity 0.2s' }}
        />
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="fixed inset-0 z-[100] pointer-events-none"
            initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
            animate={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
            exit={{ backgroundColor: 'rgba(0,0,0,0)' }}
            transition={{ duration: 0.3 }}
          >
            <motion.img
              layoutId={layoutId}
              src={image}
              alt={alt}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="w-screen h-screen object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}