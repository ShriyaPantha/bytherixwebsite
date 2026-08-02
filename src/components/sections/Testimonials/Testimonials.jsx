import { motion } from 'framer-motion';
import Container from '../../common/Container';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Thapa',
    role: 'CTO',
    company: 'Himalayan Robotics',
    avatar: 'RT',
    text: 'Bytherix transformed our IoT security architecture. Their expertise in embedded systems and real-time threat detection reduced our vulnerability surface by over 70%.',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Head of Product',
    company: 'Nexus Automate',
    avatar: 'PS',
    text: 'Working with Bytherix on our robotics control systems was seamless. Their team delivered a robust, secure firmware solution ahead of schedule.',
  },
  {
    id: 3,
    name: 'Ankit Gurung',
    role: 'Founder & CEO',
    company: 'SecureNet Labs',
    avatar: 'AG',
    text: "Bytherix's cybersecurity and ML integration capabilities are next-level. Clean code and thorough security audits gave us immediate market confidence.",
  },
  {
    id: 4,
    name: 'Sita Rai',
    role: 'Engineering Manager',
    company: 'IoT Horizon',
    avatar: 'SR',
    text: 'From concept to deployment, Bytherix handled our entire IoT security stack with precision and clean communication throughout.',
  },
  {
    id: 5,
    name: 'Bikash Adhikari',
    role: 'VP of Technology',
    company: 'RoboCore Systems',
    avatar: 'BA',
    text: 'A rock-solid robotics middleware solution with excellent cybersecurity hardening. Their architectural discipline is unmatched.',
  },
  {
    id: 6,
    name: 'Nirmala Shrestha',
    role: 'Lead Engineer',
    company: 'Kathmandu DataWorks',
    avatar: 'NS',
    text: 'Their data science team built us a forecasting model that actually holds up in production. Rare to find that level of rigor.',
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="shrink-0 w-[320px] sm:w-[380px] rounded-card border border-brand-navy-950/8 bg-white p-6 mx-3">
      <p className="text-sm text-brand-navy-950/70 leading-relaxed">
        "{t.text}"
      </p>
      <div className="mt-5 flex items-center gap-3">
        <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-navy-950 text-brand-teal-400 font-display font-semibold text-xs shrink-0">
          {t.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-brand-navy-950">{t.name}</p>
          <p className="text-xs text-brand-navy-950/50">
            {t.role} · {t.company}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = TESTIMONIALS;
  const row2 = [...TESTIMONIALS].reverse();

  return (
    <section className="relative bg-white overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[60%] rounded-full bg-brand-teal-500/10 blur-[100px]" />
      </div>

      <Container className="relative">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium tracking-wide uppercase text-brand-teal-500"
          >
            Client stories
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display font-semibold text-2xl sm:text-3xl leading-snug text-brand-navy-950"
          >
            Trusted by teams building real systems
          </motion.h2>
        </div>
      </Container>

      {/* Row 1 — scrolls left */}
      <div className="mt-10 group/marquee overflow-hidden">
        <div className="flex w-max animate-marquee-left group-hover/marquee:[animation-play-state:paused]">
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={`r1-${t.id}-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="mt-6 group/marquee overflow-hidden">
        <div className="flex w-max animate-marquee-right group-hover/marquee:[animation-play-state:paused]">
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={`r2-${t.id}-${i}`} t={t} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 40s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 40s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}