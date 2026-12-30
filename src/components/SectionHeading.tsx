import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  tone = "dark",
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <Reveal>
      <p className={`eyebrow flex items-center gap-4 ${tone === "dark" ? "text-sand" : "text-bronze"}`}>
        <span>{index}</span>
        <span className="h-px w-12 bg-current" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] font-light text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
