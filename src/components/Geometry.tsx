"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { ease } from "./Reveal";

function Layer({
  x,
  y,
  depth,
  delay,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  delay: number;
  children: React.ReactNode;
}) {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);
  return (
    <motion.g style={{ x: tx, y: ty }}>
      <motion.g
        initial={{ opacity: 0, x: -70, skewY: 14 }}
        animate={{ opacity: 1, x: 0, skewY: 0 }}
        transition={{ duration: 1.4, delay, ease }}
      >
        <motion.g
          animate={{ y: [0, -5 - depth / 6, 0] }}
          transition={{ duration: 6 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
        >
          {children}
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

/** The brand mark rebuilt as unfolding planes that follow the pointer. */
export function FoldSculpture({ className }: { className?: string }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 50, damping: 18 });
  const y = useSpring(py, { stiffness: 50, damping: 18 });

  return (
    <div
      className={className}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" aria-hidden>
        <motion.circle
          cx="250"
          cy="250"
          r="232"
          fill="none"
          stroke="#d9b48b"
          strokeOpacity="0.25"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, ease }}
        />
        <motion.g
          style={{ originX: "50%", originY: "50%", transformBox: "view-box" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="250" cy="250" r="205" fill="none" stroke="#f3efe7" strokeOpacity="0.12" strokeDasharray="2 12" />
          <rect x="445" y="240" width="20" height="20" fill="#d9b48b" />
          <circle cx="45" cy="250" r="7" fill="#3f5e59" />
        </motion.g>
        <Layer x={x} y={y} depth={14} delay={0.9}>
          <rect x="325" y="225" width="52" height="175" fill="none" stroke="#7d5c3b" strokeWidth="5" />
          <rect x="348" y="178" width="30" height="30" fill="#d9b48b" />
        </Layer>
        <Layer x={x} y={y} depth={24} delay={0.65}>
          <path d="M232 88 L352 122 L352 340 L232 302 Z" fill="#9d938c" />
        </Layer>
        <Layer x={x} y={y} depth={36} delay={0.45}>
          <path d="M197 92 L310 140 L310 398 L182 355 Z" fill="#3d414a" />
        </Layer>
        <Layer x={x} y={y} depth={50} delay={0.25}>
          <path d="M160 118 L272 162 L272 385 L175 345 Z" fill="#f3efe7" />
          <path d="M235 265 L272 265 L272 385 L235 370 Z" fill="#3f5e59" />
        </Layer>
        <Layer x={x} y={y} depth={68} delay={0.05}>
          <path d="M135 85 L283 392 L135 330 Z" fill="#d9b48b" />
          <path d="M135 330 L283 392 L262 368 L147 320 Z" fill="#7d5c3b" opacity="0.55" />
        </Layer>
      </svg>
    </div>
  );
}

/** Line drawing of nested arches and angles that sketches itself in view. */
export function ArchStudy({ className, color = "currentColor" }: { className?: string; color?: string }) {
  const paths = [
    "M40 380 V180 A120 120 0 0 1 280 180 V380",
    "M70 380 V180 A90 90 0 0 1 250 180 V380",
    "M100 380 V180 A60 60 0 0 1 220 180 V380",
    "M10 380 H330",
    "M160 20 L330 380",
    "M160 20 L10 380",
    "M40 180 H280",
  ];
  return (
    <svg viewBox="0 0 340 400" className={className} fill="none" stroke={color} aria-hidden>
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: i > 3 ? 0.4 : 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay: i * 0.18, ease }}
        />
      ))}
    </svg>
  );
}

/** Slowly counter-rotating squares and rings. */
export function Orbit({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className ?? ""}`} aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute border border-sand/30"
          style={{ inset: `${i * 11}%`, borderRadius: i === 3 ? "999px" : 0 }}
          animate={{ rotate: i % 2 ? [45 + i * 8, -315 + i * 8] : [i * 8, 360 + i * 8] }}
          transition={{ duration: 50 + i * 14, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
