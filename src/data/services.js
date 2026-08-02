import {
  Code2,
  Smartphone,
  Gamepad2,
  ShieldCheck,
  Brain,
  LineChart,
} from "lucide-react";


export const SERVICES = [
  {
    id: "web-development",
    icon: Code2,
    image: "/services/web.jpeg",
    title: "Web Development",
    description:
      "Modern, responsive, SEO-friendly websites engineered for performance, scalability, and exceptional user experience.",
    price: "Rs. 5,000",
    accent:
      "text-violet-300 bg-violet-500/15 ring-violet-400/30 shadow-[0_0_25px_rgba(139,92,246,.25)]",
  },

  {
    id: "app-development",
    icon: Smartphone,
    image: "/services/app.jpeg",
    title: "Mobile App Development",
    description:
      "Beautiful Android and iOS applications with smooth performance, intuitive UI, and scalable architecture.",
    price: "Rs. 12,000",
    accent:
      "text-sky-300 bg-sky-500/15 ring-sky-400/30 shadow-[0_0_25px_rgba(56,189,248,.25)]",
  },

  {
    id: "game-development",
    icon: Gamepad2,
    image: "/services/gaming.jpeg",
    title: "Game Development",
    description:
      "Immersive 2D and 3D games built with engaging gameplay, optimized graphics, and cross-platform compatibility.",
    price: "Rs. 20,000",
    accent:
      "text-rose-300 bg-rose-500/15 ring-rose-400/30 shadow-[0_0_25px_rgba(244,63,94,.25)]",
  },

  {
    id: "cyber-security",
    icon: ShieldCheck,
    image: "/services/cyber.jpeg",
    title: "Cyber Security",
    description:
      "Protect your business with penetration testing, security audits, monitoring, and enterprise-grade protection.",
    price: "Rs. 12,000",
    accent:
      "text-emerald-300 bg-emerald-500/15 ring-emerald-400/30 shadow-[0_0_25px_rgba(16,185,129,.25)]",
  },

  {
    id: "ai-ml-solutions",
    icon: Brain,
    image: "/services/ai.jpeg",
    title: "AI / ML Solutions",
    description:
      "Intelligent automation, predictive analytics, and AI-powered solutions tailored to your business goals.",
    price: "Rs. 15,000",
    accent:
      "text-fuchsia-300 bg-fuchsia-500/15 ring-fuchsia-400/30 shadow-[0_0_25px_rgba(217,70,239,.25)]",
  },

  {
    id: "ml-model-development",
    icon: LineChart,
    image: "/services/ml.jpeg",
    title: "ML Model Development",
    description:
      "Custom machine learning models trained, optimized, and deployed to solve complex real-world challenges.",
    price: "Rs. 10,000",
    accent:
      "text-cyan-300 bg-cyan-500/15 ring-cyan-400/30 shadow-[0_0_25px_rgba(34,211,238,.25)]",
  },
];