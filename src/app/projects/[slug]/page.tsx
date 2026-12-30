import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CTA from "@/components/CTA";
import FloorStudy from "@/components/FloorStudy";
import Gallery from "@/components/Gallery";
import ProjectHero from "@/components/ProjectHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const number = String(i + 1).padStart(2, "0");
  const neighbours = [
    { label: "Previous", project: projects[(i - 1 + projects.length) % projects.length] },
    { label: "Next", project: projects[(i + 1) % projects.length] },
  ];
  const specs = [
    ["Typology", project.type],
    ["Location", project.location],
    ["Year", project.year],
    ["Area", project.area],
    ["Duration", project.duration],
    ["Plates", String(project.plates.length)],
  ];

  return (
    // key resets gallery and animation state when moving between projects
    <article key={project.slug}>
      <ProjectHero project={project} number={number} />

      <dl className="wrap grid grid-cols-2 border-b border-ivory/10 sm:grid-cols-3 lg:grid-cols-6">
        {specs.map(([k, v], n) => (
          <Reveal key={k} delay={n * 0.07} y={16} className="py-8 pr-4">
            <dt className="eyebrow text-sand">{k}</dt>
            <dd className="mt-3 font-display text-2xl">{v}</dd>
          </Reveal>
        ))}
      </dl>

      <section className="wrap grid gap-16 py-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeading index="01" eyebrow="The brief" title={project.brief} />
          <div className="mt-12 space-y-6">
            {project.approach.map((text, n) => (
              <Reveal key={text} delay={n * 0.08}>
                <p className="flex gap-6 text-lg leading-relaxed text-ivory/70">
                  <span className="font-display text-sand italic">0{n + 1}</span>
                  {text}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 border-l border-sand pl-8">
            <p className="eyebrow text-sand">Outcome</p>
            <p className="mt-4 font-display text-3xl leading-snug italic">{project.outcome}</p>
          </Reveal>
        </div>
        <aside className="self-start lg:sticky lg:top-28">
          <Reveal className="grid-lines border border-ivory/10 bg-coal p-6">
            <p className="eyebrow mb-6 text-taupe">Zoning study · illustrative</p>
            <FloorStudy commercial={project.category === "commercial"} />
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <h2 className="eyebrow text-sand">Scope</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <li key={s} className="border border-ivory/20 px-4 py-2 text-sm text-ivory/75">{s}</li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>

      <section className="bg-coal py-24">
        <div className="wrap">
          <SectionHeading index="02" eyebrow="Material palette" title="What the space is made of." />
          <ul className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {project.materials.map((m, n) => (
              <li key={m.name}>
                <Reveal delay={n * 0.1}>
                  <div className="group relative aspect-square overflow-hidden" style={{ background: m.color }}>
                    <span className="absolute -right-1/4 -bottom-1/4 h-3/4 w-3/4 rotate-45 bg-white/10 transition-transform duration-700 group-hover:rotate-[135deg]" />
                  </div>
                  <p className="mt-4 font-display text-2xl">{m.name}</p>
                  <p className="text-sm text-taupe">{m.use}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-linen py-24 text-ink sm:py-32">
        <div className="wrap">
          <SectionHeading index="03" eyebrow="Gallery" tone="light" title="The plates." />
          <div className="mt-14">
            <Gallery plates={project.plates} title={project.title} />
          </div>
        </div>
      </section>

      <nav aria-label="More projects" className="grid sm:grid-cols-2">
        {neighbours.map(({ label, project: p }) => (
          <Link key={label} href={`/projects/${p.slug}`} className="group relative flex h-72 items-center justify-center overflow-hidden text-center">
            <Image src={p.plates[0].src} alt="" fill sizes="50vw" className="object-cover opacity-35 transition-all duration-700 group-hover:scale-105 group-hover:opacity-60" />
            <span className="relative">
              <span className="eyebrow block text-sand">{label} project</span>
              <span className="mt-3 block font-display text-4xl">{p.title}</span>
            </span>
          </Link>
        ))}
      </nav>

      <CTA />
    </article>
  );
}
