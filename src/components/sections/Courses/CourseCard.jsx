import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export default function CourseCard({ course, index }) {


  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group rounded-card overflow-hidden bg-surface-800 border border-white/5 hover:border-white/15 transition-colors"
    >
      <div className="relative h-32 overflow-hidden">
  <img
    src={course.image}
    alt={course.title}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
  />
</div>

      <div className="p-5">
        <h3 className="font-display font-semibold text-[15px] text-white">{course.title}</h3>
        <p className="mt-1.5 text-xs text-white/50 leading-relaxed">{course.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-white/85">{course.price}</span>
          <motion.span
            whileHover={{ x: 3 }}
            className="grid place-items-center h-8 w-8 rounded-full bg-white/5 text-white/70 group-hover:bg-brand-teal-500 group-hover:text-white transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.span>
        </div>
      </div>
    </motion.article>
  );
}
