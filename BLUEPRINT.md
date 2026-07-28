# Premium Portfolio — Analysis & Recreation Blueprint

> **Reference target:** `dvdrod.com` (David Rodríguez — Senior Product Designer)
> **Goal:** Reverse-engineer the *design language* and build an **original** premium portfolio. No proprietary code, copy, images, or branding are reused — only patterns, ratios, and interaction principles.
> **Stack:** Next.js 16 · TypeScript · Tailwind CSS v4 · Motion · GSAP · Lenis · shadcn/ui · (R3F only where noted)
> **Engineering standard:** This blueprint is written to comply with the **AI Engineering Skill** — domain-first thinking, layered architecture, strict separation of concerns, explicit contracts, validation at boundaries, and a testing strategy. See **Phase 7A** for the domain model and architecture that precede any code.
>
> ⚠️ **Measurements are approximations.** The source is a static markdown-fetched render, so pixel values are inferred from the visible design system + standard award-portfolio conventions. Treat them as sensible defaults, not exact clones.
>
> **Scope discipline (anti-over-engineering):** A portfolio is a *content-driven presentation app*, not a transactional system. We apply DDD-lite: typed entities, a content-access boundary, and validation at the one real input boundary (the contact form). We deliberately **do not** introduce a database, ORM, repository/DB layer, or CQRS — that would violate the skill's rule *"do not over-engineer simple features."* If a CMS/DB is added later, the content-access boundary (§7A.4) is the single seam to swap.

---

## 0. Executive Summary — What Makes This Site Feel Premium

`dvdrod.com` is **not** a heavy WebGL/Three.js showpiece. It is a **typography-first, motion-disciplined product-designer portfolio**. Its "premium" quality comes from restraint executed perfectly:

| Signal | What it does |
|---|---|
| **Preloader → hero handoff** | A counter/curtain preloader that resolves *into* a staggered hero text reveal (one continuous motion, not two events). |
| **Sticky nav state transition** | Navbar morphs on scroll (full-width → condensed pill / background fade-in). |
| **Split-text reveals** | Headings animate by line/word/char on scroll-in. |
| **Numbered project list** | Work shown as a `01–07` list (not a grid) with hover image reveal + magnetic interaction. |
| **Metric-led case studies** | `+17% conversion`, `−63% drop-off` — outcomes as the visual hook. |
| **Light/dark toggle** | `◐` toggle, theme persisted, smooth color transition. |
| **Smooth scroll + parallax** | Inertia scrolling (Lenis/ScrollSmoother) with subtle layered parallax. |
| **Generous whitespace** | Large vertical rhythm; the content breathes. |

The design lesson: **motion serves hierarchy, not spectacle.** We replicate that discipline.

---

# PHASE 1 — WEBSITE ANALYSIS

## 1.1 Page Hierarchy

```
Home (single-page, anchor-scrolled)
├─ Preloader (overlay, one-shot)
├─ Header / Nav (fixed, state-changing)
├─ #hero            — name, role, tagline, availability, scroll cue
├─ #marquee/skills  — infinite scroll of skill/tech tags
├─ #work            — numbered project list (01–07) w/ hover reveal
├─ #about           — bio, philosophy, portrait
├─ #experience      — timeline (companies, years, roles)
├─ #awards          — recognition list
├─ #skills          — detailed competency list (two-column)
├─ #contact         — big CTA ("Let's talk"), email, socials
└─ Footer           — copyright, socials, back-to-top

Secondary routes
├─ /work/[slug]     — case-study detail page (cover, metrics, gallery)
└─ /404             — custom 404
```

## 1.2 Section Breakdown

| # | Section | Purpose | Key elements |
|---|---|---|---|
| 1 | Hero | Identity + hook | H1 name, role subline, tagline paragraph, "Available for work", scroll indicator |
| 2 | Skills marquee | Personality / breadth | Horizontally scrolling tag row(s), paused on hover |
| 3 | Work | Proof of value | List rows: index, title, client, year, metric, hover cover image |
| 4 | About | Narrative | Portrait, 2–3 paragraphs, links (View CV / View PDF) |
| 5 | Experience | Credibility timeline | Company · role · years · location, staggered on scroll |
| 6 | Awards | Social proof | Award name · org · year rows |
| 7 | Skills detail | Capability list | Two columns of grouped skills |
| 8 | Contact | Conversion | Oversized "Let's talk", email link, socials |
| 9 | Footer | Wrap / utility | Copyright, socials, credits, back-to-top |

## 1.3 Layout System

- **Container:** centered, `max-width ≈ 1280–1440px`, side padding `clamp(1.25rem, 5vw, 6rem)`.
- **Approach:** single editorial column with **asymmetric two-column blocks** (label left / content right) — a classic "spec sheet" layout.
- **Section rhythm:** vertical padding `clamp(6rem, 12vw, 12rem)` top/bottom.
- **Alignment:** left-aligned everything; occasional right-aligned metrics.

## 1.4 Grid Structure

- Base: **12-column** conceptual grid, but most content uses **2-col** (`label` / `value`) or **flex rows**.
- Work list rows: `grid-template-columns: auto 1fr auto` → `[index] [title/client] [year/metric]`.
- About: `grid-cols-1 md:grid-cols-[1fr_1.4fr]` (portrait / text).
- Experience & skills: `grid-cols-1 md:grid-cols-2`.

## 1.5 Spacing System (8px base)

| Token | Value | Use |
|---|---|---|
| `space-1` | 4px | icon gaps |
| `space-2` | 8px | inline gaps |
| `space-3` | 12px | small stacks |
| `space-4` | 16px | body rhythm |
| `space-6` | 24px | component padding |
| `space-8` | 32px | card padding |
| `space-12` | 48px | sub-section gaps |
| `space-16` | 64px | in-section gaps |
| `space-24` | 96px | section gaps (mobile) |
| `space-32` | 128px | section gaps (desktop) |

Fluid section gaps: `clamp(96px, 12vw, 192px)`.

## 1.6 Typography Scale

Editorial, high-contrast scale. Fluid via `clamp()`.

| Role | Size (desktop) | Fluid | Weight | Tracking | Leading |
|---|---|---|---|---|---|
| Display / hero H1 | 96–160px | `clamp(3.5rem, 11vw, 10rem)` | 500–600 | −0.03em | 0.95 |
| H2 (section) | 40–64px | `clamp(2rem, 5vw, 4rem)` | 500 | −0.02em | 1.05 |
| H3 (project title) | 28–36px | `clamp(1.5rem, 3vw, 2.25rem)` | 500 | −0.01em | 1.1 |
| Lead paragraph | 20–24px | `clamp(1.125rem, 1.6vw, 1.5rem)` | 400 | 0 | 1.4 |
| Body | 16–18px | `clamp(1rem, 1.1vw, 1.125rem)` | 400 | 0 | 1.6 |
| Label / mono | 12–13px | `0.8rem` | 500 | 0.08em (uppercase) | 1.2 |

