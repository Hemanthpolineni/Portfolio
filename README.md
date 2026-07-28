# Hemanth Polineni — Portfolio

A premium, motion-driven personal portfolio. Original implementation inspired by the *design language* of award-style portfolios (see `BLUEPRINT.md`) — no proprietary assets reused.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · GSAP · Lenis · split-type · Zod.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # runs content validation, type-check, then builds
npm run start      # serve the production build
npm run validate:content   # validate content against domain schemas
```

Set the canonical URL for SEO/sitemap before deploying:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Architecture (layered, domain-first)

Dependencies point inward toward the domain; UI has no business logic.

```
content/            DOMAIN (read model)
  data/*.ts         source of truth — edit your content HERE
  schemas/          Zod invariants (build-time validation)
  registry.ts       CONTENT-ACCESS BOUNDARY — the only way UI reads content
types/              shared domain types
lib/                utils, gsap surface, animation presets, constants, seo
hooks/              useMediaQuery, useReducedMotion, useMagnetic
components/
  providers/        Theme, SmoothScroll (Lenis), Cursor, UI context
  primitives/       Section, AnimatedHeading, RevealText, ImageReveal, Marquee, Magnetic, Button, Label, MetricBadge
  chrome/           Preloader, Navbar, MobileMenu, ThemeToggle, ScrollProgress, Cursor, Footer
  sections/         Hero, SkillsMarquee, Work, About, Experience, Certifications, SkillsDetail, Contact
app/                layout, page, work/[slug], not-found, sitemap, robots
scripts/            validate-content.ts (wired to prebuild)
```

### Rules that keep it clean

- **Never import `content/data/*` directly in a component.** Always go through `content/registry.ts` selectors (`getProfile()`, `getFeaturedProjects()`, `getProjectBySlug()`, …). That's the single seam to later swap for a CMS.
- Content is validated at build time (`prebuild` → `validate:content`); malformed content fails the build.
- All motion respects `prefers-reduced-motion` and gates desktop-only effects (cursor, magnetic, hover image) behind pointer/breakpoint checks.

## Editing content

Everything you show lives in `content/data/`. Edit those files, then `npm run validate:content`.

### Placeholders to fill in

- `content/data/profile.ts` — add your **GitHub URL** (currently `{{ ADD YOUR GITHUB URL }}`); optionally uncomment `availability`.
- `content/data/projects.ts` — expand each `description`, add `year`, `metrics`, `links` (repo/live), and `cover` images.
- Cover images: drop files in `public/images/` and set `cover: "/images/<file>.webp"`. Without a cover, a clean monochrome placeholder is shown.

## Theme

Monochrome dual-theme via CSS variables in `app/globals.css` (`:root` / `[data-theme="dark"]`) mapped to Tailwind utilities with `@theme inline`. Theme is persisted in `localStorage` and applied pre-paint by an inline script in `app/layout.tsx` (no flash).

## Deploy

Deploy to Vercel (native Next.js 16). Set `NEXT_PUBLIC_SITE_URL`. `npm run build` must pass (it gates on content validation + type-check).
