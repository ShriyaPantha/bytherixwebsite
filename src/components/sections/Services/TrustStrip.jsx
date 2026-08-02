import { motion } from "framer-motion";
import { TRUST_POINTS } from "../../../data/trustPoints";

export default function TrustStrip() {
  return (
    <div className="mt-24">
      {/* Top Divider */}
      <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div
        className="
          grid
          grid-cols-1
          gap-6
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >
        {TRUST_POINTS.map((point, index) => {
          const Icon = point.icon;

          return (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="
                group
                rounded-2xl
                border
                border-white/8
                bg-white/[0.02]
                p-6
                transition-all
                duration-300
                hover:border-cyan-400/25
                hover:bg-white/[0.04]
                hover:shadow-[0_15px_35px_rgba(0,255,255,.08)]
              "
            >
              <div className="flex items-start gap-4">
                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-cyan-500/10
                    text-cyan-300
                    ring-1
                    ring-cyan-400/20
                    transition-all
                    duration-300
                    group-hover:scale-110
                    group-hover:bg-cyan-500/20
                  "
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>

                <div>
                  <h4 className="text-base font-semibold text-white">
                    {point.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-white/55">
                    {point.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}