## 1.7 Font Families

The original uses a **clean grotesk/neo-grotesk** for display + a small-caps mono for labels. For an **original** build, choose comparable open fonts:

- **Display / UI:** `Inter`, `Geist`, or `General Sans` (recommend **Geist** or **Satoshi**).
- **Accent / labels:** a **monospace** — `Geist Mono` / `JetBrains Mono` for indices, years, metrics.
- Load via `next/font` (self-hosted, zero layout shift).

## 1.8 Color Palette

Dual-theme, near-monochrome with one restrained accent.

**Light**
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F5F4F1` (warm off-white) | page |
| `--fg` | `#111110` (near-black) | text |
| `--muted` | `#6B6A66` | secondary text |
| `--line` | `#E2E0DB` | hairlines |
| `--accent` | `#3D5AFE` *(or brand)* | links/hover |

**Dark**
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0C0C0B` | page |
| `--fg` | `#F2F1ED` | text |
| `--muted` | `#8A8983` | secondary |
| `--line` | `#232320` | hairlines |
| `--accent` | `#6E85FF` | links/hover |

Metric colors: positive `#1F9D55` / green-ish, negative-but-good `#111` (neutral). Keep accents minimal.

## 1.9 Border Radius

Minimal / editorial: mostly **square** (`0`). Interactive chrome uses small radii.

| Element | Radius |
|---|---|
| Cards / hover images | `8–12px` |
| Buttons / pills / nav pill | `999px` (full) or `8px` |
| Inputs | `8px` |
| Section blocks | `0` (hairline separated) |

## 1.10 Shadows

Very restrained — depth comes from motion, not shadow.

- Cards: `0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.06)` (only on hover-lift).
- Floating nav pill: `0 2px 20px rgba(0,0,0,.08)` + backdrop blur.
- Default sections: **no shadow** (hairline borders instead).

## 1.11 Glassmorphism

Used **sparingly**: the sticky nav after scroll → `backdrop-filter: blur(12px) saturate(1.2)` + semi-transparent bg (`color-mix(in srgb, var(--bg) 70%, transparent)`). No frosted cards elsewhere.

## 1.12 Background Effects

- Subtle **grain/noise** overlay (`~3–5%` opacity SVG/PNG) for a filmic feel.
- Optional very-soft radial gradient glow behind hero.
- No busy patterns; the whitespace *is* the effect.

## 1.13 Gradients

- Accent gradients only on hover states / metric highlights.
- Hero glow: `radial-gradient(60% 50% at 50% 0%, color-mix(accent 12%, transparent), transparent)`.
- Text gradient reserved for a single hero word if desired (optional).

## 1.14 Icons

- Minimal line icons — **Lucide** (ships with shadcn/ui).
- Arrows (`↗`, `→`) for links/CTAs, theme glyph (`◐`), social glyphs.
- Size 16–20px, `1.5px` stroke.

## 1.15 Cards

- **Project rows** behave as cards on hover (bg tint + lift + reveal image).
- **Case-study cards** (detail page): cover image (`webp`), title, metric chips.
- Padding `24–32px`, hairline border, radius `8–12px`, hover translateY(−4px).

## 1.16 Buttons

| Variant | Style |
|---|---|
| Primary CTA ("Let's talk") | full-radius pill, `fg` bg / `bg` text, magnetic + arrow, `padding 14px 28px` |
| Ghost / link | underlined-on-hover, arrow slide |
| Icon/toggle | 40×40 circle, hairline border |

Transitions `~200–300ms ease-out`; magnetic pull on desktop.

## 1.17 Forms

Contact is likely a `mailto:` CTA rather than a full form, but a recreation should include a graceful **contact form**:
- Fields: name, email, message; floating/animated labels.
- Underline-style inputs (border-bottom only), focus grows the accent line.
- Inline validation, success state morph on submit.

---

# PHASE 2 — ANIMATION ANALYSIS

> Legend per animation: **Trigger · Duration · Delay · Easing · Direction · Transform · Scroll/Mouse**

### Loader / Preloader
- **Trigger:** page load (once, gated by asset/font ready).
- **Sequence:** counter `0→100` **or** brand word, then a **curtain wipe up** revealing hero.
- **Duration:** ~1.6–2.4s total; counter 1.2s, wipe 0.8s.
- **Easing:** `expo.out` / `cubic-bezier(.16,1,.3,1)`.
- **Direction:** wipe upward (`clip-path` inset or translateY).
- **Opacity/Scale:** curtain opacity 1→0, hero children fade+rise.
- **Handoff:** last 0.3s of loader overlaps first hero stagger (continuous feel).

### Hero animations
- **Trigger:** loader complete.
- **Split-text H1:** lines masked, `y: 100% → 0`, stagger `0.08s`, dur `0.9s`, `expo.out`.
- **Tagline/subline:** fade + `y:20→0`, delay after H1.
- **Scroll cue:** infinite `y` bob (2px) + fade loop.
- **Transform origin:** bottom (for masked line reveal).

### Page transitions (route → case study)
- **Trigger:** link click.
- **Technique:** overlay/curtain in → navigate → curtain out; or shared-element cover image (`view-transition` / Motion `layoutId`).
- **Duration:** 0.6–0.9s; **easing** `expo.inOut`.

### Text reveal / Split text / Char / Word
- **Trigger:** scroll into view (`start 85%`).
- **Line reveal:** overflow-hidden mask, `y:110%→0`, stagger 0.06–0.1s.
- **Word/char:** used on hero + section titles; char stagger 0.02s for signature moments only.
- **Easing:** `power4.out` / `expo.out`; **dur** 0.8–1.1s.

### Image reveal
- **Trigger:** scroll in / hover.
- **Technique:** `clip-path` inset(0 100% 0 0)→inset(0) + inner image `scale(1.15→1)` (parallax feel).
- **Duration:** 1.0–1.2s, `expo.out`.

### Parallax
- **Trigger:** scroll (Lenis-driven).
- **Targets:** hero glow, portrait, project covers, big background text.
- **Amount:** `y` shift ±8–15% of viewport, tied to scroll progress; `ease` linear-interpolated (lerp).

