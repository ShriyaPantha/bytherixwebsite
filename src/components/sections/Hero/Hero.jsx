// src/components/sections/Hero/Hero.jsx
import Container from "../../common/Container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroBackground from "./HeroBackground";
import HeroPolygon from "./HeroPolygon";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper-50 pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
    >
      <HeroBackground />
      <HeroPolygon />

      <Container
        className="
          relative
          z-10
          grid
          grid-cols-1
          items-center
          gap-14
          sm:gap-16
          lg:grid-cols-[46%_54%]
          lg:gap-8
        "
      >
        <HeroContent />
        <HeroImage />
      </Container>
    </section>
  );
}