export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#F8FBFF]">
      {/* ================= BACKGROUND ================= */}

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 15% 20%, rgba(56,189,248,.15), transparent 28%),
            radial-gradient(circle at 75% 15%, rgba(37,99,235,.08), transparent 24%),
            linear-gradient(90deg,#F7FBFF 0%,#F9FBFF 45%,#FFF8F7 100%)
          `,
        }}
      />

      {/* ================= GRID ================= */}

      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(10,18,48,.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(10,18,48,.05) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at center, black 60%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 60%, transparent 100%)",
        }}
      />

  
        {/* Diagonal Pattern */}

        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(255,255,255,.22) 0px, rgba(255,255,255,.22) 2px, transparent 2px, transparent 34px)",
          }}
        />

        {/* Shine */}

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,.08), transparent 40%)",
          }}
        />
      </div>

    //   {/* ================= LEFT GLOW ================= */}

    //   <div className="absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-sky-300/20 blur-[140px]" />

    //   {/* ================= BOTTOM GLOW ================= */}

    //   <div className="absolute bottom-[-120px] left-1/3 h-[320px] w-[320px] rounded-full bg-blue-200/20 blur-[120px]" />

    //   {/* ================= RIGHT GLOW ================= */}
    //   <div className="absolute right-[-120px] top-1/3 h-[320px] w-[320px] rounded-full bg-blue-400/20 blur-[120px]" />
    // </div>

    
  );
}