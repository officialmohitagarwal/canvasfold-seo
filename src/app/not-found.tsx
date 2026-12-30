import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="grid-lines flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow text-sand">404</p>
      <h1 className="mt-6 mb-10 font-display text-5xl font-light">This fold leads nowhere.</h1>
      <Button href="/">Back home</Button>
    </section>
  );
}
