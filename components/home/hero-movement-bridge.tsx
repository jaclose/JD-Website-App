import type { HomeMovement } from "@/data/types";

// Transitional strip below the hero that previews the next movement.
/** Renders the bridge linking the hero to the next home section. */
export function HeroMovementBridge({
  nextMovement,
}: {
  nextMovement?: HomeMovement;
}) {
  return (
    <div className="relative mt-6 w-full max-w-[42rem] border-t border-border-soft/22 pt-4 md:mt-8 md:pt-5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-mid/30 to-transparent" />
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[30rem] text-left">
          <p className="text-[0.6rem] uppercase tracking-[0.24em] text-text-faint">
            {nextMovement?.eyebrow ?? "Movement 2"} • Below
          </p>
          <h2 className="mt-1.5 font-display text-[1rem] leading-tight text-text-strong md:text-[1.08rem]">
            {nextMovement?.title ?? "Orientation / what this space is"}
          </h2>
          <p className="mt-2 text-[0.84rem] leading-6 text-text-muted">
            {nextMovement?.description ??
              "A calmer chapter that explains the site, its purpose, and the disciplines it is built around."}
          </p>
        </div>

        <a
          href={nextMovement?.href ?? "#identity"}
          className="inline-flex items-center gap-3 self-start rounded-full border border-border-mid/28 bg-[linear-gradient(180deg,rgba(14,26,41,0.66),rgba(7,14,24,0.5))] px-4 py-2 text-[0.66rem] uppercase tracking-[0.2em] text-text-strong transition duration-300 ease-[var(--ease-standard)] hover:border-brand-silver-blue/34 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-silver-blue/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-1"
        >
          <span>Continue below</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  );
}
