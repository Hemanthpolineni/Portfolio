// Reusable animation presets. Keeping timelines here keeps components small
// (per the coding-size rules) and guarantees consistent motion.
import { gsap } from "@/lib/gsap";
import { DUR, EASE, STAGGER } from "@/lib/constants";

type Target = gsap.TweenTarget;

/** Masked line/word rise-in reveal (used for headings). */
export function revealRise(targets: Target, opts?: gsap.TweenVars) {
  return gsap.fromTo(
    targets,
    { yPercent: 115, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: DUR.reveal,
      ease: EASE.expo,
      stagger: STAGGER.base,
      ...opts,
    },
  );
}

/** Fade + subtle rise (used for paragraphs / meta rows). */
export function fadeRise(targets: Target, opts?: gsap.TweenVars) {
  return gsap.fromTo(
    targets,
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: DUR.base,
      ease: EASE.power3,
      stagger: STAGGER.base,
      ...opts,
    },
  );
}

/** Clip-path wipe + inner scale settle (used for images). */
export function imageReveal(
  wrapper: Element,
  inner: Element | null,
  opts?: gsap.TimelineVars,
) {
  const tl = gsap.timeline({ defaults: { ease: EASE.expo }, ...opts });
  tl.fromTo(
    wrapper,
    { clipPath: "inset(0 100% 0 0)" },
    { clipPath: "inset(0 0% 0 0)", duration: DUR.slow },
  );
  if (inner) {
    tl.fromTo(inner, { scale: 1.2 }, { scale: 1, duration: DUR.slow }, 0);
  }
  return tl;
}

/** Draw a hairline horizontally. */
export function drawLine(target: Target, opts?: gsap.TweenVars) {
  return gsap.fromTo(
    target,
    { scaleX: 0 },
    {
      scaleX: 1,
      transformOrigin: "left center",
      duration: DUR.base,
      ease: EASE.expo,
      ...opts,
    },
  );
}
