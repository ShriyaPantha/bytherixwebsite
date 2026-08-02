import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import webdev from "../../../assets/heroicon/webicon.png";
import cloud from "../../../assets/heroicon/cloudicon.png";
import cy from "../../../assets/heroicon/cybericon.png";
import game from "../../../assets/heroicon/gameicon.png";
import iot from "../../../assets/heroicon/ioticon.png";
import pcb from "../../../assets/heroicon/pcbicon.png";
import mobile from "../../../assets/heroicon/mobileicon.png";
import { cn } from "../../../utils/cn";

/**
 * NOTE ON ALIGNMENT
 * ------------------
 * The navy panel is always exactly as wide as this component's outer
 * wrapper (`inset-x-0` inside a fixed `max-w-[36rem]` box) — its width
 * never changes and it can never overflow the wrapper horizontally.
 *
 * To align the panel's right edge under the Navbar's profile icon, the
 * *whole wrapper* is pushed to the right with `lg:ml-auto`, inside the
 * same container the Navbar uses, e.g.:
 *
 *   <section className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
 *     <HeroContent />
 *     <HeroImage />
 *   </section>
 *
 * Because that container has the same max-width/padding as the Navbar,
 * `lg:ml-auto` flushes this component against the container's right edge —
 * the same edge the profile icon sits on — without widening the panel or
 * letting it spill past the viewport.
 *
 * The wrapper also uses `lg:self-stretch` so its height matches the full
 * height of that grid/flex row (the Hero section) rather than just the
 * height of the orbit square. That's what lets the navy panel's `bottom-0`
 * reach the actual bottom of the Hero section — no parent changes needed,
 * since `align-self` on a grid/flex item overrides the parent's
 * `align-items` for that one item.
 */

// ---------------------------------------------------------------------------
// Layout constants
// ---------------------------------------------------------------------------

const RADIUS = 34; // % distance of each orbit node from the hub
const NODE_SIZE = 92; // px, base card width at desktop scale
const PANEL_CLIP_PATH = "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)";

const SERVICES = [
  { label: "Web Development", image: webdev, angle: -135 },
  { label: "Mobile Apps", image: mobile, angle: -180 },
  { label: "Game", image: game, angle: 135 },
  { label: "Cybersecurity", image: cy, angle: -45 },
  { label: "Cloud", image: cloud, angle: 90 },
  { label: "PCB Design", image: pcb, angle: 45 },
  { label: "IoT", image: iot, angle: 0 },
];

