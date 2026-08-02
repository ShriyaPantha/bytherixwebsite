import Container from "../../common/Container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper-50 pt-23 pb-10 sm:pb-12 lg:pb-14"
    >
      <HeroBackground />
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,18,48,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,18,48,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 85%)",
        }}
      />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-teal-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/3 bottom-0 h-64 w-64 rounded-full bg-brand-navy-700/10 blur-[100px]" />

      {/* Ambient particles */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <span className="absolute left-[18%] top-[22%] h-1.5 w-1.5 rounded-full bg-brand-teal-500/50 animate-float-slow" />
        <span className="absolute left-[42%] top-[68%] h-1 w-1 rounded-full bg-brand-navy-700/40 animate-float-slow" />
      </div>

     
      <Container className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-4">
        <HeroContent />
        <HeroImage />
      </Container>

      <Container className="relative z-10 mt-12 flex justify-center sm:mt-14 lg:mt-16">
        <HeroStats />
      </Container>
    </section>
  );
}