"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/lib/site";
import Button from "./Button";
import { FoldSculpture } from "./Geometry";
import { ease } from "./Reveal";

const lines = [<>Spaces that</>, <>unfold into</>, <em key="s" className="text-sand">stories.</em>];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 140]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0.15]);

  return (
    <section className="grid-lines relative flex min-h-svh items-center overflow-hidden pt-24 pb-16">
      <div className="pointer-events-none absolute top-1/4 -right-40 h-[36rem] w-[36rem] rounded-full bg-sage/20 blur-[140px]" />
      <motion.div style={{ y, opacity }} className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            className="eyebrow text-sand"
            initial={{ opacity: 0, letterSpacing: "0.7em" }}
            animate={{ opacity: 1, letterSpacing: "0.34em" }}
            transition={{ duration: 1.4, ease }}
          >
            Interior design studio
          </motion.p>
          <h1 className="mt-7 font-display text-[clamp(3.4rem,8.5vw,7.5rem)] leading-[0.95] font-light">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.14, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease }}
          >
            <p className="mt-6 max-w-md text-lg text-ivory/65">
              {site.name} is the studio of {site.designer}, designing homes and commercial spaces with layered
              materials, quiet geometry and light.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/projects">Explore projects</Button>
              <Button href="/contact" variant="light">Start a project</Button>
            </div>
          </motion.div>
        </div>
        <FoldSculpture className="mx-auto aspect-square w-full max-w-md lg:max-w-none" />
      </motion.div>
      <div className="absolute bottom-6 left-1/2 hidden h-14 w-px -translate-x-1/2 overflow-hidden bg-ivory/15 sm:block">
        <motion.span
          className="block h-6 w-px bg-sand"
          animate={{ y: [-24, 56] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
}