### Sticky sections
- **Trigger:** scroll.
- **Behavior:** section labels/index pin (`position: sticky`) while content scrolls (experience/skills). Optional horizontal pinned scroll for work on desktop (`ScrollTrigger pin`).

### Cursor effects
- **Custom cursor:** small dot + trailing ring (lerp follow, ~0.12 ease).
- **States:** grows + label ("View") over project rows; magnetic snap over buttons; hidden on touch.

### Magnetic buttons
- **Trigger:** pointer within radius (~80px).
- **Transform:** button translates toward pointer `* 0.3`; label `* 0.15`; springs back on leave (`elastic`/spring).

### Card hover (project rows)
- **Trigger:** hover.
- **Effects:** bg tint fade, row `x` nudge, index color shift, **cover image follows cursor** (opacity 0→1, scale 0.95→1, slight rotation ±3°).
- **Duration:** 0.3–0.5s, `power3.out`.

### Scrolling effects / Marquee
- **Marquee:** infinite horizontal loop of tags, `x` from 0→−50% seamless; speed ~ 30–60s/loop; **pause on hover**; direction may reverse per row; velocity-linked speed-up on scroll (nice-to-have).

### Progress indicators
- Thin **scroll progress bar** (top) or section index counter; scrubbed to scroll.

### Menu animation (mobile)
- **Trigger:** hamburger tap.
- **Behavior:** full-screen overlay slides/fades in; links stagger up; theme toggle + socials at bottom; body scroll locked.
- **Duration:** 0.5–0.7s, `expo.inOut`.

### Section transitions
- Consistent scroll-in: mask reveal for headings + fade/rise for body + stagger for lists. Hairlines "draw" (`scaleX 0→1`).

### Nav scroll transition
- **Trigger:** scroll past hero.
- **Behavior:** transparent → blurred pill with bg; height shrinks; logo/name condenses.

---

# PHASE 3 — TECH STACK DETECTION (of the original)

| Layer | Detected | Notes |
|---|---|---|
| Framework | **None (vanilla JS)** | Awwwards lists *CSS · GSAP · Javascript*. Not React/Next/Vue. |
| Animation | **GSAP** (+ likely ScrollTrigger, SplitText) | Confirmed via Awwwards tags. |
| Smooth scroll | **Lenis** or **GSAP ScrollSmoother** (inferred) | Inertia scroll is present. |
| 3D | **None** | No Three.js/R3F signals — it's typographic. |
| Shaders | None | — |
| Lottie | Unlikely | — |
| Fonts | Self-hosted grotesk + mono (inferred) | — |
| CSS | Hand-written CSS + custom properties (inferred) | Likely BEM-ish naming; CSS variables for theme. |
| Build | Static / lightweight bundler | Fast, few dependencies. |

**Takeaway for our build:** we upgrade the *architecture* (Next.js/React) while keeping the *motion engine* the same family (GSAP + Lenis), adding **Motion** for component-level/layout transitions.

---

# PHASE 4 — COMPONENT BREAKDOWN (recreation)

```
Layout / chrome
├─ Preloader            — one-shot loader + handoff
├─ SmoothScroll         — Lenis provider
├─ Cursor              — custom dot + ring, state machine
├─ Navbar              — fixed, scroll-state, theme toggle, mobile menu trigger
├─ MobileMenu          — full-screen overlay nav
├─ ThemeToggle         — light/dark, persisted
├─ ScrollProgress      — top progress bar
└─ Footer              — socials, back-to-top, credits

Primitives (shadcn/ui + custom)
├─ Button              — primary/ghost/icon variants
├─ MagneticButton      — wraps Button/link, magnetic pull
├─ AnimatedHeading     — split-text (line/word/char) reveal
├─ RevealText          — masked line reveal for paragraphs
├─ ImageReveal         — clip-path + scale image reveal
├─ Marquee             — infinite tag scroller
├─ Section             — consistent padding + scroll-in wrapper
├─ Label               — mono uppercase kicker
└─ MetricBadge         — +17% style chip

Sections
├─ Hero
├─ SkillsMarquee
├─ Work (WorkList → ProjectRow → HoverImage)
├─ About
├─ ExperienceTimeline (→ TimelineItem)
├─ Awards (→ AwardRow)
├─ SkillsDetail
└─ Contact (ContactForm optional)

Case study (/work/[slug])
├─ CaseHero
├─ CaseMeta            — client/role/year/stack
├─ CaseMetrics
├─ CaseGallery        — ImageReveal grid
├─ CaseBody
└─ NextProject        — link + cover
```

---

# PHASE 5 — RESPONSIVE ANALYSIS

## 5.1 Breakpoints (Tailwind v4 defaults + one XL)

| Name | Min-width | Target |
|---|---|---|
| `sm` | 640px | large phone |
| `md` | 768px | tablet |
| `lg` | 1024px | small laptop |
| `xl` | 1280px | desktop |
| `2xl` | 1536px | large desktop |

## 5.2 Behavior by device

**Desktop (≥1024px)** — full experience: custom cursor, magnetic buttons, hover image reveal, parallax, marquee, pinned/sticky sections.

**Tablet (768–1023px)** — cursor/magnetics **off**; project rows show a persistent thumbnail instead of hover-follow; single-column-leaning; reduced parallax.

**Mobile (<768px)** — full-screen menu overlay; hero H1 scales via `clamp`; sections stack to 1 column; images shown inline; marquee remains; **animations simplified** (fewer chars, shorter durations); tap states replace hover.

## 5.3 Responsive spacing / typography
- All sizes fluid via `clamp()` (done in Phase 1). No hard breakpoint jumps for type.
- Section gaps `clamp(96px, 12vw, 192px)`; container padding `clamp(20px, 5vw, 96px)`.

## 5.4 Navigation behavior
- ≥lg: inline links + theme toggle; nav condenses to pill on scroll.
- <lg: name/logo + hamburger; tap → full-screen overlay w/ staggered links.

---

# PHASE 6 — PERFORMANCE, SEO, ACCESSIBILITY

**Images**
- `next/image` with `webp/avif`, responsive `sizes`, `priority` only on hero/first cover, blur placeholders, explicit `width/height` to avoid CLS.

**Lazy loading**
- Below-fold sections `dynamic(() => import(...), { ssr: false })` where they carry client-only motion; images lazy by default.

**Code splitting**
- Route-level splitting (App Router). GSAP plugins imported per-component. Cursor/Marquee/Three (if any) client-only.

**Scroll optimization**
- Single Lenis instance driving `requestAnimationFrame`; GSAP `ScrollTrigger.update` synced to Lenis; `will-change` used narrowly; passive listeners.

