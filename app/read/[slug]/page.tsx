import Link from "next/link";
import { notFound } from "next/navigation";
import { essays, fieldNotes } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { ThemePills } from "@/components/read/theme-pills";
import { MetaRow } from "@/components/common/meta-row";
import { LinkButton } from "@/components/common/link-button";

// Dynamic read route rendering a single essay or field note by slug.
/** Props for the read entry page, carrying the route slug. */
type ReadEntryPageProps = {
  params: Promise<{ slug: string }>;
};

/** Resolves the slug to an essay or field note and renders it, or 404s. */
export default async function ReadEntryPage({ params }: ReadEntryPageProps) {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);
  const note = fieldNotes.find((item) => item.slug === slug);

  if (!essay && !note) {
    notFound();
  }

  if (essay) {
    return (
      <PageShell>
        <article className="reading-shell">
          <div className="glass-surface-featured rounded-[38px] p-6 md:p-10">
            <ThemePills tags={essay.themeTags} />
            <h1 className="page-title mt-6 text-balance text-text-strong">{essay.title}</h1>
            {essay.subtitle ? <p className="mt-5 text-[1.12rem] leading-8 text-text-body">{essay.subtitle}</p> : null}
            <MetaRow className="mt-6" items={[essay.author, essay.date, essay.readTime]} />
          </div>
          <div className="mt-8 space-y-8 rounded-[38px] border border-border-soft/80 bg-bg-1/40 p-6 shadow-glass md:p-10">
            {essay.body.map((paragraph, index) => (
              <div key={paragraph}>
                <p className="text-[1.05rem] leading-9 text-text-body">{paragraph}</p>
                {index === 1 ? (
                  <blockquote className="mt-8 rounded-[28px] border-l-2 border-accent-gold/60 bg-bg-2/46 px-6 py-5 font-display text-[1.7rem] leading-snug text-text-strong">
                    Disciplined becoming is not built through panic. It is built through return.
                  </blockquote>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mt-8 glass-surface rounded-[34px] p-6 md:p-8">
            <p className="eyebrow">Reflection prompt</p>
            <p className="mt-4 font-display text-[1.9rem] leading-tight text-text-strong">
              What would change if you chose orientation before urgency this week?
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <LinkButton href="/journal">Save this piece</LinkButton>
              <LinkButton href="/read" variant="secondary">
                Return to Read
              </LinkButton>
              {essay.pdfUrl ? (
                <a href={essay.pdfUrl} className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-brand-pale-blue">
                  Open PDF
                </a>
              ) : null}
            </div>
          </div>
        </article>
      </PageShell>
    );
  }

  if (!note) {
    notFound();
  }

  return (
    <PageShell>
      <article className="reading-shell">
        <div className="glass-surface-featured rounded-[38px] p-6 md:p-10">
          <ThemePills tags={note.themeTags} />
          <h1 className="page-title mt-6 text-balance text-text-strong">{note.title}</h1>
          <MetaRow className="mt-6" items={[note.date, "Field Note"]} />
        </div>
        <div className="mt-8 rounded-[38px] border border-border-soft/80 bg-bg-1/40 p-6 text-[1.05rem] leading-9 text-text-body shadow-glass md:p-10">
          {note.shortBody}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <LinkButton href="/read" variant="secondary">
            Return to Read
          </LinkButton>
          {note.pdfUrl ? (
            <a href={note.pdfUrl} className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-brand-pale-blue">
              Open PDF
            </a>
          ) : null}
        </div>
      </article>
    </PageShell>
  );
}
