import { pursuits } from "@/data";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { TagPill } from "@/components/common/tag-pill";
import { GlowCard } from "@/components/common/glow-card";
import { LinkButton } from "@/components/common/link-button";
import { SectionShell } from "@/components/layout/section-shell";

// Home section presenting the current pursuits as a card grid.
/** Renders the home-page current pursuits section. */
export function CurrentPursuits() {
  return (
    <SectionShell id="current-work">
      <SectionHeading
        eyebrow="Current pursuits"
        title="A living snapshot of what is active now"
        description="A restrained view of the work, study, and formation happening in the current season."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {pursuits.map((pursuit, index) => (
          <MotionReveal key={pursuit.id}>
            <GlowCard
              accent={index === 1 || index === 5 ? "gold" : index === 2 ? "silver" : "blue"}
              className={`rounded-[30px] p-6 ${index % 3 === 1 ? "xl:translate-y-4" : index % 3 === 2 ? "xl:-translate-y-2" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <TagPill accent={index === 1 || index === 5 ? "gold" : "blue"}>{pursuit.type}</TagPill>
                <span className="meta-text">{pursuit.status}</span>
              </div>
              <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-text-strong">
                {pursuit.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-text-muted">{pursuit.note}</p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="meta-text">{pursuit.updatedAt}</span>
                {pursuit.link ? (
                  <LinkButton href={pursuit.link} variant="tertiary" trailingIcon className="px-0">
                    See more
                  </LinkButton>
                ) : null}
              </div>
            </GlowCard>
          </MotionReveal>
        ))}
      </div>
    </SectionShell>
  );
}
