import { motion } from "framer-motion";

import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import ServiceCard from "./ServiceCard";
import TrustStrip from "./TrustStrip";

import { SERVICES } from "../../../data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="
        relative
        overflow-hidden
        bg-surface-950
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* Background Blur */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute right-0 top-1/2 h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-[170px]" />

        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/5 blur-[140px]" />
      </div>

      <Container>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
          }}
          className="relative z-10"
        >
          <SectionTitle
            eyebrow="What We Offer"
            heading="What We Provide"
            light
          />
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.15,
            duration: 0.5,
          }}
          className="
            relative
            z-10
            mt-16
            grid
            grid-cols-1
            gap-8
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </motion.div>

        {/* Trust Strip */}
        <div className="relative z-10 mt-20">
          <TrustStrip />
        </div>
      </Container>
    </section>
  );
}