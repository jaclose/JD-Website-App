import { GlowCard } from "@/components/common/glow-card";

// Three-card panel describing supporting systems, training, and collaboration.
/** Renders the build-page systems overview cards. */
export function SystemsPanel() {
  const items = [
    {
      title: "Systems",
      copy: "Study systems, writing systems, and knowledge practices that turn aspiration into repeatable form.",
    },
    {
      title: "Training branch",
      copy: "Physical stewardship remains secondary but meaningful: enough strength and recovery to support long-range work.",
    },
    {
      title: "Collaboration",
      copy: "Open to research, editorial, and carefully aligned creative collaboration.",
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((item, index) => (
        <GlowCard key={item.title} accent={index === 2 ? "gold" : "blue"} className="rounded-[28px] p-6">
          <p className="eyebrow">{item.title}</p>
          <p className="mt-5 text-sm leading-7 text-text-muted">{item.copy}</p>
        </GlowCard>
      ))}
    </div>
  );
}
