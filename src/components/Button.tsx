import Link from "next/link";

const styles = {
  solid: "bg-sand text-ink border-sand before:bg-ivory",
  light: "border-ivory/30 text-ivory before:bg-sand hover:text-ink hover:border-sand",
  dark: "border-ink/30 text-ink before:bg-ink hover:text-ivory hover:border-ink",
};

export const buttonClass = (variant: keyof typeof styles) =>
  `group relative isolate inline-flex cursor-pointer items-center gap-4 overflow-hidden border px-7 py-4 eyebrow !tracking-[0.26em] transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 hover:before:scale-x-100 ${styles[variant]}`;

export default function Button({
  href,
  variant = "solid",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
      <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1.5">
        →
      </span>
    </Link>
  );
}
