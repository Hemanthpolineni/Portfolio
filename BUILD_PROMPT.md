# Build Prompt — Premium Portfolio (dvdrod.com design language)

> Paste everything below the line into a capable coding agent. It is self-contained.

---

You are a senior front-end engineer + product designer. Build a **premium personal portfolio** that matches the design language, motion discipline, and craft level of `dvdrod.com` (David Rodríguez, Senior Product Designer — an Awwwards-jury-level reference).

## 0. Non-negotiable constraints

- **Original content only.** Reverse-engineer the *design language* — layout ratios, type scale, motion timing, interaction principles, spacing rhythm. Do **not** copy the reference's copy, images, case studies, awards, branding, or identity. All content comes from §9 below.
- **Motion serves hierarchy, not spectacle.** The reference is not a WebGL showpiece. It is a **typography-first, motion-disciplined** site. Its premium quality comes from restraint executed perfectly. When in doubt, remove motion.
- **Motion never gates content.** The reveal end-state is the accessible state. `prefers-reduced-motion` shows everything, instantly.
- **No invented facts.** Never fabricate metrics, outcomes, dates, or employers. If a data field is unknown, omit it and let the layout degrade gracefully.

## 1. Tech stack (exact)

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack), React 19 |
| Language | TypeScript (strict, no `any`) |
| Styling | **Tailwind CSS v4** — config-in-CSS via `@theme`, no `tailwind.config.js` |
| Scroll motion | **GSAP** + `@gsap/react` (`useGSAP`) + ScrollTrigger |
| Smooth scroll | **Lenis** |
| Component motion | **Motion** (`motion/react`) — enter/exit, `AnimatePresence`, layout |
| Text splitting | **split-type** |
| Validation | **Zod** (build-time content validation) |
| Icons | **lucide-react** (16–20px, 1.5px stroke) |
| Utils | `clsx` + `tailwind-merge` → `cn()` |
| Fonts | `next/font` → **Geist** (sans) + **Geist Mono** (mono), self-hosted |

**Division of labor:** GSAP = scroll-driven timelines/pin/parallax · Motion = enter/exit + layout · Lenis = scroll physics. Never animate the same property with two engines.

## 2. Architecture (domain-first, layered)

Dependencies point **inward**. UI has zero business logic.

```
Presentation (components/) → Application → Domain (types/ + schemas/) ← Infrastructure
```

```
app/
  layout.tsx            # fonts, providers, metadata, no-flash theme script
  page.tsx              # composes sections only
  globals.css           # Tailwind v4 @theme tokens + base
  sitemap.ts robots.ts not-found.tsx opengraph-image.tsx
  work/[slug]/page.tsx  # case study (generateStaticParams)
components/
  providers/   ThemeProvider SmoothScrollProvider CursorProvider Providers
  chrome/      Preloader Navbar MobileMenu ThemeToggle ScrollProgress Cursor Footer
  primitives/  Section Label AnimatedHeading RevealText ImageReveal Marquee
               MagneticButton MetricBadge Button
  sections/    Hero SkillsMarquee Work ProjectRow About ExperienceTimeline
               Certifications SkillsDetail Contact
content/
  data/        profile.ts projects.ts experience.ts education.ts certifications.ts skills.ts
  schemas/     index.ts        # Zod invariants
  registry.ts  # CONTENT-ACCESS BOUNDARY — selectors only
hooks/  useMagnetic useMediaQuery useReducedMotion
lib/    gsap.ts animations.ts constants.ts utils.ts seo.ts
types/  index.ts
scripts/validate-content.ts   # prebuild gate
```

**Hard rules:**
- UI imports **selectors** from `content/registry.ts` (`getProfile()`, `getFeaturedProjects()`, `getProjectBySlug()`) — **never** raw data arrays. This is the single seam to swap for a CMS later.
- `scripts/validate-content.ts` runs Zod schemas over all content as a `prebuild` hook. **Malformed content fails the build.**
- Keep Zod out of the client bundle (schemas imported only by the validation script).
- Function ≤40 lines, file ≤300, nesting ≤3. GSAP timelines extracted to `lib/animations.ts`.

## 3. Design tokens (exact values)

Near-monochrome, dual-theme, **one restrained accent** (accent = fg — deliberately monochrome).

```css
:root {                        [data-theme="dark"] {
  --bg:     #f5f4f1;             --bg:     #0c0c0b;
  --fg:     #111110;             --fg:     #f2f1ed;
  --muted:  #6b6a66;             --muted:  #8a8983;
  --line:   #e2e0db;             --line:   #232320;
  --accent: #111110;             --accent: #f2f1ed;
  --card:   #efeee9;             --card:   #141413;
}                              }
```

