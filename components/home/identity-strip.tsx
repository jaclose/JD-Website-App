import { BookOpen, FlaskConical, Orbit, PenSquare } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { GlowCard } from "@/components/common/glow-card";
import { SectionShell } from "@/components/layout/section-shell";

const pillars = [
  {
    title: "Writer",
    description: "Reflective essays and field notes on faith, medicine, discipline, and becoming.",
    icon: PenSquare,
    accent: "gold" as const,
  },
  {
    title: "Researcher",
    description: "Curious, rigorous, and building toward meaningful scholarly work.",
    icon: FlaskConical,
    accent: "blue" as const,
  },
  {
    title: "Builder",
    description: "Developing systems, projects, and future ventures with deliberate craft.",
    icon: Orbit,
    accent: "silver" as const,
  },
  {
    title: "Student of Life",
    description: "Learning in public with reverence, structure, ambition, and restraint.",
    icon: BookOpen,
    accent: "blue" as const,
  },
];

// Home strip of four identity pillars: writer, researcher, builder, student.
/** Renders the identity pillars strip. */
export function IdentityStrip() {
  return (
    <SectionShell id="identity" className="relative z-20 -mt-12 pt-0 md:-mt-20">
      <div className="grid gap-5 lg:grid-cols-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <MotionReveal key={pillar.title}>
              <GlowCard accent={pillar.accent} className="h-full rounded-[30px] p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border-mid/80 bg-bg-2/56 text-brand-pale-blue">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-[1.55rem] text-text-strong">{pillar.title}</h2>
                <p className="mt-3 text-sm leading-7 text-text-muted">{pillar.description}</p>
              </GlowCard>
            </MotionReveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
