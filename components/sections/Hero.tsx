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
    <section id="hero" className="container-x relative flex min-h-svh flex-col pb-group pt-24">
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
        <div className="mt-7 px-2 text-center">
          <p className="text-lg tracking-tight sm:text-2xl">{tagline}</p>
          <p className="mt-3 max-w-lg text-balance text-muted">Currently at NCompas Technology Solutions.</p>
          <div className="mt-7 flex justify-center gap-6 label-mono">
            <a className="underline underline-offset-8" href="#work">Selected work ↓</a>
            <a href={socials.find(s => s.label === "LinkedIn")?.href}>LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
