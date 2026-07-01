import { useId } from "react";
import { cn } from "@/lib/cn";

// Decorative crescent-moon SVG anchor at the center of the hero orbit scene.
/** Renders the crescent moon anchor graphic. */
type CrescentMoonAnchorProps = {
  className?: string;
  label?: string;
};

export function CrescentMoonAnchor({
  className,
  label = "Crescent moon anchor",
}: CrescentMoonAnchorProps) {
  const id = useId();

  const glowId = `${id}-glow`;
  const fillId = `${id}-fill`;
  const rimId = `${id}-rim`;
  const shadowId = `${id}-shadow`;
  const maskId = `${id}-mask`;
  const highlightId = `${id}-highlight`;

  return (
    <div role="img" aria-label={label} className={cn("relative isolate aspect-square", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-[-16%] rounded-full bg-[radial-gradient(circle,rgba(142,175,216,0.24),rgba(142,175,216,0.1)_46%,rgba(142,175,216,0)_74%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-brand-silver-blue/12 bg-[radial-gradient(circle_at_40%_34%,rgba(246,241,232,0.06),rgba(74,121,202,0.04)_34%,rgba(5,10,17,0.08)_72%)] shadow-[0_0_0_1px_rgba(214,227,243,0.04),0_24px_80px_rgba(0,0,0,0.34)]"
      />

      <svg className="relative z-10 block h-full w-full" viewBox="0 0 640 640" fill="none">
        <defs>
          <radialGradient id={glowId} cx="38%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#f6f1e8" stopOpacity="0.84" />
            <stop offset="34%" stopColor="#d6e3f3" stopOpacity="0.66" />
            <stop offset="68%" stopColor="#8eafd8" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#4a79ca" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={fillId} x1="176" y1="150" x2="418" y2="456" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f6f1e8" stopOpacity="0.96" />
            <stop offset="40%" stopColor="#e4ebf4" stopOpacity="0.9" />
            <stop offset="74%" stopColor="#a8bddb" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#627fa3" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id={rimId} x1="198" y1="194" x2="420" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="40%" stopColor="#e1ecf7" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#7291b7" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id={shadowId} x1="330" y1="212" x2="408" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#121f30" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#050a11" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={highlightId} x1="180" y1="170" x2="308" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="64%" stopColor="#f6f1e8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#f6f1e8" stopOpacity="0" />
          </linearGradient>
          <mask id={maskId}>
            <rect width="640" height="640" fill="black" />
            <circle cx="320" cy="318" r="198" fill="white" />
            <circle cx="382" cy="268" r="172" fill="black" />
          </mask>
        </defs>

        <circle cx="320" cy="318" r="214" fill={`url(#${glowId})`} opacity="0.26" />
        <circle
          cx="320"
          cy="318"
          r="204"
          fill="rgba(18,31,48,0.18)"
          stroke="rgba(214,227,243,0.08)"
          strokeWidth="2"
        />
        <circle cx="320" cy="318" r="198" fill={`url(#${fillId})`} mask={`url(#${maskId})`} />
        <circle cx="320" cy="318" r="198" fill={`url(#${rimId})`} opacity="0.3" mask={`url(#${maskId})`} />
        <circle
          cx="320"
          cy="318"
          r="198"
          fill={`url(#${shadowId})`}
          opacity="0.38"
          mask={`url(#${maskId})`}
        />
        <path
          d="M 192 222 C 154 286 154 372 202 442"
          stroke={`url(#${highlightId})`}
          strokeLinecap="round"
          strokeWidth="18"
          opacity="0.34"
          mask={`url(#${maskId})`}
        />
        <path
          d="M 210 238 C 182 292 183 358 220 414"
          stroke="rgba(255,255,255,0.66)"
          strokeLinecap="round"
          strokeWidth="6"
          opacity="0.14"
          mask={`url(#${maskId})`}
        />
      </svg>
    </div>
  );
}
