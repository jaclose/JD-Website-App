import { reflectionPrompts } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { GlowCard } from "@/components/common/glow-card";
import { LinkButton } from "@/components/common/link-button";

// Public journal route: reflection prompts and a saved-trail preview.
/** Renders the journal page. */
export default function JournalPage() {
  return (
    <PageShell>
      <SectionShell>
        <div className="glass-surface-featured rounded-[38px] p-6 md:p-10">
          <SectionHeading
            eyebrow="Journal"
            title="A place to gather what stays with you"
            description="A first version of reflection trails: prompts, saved fragments, and a future library for meaningful return."
          />
        </div>
      </SectionShell>
      <SectionShell className="pt-4">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {reflectionPrompts.map((prompt, index) => (
            <GlowCard key={prompt} accent={index % 2 === 0 ? "gold" : "silver"} className="rounded-[28px] p-6">
              <p className="eyebrow">Reflection prompt</p>
              <h2 className="mt-4 font-display text-[1.55rem] leading-snug text-text-strong">{prompt}</h2>
            </GlowCard>
          ))}
        </div>
      </SectionShell>
      <SectionShell>
        <div className="grid gap-5 lg:grid-cols-2">
          <GlowCard accent="silver" className="rounded-[32px] p-6 md:p-8">
            <p className="eyebrow">Saved trail preview</p>
            <div className="mt-5 grid gap-4">
              <div className="rounded-[24px] border border-border-soft/80 bg-bg-2/46 p-5 text-sm leading-7 text-text-muted">
                “What threshold have you crossed without yet becoming who it asks you to be?”
              </div>
              <div className="rounded-[24px] border border-border-soft/80 bg-bg-2/46 p-5 text-sm leading-7 text-text-muted">
                Saved with a note on maintenance, discipline, and how to remain gentle under
                pressure.
              </div>
            </div>
          </GlowCard>
          <GlowCard accent="gold" className="rounded-[32px] p-6 md:p-8">
            <p className="eyebrow">Why it matters</p>
            <p className="mt-5 text-[1rem] leading-8 text-text-body">
              Returning to an idea over time changes it. The future journal feature is about making
              that return visible, gentle, and useful.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <LinkButton href="/contact">Get prompts</LinkButton>
              <LinkButton href="/contact" variant="secondary">
                Join waitlist
              </LinkButton>
            </div>
          </GlowCard>
        </div>
      </SectionShell>
    </PageShell>
  );
}