Map into Tailwind with `@theme inline` → `bg-bg text-fg text-muted border-line bg-card`.

**Fluid type scale** (size / line-height / letter-spacing):

| Token | Size | LH | Tracking | Use |
|---|---|---|---|---|
| `--text-display` | `clamp(3rem, 11vw, 10rem)` | 0.92 | −0.035em | Hero name |
| `--text-h1` | `clamp(2.5rem, 7vw, 5.5rem)` | 0.98 | −0.03em | Case-study title |
| `--text-h2` | `clamp(2rem, 5vw, 3.75rem)` | 1.02 | −0.02em | Section headings |
| `--text-h3` | `clamp(1.5rem, 3vw, 2.25rem)` | 1.1 | −0.01em | Project titles |
| `--text-lead` | `clamp(1.125rem, 1.6vw, 1.5rem)` | 1.45 | — | Lead paragraphs |
| Label/mono | `0.75rem` | — | 0.18em, uppercase | Kickers, indices, meta |

**Layout:**
- Container: `max-width: 90rem` (1440px), centered.
- `container-x` → `padding-inline: clamp(1.25rem, 5vw, 6rem)`
- `section-y` → `padding-block: clamp(2.5rem, 5vw, 5rem)` ⚠️ **See §8 — do not use the "textbook" 12vw/10rem here; it reads as cavernous.**
- Easing: `--ease-expo: cubic-bezier(0.16, 1, 0.3, 1)` — the signature ease. Durations 0.8–1.1s for reveals, 0.2–0.4s for hovers.

**Surface details:**
- **Radius:** editorial/square. Cards & images `10px`. Pills/chips `999px`. Sections `0` — hairlines, not boxes.
- **Shadows:** essentially none. Depth comes from motion and hairlines.
- **Grain:** fixed full-viewport SVG `feTurbulence fractalNoise` overlay, `baseFrequency 0.85`, **opacity 0.028**, `pointer-events: none`, `z-index: 9999`. Disabled under reduced-motion.
- **Glass:** ONLY the scrolled navbar → `backdrop-filter: blur(12px) saturate(1.3)` + `background: color-mix(in srgb, var(--bg) 72%, transparent)`. No frosted cards anywhere else.
- `::selection` → inverted (`bg: fg`, `color: bg`).
- Theme transition: `background-color/color 0.5s var(--ease-expo)` on body.

## 4. Motion system

**Preloader → hero handoff (the signature moment).** A counter/curtain preloader that resolves *into* the hero's staggered text reveal — **one continuous motion, not two events**. Gate on `document.fonts.ready`. Total ~1.6–2.4s. Curtain wipes up via `clip-path`, `expo.out`. Its last ~0.3s **overlaps** the first hero stagger. Expose readiness via context (`isReady`) so `Hero` gates its own timeline on it.

| Animation | Spec |
|---|---|
| Split-text heading | Mask by line, words `yPercent: 118 → 0`, stagger 0.06–0.08, dur ~0.9s, `expo.out`, trigger `top 85%` |
| Paragraph reveal | Split by line, `yPercent: 40` + fade, tight stagger, `power3.out` |
| Image reveal | `clip-path: inset(0 0 100% 0) → inset(0)` + inner `scale(1.25 → 1)`, dur ~1.1s, `expo.out` |
| Nav on scroll | transparent → glass pill, height shrinks |
| Marquee | Seamless `translateX(0 → -50%)` CSS keyframes, ~40s/loop, **pause on hover**, alternating row direction |
| Magnetic | Pointer within ~48–80px → element translates `delta * 0.2–0.3`, `power3.out`; springs back `elastic.out(1, 0.3)`. Desktop only. |
| Custom cursor | Dot + trailing ring, lerp ~0.12. Grows with a label ("View") over project rows. Hidden on touch. |
| Scroll progress | Thin top bar, scrubbed to scroll |
| Mobile menu | Full-screen overlay, links stagger up, focus trap, scroll lock, `expo.inOut` 0.5–0.7s |

**Implementation rules:** All triggers inside `useGSAP(() => {...}, { scope })` so they auto-revert on unmount. Animate only `transform` / `opacity` / `clip-path`. Single Lenis instance drives `gsap.ticker`; `lenis.on("scroll", ScrollTrigger.update)`; `gsap.ticker.lagSmoothing(0)`. Guard every timeline with a reduced-motion early-return.

## 5. Page structure

