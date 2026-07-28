"use client";
import { useUI } from "@/context/ui-context";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { Label } from "@/components/primitives/Label";
import { getProfile } from "@/content/registry";

export function Hero() {
  const { ready } = useUI();
  const { name, location } = getProfile();

  // "Hemanth Polineni" → roman given name, italic surname.
  const [given, ...rest] = name.split(/\s+/);
  const surname = rest.join(" ");

  return (
    <section id="hero" className="container-x relative flex min-h-svh flex-col pb-group pt-24">
      <Reveal
        immediate
        play={ready}
        delay={0.35}
        className="mx-auto flex w-full max-w-384 justify-end"
      >
        <Label className="flex items-center gap-2">
          <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-fg" />
          {location} · IST
        </Label>
      </Reveal>

      <div className="mx-auto flex w-full max-w-384 flex-1 items-center">
        <AnimatedHeading
          as="h1"
          immediate
          play={ready}
          delay={0.45}
          className="serif w-full text-center text-display"
        >
          {given} <span className="serif-italic">{surname}</span>
        </AnimatedHeading>
      </div>
    </section>
  );
}
