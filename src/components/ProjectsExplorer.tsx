"use client";

import { motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { projects, type Category } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import { ease } from "./Reveal";

type Filter = "all" | Category;
const filters: Filter[] = ["all", "residential", "commercial"];

export function ProjectsGrid({ active }: { active: Filter }) {
  const list = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 border-b border-ivory/10 pb-6">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => window.history.replaceState(null, "", f === "all" ? "/projects" : `/projects?type=${f}`)}
            className={`eyebrow relative cursor-pointer px-5 py-3 transition-colors ${active === f ? "text-ink" : "text-ivory/70 hover:text-sand"}`}
          >
            {active === f && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 bg-sand" transition={{ duration: 0.5, ease }} />
            )}
            <span className="relative">
              {f} ({f === "all" ? projects.length : projects.filter((p) => p.category === f).length})
            </span>
          </button>
        ))}
      </div>

      {/* Keyed by filter so cards replay their entrance. Exit animations can stall on pages Next.js keeps alive in the background. */}
      <ul key={active} className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <motion.li
            key={p.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
          >
            <ProjectCard project={p} index={i} />
          </motion.li>
        ))}
      </ul>
    </>
  );
}

export default function ProjectsExplorer() {
  const type = useSearchParams().get("type");
  return <ProjectsGrid active={filters.find((f) => f === type) ?? "all"} />;
}
