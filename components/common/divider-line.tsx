import { cn } from "@/lib/cn";

// Thin horizontal rule used to separate content blocks.
/** Renders a styled divider line. */
export function DividerLine({ className }: { className?: string }) {
  return <div className={cn("divider-line", className)} />;
}
