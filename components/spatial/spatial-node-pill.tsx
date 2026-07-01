import Link from "next/link";
import { cn } from "@/lib/cn";

// Pill-shaped node marker for spatial scenes, rendered as a link or span.
/** Renders a spatial node pill, linking when an href is given. */
export function SpatialNodePill({
  label,
  href,
  active = false,
  className,
}: {
  label: string;
  href?: string;
  active?: boolean;
  className?: string;
}) {
  const classes = cn(
    "inline-flex items-center rounded-full border px-3.5 py-1.5 text-[0.72rem] uppercase tracking-[0.2em] backdrop-blur-md transition duration-300",
    active
      ? "border-accent-gold/45 bg-[linear-gradient(180deg,rgba(199,163,106,0.18),rgba(199,163,106,0.08))] text-accent-gold-soft shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
      : "border-border-soft/70 bg-bg-panel/48 text-text-muted hover:border-brand-silver-blue/35 hover:bg-bg-panel-strong/56 hover:text-text-body",
    className,
  );

  if (href) {
    return <Link href={href} className={classes}>{label}</Link>;
  }

  return <span className={classes}>{label}</span>;
}
