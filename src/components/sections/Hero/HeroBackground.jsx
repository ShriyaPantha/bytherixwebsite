const PARTICLES = [
  { top: '10%', left: '8%', delay: 0, duration: 7 },
  { top: '18%', left: '24%', delay: 1.1, duration: 8 },
  { top: '35%', left: '10%', delay: 0.5, duration: 6.5 },
  { top: '60%', left: '18%', delay: 2, duration: 9 },
  { top: '14%', left: '72%', delay: 0.8, duration: 7.5 },
  { top: '34%', left: '86%', delay: 1.6, duration: 6 },
  { top: '66%', left: '78%', delay: 0.2, duration: 8.5 },
  { top: '84%', left: '58%', delay: 1, duration: 7 },
  { top: '74%', left: '36%', delay: 1.7, duration: 8 },
  { top: '48%', left: '50%', delay: 0.9, duration: 9 },
];

export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-surface-950">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 18%, rgba(56, 189, 248, 0.18), transparent 24%), radial-gradient(circle at 78% 14%, rgba(255, 255, 255, 0.08), transparent 22%), radial-gradient(circle at 60% 82%, rgba(29, 44, 116, 0.48), transparent 34%), linear-gradient(180deg, rgba(8,12,22,0.96) 0%, rgba(5,7,13,1) 100%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black, transparent)',
        }}
      />

      <div className="absolute -left-32 top-[-8%] h-[520px] w-[520px] rounded-full bg-cyan-400/16 blur-[130px]" />
      <div className="absolute right-[-10%] top-[6%] h-[480px] w-[480px] rounded-full bg-brand-navy-700/45 blur-[120px]" />
      <div className="absolute left-[14%] top-[48%] h-[320px] w-[320px] rounded-full bg-white/8 blur-[120px]" />
      <div className="absolute bottom-[-14%] left-[42%] h-[460px] w-[460px] rounded-full bg-brand-teal-500/12 blur-[140px]" />

      <div className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-cyan-200/60 animate-float-slow"
            style={{
              top: p.top,
              left: p.left,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-surface-950 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-surface-950 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,7,13,0.15)_56%,rgba(5,7,13,0.5)_100%)]" />
    </div>
  );
}
