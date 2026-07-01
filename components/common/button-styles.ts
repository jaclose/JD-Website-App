// Shared class-name tokens for Button and LinkButton styling.
/** Visual variant options for buttons. */
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost";
/** Size options for buttons. */
export type ButtonSize = "sm" | "md" | "lg";

/** Base class applied to every button variant and size. */
export const buttonBaseClass =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.08em] transition duration-300 ease-[var(--ease-standard)] focus-visible:ring-2 focus-visible:ring-brand-silver-blue/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-canvas";

/** Per-variant class names. */
export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-accent-gold/35 bg-[linear-gradient(180deg,rgba(199,163,106,0.18),rgba(199,163,106,0.1))] text-text-strong shadow-[0_1px_0_rgba(246,241,232,0.08)_inset,0_24px_48px_rgba(0,0,0,0.28)] hover:border-accent-gold/60 hover:bg-[linear-gradient(180deg,rgba(199,163,106,0.24),rgba(199,163,106,0.12))] hover:-translate-y-0.5",
  secondary:
    "border border-border-mid/80 bg-bg-panel/70 text-text-body shadow-panel hover:border-brand-silver-blue/45 hover:bg-bg-panel-strong/76 hover:text-text-strong hover:-translate-y-0.5",
  tertiary:
    "border border-transparent bg-transparent text-text-muted hover:text-text-strong",
  ghost:
    "border border-border-soft/60 bg-bg-1/24 text-text-muted hover:border-border-mid hover:bg-bg-panel/52 hover:text-text-strong",
};

/** Per-size padding and text class names. */
export const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[0.8rem]",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-sm",
};
