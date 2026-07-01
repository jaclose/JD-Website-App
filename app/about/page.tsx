import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { GlowCard } from "@/components/common/glow-card";
import { PortraitMedallion } from "@/components/brand/portrait-medallion";

const roles = ["Medical student", "Writer", "Researcher", "Builder", "Student of life"];

// Public about route: narrative, convictions, and roles.
/** Renders the about page. */
export default function AboutPage() {
  return (
    <PageShell>
      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <GlowCard accent="gold" className="rounded-[38px] p-6 md:p-10">
            <SectionHeading
              eyebrow="About"
              title="A personal space with measured depth"
              description="A concise narrative, the convictions behind the work, and the reason this site exists."
            />
            <div className="mt-8 space-y-6 text-[1rem] leading-8 text-text-body">
              <p>
                Jafar Dabbagh is building a body of work at the intersection of faith, medicine,
                disciplined formation, and thoughtful making.
              </p>
              <p>
                This site exists as a living archive for essays, field notes, research threads, and
                projects that deserve time, structure, and return.
              </p>
              <p>
                The aim is not self-display. It is careful orientation, honest public thinking, and
                a space where reflection can lead to concrete work.
              </p>
            </div>
          </GlowCard>
          <GlowCard accent="silver" className="flex flex-col items-center rounded-[38px] p-8 text-center">
            <PortraitMedallion />
            <p className="mt-6 font-display text-[1.6rem] text-text-strong">Jafar Dabbagh</p>
            <p className="mt-2 text-sm uppercase tracking-[0.22em] text-text-faint">DabbaghMed</p>
            <blockquote className="mt-8 font-display text-[1.5rem] leading-tight text-text-strong">
              “Medicine is the craft I train in, but meaning is the curriculum I return to.”
            </blockquote>
          </GlowCard>
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "What I care about",
              copy: "Faithful ambition, meaningful scholarship, disciplined becoming, and careful making.",
            },
            {
              title: "Current season",
              copy: "Deepening medical study while shaping a public writing and research practice.",
            },
            {
              title: "Why this site exists",
              copy: "To create a place worth returning to, where writing remains the clearest proof of thought.",
            },
          ].map((item, index) => (
            <GlowCard key={item.title} accent={index === 2 ? "gold" : "blue"} className="rounded-[30px] p-6">
              <p className="eyebrow">{item.title}</p>
              <p className="mt-5 text-sm leading-7 text-text-muted">{item.copy}</p>
            </GlowCard>
          ))}
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-4 md:grid-cols-5">
          {roles.map((role, index) => (
            <GlowCard key={role} accent={index === 0 ? "gold" : "silver"} className="rounded-[24px] p-4 text-center">
              <p className="text-sm tracking-[0.08em] text-text-body">{role}</p>
            </GlowCard>
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
