"use client";

import { site } from "@/lib/site";
import { buttonClass } from "./Button";

const field = "mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-lg outline-none transition-colors focus:border-bronze";

export default function ContactForm() {
  // No backend: composes the enquiry in the visitor's own email app.
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject type: ${data.get("type")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-bronze">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow text-bronze">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <fieldset>
        <legend className="eyebrow text-bronze">Project type</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {["Residential", "Commercial", "Styling"].map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="type" value={t} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block border border-ink/25 px-5 py-3 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-bronze">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="eyebrow text-bronze">About your space</span>
        <textarea name="message" rows={4} required className={`${field} resize-y`} />
      </label>
      <button type="submit" className={buttonClass("dark")}>
        Send enquiry <span aria-hidden>→</span>
      </button>
      <p className="text-sm text-ink/55">This opens your email app with the message ready to send.</p>
    </form>
  );
}
