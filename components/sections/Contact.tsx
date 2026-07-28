"use client";
import { useState } from "react";
import { Section } from "@/components/primitives/Section";
import { Label } from "@/components/primitives/Label";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { getProfile } from "@/content/registry";

export function Contact() {
  const { email, socials, location, availability } = getProfile();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable (insecure origin / denied) — the mailto link still works.
    }
  };

  return (
    <Section id="contact">
      <SectionHeader marker="Contact" meta="End of volume">
        Let&apos;s build <span className="serif-italic">something meaningful</span> together.
      </SectionHeader>

      <p className="mt-group max-w-2xl text-lead text-muted">
        I&apos;m always interested in backend engineering, cloud computing, data engineering and
        building software that solves real-world problems.
      </p>

      <div className="mt-group">
        <a
          href={`mailto:${email}`}
          aria-label={`Email ${email}`}
          className="serif inline-flex max-w-full items-center gap-tight border-b border-line pb-2 text-h3 transition-colors duration-300 hover:border-fg"
        >
          <span className="break-all">{email}</span>
          <span aria-hidden className="shrink-0">
            ↗
          </span>
        </a>
        <button
          type="button"
          onClick={copy}
          className="label-mono mt-tight block transition-colors hover:text-fg"
        >
          <span aria-hidden className="mr-2">
            ⧉
          </span>
          {copied ? "Copied" : "Copy email address"}
        </button>
      </div>

      <div className="mt-block grid gap-group border-t border-line pt-group md:grid-cols-3">
        <div>
          <Label>Location</Label>
          <p className="mt-tight text-body">{location}</p>
        </div>

        <div>
          <Label>Elsewhere</Label>
          <ul className="mt-tight flex flex-col gap-1">
            {socials
              .filter((s) => s.label !== "Email")
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-body text-muted transition-colors hover:text-fg"
                  >
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>

        {availability && (
          <div className="md:text-right">
            <Label>Availability</Label>
            <p className="serif-italic mt-tight text-lead text-muted">{availability}</p>
          </div>
        )}
      </div>
    </Section>
  );
}
