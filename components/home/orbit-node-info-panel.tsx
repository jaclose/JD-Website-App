"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Animated tooltip panel shown beneath an active hero orbit node.
/** Props for OrbitNodeInfoPanel. */
type OrbitNodeInfoPanelProps = {
  active: boolean;
  className?: string;
  eyebrow: string;
  title: string;
  description: string;
  accentColor: string;
  children?: ReactNode;
};

/** Renders the hover info panel for an orbit node. */
export function OrbitNodeInfoPanel({
  active,
  className,
  eyebrow,
  title,
  description,
  accentColor,
  children,
}: OrbitNodeInfoPanelProps) {
  return (
    <motion.div
      className={cn(
        "pointer-events-none absolute left-1/2 top-full z-20 hidden w-[13.75rem] -translate-x-1/2 sm:block",
        className,
      )}
      initial={false}
      animate={{
        opacity: active ? 1 : 0,
        y: active ? 14 : 8,
        scale: active ? 1 : 0.96,
      }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative overflow-hidden rounded-[22px] border border-border-mid/35 bg-[linear-gradient(180deg,rgba(17,31,47,0.94),rgba(8,15,24,0.9))] px-4 py-3 shadow-[0_1px_0_rgba(246,241,232,0.05)_inset,0_0_0_1px_rgba(182,197,219,0.08),0_24px_72px_rgba(0,0,0,0.4)] backdrop-blur-xl">
        <div className="absolute inset-x-0 top-0 h-px opacity-90" style={{ background: accentColor }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(246,241,232,0.08),transparent_28%),radial-gradient(circle_at_84%_10%,rgba(74,121,202,0.12),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0)_40%)]" />
        <div
          className="absolute right-3 top-3 h-10 w-10 rounded-full blur-xl"
          style={{ background: `radial-gradient(circle, ${accentColor}, transparent 72%)` }}
        />
        <div className="relative">
          <p className="text-[0.56rem] uppercase tracking-[0.24em] text-text-faint">{eyebrow}</p>
          <p className="mt-1 font-display text-[0.98rem] leading-tight text-text-strong">{title}</p>
          <p className="mt-2 text-[0.75rem] leading-6 text-text-muted">{description}</p>
          {children ? <div className="mt-3">{children}</div> : null}
        </div>
      </div>
    </motion.div>
  );
}
