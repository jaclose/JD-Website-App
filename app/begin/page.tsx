import Link from "next/link";
import { essays } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { GlowCard } from "@/components/common/glow-card";
import { LinkButton } from "@/components/common/link-button";

const beginVisitorPaths = [
  {
    title: "If you want to read deeply",
    copy: "Start with the flagship essays, then move into field notes and spoken reflections.",
    href: "/read",
  },
  {
    title: "If you are interested in research",
    copy: "Begin with published work, then move through the questions and active threads behind it.",
    href: "/build",
  },
  {
    title: "If you are exploring discipline and growth",
    copy: "Start with the writing on tests, private discipline, arrival, and becoming.",
    href: "/read",
  },
  {
    title: "If you are simply curious",
    copy: "Use the idea tree to wander slowly and see what is taking root.",
    href: "/explore",
  },
];

// First-stop orientation route for new visitors.
/** Renders guided entry paths into the site. */
export default function BeginPage() {
  return (
    <PageShell>
      <SectionShell>
        <div className="glass-surface rounded-[38px] p-6 md:p-10">
          <SectionHeading
            eyebrow="Begin"
            title="The clearest path into this space"
            description="Start here if you want the most grounded route through the site: what it is for, where to begin, and how to return."
          />
        </div>
      </SectionShell>
      <SectionShell className="pt-4">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <GlowCard accent="gold" className="rounded-[32px] p-6 md:p-8">
            <p className="eyebrow">What this site is for</p>
            <p className="mt-5 text-[1.03rem] leading-8 text-text-body">
              This site is a crafted place for writing, reflection, research, and work in public.
              It is designed to orient, not overwhelm.
            </p>
          </GlowCard>
          <div className="grid gap-5 md:grid-cols-2">
            {essays.map((essay) => (
              <GlowCard key={essay.id} accent="silver" className="rounded-[30px] p-6">
                <p className="eyebrow">Starting piece</p>
                <h2 className="mt-4 font-display text-[1.7rem] leading-tight text-text-strong">
                  {essay.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-text-muted">{essay.excerpt}</p>
                <LinkButton href={`/read/${essay.slug}`} variant="tertiary" trailingIcon className="mt-6 px-0">
                  Read this first
                </LinkButton>
              </GlowCard>
            ))}
          </div>
        </div>
      </SectionShell>
      <SectionShell>
        <SectionHeading
          eyebrow="Visitor paths"
          title="Best paths by visitor type"
          description="Guided entry points for different forms of curiosity."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {beginVisitorPaths.map((path, index) => (
            <GlowCard key={path.title} accent={index === 0 ? "gold" : "blue"} className="rounded-[30px] p-6">
              <h2 className="font-display text-[1.8rem] leading-tight text-text-strong">{path.title}</h2>
              <p className="mt-4 text-sm leading-7 text-text-muted">{path.copy}</p>
              <LinkButton href={path.href} variant="tertiary" trailingIcon className="mt-6 px-0">
                Follow this path
              </LinkButton>
            </GlowCard>
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
