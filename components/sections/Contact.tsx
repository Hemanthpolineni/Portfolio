"use client";
import { useState } from "react";
import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { ArrowUpRight } from "lucide-react";
import { getProfile } from "@/content/registry";

export function Contact() {
  const { email, socials, location } = getProfile();
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied.");
    } catch {
      setMessage("Copy unavailable. Select the address and copy it manually.");
    }
  }

  return (
    <Section id="contact">
      <Label marker>Contact</Label>
      <h2 className="serif mt-4 max-w-[15ch] text-h2 text-balance">
        Let’s build something <span className="serif-italic">meaningful.</span>
      </h2>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-7">
        <a href={`mailto:${email}`} className="serif text-[clamp(1.35rem,5vw,4rem)] [overflow-wrap:anywhere] hover:underline">
          {email} <ArrowUpRight aria-hidden className="inline size-[0.72em] align-baseline" />
        </a>
        <button className="label-mono py-3 underline underline-offset-4" onClick={copy}>Copy email</button>
      </div>
      <p role="status" className="text-sm text-right">{message}</p>
      <div className="mt-5 flex flex-wrap gap-5 border-t border-line pt-6">
        <span className="w-full sm:mr-auto sm:w-auto">{location}</span>
        <a href="/Hemanth-Polineni-Resume.pdf" download className="hover:underline">
          <span className="sr-only">Download </span>Resume (PDF) <span aria-hidden>↓</span>
        </a>
        {socials.filter(s => s.href.startsWith("https:")).map(s => (
          <a key={s.href} href={s.href} className="hover:underline">{s.label} <ArrowUpRight aria-hidden className="inline size-[1em] shrink-0" /></a>
        ))}
      </div>
    </Section>
  );
}