**Animation optimization**
- Animate only `transform`/`opacity`/`clip-path`. Batch with GSAP timelines. Kill triggers on unmount. Respect `prefers-reduced-motion` (disable non-essential motion, keep content visible).

**SEO**
- App Router `metadata` API: title template, description, canonical, OpenGraph + Twitter cards, `opengraph-image`. JSON-LD `Person` + `CreativeWork` for projects. `sitemap.ts` + `robots.ts`. Semantic headings (one H1).

**Accessibility**
- Keyboard-navigable nav/menu (focus trap in overlay), visible focus rings, ARIA labels on icon buttons, color-contrast AA in both themes, `prefers-reduced-motion`, alt text on all images, skip-to-content link, motion never gates content (reveal end-state is the accessible state).

---

# PHASE 7A — ENGINEERING FOUNDATIONS (domain & architecture first)

> Per the AI Engineering Skill's **Required Thinking Order**, we define the domain, entities, boundaries, contracts, validation, and tests **before** folders and code. *"Do not write code before understanding the system."*

## 7A.1 Requirements & Actors

| Actor | Goal | Interaction |
|---|---|---|
| **Visitor / recruiter** | Assess credibility fast; view work; make contact | Read-only browse; submit contact form |
| **Owner (you)** | Publish/update content without touching component code | Edit typed content files (later: CMS) |
| **Search/social crawler** | Index + render rich previews | SSG HTML, metadata, JSON-LD, sitemap |

**Behavioral requirements:** single source of truth for content; content editable without touching UI; one validated input boundary (contact); premium motion that never gates content; SSG-first for perf/SEO; a11y + reduced-motion as correctness, not polish.

## 7A.2 Domain Analysis — Bounded Contexts

Two small contexts, kept separate (separation of concerns):

1. **Portfolio Content** (read model) — Profile, Project, Experience, Award, SkillGroup, Social. Static, build-time, immutable at runtime. Owner-authored.
2. **Contact / Inquiry** (write model) — the *only* mutation in the system. Has a real trust boundary → real validation, error handling, rate limiting.

Presentation concerns (Theme, Cursor, Scroll, MenuState) are **UI state, not domain** — they live in providers/context, never mixed into content entities.

## 7A.3 Entity Map (with invariants)

Every entity answers the skill's checklist: *purpose · owner · lifecycle · invariants · relationships · validation*. Types were sketched in §7.7; here are the **rules that make them valid** (enforced by schemas in §7A.6).

| Entity | Business purpose | Owner | Lifecycle | Key invariants | Relationships |
|---|---|---|---|---|---|
| **Profile** | Identity/hook | You | Rarely changes | exactly **one**; `email` valid; `bio` ≥1 para; `socials` unique by `label` | 1 — root |
| **Project** | Proof of value | You | Add/update/retire | `slug` unique + URL-safe; `index` unique 2-digit; `metrics` ≥1; `cover` exists; `stack` non-empty | has many `Metric`; `featured` subset |
| **Metric** (value object) | Quantified outcome | — | Immutable w/ project | `value` non-empty; `positive` drives color only | belongs to Project |
| **Experience** | Credibility | You | Append mostly | `period` well-formed; ordered newest-first | standalone |
| **Award** | Social proof | You | Append | `year` 4-digit; `(name,org,year)` unique | standalone |
| **SkillGroup** | Capability list | You | Occasional | `title` unique; `items` non-empty, deduped | standalone |
| **Inquiry** | Visitor contact | Visitor | create → send → discard | `name` 1–80; `email` valid; `message` 10–2000; anti-spam honeypot empty | transient (not persisted) |

**Naming law (skill §13):** one term per concept across all layers. We use **`Project`** everywhere (never "work item", "case", "portfolio piece" in code — "Work" is a *UI label* only). **`client`** = the company the project was for; **`role`** = your role. `Inquiry` is the domain term; the UI calls it "Contact" but code never renames the concept.

## 7A.4 Layered Architecture & Dependency Direction

Dependencies point **inward toward the domain**; the domain depends on nothing framework-specific.

```
  Presentation            Application              Domain (core)          Infrastructure
  (React/Next UI)   →     (use-cases /       →     (types + rules +   ←   (email send,
  components,             selectors,               invariants /           env, config)
  sections, chrome)       validation calls)        Zod schemas)
        │                        │                      ▲                      │
        └──────── imports ───────┘                      └──────── implements ──┘
        UI never imports raw content arrays or infra directly.
```

**Hard rules applied to this project:**
- **UI has no business logic.** Components receive typed props; they don't reach into raw data arrays, don't validate, don't call email APIs.
- **Content-access boundary = `content/registry.ts`** (the "repository" for static content). UI/sections call selectors — `getFeaturedProjects()`, `getProjectBySlug(slug)`, `getProfile()` — never `import { projects }` directly. This is the single seam to later swap for a CMS/DB without touching a single component.
- **Contact use-case** (`application/use-cases/submit-inquiry.ts`) orchestrates: validate → rate-limit → send. The route/server action only adapts HTTP ↔ use-case. **No business logic in the route.**
- **Domain layer** = `types/` + `content/schemas/` (Zod) + pure rule helpers. Zero React, zero Next, zero fetch.
- **Infrastructure** = email provider (Resend/SMTP), `env` access, config — hidden behind an interface (`application/interfaces/mailer.ts`) so the use-case depends on the abstraction, not the vendor.

## 7A.5 Contact API Contract (the one real endpoint)

Implemented as a **Next.js Server Action** (or `app/api/contact/route.ts`). Contract per skill §7:

| Field | Value |
|---|---|
| Purpose | Send a visitor inquiry to the owner |
| Actor | Anonymous visitor |
| Auth | None (public); protected by rate-limit + honeypot |
| Input (DTO) | `{ name, email, message, company?(honeypot) }` |
| Validation | Zod `inquirySchema` (see below) |
| Success | `{ ok: true }` (200) |
| Errors | `{ ok:false, error:"VALIDATION", issues } (422)` · `{ ok:false, error:"RATE_LIMIT" } (429)` · `{ ok:false, error:"SEND_FAILED" } (502)` |
| Idempotency | Not required (fire-and-forget); dedupe via client disable-on-submit |
| Rate limit | IP-based, e.g. 3 / 10 min |

Errors are **converted to safe external shapes** — never leak stack traces, provider errors, or env values (skill §9, §17).

## 7A.6 Validation Strategy (validate at every boundary — skill §12)

