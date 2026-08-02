import { motion } from 'framer-motion';

export default function PlanRow({ plan, index, isLast }) {
  const Icon = plan.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.55, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 8, y: -4, scale: 1.01, boxShadow: '0 22px 45px rgba(15, 23, 42, 0.12)' }}
      className={`rounded-2xl px-2 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition-all duration-300 ${!isLast ? 'border-b border-brand-navy-950/8 pb-8' : ''}`}
    >
      <div className="flex items-start gap-5">
        <motion.span
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${plan.accent}`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </motion.span>
        <div className="min-w-0">
          <h3
            className="text-xl font-semibold tracking-[0.01em] text-brand-navy-950"
            style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
          >
            {plan.name}
          </h3>
          <p
            className="mt-2 max-w-md text-[15px] leading-7 tracking-[0.01em] text-brand-navy-800/75 sm:text-[16px]"
            style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
          >
            {plan.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
