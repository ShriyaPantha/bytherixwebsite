import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WhyChooseUs = () => {
  const highlights = [
    {
      title: "Performance First",
      desc: "Optimized pipelines ensuring sub-second execution speeds. We engineer every layer for maximum throughput and minimal latency.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "Agile Execution",
      desc: "Rapid deployment cycles with continuous integration workflows. Ship faster without sacrificing quality or stability.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
    {
      title: "Zero Tech Debt",
      desc: "Clean, documented, and modular code architecture. Every line is intentional, maintainable, and ready for scale.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Dedicated Partnership",
      desc: "Direct engineering contact without bloated middle management. You talk to the people who actually build your product.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % highlights.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [highlights.length]);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrent((prev) => {
      if (newDirection === 1) return (prev + 1) % highlights.length;
      return prev === 0 ? highlights.length - 1 : prev - 1;
    });
  };

  const goTo = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 280 : -280,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 1,
    },
    exit: (dir) => ({
      x: dir < 0 ? 280 : -280,
      opacity: 0,
      scale: 0.96,
      zIndex: 0,
    }),
  };

  const active = highlights[current];

  return (
    <section className="relative py-12 px-4 overflow-hidden bg-white">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-br from-cyan-100/50 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gradient-to-tl from-violet-100/40 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <span className="inline-block text-cyan-600 font-semibold tracking-wider uppercase text-xs bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200/80">
            The Bytherix Edge
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight text-slate-900">
            Engineered Differently.{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
              Built to Outperform.
            </span>
          </h2>

          <p className="text-slate-500 mt-2 text-sm leading-relaxed max-w-lg mx-auto">
            We strip away agency bloat to deliver pure engineering excellence.
          </p>
        </motion.div>

        {/* Multi-page Card */}
        <div className="relative h-[220px] sm:h-[200px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 280, damping: 28 },
                opacity: { duration: 0.25 },
                scale: { duration: 0.25 },
              }}
              className="absolute w-full"
            >
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-sm shadow-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/40 to-violet-50/30 pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="flex items-center gap-4 sm:flex-col sm:items-center sm:gap-2 flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-50 to-violet-50 border border-cyan-100 text-cyan-600 flex items-center justify-center">
                      {active.icon}
                    </div>
                    <span className="text-cyan-600 font-mono text-sm font-bold sm:hidden">
                      0{current + 1}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="hidden sm:inline text-cyan-600 font-mono text-sm font-bold">
                        0{current + 1}.
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                        {active.title}
                      </h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {active.desc}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-violet-500" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-5 mt-6">
          <button
            onClick={() => paginate(-1)}
            className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-cyan-300 hover:bg-cyan-50 text-slate-500 hover:text-cyan-600 transition-all duration-300 flex items-center justify-center shadow-sm"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {highlights.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current
                    ? "w-7 bg-gradient-to-r from-cyan-500 to-violet-500"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Page ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-cyan-300 hover:bg-cyan-50 text-slate-500 hover:text-cyan-600 transition-all duration-300 flex items-center justify-center shadow-sm"
            aria-label="Next"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <p className="text-center text-xs text-slate-400 mt-3">
          {current + 1} / {highlights.length}
        </p>
      </div>
    </section>
  );
};

export default WhyChooseUs;