- **Input boundary (runtime):** `inquirySchema` (Zod) validates the contact form on **both** client (UX) and server (trust). Client never trusted.
- **Content boundary (build-time):** `projectSchema`, `profileSchema`, etc. run in a `pnpm validate:content` script (and in CI). Malformed content **fails the build** — invalid data never ships. This is where entity invariants (§7A.3) are enforced in code.

```ts
// content/schemas/inquiry.ts
import { z } from "zod";
export const inquirySchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(2000),
  company: z.string().max(0).optional(), // honeypot: must stay empty
});
export type InquiryInput = z.infer<typeof inquirySchema>;

// content/schemas/project.ts (excerpt — enforces §7A.3 invariants)
export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  index: z.string().regex(/^\d{2}$/),
  title: z.string().min(1),
  client: z.string().min(1),
  metrics: z.array(metricSchema).min(1),
  stack: z.array(z.string()).min(1),
  cover: z.string().startsWith("/"),
  featured: z.boolean().optional(),
});
```

## 7A.7 Error Handling & Observability (skill §9, §16)

- Validate early, fail with clear human-readable messages, return typed error unions (no thrown strings across boundaries).
- Contact form surfaces field-level issues from the Zod result; global failures → one `sonner` toast, generic copy.
- Structured server logs on the contact path with a correlation id; **never** log message bodies containing PII beyond what's needed, never log secrets.
- Client: every async surface handles **loading / empty / error** states explicitly (skill §10).

## 7A.8 Testing Strategy (skill §15 — pyramid)

| Layer | Tool | What to cover |
|---|---|---|
| **Unit (domain first)** | Vitest | `inquirySchema` + content schemas (happy, invalid, boundary), pure utils (`cn`, `clamp`, `lerp`), selectors in `registry.ts` (e.g. `getProjectBySlug` not-found) |
| **Hooks** | Vitest + Testing Library | `useMediaQuery`, `useReducedMotion` branch logic |
| **Component** | Testing Library | Renders with content; loading/empty/error states; a11y roles/labels; **reduced-motion end-state is visible** |
| **Integration** | Vitest | `submit-inquiry` use-case with a **mock mailer** — success, validation-fail, send-fail, rate-limit |
| **E2E (critical flows)** | Playwright | Load → nav → open project → submit contact (happy + invalid + honeypot); theme persists; keyboard nav + focus trap |

**Minimum per feature (skill §15):** happy path · invalid input · not-found · edge case · (permission where relevant). Motion itself isn't unit-tested; its **end state and accessibility** are.

## 7A.9 Coding Standards Applied (skill §13, §14)

- Function ≤ ~40 lines, file ≤ ~300, nesting ≤ 3, early returns. GSAP timelines extracted to `lib/animations.ts` so components stay small.
- One term per concept (see §7A.3 naming law). Files named by responsibility, `PascalCase` components, `camelCase` hooks/utils, `kebab-case` non-component files.
- Explicit prop/return types; DTOs at boundaries, never raw entities over the wire; no `any`.
- No secrets in code; all via `env` (validated at startup with a Zod `envSchema`).

---

# PHASE 7B — RECREATION ARCHITECTURE (structure & code)

> Original content only. Placeholders below are **yours to fill** — marked `{{ ... }}`. Persona scaffolded from your profile; edit freely.

## 7.1 Folder Structure

```
portfolio/
├─ app/
│  ├─ layout.tsx                 # fonts, providers, metadata base
│  ├─ page.tsx                   # home (composes sections)
│  ├─ globals.css                # Tailwind v4 + theme tokens + base
│  ├─ opengraph-image.tsx        # dynamic OG
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ not-found.tsx              # custom 404
│  └─ work/
│     └─ [slug]/
│        ├─ page.tsx             # case study (generateStaticParams)
│        └─ opengraph-image.tsx
├─ components/
│  ├─ providers/
│  │  ├─ SmoothScrollProvider.tsx
│  │  ├─ ThemeProvider.tsx
│  │  └─ CursorProvider.tsx
│  ├─ chrome/
│  │  ├─ Preloader.tsx
│  │  ├─ Navbar.tsx
│  │  ├─ MobileMenu.tsx
│  │  ├─ ThemeToggle.tsx
│  │  ├─ ScrollProgress.tsx
│  │  ├─ Cursor.tsx
│  │  └─ Footer.tsx
│  ├─ primitives/
│  │  ├─ Button.tsx              # shadcn base, extended
│  │  ├─ MagneticButton.tsx
│  │  ├─ AnimatedHeading.tsx
│  │  ├─ RevealText.tsx
│  │  ├─ ImageReveal.tsx
│  │  ├─ Marquee.tsx
│  │  ├─ Section.tsx
│  │  ├─ Label.tsx
│  │  └─ MetricBadge.tsx
│  └─ sections/
│     ├─ Hero.tsx
│     ├─ SkillsMarquee.tsx
│     ├─ Work.tsx
│     ├─ ProjectRow.tsx
│     ├─ About.tsx
│     ├─ ExperienceTimeline.tsx
│     ├─ Awards.tsx
│     ├─ SkillsDetail.tsx
│     └─ Contact.tsx
├─ hooks/
│  ├─ useLenis.ts
│  ├─ useMagnetic.ts
│  ├─ useSplitText.ts
│  ├─ useScrollReveal.ts
│  ├─ useMediaQuery.ts
│  ├─ useReducedMotion.ts
│  └─ useMousePosition.ts
├─ lib/
│  ├─ gsap.ts                    # centralized gsap + plugin registration
│  ├─ animations.ts             # shared timelines/eases/presets
│  ├─ utils.ts                  # cn(), clamp(), lerp()
│  └─ constants.ts              # eases, durations, breakpoints
├─ content/                     # DOMAIN (read model) — raw data + schemas
│  ├─ data/                     # source of truth (owner-authored)
│  │  ├─ profile.ts
│  │  ├─ projects.ts            # projects (+ case studies)
│  │  ├─ experience.ts
│  │  ├─ awards.ts
│  │  └─ skills.ts
│  ├─ schemas/                  # Zod invariants (build-time validation)
│  │  ├─ profile.ts
│  │  ├─ project.ts
│  │  ├─ inquiry.ts
│  │  └─ index.ts
│  └─ registry.ts               # CONTENT-ACCESS BOUNDARY — selectors only
│                               #   getProfile(), getProjects(),
│                               #   getFeaturedProjects(), getProjectBySlug()
├─ application/                 # use-cases + contracts (framework-agnostic)
│  ├─ use-cases/
│  │  └─ submit-inquiry.ts      # validate → rate-limit → send
│  ├─ interfaces/
│  │  └─ mailer.ts              # abstraction; infra implements it
│  └─ dtos/
│     └─ inquiry.dto.ts
├─ infrastructure/              # external systems (hidden behind interfaces)
│  ├─ mail/
│  │  └─ resend-mailer.ts       # implements application/interfaces/mailer
│  ├─ rate-limit.ts
│  └─ env.ts                    # Zod-validated env access
├─ types/
│  └─ index.ts                  # shared domain types
├─ context/
│  └─ app-context.tsx           # UI state only (menu-open, theme, ready)
├─ scripts/
│  └─ validate-content.ts       # runs schemas over content/data; CI gate
├─ tests/
│  ├─ unit/                     # schemas, utils, selectors
│  ├─ integration/              # submit-inquiry w/ mock mailer
│  └─ e2e/                      # Playwright critical flows
├─ public/
│  ├─ images/ (webp/avif)
│  ├─ fonts/ (if not next/font)
│  └─ noise.png
├─ tailwind is v4 → config lives in globals.css (@theme)
├─ next.config.ts
├─ tsconfig.json
├─ vitest.config.ts
├─ playwright.config.ts
└─ package.json
```

