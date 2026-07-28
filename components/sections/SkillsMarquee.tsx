import { Marquee } from "@/components/primitives/Marquee";
import { getMarqueeSkills } from "@/content/registry";

export function SkillsMarquee() {
  const items = getMarqueeSkills();
  return (
    <div className="border-y border-line py-group">
      <Marquee items={items} duration={55} />
    </div>
  );
}
