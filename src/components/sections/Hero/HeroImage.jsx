import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
// import {
//   Code2,
//   Smartphone,
//   Sparkles,
//   ShieldCheck,
//   Cloud,
//   Radio,
//   Bot,
//   CircuitBoard,
// } from "lucide-react";
import webdev from "../../../assets/heroicon/webicon.png";
import cloud from "../../../assets/heroicon/cloudicon.png";
import cy from "../../../assets/heroicon/cybericon.png";
import game from "../../../assets/heroicon/gameicon.png";
import iot from "../../../assets/heroicon/ioticon.png";
import pcb from "../../../assets/heroicon/pcbicon.png";
import mobile from "../../../assets/heroicon/mobileicon.png";
import { cn } from "../../../utils/cn";

const RADIUS = 34; // percent, distance of each node from center
const NODE_SIZE = 92; // px, base card width at desktop scale

const NODES = [
  { label: "Web Development", image: webdev, angle: -135 },
  { label: "Mobile Apps", image: mobile, angle: -180 },
  { label: "Game", image: game, angle: 135 },
  { label: "Cybersecurity", image: cy, angle: -45 },
  { label: "Cloud", image: cloud, angle: 90 },
  { label: "PCB Design", image: pcb, angle: 45 },
  { label: "IoT", image: iot, angle: 0 },
  // { label: "logo", image: logo, angle: 225 },
].map((n, i) => {
  const rad = (n.angle * Math.PI) / 180;
  return {
    ...n,
    x: 50 + RADIUS * Math.cos(rad),
    y: 50 + RADIUS * Math.sin(rad),
    float: i % 2 === 0 ? "animate-float-slow" : "animate-float-slower",
    delay: 0.9 + i * 0.08,
  };
});

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: (delay) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * HeroImage
 * A modernized take on the original hero graphic: the same navy
 * geometric panel anchors the right side, but it now carries a
 * glassmorphic technology platform — the Bytherix mark on a glowing
 * "landing pad," eight orbiting service cards, animated connectors,
 * ambient particles, and a subtle 3D tilt with mouse parallax.
 */
