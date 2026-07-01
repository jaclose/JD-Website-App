import { BookOpenText, Compass, Hammer, Sparkles } from "lucide-react";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TagPill } from "@/components/common/tag-pill";
import { LinkButton } from "@/components/common/link-button";
import { GlowCard } from "@/components/common/glow-card";
import { SectionShell } from "@/components/layout/section-shell";

const doors = [
  {
    title: "Read",
    description:
      "Essays, field notes, and reflections shaped by faith, study, and disciplined becoming.",
    links: ["Essays", "Field Notes", "Themes", "Audio"],
    href: "/read",
    cta: "Open reading room",
    icon: BookOpenText,
    motif: "bg-[radial-gradient(circle_at_24%_12%,rgba(246,241,232,0.12),transparent_28%),linear-gradient(180deg,rgba(217,226,236,0.06),transparent)]",
  },
  {
    title: "Explore",
    description:
      "Move through living ideas, unfinished questions, and mapped relationships in a more spatial way.",
    links: ["Idea Tree", "Themes Map", "Story Trails"],
    href: "/explore",
    cta: "Enter the tree",
    icon: Compass,
    motif: "bg-[radial-gradient(circle_at_76%_18%,rgba(127,168,217,0.16),transparent_26%),linear-gradient(135deg,rgba(62,116,197,0.08),transparent)]",
  },
  {
    title: "Build",
    description:
      "Research, projects, systems, and current work taking shape behind the scenes.",
    links: ["Research", "Projects", "Current Pursuits"],
    href: "/build",
    cta: "See what is growing",
    icon: Hammer,
    motif: "bg-[radial-gradient(circle_at_74%_70%,rgba(127,168,217,0.1),transparent_24%),linear-gradient(180deg,rgba(198,216,239,0.04),transparent)]",
  },
  {
    title: "Begin",
    description:
      "A guided entry for first-time visitors who want the clearest path into this world.",
    links: ["Start Here", "Best Essays", "About"],
    href: "/begin",
    cta: "Begin here",
    icon: Sparkles,
    motif: "bg-[radial-gradient(circle_at_50%_20%,rgba(224,200,147,0.14),transparent_28%),linear-gradient(180deg,rgba(246,241,232,0.03),transparent)]",
  },
];

// Home section with four entry-point cards into the main site areas.
/** Renders the four-doors navigation grid. */
export function FourDoorsGrid() {
  return (
    <SectionShell>
      <SectionHeading
        eyebrow="Four doors"
        title="Clear paths into a larger world"
        description="Each entrance leads into a different mode of return: reading, wandering, building, or beginning."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {doors.map((door, index) => {
          const Icon = door.icon;
          return (
            <MotionReveal key={door.title}>
              <GlowCard accent={index === 0 || index === 3 ? "gold" : "blue"} className="group relative h-full overflow-hidden rounded-[34px] p-7">
                <div className={`absolute inset-0 opacity-80 transition duration-500 group-hover:opacity-100 ${door.motif}`} />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border-mid/70 bg-bg-2/58 text-text-strong">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-[2rem] leading-tight text-text-strong">{door.title}</h3>
                    <p className="mt-4 max-w-[34ch] text-sm leading-7 text-text-muted">{door.description}</p>
                  </div>
                  <div className="mt-8">
                    <div className="flex flex-wrap gap-2">
                      {door.links.map((link) => (
                        <TagPill key={link} accent={door.title === "Read" || door.title === "Begin" ? "gold" : "blue"}>
                          {link}
                        </TagPill>
                      ))}
                    </div>
                    <LinkButton href={door.href} variant="tertiary" trailingIcon className="mt-8 px-0">
                      {door.cta}
                    </LinkButton>
                  </div>
                </div>
              </GlowCard>
            </MotionReveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
