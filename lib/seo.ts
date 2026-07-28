import { getProfile } from "@/content/registry";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** schema.org Person structured data for the homepage. */
export function personJsonLd() {
  const p = getProfile();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.role,
    description: p.headline,
    email: p.email,
    address: p.location,
    url: siteUrl,
    sameAs: p.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  };
}
