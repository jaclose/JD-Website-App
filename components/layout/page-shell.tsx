import { cn } from "@/lib/cn";
import { AmbientBackdrop } from "@/components/common/ambient-backdrop";

// Standard wrapper for most interior pages.
/** Applies shared spacing and background treatment to route content. */
export function PageShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main className={cn("relative overflow-hidden pb-20 pt-28 md:pt-32", className)}>
      <AmbientBackdrop className="top-0 h-[48rem]" />
      {children}
    </main>
  );
}
