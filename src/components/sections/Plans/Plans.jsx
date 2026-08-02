import { Scale } from 'lucide-react';
import Container from '../../common/Container';
import Button from '../../common/Button';
import PlanRow from './PlanRow';
import PlanVisual from './PlanVisual';
import { PLANS } from '../../../data/plans';


export default function Plans() {
  return (
    <section id="plans" className="bg-paper-50 py-20 sm:py-28">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="block text-sm font-semibold tracking-[0.2em] text-brand-navy-900/50 uppercase">
              Our
            </span>
            <h2 className="mt-1 font-display font-black text-6xl sm:text-7xl text-brand-navy-950 leading-none">
              PLANS
            </h2>
            <p className="mt-5 text-brand-navy-800/70 max-w-sm">
              Flexible plans designed to fit your needs. Choose the perfect
              solution for you.
            </p>

            <div className="mt-12">
              <PlanVisual />
            </div>
          </div>

          <div className="space-y-8">
            {PLANS.map((plan, i) => (
              <PlanRow key={plan.id} plan={plan} index={i} isLast={i === PLANS.length - 1} />
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <Button variant="dark" icon={Scale} iconPosition="left">
            Compare Plans
          </Button>
        </div>
      </Container>
    </section>
  );
}
