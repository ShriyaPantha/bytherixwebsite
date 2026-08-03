// src/components/sections/Hero/HeroImage.jsx
import { motion } from "framer-motion";
import float from "../../../assets/floaticon.png";

/**
 * HeroImage
 * Same asset, same size, same float animation — shifted further left
 * so it sits into the new notch cut in HeroPolygon, letting the panel
 * frame it rather than hide it. z-20 keeps it above the panel (z-0).
 */
export default function HeroImage() {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[560px] items-center justify-center lg:mx-0 lg:max-w-none lg:justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[90px] lg:-translate-x-[calc(50%+130px)]"
        style={{
          background:
            "radial-gradient(circle, rgba(103,232,249,0.35) 0%, rgba(37,99,235,0.20) 45%, rgba(255,255,255,0.10) 70%, transparent 100%)",
        }}
      />

      <motion.img
        src={float}
        alt="Bytherix Platform"
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-full max-w-[620px] object-contain lg:-translate-x-[130px] xl:-translate-x-[145px]"
      />
    </div>
  );
}