import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { scrollToSection } from "../../../utils/scrollToSection";

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/**
 * HeroContent
 * Left column: original Bytherix badge, headline, and service
 * summary, kept to the source content — only the typography,
 * spacing, and motion are new.
 */
export default function HeroContent() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative z-10"
    >
      {/* Badge */}
      <motion.div variants={item}>
        <span
          className="inline-flex h-[38px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full border border-[#E5E7EB] bg-white px-[18px] py-0 text-[15px] font-[700] uppercase leading-none tracking-[0.08em] text-brand-navy-900 shadow-[0_2px_8px_rgba(0,0,0,0.05)] sm:px-[20px]"
          style={{ fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
        >
          <span className="text-[#2563EB]">TECH</span>
          <span className="h-[5px] w-[5px] rounded-full bg-[#94A3B8]" />
          <span className="text-[#22C55E]">INNOVATE</span>
          <span className="h-[5px] w-[5px] rounded-full bg-[#94A3B8]" />
          <span className="text-[#EF4444]">SECURE</span>
        </span>
      </motion.div>

      {/* Headline — restored to original */}
      <motion.h1
        variants={item}
        className="mt-2 font-display font-extrabold tracking-tight text-brand-navy-950 text-[16vw] leading-[0.95] xs:text-7xl sm:text-8xl lg:text-[5.5rem] xl:text-[6.25rem]"
      >
        WE{" "}
        <span className="bg-gradient-to-r from-brand-red-600 via-brand-red-500 to-brand-red-400 bg-clip-text text-transparent">
          BUILD
        </span>
      </motion.h1>

      {/* Supporting description — restored to original content, shortened for readability */}
      <motion.p
        variants={item}
        className="mt-3 max-w-[48ch] font-body text-base leading-relaxed text-brand-navy-900/70 sm:text-[17px]"
      >
        One platform for cybersecurity, AI, web development, mobile apps, game
        development, IoT, robotics, embedded systems, cloud, PCB design, and
        professional security audits.
      </motion.p>

      {/* CTAs — restored to original pair and order */}
      <motion.div
        variants={item}
        className="mt-7 flex flex-wrap items-center gap-4"
      >
        <button
          onClick={() => scrollToSection("courses")}
          className="group inline-flex items-center gap-2.5 rounded-pill bg-gradient-cta px-7 py-3.5 font-display text-[15px] font-bold text-white shadow-glow-teal transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
        >
          Explore Courses
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <button
          onClick={() => scrollToSection("services")}
          className="group inline-flex items-center gap-2.5 rounded-pill border border-brand-navy-950/20 bg-transparent px-7 py-3.5 font-display text-[15px] font-bold text-brand-navy-950 transition-colors duration-300 hover:border-brand-navy-950/40 hover:bg-brand-navy-950/[0.04]"
        >
          Explore Services
          <ArrowUpRight className="h-4 w-4 text-brand-navy-950/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </motion.div>
    </motion.div>
  );
}