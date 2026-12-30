"use client";

import { motion } from "motion/react";
import { ease } from "./Reveal";

/** An abstract, illustrative zoning diagram (not a measured floor plan). */
export default function FloorStudy({ commercial }: { commercial: boolean }) {
  const zones = commercial
    ? ["Entry", "Main floor", "Private", "Service"]
    : ["Living", "Dining", "Rest", "Kitchen"];
  const spots = [
    [110, 105],
    [285, 85],
    [315, 225],
    [120, 245],
  ];
  const paths = [
    "M20 20 H380 V300 H20 Z",
    "M200 20 V150 H380",
    "M20 190 H240 V300",
    "M240 190 H380",
    "M200 150 A40 40 0 0 1 240 190",
    "M20 100 H4 M20 140 H4 M140 300 V316 M180 300 V316",
  ];
  return (
    <svg viewBox="0 0 400 320" className="w-full" role="img" aria-label={`Zoning diagram: ${zones.join(", ")}`}>
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#d9b48b"
          strokeWidth={i === 0 ? 2.5 : 1.2}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: i * 0.2, ease }}
        />
      ))}
      {spots.map(([x, y], i) => (
        <motion.g
          key={zones[i]}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 + i * 0.2 }}
        >
          <path d={`M${x} ${y - 30} l7 7 -7 7 -7 -7z`} fill="#3f5e59" />
          <text x={x} y={y} textAnchor="middle" fill="#f3efe7" fontSize="11" letterSpacing="3">
            {zones[i].toUpperCase()}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
