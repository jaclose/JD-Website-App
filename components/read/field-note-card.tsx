import type { FieldNote } from "@/data";
import { LinkButton } from "@/components/common/link-button";
import { ThemePills } from "@/components/read/theme-pills";
import { GlowCard } from "@/components/common/glow-card";

// Compact card for a single field note in the read archive.
/** Renders a field note summary card. */
export function FieldNoteCard({ note }: { note: FieldNote }) {
  return (
    <GlowCard accent="silver" className="h-full rounded-[28px] p-5">
      <p className="eyebrow">Field note</p>
      <h3 className="mt-4 font-display text-[1.4rem] leading-tight text-text-strong">{note.title}</h3>
      <p className="mt-3 text-sm leading-7 text-text-muted">{note.shortBody}</p>
      <div className="mt-5">
        <ThemePills tags={note.themeTags} />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <span className="meta-text">{note.date}</span>
        <LinkButton href={`/read/${note.slug}`} variant="tertiary" trailingIcon className="px-0">
          Open note
        </LinkButton>
      </div>
    </GlowCard>
  );
}
