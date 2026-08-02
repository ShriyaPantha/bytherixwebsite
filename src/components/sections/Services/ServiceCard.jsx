import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -10 }}
      className="
      group
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-3xl
      border
      border-white/10
      bg-[#101522]
      transition-all
      duration-500
      hover:border-cyan-400/30
      hover:shadow-[0_25px_60px_rgba(0,255,255,.12)]
    "
    >
      {/* ================= Image ================= */}

      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#101522] via-[#101522]/35 to-transparent" />

        {/* Neon Glow */}

        <div className="absolute inset-0 bg-cyan-500/0 transition-all duration-700 group-hover:bg-cyan-500/10" />

        {/* Floating Icon */}

        <motion.div
          whileHover={{
            rotate: -8,
            scale: 1.08,
          }}
          transition={{
            duration: 0.3,
          }}
          className="absolute bottom-5 left-5"
        >
          <div
            className={`
            h-14
            w-14
            rounded-2xl
            backdrop-blur-xl
            grid
            place-items-center
            ring-1
            shadow-xl
            ${service.accent}
          `}
          >
            <Icon
              className="h-6 w-6"
              strokeWidth={1.8}
            />
          </div>
        </motion.div>
      </div>

      {/* ================= Content ================= */}

      <div className="flex flex-1 flex-col p-7">
        {/* Title */}

        <h3
          className="
          text-xl
          font-bold
          text-white
          transition-colors
          duration-300
          group-hover:text-cyan-300
        "
        >
          {service.title}
        </h3>

        {/* Description */}

        <p
          className="
          mt-4
          flex-1
          text-[15px]
          leading-7
          text-white/60
        "
        >
          {service.description}
        </p>

        {/* Divider */}

        <div className="my-7 h-px bg-white/10" />

        {/* Bottom */}

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/35">
              Starting At
            </p>

            <h4 className="mt-1 text-lg font-semibold text-white">
              {service.price}
            </h4>
          </div>

          <motion.button
            whileHover={{
              x: 5,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white/5
            text-white/70
            transition-all
            duration-300
            group-hover:bg-cyan-500
            group-hover:text-white
          "
          >
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}