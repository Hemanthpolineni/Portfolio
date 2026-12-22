import { ArrowUpRight } from "lucide-react";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { Label } from "@/components/primitives/Label";
import { getProfile } from "@/content/registry";

export function Hero() {
  const { name, location, tagline, socials } = getProfile();

  // "Hemanth Polineni" → roman given name, italic surname.
  const [given, ...rest] = name.split(/\s+/);
  const surname = rest.join(" ");

  return (
    <section id="hero" className="container-x relative flex min-h-[68svh] flex-col gap-12 pb-12 pt-24 md:min-h-[82svh] md:gap-8">
      <Reveal
        immediate
        className="mx-auto flex w-full max-w-384 justify-end"
      >
        <Label className="flex items-center gap-2">
          <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-fg" />
          {location} · IST
        </Label>
      </Reveal>

      <div className="mx-auto flex w-full max-w-384 flex-1 flex-col justify-center items-center">
        <AnimatedHeading
          as="h1"
          immediate
          className="serif w-full whitespace-nowrap text-center text-display"
        >
          {given} <span className="serif-italic">{surname}</span>
        </AnimatedHeading>
        <div className="mt-7 text-center">
          <p className="text-lg tracking-tight sm:text-2xl">{tagline}</p>
          <p className="mx-auto mt-3 max-w-lg text-balance text-muted">
            At NCompas Technology Solutions, I build Python APIs, connect enterprise data and develop AI agents that help teams prepare quotes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-medium">
            <a className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-bg hover:opacity-80" href="#work">View work ↓</a>
            <a className="inline-flex min-h-11 items-center rounded-full border border-line px-5 hover:border-fg" href="/Hemanth-Polineni-Resume.pdf" download>Resume ↓</a>
          </div>
          <div className="mt-2 flex justify-center gap-6 text-sm text-muted">
            {socials.filter(s => s.href.startsWith("https:")).map(s => (
              <a key={s.href} className="inline-flex min-h-11 items-center hover:underline" href={s.href}>{s.label} <ArrowUpRight aria-hidden className="inline size-[1em] shrink-0" /></a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
