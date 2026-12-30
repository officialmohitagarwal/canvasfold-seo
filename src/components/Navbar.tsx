"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { ease } from "./Reveal";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 320 && y > previous);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          (solid || pathname === "/contact") && !open ? "border-ivory/10 bg-ink/80 backdrop-blur-xl" : "border-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.6, ease }}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="wrap flex h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <Image
              src="/brand/mark.png"
              alt=""
              width={36}
              height={45}
              className="h-11 w-auto transition-transform duration-500 group-hover:-rotate-6"
              preload
            />
            <span className="text-sm tracking-[0.36em] uppercase">
              <span className="text-ivory/70">Canvas</span> <span className="text-sand">Fold</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {nav.slice(0, -1).map((item) => {
              const active = item.href === "/projects" && pathname.startsWith("/projects");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group eyebrow relative py-2 transition-colors hover:text-sand ${active ? "text-sand" : "text-ivory/80"}`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-right bg-sand transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100 ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="eyebrow border border-sand/60 px-5 py-3 text-sand transition-colors duration-500 hover:bg-sand hover:text-ink"
            >
              Enquire
            </Link>
          </nav>

          <button
            type="button"
            className="relative h-10 w-10 cursor-pointer lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-2 h-px w-6 bg-ivory transition-all duration-500 ${open ? "top-5 rotate-45" : "top-4"}`} />
            <span className={`absolute left-2 h-px w-6 bg-ivory transition-all duration-500 ${open ? "top-5 -rotate-45" : "top-6"}`} />
          </button>
        </div>
        <motion.div className="h-px origin-left bg-sand" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            className="grid-lines fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-coal px-6 pt-28 pb-10 lg:hidden"
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <ul>
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, ease }}
                  className="border-b border-ivory/10"
                >
                  <Link href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-5 py-4 font-display text-4xl">
                    <span className="eyebrow text-sand">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-taupe">{site.email}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
