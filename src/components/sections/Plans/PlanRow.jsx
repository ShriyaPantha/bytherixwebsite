import { motion } from 'framer-motion';

export default function PlanRow({ plan, index, isLast }) {
  const Icon = plan.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={!isLast ? 'pb-8 border-b border-brand-navy-950/8' : ''}
    >
      <div className="flex items-start gap-5">
        <span className={`grid place-items-center h-14 w-14 shrink-0 rounded-full ${plan.accent}`}>
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl text-brand-navy-950">{plan.name}</h3>
          <p className="mt-2 text-sm text-brand-navy-800/70 leading-relaxed max-w-md">
            {plan.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