const NODES = SERVICES.map((service, i) => {
  const rad = (service.angle * Math.PI) / 180;
  return {
    ...service,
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

// ---------------------------------------------------------------------------
// Mouse-driven parallax hook
// ---------------------------------------------------------------------------

function useParallax(strength = 14) {
  const containerRef = useRef(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const springX = useSpring(mvX, { stiffness: 140, damping: 18, mass: 0.4 });
  const springY = useSpring(mvY, { stiffness: 140, damping: 18, mass: 0.4 });

  // The hub drifts less than the orbit nodes, giving a sense of depth.
  const hubX = useTransform(springX, (v) => v * 0.35);
  const hubY = useTransform(springY, (v) => v * 0.35);

  function handleMouseMove(e) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    mvX.set(Math.max(-1, Math.min(1, relX)) * strength);
    mvY.set(Math.max(-1, Math.min(1, relY)) * strength);
  }

  function handleMouseLeave() {
    mvX.set(0);
    mvY.set(0);
  }

  return {
    containerRef,
    handleMouseMove,
    handleMouseLeave,
    hub: { x: hubX, y: hubY },
    nodes: { x: springX, y: springY },
  };
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/** Soft ambient blur sitting behind the navy panel. */
function AmbientGlow() {
  return (
    <div
      aria-hidden="true"
      // Fixed-ish offsets rather than a height-relative percentage: the
      // wrapper is now taller on lg (to let the navy panel reach the Hero
      // section's bottom), and this keeps the glow's size/shape exactly as
      // it was instead of stretching along with that extra height.
      className="pointer-events-none absolute -z-20 -inset-x-[6%] -top-10 -bottom-10 blur-[50px] lg:-top-14 lg:-bottom-14"
      style={{
        background:
          "radial-gradient(closest-side, rgba(56,189,248,0.22), rgba(23,182,167,0.14) 60%, transparent 100%)",
      }}
    />
  );
}

/** The angled navy card the orbit composition sits on top of. */
function NavyPanel() {
  return (
    <div
      aria-hidden="true"
      // Horizontally flush with the wrapper (inset-x-0): its width is fully
      // controlled by the wrapper's width, never wider than the composition.
      // On mobile it bleeds a bit above/below the orbit square (unchanged
      // from before). On lg+ the wrapper is stretched to the Hero section's
      // full height (see `lg:self-stretch` below), so the panel's `bottom-0`
      // here means it now reaches all the way to the bottom of the Hero
      // section instead of stopping at the orbit square.
      className="absolute -top-6 -bottom-6 inset-x-0 -z-10 rounded-lg lg:-top-10 lg:bottom-0"
      style={{
        background: "linear-gradient(155deg, #0f1a45 0%, #0a1230 55%, #060a1a 100%)",
        clipPath: PANEL_CLIP_PATH,
        boxShadow:
          "0 40px 80px -30px rgba(6, 10, 26, 0.55), 0 0 60px -12px rgba(56,189,248,0.35)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 56px)",
          clipPath: PANEL_CLIP_PATH,
        }}
      />
      <div className="absolute right-[8%] top-[10%] h-40 w-40 rounded-full bg-brand-teal-400/25 blur-[70px]" />
      <div className="absolute left-[12%] bottom-[8%] h-44 w-44 rounded-full bg-brand-red-500/20 blur-[80px]" />
    </div>
  );
}

/** Small drifting dots inside the platform for ambient depth. */
function AmbientParticles() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <span className="absolute left-[10%] top-[18%] h-1.5 w-1.5 rounded-full bg-brand-teal-300/70 animate-float-slow" />
      <span className="absolute right-[14%] top-[26%] h-1 w-1 rounded-full bg-white/60 animate-float-slower" />
      <span className="absolute left-[20%] bottom-[16%] h-1 w-1 rounded-full bg-brand-red-300/60 animate-float-slow" />
      <span className="absolute right-[8%] bottom-[24%] h-1.5 w-1.5 rounded-full bg-brand-teal-300/50 animate-float-slower" />
    </div>
  );
}

/** Dashed lines from hub to each node, plus traveling pulse dots. */
function ConnectorLines() {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="connector-gradient" x1="0" y1="0" x2="1" y2="1">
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
  );
}

/** A single floating service card, positioned on the orbit ring. */
function OrbitNode({ node }) {
  return (
    <div
      className="absolute"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        width: NODE_SIZE,
        marginLeft: -NODE_SIZE / 2,
        marginTop: -NODE_SIZE / 2,
      }}
    >
      <motion.div custom={node.delay} variants={nodeVariants} initial="hidden" animate="show">
        <div className={cn(node.float)}>
          <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/25 bg-white/10 px-2.5 py-3 text-center shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <span className="grid h-12 w-12 overflow-hidden rounded-xl bg-white">
              <img src={node.image} alt={node.label} className="h-full w-full object-cover" />
            </span>
            <span className="font-body text-[10px] font-semibold leading-tight text-[#94A3B8] [text-shadow:0_1px_0_rgba(255,255,255,0.35)]">
              {node.label}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** All orbiting service cards, shifted together by the parallax motion values. */
function OrbitNodes({ x, y }) {
  return (
    <motion.div style={{ x, y }} className="absolute inset-0">
      {NODES.map((node) => (
        <OrbitNode key={node.label} node={node} />
      ))}
    </motion.div>
  );
}

/** The central glass hub with logo, landing pad and pulse ring. */
function CentralHub({ x, y }) {
  return (
    <motion.div style={{ x, y }} className="absolute inset-0 grid place-items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Landing pad */}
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
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function HeroImage() {
  const { containerRef, handleMouseMove, handleMouseLeave, hub, nodes } = useParallax();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      // Fixed max-width at every breakpoint (panel width never changes) —
      // `lg:ml-auto` shifts the whole composition right so the panel's
      // right edge lands under the Navbar's profile icon. `lg:self-stretch`
      // makes this wrapper fill the full height of its grid/flex row (the
      // Hero section), which is what lets the navy panel below reach the
      // section's bottom edge instead of stopping early.
      className="relative mx-auto w-full max-w-[36rem] lg:mx-0 lg:ml-auto lg:self-stretch"
      style={{ perspective: 1400 }}
    >
      <AmbientGlow />
      <NavyPanel />

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        // Same width as the wrapper/panel (no independent max-width) so the
        // cube and orbit stay centered inside the panel horizontally. The
        // `lg:-translate-x-[50px]` nudges the whole network — cube, landing
        // pad, connector lines, floating cards, particles — left as one
        // group, closer to the white/navy diagonal transition, without
        // affecting the panel or the wrapper's layout.
        className="relative aspect-square w-full lg:-translate-x-[50px]"
        style={{ transform: "rotateX(7deg) rotateZ(-0.5deg)", transformStyle: "preserve-3d" }}
      >
        <AmbientParticles />
        <ConnectorLines />
        <OrbitNodes x={nodes.x} y={nodes.y} />
        <CentralHub x={hub.x} y={hub.y} />
      </div>
    </motion.div>
  );
}