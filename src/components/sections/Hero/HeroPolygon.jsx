// src/components/sections/Hero/HeroPolygon.jsx
import { motion } from "framer-motion";

const PANEL_CLIP =
  "polygon(38% 0%, 100% 0%, 100% 100%, 38% 100%, 74% 50%)";

export default function HeroPolygon() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 z-0 w-[46%] sm:w-[40%] lg:w-[36%]">
      {/* ============ OUTSIDE-THE-POLYGON LAYERS ============ */}
      {/* These sit behind/around the clipped panel below — nothing here
          touches PANEL_CLIP, so the shape itself is untouched. */}

      {/* Wide soft bleed: blue-to-cyan ambient light leaking into the white Hero,
          well left of the panel edge, fading to nothing — replaces the hard cut. */}
      <div
        className="absolute inset-y-0 -left-[22%] w-[70%]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.05) 45%, rgba(103,232,249,0.08) 75%, rgba(103,232,249,0.12) 100%)",
          filter: "blur(40px)",
        }}
      />

      {/* Layered blurred light behind the panel, for depth (two soft blobs, different sizes/speeds) */}
      <motion.div
        className="absolute left-[6%] top-[22%] h-[380px] w-[380px] rounded-full bg-blue-500/10 blur-[100px]"
        animate={{ opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[14%] bottom-[16%] h-[300px] w-[300px] rounded-full bg-cyan-400/10 blur-[90px]"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      {/* Soft radial glow centered on the panel, larger and softer than the inner one,
          purely to add depth behind the whole shape */}
      <div
        className="absolute left-[18%] top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(103,232,249,0.14) 0%, rgba(37,99,235,0.06) 40%, transparent 72%)",
          filter: "blur(70px)",
        }}
      />

      {/* Outer edge glow tracing the notch — a blurred, static-blur copy of the edge line;
          only its opacity breathes, so the blur itself is never recalculated per frame */}
      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ filter: "blur(6px)" }}
        animate={{ opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <polyline
          points="38,0 74,50 38,100"
          fill="none"
          stroke="rgba(103,232,249,0.55)"
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>

      {/* Thin animated energy outline along the left angled edge — crisp line,
          dash pattern slowly traveling to feel like flowing energy */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <motion.polyline
          points="38,0 74,50 38,100"
          fill="none"
          stroke="rgba(153,246,255,0.5)"
          strokeWidth="0.18"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="2 3"
          animate={{ strokeDashoffset: [0, -50] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        {/* Occasional brighter pulse sweeping the same edge, very slow, long pause between passes */}
        <motion.polyline
          points="38,0 74,50 38,100"
          fill="none"
          stroke="rgba(224,251,255,0.7)"
          strokeWidth="0.35"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="8 220"
          animate={{ strokeDashoffset: [0, -228] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
        />
      </svg>

      {/* Faint neon edge highlight, slow pulse, sitting just outside the notch apex */}
      <motion.div
        className="absolute left-[68%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-200"
        style={{ boxShadow: "0 0 24px 10px rgba(103,232,249,0.25)" }}
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* A few particles escaping just outside the panel's left edge */}
      {[
        { top: "18%", left: "30%", size: 2, dur: 11, delay: 0 },
        { top: "48%", left: "26%", size: 2.5, dur: 13, delay: 2 },
        { top: "74%", left: "32%", size: 2, dur: 12, delay: 1 },
      ].map((p, i) => (
        <motion.span
          key={`outside-particle-${i}`}
          className="absolute rounded-full bg-cyan-200"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size, opacity: 0.3 }}
          animate={{
            y: [0, -14, 0],
            x: [0, -6, 0],
            opacity: [0.12, 0.4, 0.12],
          }}
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
        />
      ))}

      {/* Very subtle animated haze hugging the edges */}
      <motion.div
        className="absolute inset-y-0 left-[30%] w-[24%]"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(103,232,249,0.06), transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ============ THE PANEL ITSELF — unchanged shape ============ */}
      <div className="absolute inset-0" style={{ clipPath: PANEL_CLIP }}>
        {/* Deep navy gradient base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(150deg, #081229 0%, #0E2358 30%, #102D6C 55%, #173D87 78%, #1B4A99 100%)",
          }}
        />

        {/* Glass-like overlay panels */}
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 28%)",
          }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-y-0 right-0 w-2/3"
          style={{
            background:
              "linear-gradient(200deg, rgba(103,232,249,0.07) 0%, transparent 55%)",
          }}
        />
        <motion.div
          className="absolute right-[8%] top-[18%] h-[220px] w-[220px] rotate-12"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.05), transparent 70%)",
            clipPath: "polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)",
          }}
          animate={{ y: [0, 14, 0], rotate: [12, 15, 12] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Radial glow behind the hero image */}
        <div
          className="absolute left-[10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(103,232,249,0.22) 0%, rgba(37,99,235,0.10) 45%, transparent 75%)",
            filter: "blur(60px)",
          }}
        />

        {/* Blueprint grid */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
          animate={{ backgroundPosition: ["0px 0px", "44px 44px"] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        />

        {/* Diagonal tech lines */}
        <motion.div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(128deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 46px)",
          }}
          animate={{ backgroundPosition: ["0px 0px", "92px 92px"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />

        {/* Circuit traces, nodes, hexagon wireframes */}
        <svg
          viewBox="0 0 500 1000"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <g stroke="rgba(255, 255, 255, 0.24)" strokeWidth="1.4">
            <line x1="330" y1="70" x2="440" y2="130" />
            <line x1="300" y1="180" x2="450" y2="250" />
            <line x1="320" y1="760" x2="450" y2="700" />
            <line x1="290" y1="870" x2="420" y2="920" />
            <line x1="410" y1="420" x2="470" y2="380" />
            <line x1="410" y1="580" x2="470" y2="620" />
          </g>

          <g fill="rgba(103,232,249,.5)">
            {[
              [330, 70], [440, 130], [300, 180], [450, 250],
              [320, 760], [450, 700], [290, 870], [420, 920],
              [410, 420], [470, 380], [410, 580], [470, 620],
            ].map(([cx, cy], i) => (
              <motion.circle
                key={`node-${i}`}
                cx={cx}
                cy={cy}
                r="2.4"
                animate={{ opacity: [0.25, 0.75, 0.25] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (i % 6) * 0.55,
                }}
              />
            ))}
          </g>

          <g stroke="rgba(255,255,255,.09)" strokeWidth="1.3" fill="none">
            <polygon points="460,60 486,76 486,108 460,124 434,108 434,76" />
            <polygon points="460,880 486,896 486,928 460,944 434,928 434,896" />
            <motion.polygon
              points="470,470 496,486 496,518 470,534 444,518 444,486"
              animate={{ opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>

          <g fill="#8eedfa">
            {[
              [360, 220], [420, 340], [350, 500], [430, 640],
              [370, 780], [400, 120],
            ].map(([cx, cy], i) => (
              <motion.circle
                key={`particle-${i}`}
                cx={cx}
                cy={cy}
                r="1.6"
                opacity="0.5"
                animate={{
                  cy: [cy, cy - 16, cy],
                  cx: [cx, cx + (i % 2 === 0 ? 7 : -7), cx],
                  opacity: [0.2, 0.55, 0.2],
                }}
                transition={{
                  duration: 9 + (i % 4),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
              />
            ))}
          </g>
        </svg>

        {/* Slow scanning light beam */}
        <motion.div
          className="absolute -inset-x-1/4 h-1/2 rotate-6"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(103, 232, 249, 0.74) 50%, transparent 100%)",
          }}
          animate={{ y: ["-60%", "160%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        />

        {/* Soft light reflection sweep */}
        <motion.div
          className="absolute -inset-x-1/3 h-1/3 -rotate-8"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(12, 117, 186, 0.74) 50%, transparent 100%)",
          }}
          animate={{ y: ["140%", "-40%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear", delay: 3 }}
        />

        {/* Cyan glow tracing the notch edges (inner side) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgb(58, 213, 237) 0%, transparent 22%), linear-gradient(240deg, rgba(34,211,238,0.10) 0%, transparent 22%)",
          }}
        />
      </div>
    </div>
  );
}