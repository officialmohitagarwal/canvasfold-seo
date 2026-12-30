import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import Reveal from "./Reveal";

const heading = "eyebrow mb-6 text-sand";
const link = "inline-block text-ivory/70 transition-all duration-300 hover:translate-x-1 hover:text-sand";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-ink">
      <svg className="pointer-events-none absolute -top-px right-0 h-48 w-48" viewBox="0 0 200 200" aria-hidden>
        <path d="M200 0 V200 L60 0 Z" fill="#d9b48b" opacity="0.1" />
        <path d="M200 0 V130 L110 0 Z" fill="#3f5e59" opacity="0.35" />
      </svg>

      <div className="wrap grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <Reveal>
          <Image src="/brand/mark.png" alt="Canvas Fold mark" width={96} height={121} className="h-24 w-auto" />
          <p className="mt-6 max-w-xs font-display text-2xl leading-snug italic">{site.tagline}</p>
        </Reveal>
        <div>
          <h2 className={heading}>Explore</h2>
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>Portfolio</h2>
          <ul className="space-y-3">
            <li><Link href="/projects?type=residential" className={link}>Residential</Link></li>
            <li><Link href="/projects?type=commercial" className={link}>Commercial</Link></li>
            <li><Link href="/projects" className={link}>All projects</Link></li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>Connect</h2>
          <ul className="space-y-3">
            <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a></li>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={link}>
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Reveal y={60}>
        <p aria-hidden className="text-center text-[11.2vw] leading-none font-light tracking-[0.12em] whitespace-nowrap uppercase select-none">
          <span className="text-slate-fold">Canvas</span> <span className="text-sand/90">Fold</span>
        </p>
      </Reveal>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-xs text-taupe">
        <p>© {site.name}. Interior design by {site.designer}.</p>
        <a href="#" className="eyebrow hover:text-sand">Back to top ↑</a>
      </div>
    </footer>
  );
}
