import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { TagPill } from "@/components/common/tag-pill";

// Introductory banner for the reading archive.
/** Renders the hero section for the read route. */
export function ReadHero() {
  return (
    <SectionShell>
      <div className="glass-surface rounded-[38px] p-6 md:p-10">
        <SectionHeading
          eyebrow="Read"
          title="Writing that rewards return"
          description="Essays, field notes, and spoken reflections shaped by faith, medicine, discipline, and becoming."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          <TagPill accent="gold">Essays</TagPill>
          <TagPill accent="blue">Field Notes</TagPill>
          <TagPill accent="silver">Audio</TagPill>
          <TagPill accent="blue">Themes</TagPill>
        </div>
      </div>
    </SectionShell>
  );
}
