import { useEffect, useState } from 'react';
import founderPhoto from '../../../assets/our founder.jpeg';
import oneForAllPhoto from '../../../assets/one for all.jpeg';

export default function ProductVisual({ variant }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const isGame = variant === 'game';
  const image = isGame ? founderPhoto : oneForAllPhoto;
  const alt = isGame ? 'Founder' : 'One For All';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-t-card ${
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

      <img
        src={image}
        alt={alt}
        className={`block w-full h-auto object-contain object-center transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        } ${isHovered ? 'scale-[1.02]' : 'scale-100'}`}
        style={{ willChange: 'transform, opacity' }}
      />
    </div>
  );
}