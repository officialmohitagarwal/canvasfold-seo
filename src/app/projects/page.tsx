import type { Metadata } from "next";
import { Suspense } from "react";
import CTA from "@/components/CTA";
import { ArchStudy } from "@/components/Geometry";
import ProjectsExplorer, { ProjectsGrid } from "@/components/ProjectsExplorer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Residential and commercial interior projects by Canvas Fold.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="grid-lines relative overflow-hidden pt-40 pb-16">
        <ArchStudy className="absolute top-20 right-[6%] hidden h-80 text-sand/50 md:block" />
        <Reveal className="wrap relative">
          <p className="eyebrow text-sand">The catalogue</p>
          <h1 className="mt-6 font-display text-6xl leading-none font-light sm:text-8xl">
            All <em className="text-sand">projects</em>
          </h1>
          <p className="mt-6 max-w-md text-ivory/65">
            Residential and commercial work. Open any project for its story, materials and full set of plates.
          </p>
        </Reveal>
      </header>
      <section className="wrap pb-32">
        <Suspense fallback={<ProjectsGrid active="all" />}>
          <ProjectsExplorer />
        </Suspense>
      </section>
      <CTA />
    </>
  );
}
