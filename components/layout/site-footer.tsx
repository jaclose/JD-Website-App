import Link from "next/link";
import { footerLinks, socialLinks } from "@/data/navigation";
import { siteMeta } from "@/data/site";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { DividerLine } from "@/components/common/divider-line";
import { Eyebrow } from "@/components/common/eyebrow";
import { GlassPanel } from "@/components/common/glass-panel";
import { NewsletterForm } from "@/components/forms/newsletter-form";

// Persistent footer with newsletter signup, navigation, and site coordinates.
/** Renders the global footer for every page. */
export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border-soft/70 pt-16">
      <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(74,121,202,0.08),rgba(74,121,202,0))]" />
      <div className="shell relative pb-16">
        <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          <GlassPanel tone="luxe" className="section-band overflow-hidden p-8 md:p-10">
            <BrandLockup />
            <h2 className="mt-8 font-display text-[2.7rem] leading-[0.96] text-text-strong md:text-[3.1rem]">
              Open to all. Built for those who return.
            </h2>
            <p className="mt-5 max-w-[56ch] text-[1.04rem] leading-8 text-text-body">
              DabbaghMed is becoming a fuller platform for writing, research, reflective tools,
              and disciplined living in public. The public archive comes first, but the
              architecture is already being prepared for deeper journeys.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-[24px] border border-border-soft/70 bg-bg-panel/52 p-4">
                <p className="meta-text">Location</p>
                <p className="mt-3 font-display text-[1.5rem] text-text-strong">{siteMeta.location}</p>
                <p className="mt-2 text-sm leading-7 text-text-muted">A calm, serious base for study and practice.</p>
              </div>
              <div className="rounded-[24px] border border-border-soft/70 bg-bg-panel/52 p-4">
                <p className="meta-text">Current mode</p>
                <p className="mt-3 font-display text-[1.5rem] text-text-strong">Writing and research</p>
                <p className="mt-2 text-sm leading-7 text-text-muted">Essays, field notes, and systems taking shape in public.</p>
              </div>
              <div className="rounded-[24px] border border-border-soft/70 bg-bg-panel/52 p-4">
                <p className="meta-text">Next layer</p>
                <p className="mt-3 font-display text-[1.5rem] text-text-strong">Journal and trails</p>
                <p className="mt-2 text-sm leading-7 text-text-muted">A future reflective app layer for saved paths and private return.</p>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="p-7 md:p-8">
            <Eyebrow>Return</Eyebrow>
            <h2 className="mt-4 font-display text-[2.2rem] leading-tight text-text-strong">
              Quiet dispatches for those who come back.
            </h2>
            <p className="mt-4 text-sm leading-7 text-text-muted">
              Occasional essays, field notes, and signals from what is currently taking shape. No
              noise. No feed pressure. Just meaningful updates.
            </p>
            <NewsletterForm className="mt-6" />
            <div className="mt-6 flex flex-wrap gap-3 text-[0.72rem] uppercase tracking-[0.18em] text-text-faint">
              <span>{siteMeta.author}</span>
              <span className="h-1 w-1 self-center rounded-full bg-accent-gold/60" />
              <span>{siteMeta.email}</span>
            </div>
          </GlassPanel>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <p className="eyebrow">Navigate</p>
            <div className="mt-4 grid gap-3">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-text-muted transition hover:text-text-strong"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Connect</p>
            <div className="mt-4 grid gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-text-muted transition hover:text-text-strong"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Coordinates</p>
            <p className="mt-4 text-sm leading-7 text-text-muted">{siteMeta.description}</p>
          </div>
        </div>

        <DividerLine className="mt-12" />
        <div className="mt-6 flex flex-col gap-3 text-sm text-text-faint md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Jafar Dabbagh</p>
          <p>{siteMeta.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
