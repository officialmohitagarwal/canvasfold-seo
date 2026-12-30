"use client";

import { motion } from "motion/react";
import { ease } from "./Reveal";

const services = [
  {
    title: "Residential Interiors",
    text: "Villas, apartments and renovations planned around daily rituals, storage and light.",
    shape: "M20 90 V45 L60 15 L100 45 V90 Z M48 90 V62 H72 V90",
  },
  {
    title: "Commercial Spaces",
    text: "Offices, cafés, retail and hospitality that express a brand and work hard every day.",
    shape: "M15 95 V25 H65 V95 M65 45 H105 V95 M5 95 H115 M30 42 H50 M30 60 H50 M30 78 H50",
  },
  {
    title: "Space Planning",
    text: "Layouts, circulation and joinery drawings that make every square foot count.",
    shape: "M15 15 H105 V105 H15 Z M15 60 H65 M65 15 V105 M65 80 H105",
  },
  {
    title: "Styling & Curation",
    text: "Furniture, art, textiles and objects brought together into a finished composition.",
    shape: "M20 100 L50 30 L80 100 Z M55 45 A28 28 0 1 1 100 70 M70 100 H108",
  },
];

export default function Services() {
  return (
    <div className="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <motion.article
          key={s.title}
          className="group relative isolate overflow-hidden bg-ink p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.1, ease }}
        >
          <span className="absolute inset-0 -z-10 translate-y-full bg-coal transition-transform duration-500 group-hover:translate-y-0" />
          <svg viewBox="0 0 120 120" className="h-24 w-24 text-sand transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-110" fill="none" stroke="currentColor" aria-hidden>
            <motion.path
              d={s.shape}
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.3 + i * 0.15, ease }}
            />
          </svg>
          <p className="eyebrow mt-12 text-taupe">0{i + 1}</p>
          <h3 className="mt-3 font-display text-3xl leading-tight">{s.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-ivory/60">{s.text}</p>
        </motion.article>
      ))}
    </div>
  );
}
