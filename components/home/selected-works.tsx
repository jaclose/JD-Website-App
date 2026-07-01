import { projects } from "@/data";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TagPill } from "@/components/common/tag-pill";
import { GlowCard } from "@/components/common/glow-card";
import { SectionShell } from "@/components/layout/section-shell";

// Home section showcasing a few selected projects as proof of work.
/** Renders the home-page selected works grid. */
export function SelectedWorks() {
  return (
    <SectionShell>
      <SectionHeading
        eyebrow="Selected work"
        title="Research, essays, and work in public"
        description="Enough proof to establish trust without flattening the site into a resume."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {projects.slice(0, 3).map((project, index) => (
          <MotionReveal key={project.id}>
            <GlowCard accent={index === 0 ? "gold" : "blue"} className="h-full rounded-[32px] p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">{project.category}</p>
                <TagPill accent={index === 0 ? "gold" : "silver"}>{project.status}</TagPill>
              </div>
              <h3 className="mt-5 font-display text-[1.75rem] leading-tight text-text-strong">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-text-muted">{project.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a key={link.label} href={link.href} className="text-[0.78rem] uppercase tracking-[0.2em] text-brand-pale-blue transition hover:text-text-strong">
                    {link.label}
                  </a>
                ))}
              </div>
            </GlowCard>
          </MotionReveal>
        ))}
      </div>
    </SectionShell>
  );
}
