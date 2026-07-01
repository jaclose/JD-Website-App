# JD Website App

Next.js App Router site for the DabbaghMed brand: long-form writing, field notes, research, audio, and reflective navigation built as a calm editorial experience.

## Project Purpose

- Present essays, field notes, research, and audio in a coherent personal platform.
- Keep the visual language intentional and symbolic without making the codebase hard to extend.
- Separate content, layout, and shared design systems so new sections can be added cleanly.

## Folder Structure

- `app/`
  Next.js routes, layout files, and route-level page composition.
- `components/`
  Reusable UI grouped by domain: `home`, `read`, `explore`, `build`, `layout`, `forms`, `brand`, `common`, and `spatial`.
- `data/`
  Site content and configuration such as navigation, site metadata, essays, field notes, projects, pursuits, themes, and home-scene content.
- `hooks/`
  Small interaction and motion hooks.
- `lib/`
  Shared helpers and design-system utilities for class names, motion, gradients, spatial math, and brand assets.
- `public/`
  Static assets served directly by Next.js.
- `jd website files/`
  Working source assets, PDFs, screenshots, and content references used during design and publishing.

## Key Routes And Pages

- `/`
  Landing page that assembles the sanctuary hero and the main discovery sections.
- `/begin`
  Guided orientation page for first-time visitors.
- `/read`
  Essays, featured writing, field notes, and theme filters.
- `/read/[slug]`
  Individual reading pages for specific essays.
- `/explore`
  Idea tree and related concept trails.
- `/build`
  Projects, research, and current pursuits.
- `/about`
  Author and site framing.
- `/journal`
  Reflection-oriented destination.
- `/audio`
  Audio content and listening entry points.
- `/contact`
  Contact and newsletter sign-up.

## Major Components

- `app/layout.tsx`
  Global shell, fonts, metadata, header, and footer.
- `app/template.tsx`
  Shared page transition wrapper for route changes.
- `components/layout/site-header.tsx`
  Primary navigation and mobile entry point.
- `components/layout/page-shell.tsx`
  Standard page wrapper used by most interior routes.
- `components/home/hero-sanctuary.tsx`
  Landing page hero and first call-to-action layer.
- `components/read/read-hero.tsx`
  Intro block for the reading section.
- `components/read/filter-bar.tsx`
  Read route filters and theme tag display.
- `components/explore/idea-tree-canvas.tsx`
  Interactive idea-map canvas and active node panel.
- `components/build/build-hero.tsx`
  Opening section for research and project pages.
- `data/site.ts`
  Global site identity values.
- `data/navigation.ts`
  Header, utility, footer, and outbound navigation definitions.
- `data/home.ts`
  Hero copy, orbit paths, orbit nodes, and movement roadmap for the landing page.

## Important Scripts

- `npm run dev`
  Start the local development server.
- `npm run build`
  Build the production app.
- `npm run start`
  Run the production build locally.
- `npm run typecheck`
  Generate Next.js types and run TypeScript checks.

## Setup And Run

1. Install dependencies with `npm install`.
2. Start local development with `npm run dev`.
3. Open `http://localhost:3000`.
4. Run `npm run typecheck` before wrapping up structural changes.
5. Use `npm run build` when you want a production-style sanity check.

## Where New Features Should Be Added

- Add new pages and route composition in `app/`.
- Add route-specific UI in the matching `components/<feature>/` folder.
- Add shared UI primitives to `components/common/` or `components/layout/`.
- Add static or editorial content to `data/` when the page can be driven by structured content.
- Add reusable helpers to `lib/` and interaction logic to `hooks/`.
- Place new long-term public assets in `public/`; keep working references in `jd website files/` only when they are not yet production-ready.

## Unused And Work-In-Progress Modules

These files currently compile and are documented, but are not reachable from any
route (verified by transitive import analysis from the `app/` entry points). They
are kept intentionally; treat them as a menu of parts, not as dead weight to delete
blindly. The live landing hero is `components/home/hero-sanctuary.tsx`.

- Superseded duplicates and orphaned helpers:
  - `components/explore/idea-node-panel.tsx` (superseded by `idea-detail-panel.tsx`)
  - `components/read/theme-filter-bar.tsx` (superseded by `components/read/filter-bar.tsx`)
  - `components/read/reading-progress.tsx`
  - `components/home/hero-movement-bridge.tsx`
  - `lib/gradients.ts`, `lib/tokens.ts`
- Unwired "orbit hero" system (an alternate, animated landing hero — wire
  `hero-orbit-scene.tsx` into `app/page.tsx` to adopt it):
  - `components/home/atomic-orbit-layer.tsx`, `components/home/hero-orbit-scene.tsx`,
    `components/home/hero-orbit-node.tsx`, `components/home/orbit-node-info-panel.tsx`,
    `components/home/crescent-moon-anchor.tsx`
  - `hooks/use-orbit-idle-motion.ts`, `lib/hero-orbit.ts`
- Unwired "spatial parallax" system (layered pointer-parallax scene primitives):
  - `components/spatial/*`
  - `hooks/use-parallax-field.ts`, `hooks/use-reduced-motion-safe.ts`

Note: `lib/spatial.ts` and `lib/motion.ts` are NOT unused — they are consumed by
the live explore idea-tree and the shared `MotionReveal` component respectively.

## VS Code Navigation Notes

- Outline works best when route files and major components have clear export names and short header comments.
- Timeline is still limited in this workspace because a `.git` repository has not been initialized at the root yet.
- Until Git history exists, use `CHANGELOG.md` as the manual project timeline.
