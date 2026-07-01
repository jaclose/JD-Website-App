import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";

// Intro hero for the build route framing the current work.
/** Renders the build-page hero heading. */
export function BuildHero() {
  return (
    <SectionShell>
      <div className="glass-surface rounded-[38px] p-6 md:p-10">
        <SectionHeading
          eyebrow="Build"
          title="Work taking shape through study, discipline, research, and iteration"
          description="This is where reflection becomes output: current pursuits, active projects, published papers, and the systems that support the work."
        />
      </div>
    </SectionShell>
  );
}
