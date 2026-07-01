import { cn } from "@/lib/cn";

type HaloLayerProps = {
  className?: string;
  tone?: "blue" | "gold" | "ivory";
};

const tones = {
  blue: "bg-[radial-gradient(circle,rgba(62,116,197,0.26),rgba(62,116,197,0))]",
  gold: "bg-[radial-gradient(circle,rgba(200,169,107,0.18),rgba(200,169,107,0))]",
  ivory: "bg-[radial-gradient(circle,rgba(246,241,232,0.12),rgba(246,241,232,0))]",
};

// Soft blurred radial glow used behind hero and section content.
/** Renders a single blurred halo glow in the given tone. */
export function HaloLayer({ className, tone = "blue" }: HaloLayerProps) {
  return <div aria-hidden="true" className={cn("pointer-events-none absolute rounded-full blur-3xl", tones[tone], className)} />;
}
