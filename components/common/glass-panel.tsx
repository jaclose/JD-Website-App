import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

// Frosted-glass surface container with selectable tone.
/** Props for GlassPanel, extending native div attributes. */
type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  featured?: boolean;
  tone?: "default" | "feature" | "luxe";
};

/** Renders a rounded glass-surface panel. */
export function GlassPanel({
  children,
  className,
  featured = false,
  tone = "default",
  ...props
}: GlassPanelProps) {
  const surfaceClass =
    tone === "luxe"
      ? "glass-surface-luxe"
      : tone === "feature" || featured
        ? "glass-surface-featured"
        : "glass-surface";

  return (
    <div
      {...props}
      className={cn(
        surfaceClass,
        "rounded-[30px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
