import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/common/eyebrow";

// Standard section header with optional eyebrow, title, and description.
/** Props for SectionHeading. */
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  titleClassName?: string;
};

/** Renders an eyebrow, title, and optional description block. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className={cn("section-title mt-4 text-balance", titleClassName)}>{title}</h2>
      {description ? (
        <p className="mt-5 max-w-[62ch] text-[1.02rem] leading-8 text-text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
