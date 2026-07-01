import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";

// Intro hero for the explore route framing the idea map.
/** Renders the explore-page hero heading. */
export function ExploreHero() {
  return (
    <SectionShell>
      <div className="glass-surface rounded-[38px] p-6 md:p-10">
        <SectionHeading
          eyebrow="Explore"
          title="Move through living ideas and unfinished questions"
          description="A map of themes that continue to branch: some are roots, some are saplings, some are still waiting for their season."
        />
      </div>
    </SectionShell>
  );
}