```
Home (single page, anchor-scrolled)
├─ Preloader · ScrollProgress · Cursor · Navbar · MobileMenu
├─ #hero          — name (display), role, tagline, location w/ pulse dot, scroll cue
├─ #skills-marquee— infinite scrolling tech tags
├─ #work          — numbered project list
├─ #about         — lead statement + numbered points + education
├─ #experience    — timeline
├─ #certifications— list
├─ #skills        — grouped competency columns
├─ #contact       — email as focal CTA
└─ Footer         — copyright, socials, back-to-top
/work/[slug]      — case study
/404              — custom
```

### Hero
`min-h-svh`, flex column, `justify-between`. Top meta row: pulsing dot + location (left), availability/role (right) — mono uppercase. Center: **name at `--text-display`**, split-text reveal gated on preloader `ready`. Below: tagline (`--text-lead`, muted, `max-w-xl`) left, role right. Bottom: "Scroll to explore" + infinitely bobbing arrow. All meta is mono/uppercase/`tracking-widest`.

### Work — numbered editorial list ⚠️ read §8 first
Section header: `Label("Selected Work")` + `h2` + project count (mono, right).
Each row is a `<Link>` to `/work/[slug]`, hairline-separated (`border-t`, `py-8 md:py-10`):
1. Meta row: `{index}` (fg) `/` `{category}` (muted) — mono uppercase — with `{year}` right-aligned.
2. Title (`--text-h3`, medium) + `ArrowUpRight` which **rotates 45° on hover**; title translates `+2/+4` on hover, `duration-500 ease-out`.
3. Summary line (`--text-lead`, muted, `max-w-2xl`).
4. Row of `MetricBadge`s (render only if metrics exist) + tech chips (pills, `border-line`, mono xs, cap at 5).

Cursor switches to the "View" state on row hover (desktop).

### About — lead + numbered points ⚠️ read §8 first
Header row: `Label("About")` left, location (mono) right.
1. **Lead statement** — first bio paragraph at `text-[clamp(1.5rem,2.9vw,2.5rem)] font-medium leading-tight tracking-tight`, `max-w-4xl`. This is the hierarchy anchor.
2. **Numbered points** — remaining bio paragraphs in a `md:grid-cols-2` grid. Each: `border-t` + `01` (mono, tabular-nums) + `Label` (e.g. Focus / Next), paragraph below in `--text-lead` muted. Hairline transitions to `fg` on hover.
3. **Education** — `Label` + hairline list: institution (lg) / degree · field (muted) / period · note (mono, right-aligned).

No portrait, no photo. The reference has none — it is typographic.

### Contact — email as the focal point
`Label("Contact")` → `h2` ("Let's work together.") → subline (`--text-lead`, muted, `max-w-xl`) → **the email address itself as an oversized magnetic link**: `text-[clamp(1.5rem,5.5vw,3.75rem)]`, `font-medium`, `break-all`, `border-b-2` that goes `line → fg` on hover, with a large `ArrowUpRight` that translates diagonally on hover. Magnetic strength `0.15`. Below: hairline bar with "Based in {location}" (mono) left and social links (with small arrows) right.

### Experience / Certifications / Skills
Hairline rows, staggered scroll-in. Experience: company · role · period · location, newest first, `current` flagged. Skills: grouped two-column competency lists.

### Case study `/work/[slug]`
Back link → meta (`index / category / year`) → `h1` → summary → metrics → `md:grid-cols-[1.3fr_0.7fr]`: `ImageReveal` cover (**aspect 4:3**) + aside (Stack chips / Role / Links) → Overview body (`0.7fr_1.3fr` label/content) → "Next project" link with rotating arrow. `generateStaticParams()` from `getProjectSlugs()`.

## 6. Responsive

| Breakpoint | Behavior |
|---|---|
| **≥1024px** | Full experience: custom cursor, magnetics, parallax, marquee |
| **768–1023px** | Cursor + magnetics **off**; single-column-leaning; reduced parallax |
| **<768px** | Full-screen menu overlay; sections stack to 1 column; marquee stays; tap replaces hover; shorter durations |

All type fluid via `clamp()` — no hard breakpoint jumps. Audit at 360 / 768 / 1024 / 1440 / 1920, in **both themes**.

## 7. Quality bar

- **Images:** `next/image`, **4:3 aspect for all project covers**, source **1600×1200** min, WebP, `sizes` set, `priority` on hero/first cover only, explicit dimensions (zero CLS).
- **Theme:** `data-theme` on `<html>`, persisted to `localStorage`, applied by a **blocking inline script in `<head>`** to prevent flash.
- **SEO:** App Router `metadata` (title template, OG, Twitter `summary_large_image`), `opengraph-image` (1200×630), JSON-LD `Person`, `sitemap.ts`, `robots.ts`, exactly one `h1` per page.
- **A11y:** skip-to-content link, focus trap in the mobile overlay, visible `:focus-visible` rings, ARIA labels on icon buttons, alt text everywhere, AA contrast in both themes, reduced-motion end-states.
- **Perf:** Lighthouse ≥95 perf / 100 a11y+SEO. Kill ScrollTrigger on unmount (no leaks). `will-change` used narrowly.

