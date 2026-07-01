# CHANGELOG

Manual project timeline for this workspace until Git history is available.

## How To Use This File

1. Read the latest entry before starting new work.
2. Add a new dated heading for each meaningful session.
3. Fill in the sections even if some of them are `None`.
4. Keep entries short, concrete, and honest about what still needs improvement.

## Entry Template

## YYYY-MM-DD HH:MM TZ

### Added

- None

### Changed

- None

### Fixed

- None

### Removed

- None

### Notes

- What improved.
- What still needs attention next.

## 2026-04-10 16:31 AST

### Added

- None

### Changed

- Audited the workspace structure to establish a real baseline for future changes.

### Fixed

- Corrected the assumption that project docs and Git-backed history already existed in this workspace.

### Removed

- None

### Notes

- The app root contains the active Next.js project, but it did not include a `README.md`, a `CHANGELOG.md`, or a `.git` repository.
- VS Code Timeline will remain limited until Git history exists at the workspace root.

## 2026-04-10 16:37 AST

### Added

- Root `README.md` with a maintainable project outline, setup steps, key routes, major components, and extension guidance.
- A reusable changelog template with `Added`, `Changed`, `Fixed`, and `Removed` sections.

### Changed

- Reframed the changelog as a manual timeline designed for this non-Git workspace.

### Fixed

- Filled the documentation gap that made orientation and session-to-session continuity harder inside VS Code.

### Removed

- Replaced the earlier free-form changelog structure with a more reusable release-entry format.

### Notes

- These docs improve navigation and onboarding, but the built-in VS Code Timeline is still constrained because Git history has not been initialized.
- Future entries should log route changes, content edits, asset fixes, and notable UI regressions as they happen.

## 2026-04-10 16:39 AST

### Added

- Brief file-header comments in the main app shell, route entry files, shared layout components, and core content modules.
- Short export-level doc comments for the most important layout, route, and data symbols.

### Changed

- Renamed generic symbols to more descriptive ones where that helps the VS Code Outline panel:
  `Template` to `RouteTransitionTemplate`, `FilterBar` to `ReadContentFilterBar`,
  `visitorPaths` to `beginVisitorPaths`, and `FilterValue` to `IdeaTreeFilterValue`.

### Fixed

- Improved at-a-glance clarity in the most important files without changing runtime behavior.
- Verified the refactor still type-checks with `npm run typecheck`.

### Removed

- None

### Notes

- The Outline panel should now be easier to scan because key files open with a clear one-line role description and less generic symbol names.
- Timeline remains documentation-backed only until Git history exists in this workspace.

## 2026-07-01 12:00 AST

### Added

- Extended the documentation pass to the rest of the codebase: file-header comments and export-level doc comments across every remaining module in `lib/`, `hooks/`, `data/`, all `components/` subfolders (`brand`, `build`, `common`, `explore`, `forms`, `home`, `read`, `spatial`, plus `layout/mobile-menu`), and the remaining `app/` routes (`about`, `audio`, `contact`, `journal`, `read/[slug]`).
- JSDoc on all shared domain types in `data/types.ts` so hovers explain each content model.

### Changed

- Every source `.ts`/`.tsx` file now opens (near its first export) with a one-line role description, matching the convention established in the earlier pass on the core files.

### Fixed

- Confirmed the full pass still type-checks with `npm run typecheck`.

### Removed

- None

### Notes

- The Outline and hover experience is now consistent across the whole project, not just the entry files; no runtime behavior changed.
- No new symbol renames were needed this round — the generic-name cleanups from the prior session already covered the ambiguous cases.
- Still documentation-backed only: initialize Git for a real VS Code Timeline when ready.

## 2026-07-01 15:00 AST

### Added

- Documented every unused/work-in-progress module in `README.md` (superseded duplicates, the unwired "orbit hero" system, and the unwired "spatial parallax" system), verified by transitive import analysis from the `app/` entry points.
- `outputFileTracingRoot` in `next.config.ts` so Next.js stops inferring an unrelated parent-directory lockfile as the workspace root.

### Changed

- Rewrote `components/home/hero-sanctuary.tsx` to use this project's real Tailwind tokens. It previously referenced non-existent classes (`navy-1/2/3`, `text-eyebrow`, `text-body-lg`, `tracking-meta`), so the gradient background, info-card surfaces, and eyebrow styling silently did nothing.
- Centered the hero content vertically (`min-h-[72vh]` with `flex items-center justify-center`) to remove the large empty gap under the hero.
- Made `components/brand/wordmark.tsx` render display-font text instead of the wordmark PNG. The PNG bakes in the same avatar as `BrandMark`, which made the header and footer lockups show the icon twice.

### Fixed

- Header/footer brand mark no longer duplicates.
- Hero eyebrow typo `D ABBAGH M ED` corrected to `DabbaghMed`.
- Production build is now warning-free (lockfile-root warning gone); `npm run build` and `npm run typecheck` both pass.

### Removed

- None (chose to keep all unused modules and document them instead of deleting).

### Notes

- Visual review method: launched the dev server and screenshotted all 10 routes at desktop and mobile via headless Chrome + the DevTools Protocol. The initial "mobile horizontal overflow" was a screenshot artifact (capture without device emulation); measured `scrollWidth === viewport`, so there is no real overflow.
- All routes return 200 (and 404 for unknown `read/[slug]`); every reveal-on-scroll home section renders.
- First Git commit in this workspace was made this session as a baseline, so future changes and any later cleanup are reversible.
