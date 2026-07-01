import type { Project } from "@/data";
import { TagPill } from "@/components/common/tag-pill";
import { GlowCard } from "@/components/common/glow-card";

// Featured project card highlighting a flagship build.
/** Renders a project card with status and links. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <GlowCard accent="gold" className="h-full rounded-[30px] p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">{project.category}</p>
        <TagPill accent="gold">{project.status}</TagPill>
      </div>
      <h3 className="mt-5 font-display text-[1.9rem] leading-tight text-text-strong">{project.title}</h3>
      <p className="mt-4 text-sm leading-7 text-text-muted">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.links.map((link) => (
          <a key={link.label} href={link.href} className="text-[0.78rem] uppercase tracking-[0.2em] text-brand-pale-blue transition hover:text-text-strong">
            {link.label}
          </a>
        ))}
      </div>
    </GlowCard>
  );
}
