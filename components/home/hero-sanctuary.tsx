"use client";

import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";

// High-impact landing hero with the primary first-click actions.
/** Renders the homepage sanctuary hero. */
export function HeroSanctuary() {
  return (
    <SectionShell wide className="pt-6 md:pt-12">
      <div className="relative flex min-h-[72vh] items-center justify-center overflow-hidden rounded-[40px] border border-border-mid/40 bg-[radial-gradient(circle_at_70%_18%,rgba(62,116,197,0.18),transparent_38%),radial-gradient(circle_at_28%_74%,rgba(200,169,107,0.10),transparent_42%),linear-gradient(160deg,rgba(16,32,51,0.96),rgba(9,17,29,0.96))] shadow-[0_32px_120px_rgba(0,0,0,0.32)]">
        {/* Atmospheric top hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-silver-blue/40 to-transparent"
        />

        {/* Content */}
        <div className="relative w-full px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-brand-silver-blue">DabbaghMed</p>

            <h1 className="mt-6 text-balance font-display text-[clamp(2.25rem,7vw,5rem)] leading-[1.03] tracking-[-0.02em] text-text-strong">
              A Sanctuary for Thought,{" "}
              <span className="bg-gradient-to-r from-brand-silver-blue via-accent-gold to-brand-royal bg-clip-text text-transparent">
                Medicine
              </span>
              , and Disciplined Becoming
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-8 text-text-body">
              Essays on faith and formation. Research on the integration of spiritual
              practice and clinical excellence. A space for readers and practitioners
              who return often.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/begin"
                className="inline-flex items-center justify-center rounded-full border border-accent-gold/60 bg-accent-gold/12 px-6 py-3 text-sm font-medium text-text-strong transition duration-300 hover:-translate-y-1 hover:border-accent-gold/80 hover:bg-accent-gold/18 hover:shadow-[0_16px_48px_rgba(200,169,107,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-silver-blue/70"
              >
                Begin Reading
              </Link>
              <Link
                href="/read"
                className="inline-flex items-center justify-center rounded-full border border-border-mid bg-bg-2/50 px-6 py-3 text-sm font-medium text-text-body transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:bg-bg-panel-strong/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-silver-blue/70"
              >
                Essays & Dispatches
              </Link>
            </div>

            {/* Info Cards */}
            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href="/read"
                className="rounded-2xl border border-border-soft/60 bg-bg-2/40 p-5 text-left backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-border-mid hover:bg-bg-2/60"
              >
                <p className="eyebrow text-accent-gold">Latest</p>
                <p className="mt-2 text-sm text-text-body">
                  Essays on medicine, faith, and formation
                </p>
              </Link>
              <Link
                href="/explore"
                className="rounded-2xl border border-border-soft/60 bg-bg-2/40 p-5 text-left backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-border-mid hover:bg-bg-2/60"
              >
                <p className="eyebrow text-brand-silver-blue">Explore</p>
                <p className="mt-2 text-sm text-text-body">
                  Navigate the living idea map and tree
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
