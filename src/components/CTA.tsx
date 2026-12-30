import { site } from "@/lib/site";
import Button from "./Button";
import { Orbit } from "./Geometry";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="grid-lines relative overflow-hidden bg-coal py-28 sm:py-40">
      <Orbit className="absolute -top-24 -left-24 h-80 w-80 sm:h-[26rem] sm:w-[26rem]" />
      <Orbit className="absolute -right-24 -bottom-32 h-80 w-80 sm:h-[30rem] sm:w-[30rem]" />
      <Reveal className="wrap relative text-center">
        <p className="eyebrow text-sand">Begin a project</p>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] font-light text-balance sm:text-7xl">
          Let&rsquo;s unfold your <em className="text-sand">next space</em>.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-ivory/65">
          Tell {site.designer.split(" ")[0]} about your home or business, and what you want it to feel like.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/contact">Book a consultation</Button>
          <Button href="/projects" variant="light">View the work</Button>
        </div>
      </Reveal>
    </section>
  );
}
