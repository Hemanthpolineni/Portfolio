// Motion + layout constants shared across the animation system.
// One source of truth so timings/eases stay consistent everywhere.

/** GSAP string eases. */
export const EASE = {
  expo: "expo.out",
  expoInOut: "expo.inOut",
  power4: "power4.out",
  power3: "power3.out",
  power2: "power2.out",
  elastic: "elastic.out(1, 0.35)",
} as const;

/** CSS-equivalent cubic-beziers (for transitions in stylesheets/inline). */
export const EASE_CSS = {
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  power3: "cubic-bezier(0.33, 1, 0.68, 1)",
} as const;

/** The same curves as control points, for motion/react transitions. */
export const EASE_MOTION = {
  expo: [0.16, 1, 0.3, 1],
  power3: [0.33, 1, 0.68, 1],
} as const;

/** Durations in seconds. */
export const DUR = {
  fast: 0.4,
  base: 0.8,
  slow: 1.1,
  reveal: 0.9,
} as const;

export const STAGGER = {
  tight: 0.04,
  base: 0.07,
  loose: 0.12,
} as const;

/** ScrollTrigger default start position. */
export const REVEAL_START = "top 85%";

/** Matches Tailwind's default breakpoints. */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/** Anchor sections used by the nav. */
export const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "about", label: "Profile" },
  { id: "contact", label: "Contact" },
] as const;
