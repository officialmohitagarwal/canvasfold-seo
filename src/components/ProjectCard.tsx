"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ease } from "./Reveal";

export default function ProjectCard({
  project,
  index,
  aspect = "aspect-[4/5]",
}: {
  project: Project;
  index: number;
  aspect?: string;
}) {
  const cover = project.plates[0];
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <motion.div
        className={`relative overflow-hidden bg-coal ${aspect}`}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.25, opacity: 0 }, shown: { scale: 1, opacity: 1 } }}
          transition={{ duration: 1.4, ease }}
        >
          <Image
            src={cover.src}
            alt={`${project.title}: ${cover.caption}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-108"
          />
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-sand"
          style={{ originY: 0 }}
          variants={{ hidden: { scaleY: 1 }, shown: { scaleY: 0 } }}
          transition={{ duration: 1, ease }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <div className="absolute inset-4 border border-ivory/0 transition-all duration-500 group-hover:border-ivory/60" />
        <span className="eyebrow absolute top-8 left-8 bg-ink/70 px-3 py-2 text-ivory backdrop-blur">{project.category}</span>
        <span className="absolute right-8 bottom-8 flex h-14 w-14 translate-y-4 rotate-45 items-center justify-center bg-sand text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="-rotate-45 text-xl">↗</span>
        </span>
      </motion.div>
      <div className="mt-5 flex items-start justify-between gap-4 border-b border-current/15 pb-5">
        <div>
          <h3 className="font-display text-3xl">{project.title}</h3>
          <p className="mt-1 text-sm opacity-60">
            {project.type} · {project.location} · {project.year}
          </p>
        </div>
        <span className="font-display text-xl italic opacity-50">{String(index + 1).padStart(2, "0")}</span>
      </div>
    </Link>
  );
}