## 8. ⚠️ Hard-won corrections — apply these, they override "textbook" award-site advice

These were learned by building it. A naive dvdrod clone gets each of these wrong.

1. **NO cursor-following hover cover images on the Work list.** The reference uses them; they were built, evaluated, and **rejected** — they read as gimmicky and the images fight the typography. Instead, the Work rows carry their weight **inline**: index, category, large title, summary line, and tech chips. Covers live on the **case-study detail pages only**. The list stays purely typographic.
2. **Section spacing: `clamp(2.5rem, 5vw, 5rem)`, NOT `clamp(6rem, 12vw, 12rem)`.** Padding applies top *and* bottom, so adjacent sections **double**. The textbook value produces ~320px of dead space between sections and reads as broken, not generous. The value above yields ~160px max — premium, not cavernous.
3. **About must have internal hierarchy — do NOT render it as uniform repeated blocks.** A spec-sheet of identically-sized labeled rows was built and rejected as monotonous. It needs one **large lead statement** as an anchor, then smaller **numbered two-column** supporting points. Contrast is the point.
4. **Project titles are `--text-h3`, not `--text-h2`.** Section headings are `h2`; if project titles match them the hierarchy flattens.
5. **Keep the accent monochrome** (`accent = fg`). Resist adding a brand color. The restraint *is* the design.
6. **Don't add a portrait.** The reference has none.
7. **Prefer removing chrome to adding it.** A "View portfolio" chip was added and removed. If an element doesn't earn its space, cut it.
8. **Every data field must degrade gracefully.** Metrics, year, cover, and availability are all optional — rows must look intentional when they're absent, because early on they will be.

## 9. Content

Use this profile. **Never invent metrics, outcomes, or dates.** Where a field is unknown, omit it.

```ts
profile: {
  name: "Hemanth Polineni",
  role: "Associate Software Engineer",
  headline: "Associate Software Engineer @ NCompas · Backend & Cloud (Python, FastAPI, AWS)",
  tagline: "Building reliable backend systems today — and building toward data engineering, one system at a time.",
  location: "Hyderabad, India",
  email: "hemanthpolineni4@gmail.com",
  bio: [
    // [0] → the LEAD statement.  [1] → "Focus".  [2] → "Next".
    "Associate Software Engineer at NCompas, building production full-stack applications with FastAPI, Next.js, and PostgreSQL. Computer Science Engineer (B.Tech, KL University — 9.23 CGPA).",
    "My work focuses on backend development, API design, database systems, query optimization, and building reliable software that solves real business problems.",
    "I'm deliberately building on that foundation toward data engineering — pipelines, cloud-native data infrastructure, and analytics systems — because strong backend engineering is exactly what data engineering is built on.",
  ],
  socials: [LinkedIn, GitHub, Email],
}
```

**Projects** (`slug`, `index`, `title`, `category`, `role`, `summary`, `description[]`, `stack[]`, `cover`, `featured`; optional `year`, `metrics[]`, `links[]`):

| # | Title | Category | Stack |
|---|---|---|---|
| 01 | Serverless Video Streaming | Cloud | AWS, S3, EC2, Lambda, Serverless |
| 02 | Autism Prediction | Machine Learning | Python, pandas, ML |
| 03 | Loan Risk Analysis | Data & BI | Python, pandas, Power BI, EDA |
| 04 | Billing System | Full-Stack | FastAPI, PostgreSQL, Next.js, React |

**Experience:** NCompas Technology Solutions — Associate Software Engineer (Jun 2026–Present, converted from internship) · Full Stack Development Intern (Feb–May 2026). Hyderabad, India.

**Skill groups:** Backend & APIs (Python, FastAPI, REST API Design, PostgreSQL, SQL, Query Optimization) · Cloud (AWS, S3, EC2, Lambda, Serverless) · Data & Analytics (pandas, Power BI, EDA, Statistical Analysis, ANOVA, ML) · Web (JavaScript, React.js, Next.js).

## 10. Definition of done

- [ ] `tsc --noEmit` clean · `next build` clean · content validation passes
- [ ] Every §8 correction applied
- [ ] Both themes verified at all 5 breakpoints
- [ ] Reduced-motion shows all content
- [ ] Keyboard-navigable; focus trap works; no ScrollTrigger leaks
- [ ] Lighthouse ≥95 / 100 / 100
- [ ] Zero invented facts; no placeholder tokens (`{{ }}`) shipped
