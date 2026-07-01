import { cn } from "@/lib/cn";

// Shared section container that keeps page spacing and shell widths consistent.
/** Wraps a page section in the standard shell or wide shell. */
export function SectionShell({
  children,
  className,
  id,
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  wide?: boolean;
}) {
  return (
    <section id={id} className={cn("section-space relative", className)}>
      <div className={wide ? "shell-wide" : "shell"}>{children}</div>
    </section>
  );
}