> `app/` gains one write boundary: **`app/api/contact/route.ts`** (or a co-located Server Action) — a thin adapter that calls `application/use-cases/submit-inquiry`. No logic lives there.

**Why this shape (skill §6):** folders reflect **responsibility/layer**, not file type. `content/` is the domain read-model, `application/` the use-cases, `infrastructure/` the swappable externals, `components/` pure presentation. There is no `misc/` or catch-all `utils/` dumping ground — `lib/utils.ts` holds only pure, named helpers.

## 7.2 Component Tree

```
<RootLayout>
 ├─ <ThemeProvider>
 │   └─ <SmoothScrollProvider>          (Lenis)
 │       └─ <CursorProvider>
 │           ├─ <Preloader />
 │           ├─ <Cursor />               (desktop only)
 │           ├─ <ScrollProgress />
 │           ├─ <Navbar>
 │           │   ├─ <ThemeToggle />
 │           │   └─ <MobileMenu />
 │           ├─ <main>                   (page.tsx)
 │           │   ├─ <Hero />
 │           │   ├─ <SkillsMarquee />
 │           │   ├─ <Work>  → <ProjectRow />×N → <ImageReveal />
 │           │   ├─ <About />
 │           │   ├─ <ExperienceTimeline /> → <TimelineItem />×N
 │           │   ├─ <Awards />
 │           │   ├─ <SkillsDetail />
 │           │   └─ <Contact /> (+ <MagneticButton />)
 │           └─ <Footer />
```

## 7.3 Animation Architecture

**Principle:** one scroll engine, one gsap context, reusable presets, reduced-motion aware.

- `lib/gsap.ts` — register `ScrollTrigger`, `useGSAP`, (SplitText → use free `split-type` alternative). Single import surface.
- `SmoothScrollProvider` — creates Lenis, drives `ScrollTrigger.update` in Lenis' `scroll` event, `gsap.ticker.add(t => lenis.raf(t*1000))`, disables lag smoothing.
- `hooks/useScrollReveal.ts` — wraps `useGSAP` + `ScrollTrigger` for the standard mask/rise reveal; every `<Section>` uses it.
- `hooks/useSplitText.ts` — splits into lines/words/chars (via `split-type`), returns targets for timelines.
- `lib/animations.ts` — exported presets: `EASE.expo`, `EASE.power4`, `DUR`, `revealLines()`, `fadeRise()`, `imageClipReveal()`.
- **Motion (framer-motion successor):** used for **layout/route transitions**, `AnimatePresence` on Preloader & MobileMenu, `layoutId` shared cover image on case-study navigation.
- **Division of labor:** GSAP = scroll-driven + timelines + pin/parallax; Motion = enter/exit + layout; Lenis = scroll physics.
- All triggers created inside `useGSAP(() => {...}, { scope })` so they auto-revert on unmount.
- Global guard: `if (prefersReducedMotion) → set end-states, skip timelines`.

## 7.4 Theme System (Tailwind v4, CSS-first)

`app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --font-sans: var(--font-geist);       /* from next/font */
  --font-mono: var(--font-geist-mono);

  --color-bg: #F5F4F1;
  --color-fg: #111110;
  --color-muted: #6B6A66;
  --color-line: #E2E0DB;
  --color-accent: #3D5AFE;

  --radius-card: 10px;
  --ease-expo: cubic-bezier(.16,1,.3,1);
  --dur-base: .8s;
}

:root { color-scheme: light; }

[data-theme="dark"] {
  --color-bg: #0C0C0B;
  --color-fg: #F2F1ED;
  --color-muted: #8A8983;
  --color-line: #232320;
  --color-accent: #6E85FF;
  color-scheme: dark;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration:.001ms!important; transition-duration:.001ms!important; }
}

body {
  background: var(--color-bg);
  color: var(--color-fg);
  font-family: var(--font-sans);
  transition: background-color .4s var(--ease-expo), color .4s var(--ease-expo);
}
```

Theme is applied by setting `data-theme` on `<html>` (persisted in `localStorage`, hydration-safe inline script in `layout.tsx` to prevent flash).

## 7.5 Tailwind v4 Configuration

Tailwind v4 is **config-in-CSS** (`@theme` above). No `tailwind.config.js` needed for tokens. `postcss.config.mjs`:

