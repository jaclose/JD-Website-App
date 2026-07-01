import { HaloLayer } from "@/components/common/halo-layer";
import { SoftNoise } from "@/components/common/soft-noise";

// Layered atmospheric backdrop for spatial scenes: gradients, lines, halos, noise.
/** Renders the decorative spatial scene backdrop. */
export function SpatialBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[44px]" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,34,0.14),rgba(4,10,18,0.4)_34%,rgba(3,8,16,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(142,175,216,0.12),transparent_24%),radial-gradient(circle_at_78%_16%,rgba(74,121,202,0.16),transparent_22%),radial-gradient(circle_at_50%_50%,rgba(246,241,232,0.05),transparent_18%),radial-gradient(circle_at_68%_52%,rgba(183,147,96,0.05),transparent_18%)]" />
      <div className="absolute inset-[5%] rounded-[40px] border border-border-soft/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
      <div className="absolute inset-x-[10%] top-[8%] h-[76%] rounded-[999px] border border-line-ornament/10" />
      <svg className="absolute inset-0 h-full w-full opacity-55" viewBox="0 0 1200 900" fill="none">
        <path d="M74 648 C232 446 328 344 500 286" stroke="rgba(214,227,243,0.08)" />
        <path d="M710 250 C864 262 972 342 1130 556" stroke="rgba(214,227,243,0.08)" />
        <path d="M206 190 C340 132 480 132 612 198" stroke="rgba(150,173,205,0.08)" />
        <path d="M262 760 C486 716 690 736 930 804" stroke="rgba(150,173,205,0.08)" />
        <path d="M600 78 L600 262" stroke="rgba(142,175,216,0.16)" strokeDasharray="6 12" />
        <path d="M600 632 L600 862" stroke="rgba(214,227,243,0.12)" strokeDasharray="6 14" />
        <path d="M410 222 C488 182 566 170 648 180" stroke="rgba(183,147,96,0.08)" />
        <path d="M442 668 C522 646 612 646 710 684" stroke="rgba(142,175,216,0.12)" />
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(214,227,243,0.014)_1px,transparent_1px),linear-gradient(90deg,rgba(214,227,243,0.014)_1px,transparent_1px)] bg-[size:144px_144px] opacity-30" />
      <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,rgba(4,10,18,0),rgba(4,10,18,0.84))]" />
      <div className="absolute inset-x-[18%] bottom-[14%] h-px bg-[linear-gradient(90deg,transparent,rgba(214,227,243,0.28),rgba(183,147,96,0.16),transparent)]" />
      <HaloLayer tone="blue" className="left-[38%] top-[10%] h-80 w-80 animate-breathe" />
      <HaloLayer tone="gold" className="right-[16%] top-[36%] h-44 w-44 opacity-60" />
      <HaloLayer tone="ivory" className="left-[10%] top-[54%] h-72 w-72" />
      <SoftNoise className="opacity-70" />
    </div>
  );
}
