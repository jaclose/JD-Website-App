import { cn } from "@/lib/cn";
import { Button } from "@/components/common/button";

// Newsletter signup form with email input and topic preferences.
/** Renders the newsletter subscription form. */
export function NewsletterForm({ className }: { className?: string }) {
  return (
    <form className={cn("grid gap-4", className)}>
      <input
        type="email"
        placeholder="Email address"
        className="w-full rounded-full border border-border-mid/70 bg-bg-2/46 px-5 py-4 text-text-body placeholder:text-text-faint"
      />
      <div className="flex flex-wrap gap-2">
        <label className="inline-flex items-center gap-2 rounded-full border border-border-soft/70 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
          <input type="checkbox" className="h-3.5 w-3.5 accent-[rgb(var(--brand-royal-rgb))]" />
          Essays
        </label>
        <label className="inline-flex items-center gap-2 rounded-full border border-border-soft/70 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
          <input type="checkbox" className="h-3.5 w-3.5 accent-[rgb(var(--brand-royal-rgb))]" />
          Notes
        </label>
        <label className="inline-flex items-center gap-2 rounded-full border border-border-soft/70 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.18em] text-text-muted">
          <input type="checkbox" className="h-3.5 w-3.5 accent-[rgb(var(--brand-royal-rgb))]" />
          Both
        </label>
      </div>
      <Button className="w-full sm:w-fit">Subscribe</Button>
    </form>
  );
}
