import { motion } from 'framer-motion';
import { GraduationCap, Code2, ShieldCheck, Cpu, Bot, BarChart3 } from 'lucide-react';
import Container from '../../common/Container';
import aboutPhoto from '../../../assets/phooto.jpeg';

const SERVICES = [
  {
    icon: GraduationCap,
    title: 'Tech Courses & Training',
    desc: 'Structured, hands-on courses in programming and emerging technologies.',
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Custom websites and web applications, built fast and built to scale.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    desc: 'Security assessments and ethical hacking training to stay protected.',
  },
  {
    icon: Cpu,
    title: 'IoT Solutions',
    desc: 'Smart, connected systems from prototype to full deployment.',
  },
  {
    icon: Bot,
    title: 'Robotics & Automation',
    desc: 'Engineering concepts brought to life through hands-on robotics.',
  },
  {
    icon: BarChart3,
    title: 'Data Science',
    desc: 'Analytics and machine learning that turn raw data into decisions.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-white via-white to-brand-navy-950 overflow-hidden py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[70%] rounded-full bg-brand-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-red-500/10 blur-[100px]" />

      <Container className="relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-left text-xs font-semibold tracking-[0.3em] uppercase text-brand-teal-500"
        >
          Who We Are
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-3xl pl-2 text-left font-display text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.02em] text-brand-navy-950 sm:text-6xl sm:pl-3"
        >
          Empowering the next generation of tech innovators
        </motion.h2>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — real photo */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-card overflow-hidden aspect-[4/5]">
              <motion.img
                src={aboutPhoto}
                alt="Bytherix team at work"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/70 via-brand-navy-950/10 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.4 }}
              whileHover={{ y: -4 }}
              className="absolute -bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:w-64 rounded-card bg-white/95 backdrop-blur-md border border-white/40 shadow-xl px-5 py-4"
            >
              <p className="font-display font-semibold text-sm text-brand-navy-950 tracking-tight">
                Learning meets building
              </p>
              <p className="mt-1 font-body text-xs text-brand-navy-950/60 leading-relaxed">
                One team, teaching and delivering across six connected tech domains.
              </p>
            </motion.div>
          </motion.div>

          {/* Right — intro + animated services */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-body text-base sm:text-lg text-brand-navy-950/65 leading-relaxed"
            >
              Bytherix is a technology company built on a simple belief — that
              great technology and great education should grow together. We
              don't just build digital solutions; we teach the skills behind
              them, helping learners and businesses turn ideas into impact.
            </motion.p>

            <div className="mt-8 space-y-3">
              {SERVICES.map((service, i) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-4 rounded-card border border-brand-navy-950/8 hover:border-brand-teal-500/40 bg-white/60 hover:bg-white transition-colors duration-300 px-4 py-3.5"
                  >
                    <motion.span
                      whileHover={{ scale: 1.1, rotate: -6 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="grid place-items-center h-11 w-11 shrink-0 rounded-full bg-brand-navy-950 text-brand-teal-400 group-hover:bg-brand-teal-500 group-hover:text-white transition-colors duration-300"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.span>
                    <div>
                      <p className="font-display font-semibold text-sm sm:text-base text-brand-navy-950">
                        {service.title}
                      </p>
                      <p className="mt-0.5 font-body text-xs sm:text-sm text-brand-navy-950/55 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center font-display font-semibold text-xl sm:text-2xl text-white max-w-2xl mx-auto leading-snug tracking-tight [text-shadow:0_0_18px_rgba(255,255,255,0.28)]"
        >
          Whether you're taking your first step into tech, or a business
          looking to innovate —{' '}
          <span className="text-brand-teal-500 [text-shadow:0_0_18px_rgba(34,211,238,0.22)]">Bytherix is your partner</span>{' '}
          in learning, building, and growing.
        </motion.p>
      </Container>
    </section>
  );
}