```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

shadcn/ui configured for v4 (`components.json` with `"tailwind": { "cssVariables": true }`). Utilities like `cn()` in `lib/utils.ts`.

## 7.6 Hooks (signatures)

```ts
useLenis(): Lenis | null
useMagnetic(ref, { strength?: number, radius?: number }): void
useSplitText(ref, { type: "lines"|"words"|"chars" }): SplitResult
useScrollReveal(ref, opts?: { y?: number; stagger?: number; start?: string }): void
useMediaQuery(query: string): boolean
useReducedMotion(): boolean
useMousePosition(): { x: MotionValue; y: MotionValue }
```

## 7.7 Types

```ts
// types/index.ts
export interface Metric { label: string; value: string; positive?: boolean }
export interface Project {
  slug: string; index: string; title: string; client: string;
  year: string; role: string; location?: string;
  cover: string; gallery?: string[];
  metrics: Metric[]; stack: string[]; summary: string; body?: string;
  featured?: boolean;
}
export interface ExperienceItem { company: string; role: string; period: string; location: string }
export interface Award { name: string; org: string; year: string }
export interface SkillGroup { title: string; items: string[] }
export interface Social { label: string; href: string }
export interface Profile {
  name: string; role: string; tagline: string; bio: string[];
  availability: string; email: string; location: string; socials: Social[];
}
export type Theme = "light" | "dark";
```

## 7.8 Context

```ts
// context/app-context.tsx
interface AppState {
  isReady: boolean;          // preloader done
  menuOpen: boolean;
  setMenuOpen: (b: boolean) => void;
  theme: Theme;
  toggleTheme: () => void;
}
```
Small, focused context; scroll/cursor stay in their own providers to avoid re-render storms.

## 7.9 Data Structure (example — replace with your content)

```ts
// content/data/profile.ts  ← {{ EDIT: your details }} — accessed only via registry.ts
export const profile: Profile = {
  name: "{{ Sai Prakash }}",
  role: "{{ Product Designer / Engineer }}",
  tagline: "{{ One-line hook about who you are and what you build }}",
  availability: "Available for work",
  location: "{{ City, Country }}",
  email: "sai.prakash@ncompasbusiness.com",   // shown; edit if you prefer another
  bio: [
    "{{ Paragraph 1 — your story }}",
    "{{ Paragraph 2 — your focus / philosophy }}",
  ],
  socials: [
    { label: "LinkedIn", href: "{{ url }}" },
    { label: "GitHub",   href: "{{ url }}" },
    { label: "Email",    href: "mailto:sai.prakash@ncompasbusiness.com" },
  ],
};

// content/data/projects.ts  ← {{ EDIT }} — validated by content/schemas/project.ts at build
export const projects: Project[] = [
  {
    slug: "project-one", index: "01",
    title: "{{ Project Title }}", client: "{{ Client / Company }}",
    year: "2025", role: "{{ Your role }}", location: "{{ Remote }}",
    cover: "/images/project-one.webp",
    metrics: [{ label: "Conversion", value: "+17%", positive: true }],
    stack: ["Next.js", "TypeScript"],
    summary: "{{ One-line outcome }}",
    featured: true,
  },
  // ...more
];
```

`experience.ts`, `awards.ts`, `skills.ts` follow the same typed-array pattern.

**Content-access boundary — the single seam (UI never imports raw data):**
```ts
// content/registry.ts
import { projects } from "./data/projects";
import { profile } from "./data/profile";
import type { Project, Profile } from "@/types";

export const getProfile = (): Profile => profile;
export const getProjects = (): Project[] => projects;
export const getFeaturedProjects = (): Project[] => projects.filter(p => p.featured);
export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find(p => p.slug === slug);
export const getProjectSlugs = (): string[] => projects.map(p => p.slug);
```
```tsx
// usage in a section — imports the selector, not the array
import { getFeaturedProjects } from "@/content/registry";
const projects = getFeaturedProjects();   // swap to CMS later: change registry only
```

**Contact use-case — logic lives here, not in the route (skill §9):**
```ts
// application/use-cases/submit-inquiry.ts
import { inquirySchema } from "@/content/schemas/inquiry";
import type { Mailer } from "@/application/interfaces/mailer";

type Result =
  | { ok: true }
  | { ok: false; error: "VALIDATION"; issues: unknown }
  | { ok: false; error: "RATE_LIMIT" }
  | { ok: false; error: "SEND_FAILED" };

export async function submitInquiry(
  raw: unknown,
  deps: { mailer: Mailer; allow: () => boolean },
): Promise<Result> {
  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "VALIDATION", issues: parsed.error.issues };
  if (parsed.data.company) return { ok: true };          // honeypot → silently drop
  if (!deps.allow()) return { ok: false, error: "RATE_LIMIT" };
  try {
    await deps.mailer.send(parsed.data);
    return { ok: true };
  } catch {
    return { ok: false, error: "SEND_FAILED" };          // safe external error, no leak
  }
}
```
```ts
// app/api/contact/route.ts — thin adapter only
export async function POST(req: Request) {
  const result = await submitInquiry(await req.json(), {
    mailer: resendMailer,
    allow: () => rateLimit(getClientIp(req)),
  });
  const status = result.ok ? 200
    : result.error === "VALIDATION" ? 422
    : result.error === "RATE_LIMIT" ? 429 : 502;
  return Response.json(result, { status });
}
```

## 7.10 Key file sketches (for the build)

`components/providers/SmoothScrollProvider.tsx`
```tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  return <>{children}</>;
}
```

`components/primitives/AnimatedHeading.tsx`
```tsx
"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { gsap } from "@/lib/gsap";
import { EASE } from "@/lib/constants";

