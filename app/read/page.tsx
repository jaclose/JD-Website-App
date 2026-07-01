import { essays, fieldNotes } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { ReadHero } from "@/components/read/read-hero";
import { ReadContentFilterBar } from "@/components/read/filter-bar";
import { EssayFeatureCard } from "@/components/read/essay-feature-card";
import { EssayCard } from "@/components/read/essay-card";
import { FieldNoteCard } from "@/components/read/field-note-card";
import { SectionHeading } from "@/components/common/section-heading";

const featuredEssay = essays.find((essay) => essay.featured) ?? essays[0];
const remainingEssays = essays.filter((essay) => essay.id !== featuredEssay.id);

// Editorial hub for essays, field notes, and reading filters.
/** Renders the main reading archive and featured writing. */
export default function ReadPage() {
  return (
    <PageShell>
      <ReadHero />
      <SectionShell className="pt-4">
        <ReadContentFilterBar />
      </SectionShell>
      <SectionShell className="pt-4">
        <EssayFeatureCard essay={featuredEssay} />
      </SectionShell>
      <SectionShell className="pt-4">
        <div className="grid gap-5 lg:grid-cols-2">
          {remainingEssays.map((essay) => (
            <EssayCard key={essay.id} essay={essay} />
          ))}
        </div>
      </SectionShell>
      <SectionShell id="field-notes">
        <SectionHeading
          eyebrow="Field notes"
          title="Dispatches from study, faith, and the battle to stay present"
          description="Lighter entries, sharper edges, and more frequent fragments that still carry durable thought."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {fieldNotes.map((note) => (
            <FieldNoteCard key={note.id} note={note} />
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
