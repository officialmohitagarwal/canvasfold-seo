"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import Reveal from "./Reveal";

const steps = [
  ["Listen", "A first conversation and site visit to understand how you live or work, your budget and your timeline."],
  ["Compose", "Mood, layout and material directions, refined together until the idea is clear."],
  ["Detail", "3D views, working drawings, lighting and joinery, with a costed schedule."],
  ["Craft", "Site coordination with trusted makers, with regular reviews as the space takes shape."],
  ["Reveal", "Styling, finishing touches and a walkthrough before the space is yours."],
];

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <ol ref={ref} className="relative">
      <span className="absolute top-0 bottom-0 left-[11px] w-px bg-ink/15" />
      <motion.span className="absolute top-0 bottom-0 left-[11px] w-px origin-top bg-bronze" style={{ scaleY }} />
      {steps.map(([title, text], i) => (
        <li key={title} className="relative pb-12 pl-16 last:pb-0">
          <motion.span
            className="absolute top-1.5 left-0 h-[23px] w-[23px] border border-bronze bg-linen"
            initial={{ rotate: 0, scale: 0 }}
            whileInView={{ rotate: 45, scale: 0.8 }}
            viewport={{ once: true, margin: "0px 0px -120px 0px" }}
            transition={{ duration: 0.7 }}
          />
          <Reveal>
            <h3 className="font-display text-3xl">
              <span className="mr-3 text-lg text-bronze italic">0{i + 1}</span>
              {title}
            </h3>
            <p className="mt-2 max-w-md text-ink/65">{text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
