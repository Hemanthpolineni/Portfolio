import type { Project } from "@/types";
import { getProfile } from "@/content/registry";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hemanth-polineni.vercel.app";

/** schema.org Person structured data for the homepage. */
export function personJsonLd() {
  const p = getProfile();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": new URL("/#person", siteUrl).href,
    name: p.name,
    jobTitle: p.role,
    description: p.headline,
    email: p.email,
    address: p.location,
    url: siteUrl,
    sameAs: p.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  };
}

export function projectJsonLd(project: Project) {
  const url = new URL(`/work/${project.slug}`, siteUrl).href;
  const person = personJsonLd();
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    url,
    name: project.title,
    genre: "Case study",
    description: project.summary,
    about: project.category,
    keywords: project.stack,
    inLanguage: "en",
    author: { "@type": "Person", "@id": person["@id"], name: person.name, url: siteUrl },
  };
}

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
