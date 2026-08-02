import { motion } from 'framer-motion';
import bytherix from '../../../assets/logos/bytherix logo icon.jpeg';

export default function PlanVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[380px]">
      <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-navy-950 via-brand-navy-800 to-brand-red-600 rotate-6" />
      <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-tl from-brand-teal-600/40 via-transparent to-transparent -rotate-3" />

      <div className="absolute inset-0 grid place-items-center">
        <motion.img
          src={bytherix}
          alt="Bytherix"
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    </div>
  );
}
