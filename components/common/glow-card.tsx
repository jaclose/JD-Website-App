import { cn } from "@/lib/cn";
import { GlassPanel } from "@/components/common/glass-panel";

// Glass panel with an accent-colored glow and hover lift.
/** Renders a glowing, hover-lifting card. */
export function GlowCard({
  children,
  className,
  accent = "blue",
}: {
  children: React.ReactNode;
  className?: string;
  accent?: "blue" | "gold" | "silver";
}) {
  const glow =
    accent === "gold"
      ? "shadow-[0_0_0_1px_rgba(225,200,151,0.08),0_30px_70px_rgba(0,0,0,0.34),0_0_40px_rgba(199,163,106,0.12)]"
      : accent === "silver"
        ? "shadow-[0_0_0_1px_rgba(226,233,241,0.08),0_30px_70px_rgba(0,0,0,0.34),0_0_40px_rgba(226,233,241,0.08)]"
        : "shadow-[0_0_0_1px_rgba(142,175,216,0.08),0_30px_70px_rgba(0,0,0,0.34),0_0_42px_rgba(74,121,202,0.12)]";

  return (
    <GlassPanel className={cn("transition duration-300 hover:-translate-y-1.5", glow, className)}>
      {children}
    </GlassPanel>
  );
}
