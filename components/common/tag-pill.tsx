import { cn } from "@/lib/cn";

type TagPillProps = {
  children: React.ReactNode;
  accent?: "neutral" | "blue" | "gold" | "silver";
  className?: string;
};

const accentStyles = {
  neutral: "border-border-soft/80 bg-bg-panel/56 text-text-muted",
  blue: "border-brand-silver-blue/25 bg-brand-silver-blue/10 text-brand-pale-blue",
  gold: "border-accent-gold/25 bg-accent-gold/10 text-accent-gold-soft",
  silver: "border-accent-silver/25 bg-accent-silver/10 text-accent-silver-bright",
};

// Small rounded pill used for tags and theme labels.
/** Renders a tag pill in the given accent. */
export function TagPill({ children, accent = "neutral", className }: TagPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[0.72rem] uppercase tracking-[0.2em] backdrop-blur-md",
        accentStyles[accent],
        className,
      )}
    >
      {children}
    </span>
  );
}
