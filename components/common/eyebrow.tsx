import { cn } from "@/lib/cn";

// Small uppercase label shown above headings.
/** Renders an eyebrow label. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