export default function HeroImage() {
  const containerRef = useRef(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const springX = useSpring(mvX, { stiffness: 140, damping: 18, mass: 0.4 });
  const springY = useSpring(mvY, { stiffness: 140, damping: 18, mass: 0.4 });

  const hubX = useTransform(springX, (v) => v * 0.35);
  const hubY = useTransform(springY, (v) => v * 0.35);
  const nodeX = useTransform(springX, (v) => v);
  const nodeY = useTransform(springY, (v) => v);

  function handleMouseMove(e) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    mvX.set(Math.max(-1, Math.min(1, relX)) * 14);
    mvY.set(Math.max(-1, Math.min(1, relY)) * 14);
  }

  function handleMouseLeave() {
    mvX.set(0);
    mvY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-150 lg:max-w-[34rem] lg:translate-x-[-20%] xl:translate-x-[-14%]"
      style={{ perspective: 1400 }}
    >
      {/* Restored geometric panel — the original navy angular block,
          modernized with soft rounding, an elegant cut top-left
          corner, a diagonal line texture, and a soft outer glow.
          Narrowed ~15% and pulled toward the right edge so it reads
          as a decorative backdrop, not the focal element. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-20 left-[-10%] right-[2%] top-[-14%] bottom-[-14%] blur-[50px] sm:left-[-8%] sm:right-[0%] lg:left-[48%] lg:right-[1%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(56,189,248,0.22), rgba(23,182,167,0.14) 60%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -z-10 left-[-4%] right-[-5%] top-[-8%] bottom-[-18%] sm:left-[-3%] sm:right-[-7%] sm:top-[-9%] sm:bottom-[-22%] lg:left-[44%] lg:right-[-2%] lg:top-[-6%] lg:bottom-[-30%]"
        style={{
          background:
            "linear-gradient(155deg, #0f1a45 0%, #0a1230 55%, #060a1a 100%)",
          clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)",
          borderRadius: "0.5rem",
          boxShadow:
            "0 40px 80px -30px rgba(6, 10, 26, 0.55), 0 0 60px -12px rgba(56,189,248,0.35)",
          transition: "left 0.3s ease, right 0.3s ease",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 56px)",
            clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        />
        <div className="absolute right-[8%] top-[10%] h-40 w-40 rounded-full bg-brand-teal-400/25 blur-[70px]" />
        <div className="absolute left-[12%] bottom-[8%] h-44 w-44 rounded-full bg-brand-red-500/20 blur-[80px]" />
      </div>

      <div className="lg:translate-x-[-16%] xl:translate-x-[-10%]">
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative aspect-square w-full"
          style={{
            transform: "rotateX(7deg) rotateZ(-0.5deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Ambient particles within the platform */}
          <div className="pointer-events-none absolute inset-0">
            <span className="absolute left-[10%] top-[18%] h-1.5 w-1.5 rounded-full bg-brand-teal-300/70 animate-float-slow" />
            <span className="absolute right-[14%] top-[26%] h-1 w-1 rounded-full bg-white/60 animate-float-slower" />
            <span className="absolute left-[20%] bottom-[16%] h-1 w-1 rounded-full bg-brand-red-300/60 animate-float-slow" />
            <span className="absolute right-[8%] bottom-[24%] h-1.5 w-1.5 rounded-full bg-brand-teal-300/50 animate-float-slower" />
          </div>

          {/* Connector lines */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="connector-gradient"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#2fd6c4" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#ea4553" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {NODES.map((node) => (
              <line
                key={node.label}
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
                stroke="url(#connector-gradient)"
                strokeWidth="0.35"
                strokeDasharray="1.4 1.6"
                opacity="0.7"
              />
            ))}
            {NODES.map((node, i) => (
              <motion.circle
                key={`pulse-${node.label}`}
                r="0.9"
                fill="#2fd6c4"
                initial={false}
                animate={{
                  cx: [50, node.x, 50],
                  cy: [50, node.y, 50],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.35,
                }}
              />
            ))}
          </svg>

          {/* Orbiting technology nodes */}
          <motion.div
            style={{ x: nodeX, y: nodeY }}
            className="absolute inset-0"
          >
            {NODES.map((node) => (
              <div
                key={node.label}
                className="absolute"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  width: NODE_SIZE,
                  marginLeft: -NODE_SIZE / 2,
                  marginTop: -NODE_SIZE / 2,
                }}
              >
                <motion.div
                  custom={node.delay}
                  variants={nodeVariants}
                  initial="hidden"
                  animate="show"
                >
                  <div className={cn(node.float)}>
                    <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/25 bg-white/10 px-2.5 py-3 text-center shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md">
                     <span className="grid h-12 w-12 overflow-hidden rounded-xl bg-white">
  <img
    src={node.image}
    alt={node.label}
    className="h-full w-full object-cover"
  />
</span>
                      <span className="font-body text-[10px] font-semibold leading-tight text-[#94A3B8] [text-shadow:0_1px_0_rgba(255,255,255,0.35)]">
                        {node.label}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* Central hub, grounded on a glass "landing pad" for the isometric feel */}
          <motion.div
            style={{ x: hubX, y: hubY }}
            className="absolute inset-0 grid place-items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* landing pad */}
              <div
                className="absolute left-1/2 top-[calc(100%-14px)] h-8 w-44 -translate-x-1/2 rounded-full bg-black/40 blur-xl sm:w-52"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-[calc(100%-6px)] h-4 w-40 -translate-x-1/2 rounded-full border border-white/15 bg-white/10 backdrop-blur-md sm:w-48"
                aria-hidden="true"
              />

              <span className="absolute inset-0 rounded-[28px] animate-pulse-ring" />
              <div className="relative grid h-32 w-32 place-items-center rounded-[28px] border border-white/40 bg-white/90 shadow-card backdrop-blur-xl sm:h-36 sm:w-36">
                <img
                  src="/logoicon.png"
                  alt="Bytherix"
                  className="h-16 w-16 rounded-2xl object-cover sm:h-20 sm:w-20"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}