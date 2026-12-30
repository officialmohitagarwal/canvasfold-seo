import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Orbit } from "@/components/Geometry";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="grid lg:grid-cols-2">
      <section className="grid-lines relative overflow-hidden px-6 pt-36 pb-20 sm:px-12 lg:min-h-svh">
        <Orbit className="absolute -right-20 -bottom-20 h-96 w-96" />
        <Reveal className="relative mx-auto max-w-lg">
          <p className="eyebrow text-sand">Contact</p>
          <h1 className="mt-6 font-display text-6xl leading-[1.02] font-light sm:text-7xl">
            Tell us about your <em className="text-sand">space</em>.
          </h1>
          <dl className="mt-14 space-y-8">
            {[
              ["Designer", site.designer],
              ["Email", site.email],
              ["Phone", site.phone],
              ["Based in", site.city],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-ivory/10 pb-4">
                <dt className="eyebrow text-taupe">{k}</dt>
                <dd className="mt-2 font-display text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
      <section className="bg-ivory px-6 py-20 text-ink sm:px-12 lg:pt-40">
        <Reveal delay={0.2} className="mx-auto max-w-lg">
          <ContactForm />
        </Reveal>
      </section>
    </div>
  );
}
