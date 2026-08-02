import { motion } from 'framer-motion';
import Container from '../../common/Container';
import anishPhoto from '../../../assets/contributors/anish.jpeg';
import nikeshPhoto from '../../../assets/contributors/nikesh.jpeg';
import prabinPhoto from '../../../assets/contributors/prabin.jpeg';

const TEAM = [
  {
    id: 'founder',
    name: 'Anish Parajuli',
    role: 'Founder & CEO',
    photo: anishPhoto,
  },
  {
    id: 'md',
    name: 'Nikesh Munikar',
    role: 'Managing Director',
    photo: nikeshPhoto,
  },
  {
    id: 'hr',
    name: 'Prabin Mahato',
    role: 'Head of HR',
    photo: prabinPhoto,
  },
];

export default function Contributors() {
  return (
    <section id="team" className="relative bg-white overflow-hidden py-10 sm:py-14 lg:py-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[80%] sm:w-[60%] rounded-full bg-brand-teal-500/10 blur-[100px]" />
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
            The people behind Bytherix
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display font-semibold text-xl sm:text-2xl lg:text-3xl leading-snug text-brand-navy-950"
          >
            Meet the team
          </motion.h2>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TEAM.map((person, i) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group rounded-card overflow-hidden bg-brand-navy-950/[0.02] border border-brand-navy-950/8 hover:border-brand-teal-500/40 transition-colors duration-300 max-w-sm mx-auto sm:max-w-none w-full"
            >
              {/* Photo */}
              <div className="relative aspect-[1/1] overflow-hidden bg-gradient-to-br from-brand-navy-900 to-brand-navy-950">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt={person.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="font-display font-semibold text-4xl text-white/20">
                      {person.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/60 to-transparent" />
              </div>

              {/* Name + role only */}
              <div className="p-2.5 sm:p-3 text-center">
                <p className="font-display font-semibold text-sm sm:text-base text-brand-navy-950">
                  {person.name}
                </p>
                <p className="text-xs sm:text-sm font-medium text-brand-teal-500">
                  {person.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}