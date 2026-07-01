import { SectionHeading } from "@/components/common/section-heading";
import { SectionShell } from "@/components/layout/section-shell";
import { NewsletterForm } from "@/components/forms/newsletter-form";

// Closing home section inviting readers to subscribe and return.
/** Renders the home-page return/newsletter section. */
export function ReturnLoop() {
  return (
    <SectionShell id="newsletter">
      <div className="glass-surface rounded-[38px] px-6 py-8 md:px-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <SectionHeading
            eyebrow="Return"
            title="For those who want to come back"
            description="Occasional dispatches with essays, field notes, and what is currently taking shape."
          />
          <NewsletterForm />
        </div>
      </div>
    </SectionShell>
  );
}
