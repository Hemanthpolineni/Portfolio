import { Hero } from "@/components/sections/Hero";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Certifications } from "@/components/sections/Certifications";
import { SkillsDetail } from "@/components/sections/SkillsDetail";
import { Contact } from "@/components/sections/Contact";
import { personJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <Hero />
      <SkillsMarquee />
      <Work />
      <About />
      <ExperienceTimeline />
      <Certifications />
      <SkillsDetail />
      <Contact />
    </>
  );
}
