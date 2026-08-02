import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';

const VARIANT_STYLES = {
  primary:
    'bg-brand-navy-800 text-white hover:bg-brand-navy-700 shadow-card',
  outline:
    'bg-transparent text-brand-teal-500 border-2 border-brand-teal-500 hover:bg-brand-teal-500 hover:text-white',
  gradient:
    'bg-gradient-cta text-white shadow-glow-teal',
  dark:
    'bg-brand-navy-950 text-white hover:bg-black',
};

export default function Button({
  as: Component = motion.button,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'right',
  className,
  children,
  ...props
}) {
  return (
    <Component
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3',
        'font-display font-semibold text-sm tracking-wide uppercase',
        'transition-colors duration-300 cursor-pointer select-none',
        VARIANT_STYLES[variant],
        className
      )}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4" aria-hidden="true" />}
    </Component>
  );
}
