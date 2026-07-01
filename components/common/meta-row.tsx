import { cn } from "@/lib/cn";

// Inline row of metadata labels (dates, read time, tags) with empty values dropped.
/** Renders a row of non-empty metadata items. */
export function MetaRow({
  items,
  className,
}: {
  items: Array<string | undefined | null>;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.78rem] uppercase tracking-[0.18em] text-text-faint", className)}>
      {items.filter(Boolean).map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
