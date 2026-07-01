import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { GlowCard } from "@/components/common/glow-card";
import { ContactForm } from "@/components/forms/contact-form";

const contactCards = [
  {
    title: "Research collaboration",
    copy: "For thoughtful scholarship, study partnerships, or academically serious inquiries.",
  },
  {
    title: "Creative collaboration",
    copy: "For editorial, digital, or concept-driven work that benefits from careful craft.",
  },
  {
    title: "General message",
    copy: "For thoughtful outreach, responses to essays, and intentional conversation.",
  },
];

// Public contact route: collaboration categories and the contact form.
/** Renders the contact page. */
export default function ContactPage() {
  return (
    <PageShell>
      <SectionShell>
        <div className="glass-surface rounded-[38px] p-6 md:p-10">
          <SectionHeading
            eyebrow="Contact"
            title="For collaboration, research, creative work, or a thoughtful message"
            description="Simple, intentional outreach with enough structure to keep the tone careful."
          />
        </div>
      </SectionShell>
      <SectionShell className="pt-4">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
          <div className="grid gap-5">
            {contactCards.map((card, index) => (
              <GlowCard key={card.title} accent={index === 0 ? "gold" : "silver"} className="rounded-[30px] p-6">
                <p className="eyebrow">{card.title}</p>
                <p className="mt-4 text-sm leading-7 text-text-muted">{card.copy}</p>
              </GlowCard>
            ))}
          </div>
          <ContactForm />
        </div>
      </SectionShell>
    </PageShell>
  );
}