export function AnimatedHeading({ children, as: Tag = "h2", className = "" }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const split = new SplitType(ref.current!, { types: "lines,words" });
    gsap.set(split.words, { yPercent: 110 });
    gsap.to(split.words, {
      yPercent: 0, duration: 0.9, ease: EASE.expo, stagger: 0.06,
      scrollTrigger: { trigger: ref.current, start: "top 85%" },
    });
  }, { scope: ref });
  return <Tag ref={ref} className={`overflow-hidden ${className}`}>{children}</Tag>;
}
```

`hooks/useMagnetic.ts`
```ts
export function useMagnetic(ref, { strength = 0.3, radius = 80 } = {}) {
  useEffect(() => {
    const el = ref.current; if (!el || isTouch()) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(x, y) < r.width / 2 + radius)
        gsap.to(el, { x: x * strength, y: y * strength, duration: .4, ease: "power3.out" });
      else gsap.to(el, { x: 0, y: 0, duration: .5, ease: "elastic.out(1,.3)" });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [ref]);
}
```

**R3F verdict:** *Not necessary.* The target is typographic. Skip Three.js unless you later want an optional shader hero background (would live in `components/three/HeroCanvas.tsx`, dynamically imported, disabled on mobile & reduced-motion).

---

# PHASE 8 — BUILD PLAN (step-by-step roadmap)

> **Per-feature workflow (skill §21):** for every step below, run *Understand → Design → Plan → Implement (**domain → application → infrastructure → UI last**) → Verify*. Domain types + schemas exist before the components that consume them.

### Phase 1 — Project setup & domain foundation
1. `npx create-next-app@latest portfolio` → TS, App Router, Turbopack.
2. Install runtime: `motion gsap @gsap/react lenis split-type clsx tailwind-merge lucide-react zod`.
3. Install tooling: `-D vitest @testing-library/react @testing-library/jest-dom jsdom @playwright/test`.
4. Tailwind v4 + `@tailwindcss/postcss`; add `@theme` tokens in `globals.css`.
5. `npx shadcn@latest init` (v4 mode) → add `button`, `input`, `textarea`, `sonner`.
6. Fonts via `next/font` (Geist / Geist Mono). Add `lib/utils.ts` (`cn`, `clamp`, `lerp`), `lib/gsap.ts`, `lib/constants.ts`.
7. **Domain first:** define `types/`, write `content/schemas/*` (Zod), then `content/data/*` with your info, then `content/registry.ts` selectors.
8. Wire `scripts/validate-content.ts` + `pnpm validate:content`; add it as a CI gate and a `prebuild` hook so bad content fails the build. Unit-test the schemas now.

### Phase 2 — Navigation & chrome
9. `ThemeProvider` + `ThemeToggle` + no-flash inline script.
10. `SmoothScrollProvider` (Lenis + GSAP ticker).
11. `Navbar` with scroll-state (transparent → blurred pill), anchor links.
12. `MobileMenu` full-screen overlay (Motion `AnimatePresence`, focus trap, scroll lock).
13. `ScrollProgress` bar. Verify keyboard + reduced-motion.

### Phase 3 — Hero
14. `Section` primitive + `Label` + `AnimatedHeading` + `RevealText`.
15. Build `Hero` (name, role, tagline, availability, scroll cue).
16. `Preloader` (counter/curtain) with **handoff** into hero timeline; gate on `document.fonts.ready`.

### Phase 4 — Core animations
17. `useScrollReveal`, `useSplitText`, `lib/animations.ts` presets.
18. `Cursor` + `CursorProvider` (desktop); `MagneticButton` via `useMagnetic`.
19. `ImageReveal` (clip-path + scale); `Marquee` (seamless, pause-on-hover).
20. Wire reduced-motion + `useMediaQuery` gating everywhere.

### Phase 5 — Remaining sections
21. `Work` + `ProjectRow` (via `getFeaturedProjects()`) with cursor-following hover image.
22. `About`, `ExperienceTimeline` (sticky label), `Awards`, `SkillsDetail`, `SkillsMarquee`.
23. **Contact (write boundary):** build `infrastructure/mail` + `rate-limit` + `env`, the `submit-inquiry` use-case, then the `route.ts` adapter, then the `ContactForm` UI (client Zod for UX, `sonner` for result). Integration-test the use-case with a mock mailer. `Footer` (back-to-top via Lenis).
24. Case study route `/work/[slug]` (`generateStaticParams` from `getProjectSlugs()`), `NextProject`, `not-found.tsx` custom 404.
25. Route/page transitions (Motion overlay or `layoutId` shared cover).

### Phase 6 — Responsiveness
26. Audit at 360 / 768 / 1024 / 1440 / 1920. Confirm clamp scales, single-column stacks, menu overlay, disabled cursor/magnetics/hover-reveal on touch/tablet.
27. Test both themes at every breakpoint for contrast.

### Phase 7 — Optimization & quality
28. Images → `next/image` (webp/avif, sizes, blur, priority on hero only).
29. `dynamic()` for client-only heavy sections; per-component GSAP plugin imports.
30. SEO: `metadata`, OG images, `sitemap.ts`, `robots.ts`, JSON-LD.
31. **Test pass (skill §15 pyramid):** unit (schemas/utils/selectors) → integration (`submit-inquiry` + mock mailer) → E2E (Playwright: nav, open project, contact happy/invalid/honeypot, theme persistence, keyboard focus trap). Cover happy · invalid · not-found · edge for each feature.
32. A11y pass (axe): focus, labels, alt, skip-link, reduced-motion end-states.
33. Perf pass (Lighthouse): target ≥95 perf / 100 a11y/SEO; kill CLS; check `ScrollTrigger` cleanup / no leaks.
34. **Definition-of-Done gate (§ below)** before merging any feature.

### Phase 8 — Deployment
35. Env (Zod-validated) + `next build` clean (no type/lint errors, content validation passes).
36. Deploy to **Vercel** (Next.js 16 native); set canonical domain, preview branches.
37. Post-deploy: real-device test, PageSpeed, OG debugger, sitemap submit to Search Console.
38. Optional: analytics (Vercel Analytics), CSP headers, cache tuning.

---

# PHASE 9 — ENGINEERING GOVERNANCE (Definition of Done, change control, docs)

## 9.1 Definition of Done (skill §24) — per feature/PR
A feature ships only when **all** hold:
- [ ] Requirement met and actor's goal achieved.
- [ ] Domain respected — entity used by its one canonical name; invariants enforced by a schema.
- [ ] Layering respected — no business logic in components/routes; UI reads content only via `registry.ts`; infra behind an interface.
- [ ] Validation present at every boundary it introduces (input + content).
- [ ] Errors handled and converted to safe external shapes; no leaked internals.
- [ ] Tests added: happy · invalid · not-found · edge (+ permission where relevant).
- [ ] Loading / empty / error UI states handled.
- [ ] A11y: keyboard, labels, contrast (both themes), reduced-motion end-state.
- [ ] Naming consistent; function ≤40 / file ≤300 / nesting ≤3 (or justified).
- [ ] No obvious duplication; dead code removed.
- [ ] Docs updated if the contract or structure changed.

## 9.2 Change Control (skill §23) — every significant PR states
*What changed · why · what breaks if wrong · which tests prove it · residual risk.* Refactors are small and behavior-preserving; refactor and feature changes are not mixed in one PR (skill §22).

## 9.3 Documentation (skill §19) — `README.md` / `/docs`
Ship: architecture overview + dependency-direction diagram · folder-structure explanation · entity definitions (link §7A.3) · contact API contract (§7A.5) · setup + env vars · content-editing guide (how to add a project safely) · testing instructions · deployment notes · common pitfalls (e.g. "never import `content/data/*` directly — use `registry.ts`"). **Docs must match the code.**

---

## Appendix — Original vs. Recreation at a glance

| Aspect | dvdrod.com (original) | Your recreation |
|---|---|---|
| Framework | Vanilla JS | Next.js 16 (App Router) |
| Language | JS | TypeScript |
| Styling | Hand CSS + vars | Tailwind v4 (`@theme`) + shadcn/ui |
| Scroll-motion | GSAP (+ScrollTrigger) | GSAP + `@gsap/react` |
| Smooth scroll | Lenis / ScrollSmoother | Lenis |
| Component motion | — | Motion (transitions/layout) |
| 3D | none | none (optional shader hero) |
| Content | David Rodríguez | **Yours (placeholders provided)** |
| Design language | Minimal, typographic, metric-led, dual-theme | **Same principles, original execution** |

*All values approximate and inferred; refine against live measurement (DevTools) during the build.*
