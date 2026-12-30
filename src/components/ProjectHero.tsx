"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ease } from "./Reveal";

export default function ProjectHero({ project, number }: { project: Project; number: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 200]);
  const cover = project.plates[0];

  return (
    <header className="relative flex min-h-[88svh] items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease }}
        >
          <Image src={cover.src} alt={cover.caption} fill sizes="100vw" preload className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/50" />
      <motion.div
        className="wrap relative pt-32 pb-14"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease }}
      >
        <Link href="/projects" className="eyebrow text-ivory/80 hover:text-sand">← All projects</Link>
        <p className="eyebrow mt-10 text-sand">
          Catalogue No. {number} · {project.category}
        </p>
        <h1 className="mt-4 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] font-light">{project.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-ivory/80">{project.summary}</p>
      </motion.div>
    </header>
  );
}
