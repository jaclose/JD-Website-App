import { reflectionPrompts } from "@/data";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { GlowCard } from "@/components/common/glow-card";
import { LinkButton } from "@/components/common/link-button";
import { SectionShell } from "@/components/layout/section-shell";

// Home section inviting readers to start a journal reflection trail.
/** Renders the journal invitation section with reflection prompts. */
export function JournalInvitation() {
  return (
    <SectionShell id="journal-return">
      <div className="relative overflow-hidden rounded-[38px] border border-border-strong/60 bg-[radial-gradient(circle_at_14%_10%,rgba(224,200,147,0.14),transparent_28%),linear-gradient(180deg,rgba(24,37,52,0.84),rgba(9,17,29,0.78))] p-6 shadow-featured md:p-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
          <MotionReveal>
            <SectionHeading
              eyebrow="Journal invitation"
              title="Patch your story together"
              description="Save what stays with you. Return to the lines that meet you where you are. Build a trail of reflections, questions, and insights over time."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <LinkButton href="/journal" trailingIcon>
                Start a reflection trail
              </LinkButton>
              <LinkButton href="/journal" variant="secondary">
                Get journal prompts
              </LinkButton>
            </div>
          </MotionReveal>
          <div className="grid gap-4 md:grid-cols-2">
            {reflectionPrompts.map((prompt, index) => (
              <MotionReveal key={prompt}>
                <GlowCard accent={index % 2 === 0 ? "gold" : "silver"} className="h-full rounded-[24px] p-5">
                  <p className="eyebrow">Prompt</p>
                  <p className="mt-4 font-display text-[1.4rem] leading-snug text-text-strong">
                    {prompt}
                  </p>
                </GlowCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
