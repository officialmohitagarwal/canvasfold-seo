"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Plate } from "@/lib/projects";
import { ease } from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Gallery({ plates, title }: { plates: Plate[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2">
        {plates.map((plate, i) => (
          <motion.figure
            key={plate.src}
            className="mb-10 break-inside-avoid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease }}
          >
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-ivory p-2 shadow-xl shadow-ink/10 sm:p-3"
              aria-label={`Enlarge plate ${i + 1}: ${plate.caption}`}
            >
              <span className="relative block overflow-hidden">
                <Image
                  src={plate.src}
                  alt={plate.caption}
                  width={plate.w}
                  height={plate.h}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25">
                  <span className="flex h-14 w-14 scale-0 rotate-45 items-center justify-center bg-sand text-2xl text-ink transition-transform duration-500 group-hover:scale-100">
                    <span className="-rotate-45">+</span>
                  </span>
                </span>
              </span>
            </button>
            <figcaption className="mt-3 flex items-baseline gap-4 border-b border-ink/15 pb-3 text-sm">
              <span className="eyebrow text-bronze">Plate {pad(i + 1)}</span>
              <span className="text-ink/65">{plate.caption}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
      {index !== null && (
        <Lightbox plates={plates} title={title} index={index} setIndex={setIndex} />
      )}
    </>
  );
}

function Lightbox({
  plates,
  title,
  index,
  setIndex,
}: {
  plates: Plate[];
  title: string;
  index: number;
  setIndex: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const plate = plates[index];
  const step = (d: number) => setIndex((index + d + plates.length) % plates.length);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog.close();
    };
  }, []);

  const control = "cursor-pointer border border-ivory/25 px-4 py-3 eyebrow transition-colors hover:border-sand hover:text-sand";

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={`${title} gallery`}
      onCancel={(e) => {
        e.preventDefault();
        setIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="flex h-full flex-col p-4 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-2xl">
            {title} <span className="ml-3 text-base text-taupe italic">{pad(index + 1)} / {pad(plates.length)}</span>
          </p>
          <button type="button" className={control} onClick={() => setIndex(null)}>Close ✕</button>
        </div>

        <div className="relative my-4 min-h-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={plate.src}
              className="absolute inset-0 touch-pan-y"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) step(1);
                if (info.offset.x > 70) step(-1);
              }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Image src={plate.src} alt={plate.caption} fill sizes="100vw" className="pointer-events-none object-contain" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous plate">←</button>
          <p className="text-center text-sm text-ivory/70">{plate.caption}</p>
          <button type="button" className={control} onClick={() => step(1)} aria-label="Next plate">→</button>
        </div>

        <div className="mt-4 flex justify-start gap-2 overflow-x-auto sm:justify-center">
          {plates.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show plate ${i + 1}`}
              aria-current={i === index}
              className={`relative h-14 w-20 shrink-0 cursor-pointer border transition-opacity ${i === index ? "border-sand" : "border-transparent opacity-45 hover:opacity-100"}`}
            >
              <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
