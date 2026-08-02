import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';
import Container from '../../common/Container';
import Button from '../../common/Button';
import PlanRow from './PlanRow';
import PlanVisual from './PlanVisual';
import { PLANS } from '../../../data/plans';

const AnimatedScaleIcon = ({ className, ...props }) => (
  <motion.span
    whileHover={{ x: [0, 4, 0] }}
    transition={{ duration: 0.35, ease: 'easeOut' }}
    className="inline-flex"
  >
    <Scale className={className} {...props} />
  </motion.span>
);

export default function Plans() {
  return (
    <section id="plans" className="bg-paper-50 py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="block text-sm font-medium uppercase tracking-[0.2em] text-brand-navy-900/50"
              style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
            >
              Our
            </span>
            <h2
              className="mt-1 text-6xl font-extrabold leading-none tracking-[0.04em] text-brand-navy-950 sm:text-7xl"
              style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
            >
              PLANS
            </h2>
            <p
              className="mt-5 max-w-sm leading-7 text-brand-navy-800/70"
              style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
            >
              Flexible plans designed to fit your needs. Choose the perfect
              solution for you.
            </p>

            <div className="mt-12">
              <PlanVisual />
            </div>
          </motion.div>

          <div className="space-y-10">
            {PLANS.map((plan, i) => (
              <PlanRow key={plan.id} plan={plan} index={i} isLast={i === PLANS.length - 1} />
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <motion.div
            whileHover={{ scale: 1.04, y: -1, boxShadow: '0 16px 40px rgba(15, 23, 42, 0.16)' }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
          >
            <Button
              variant="dark"
              icon={AnimatedScaleIcon}
              iconPosition="left"
              whileHover={{ scale: 1.04, y: -1, boxShadow: '0 16px 40px rgba(15, 23, 42, 0.16)' }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
            >
              Compare Plans
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
