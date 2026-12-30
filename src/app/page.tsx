import Button from "@/components/Button";
import CTA from "@/components/CTA";
import { ArchStudy } from "@/components/Geometry";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Services from "@/components/Services";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

const featured = ["the-arched-house", "atelier-workspace", "ochre-penthouse", "ember-and-oak"].map(
  (slug) => projects.find((p) => p.slug === slug)!,
);

const words = ["Residential", "Commercial", "Hospitality", "Retail", "Workplace", "Styling"];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="overflow-hidden border-y border-ink/10 bg-sand py-5 text-ink" aria-hidden>
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...words, ...words].map((w, i) => (
                <span key={i} className="flex items-center gap-10 pr-10 font-display text-2xl italic">
                  {w}
                  <span className="h-2 w-2 rotate-45 bg-ink" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="studio" className="scroll-mt-10 bg-ivory py-24 text-ink sm:py-36">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <ArchStudy className="w-full text-bronze" />
            <p className="absolute inset-x-0 top-[58%] text-center font-display text-6xl font-light italic">AB</p>
          </Reveal>
          <div>
            <SectionHeading index="01" eyebrow="The studio" tone="light" title={<>Designed with intent by <em>{site.designer}</em></>} />
            <Reveal delay={0.15}>
              <p className="mt-8 text-lg leading-relaxed text-ink/70">
                A canvas is where an idea begins. A fold is what gives it depth. {site.name} brings the two together:
                interiors that start from a clear concept and gain richness layer by layer.
              </p>
              <p className="mt-5 leading-relaxed text-ink/60">
                Every project is shaped around the people who will use it, with honest materials, considered
                proportions and details that stay beautiful with use.
              </p>
              <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/15 pt-8">
                {["Light first", "Honest materials", "Made to last"].map((v, i) => (
                  <li key={v}>
                    <span className={`block h-5 w-5 ${["rounded-full bg-sand", "bg-sage", "rotate-45 bg-slate-fold"][i]}`} />
                    <p className="mt-4 font-display text-xl">{v}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-10 py-24 sm:py-36">
        <div className="wrap">
          <SectionHeading index="02" eyebrow="Services" title="From the first sketch to the last cushion." />
          <Services />
        </div>
      </section>

      <section className="bg-coal py-24 sm:py-36">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading index="03" eyebrow="Selected projects" title="Homes and places, folded with care." />
            <Button href="/projects" variant="light">See all projects</Button>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {featured.map((p, i) => (
              <div key={p.slug} className={i % 2 ? "md:translate-y-20" : ""}>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
          <div className="mt-16 text-center md:mt-36">
            <Button href="/projects">See all projects</Button>
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-10 bg-linen py-24 text-ink sm:py-36">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div className="self-start lg:sticky lg:top-32">
            <SectionHeading index="04" eyebrow="Process" tone="light" title="Five folds from idea to home." />
          </div>
          <Process />
        </div>
      </section>

      <CTA />
    </>
  );
}
