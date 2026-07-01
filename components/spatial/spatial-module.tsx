"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { GlassPanel } from "@/components/common/glass-panel";
import { TagPill } from "@/components/common/tag-pill";

type SpatialModuleProps = {
  title: string;
  description: string;
  tag?: string;
  state?: string;
  href?: string;
  hrefLabel?: string;
  accent?: "blue" | "gold" | "silver";
  className?: string;
};

const accentStyles = {
  blue: "border-brand-silver-blue/14",
  gold: "border-accent-gold/18",
  silver: "border-accent-silver/16",
};

// Glass content module for spatial scenes, optionally linking to a route.
/** Renders a spatial content module card with optional link. */
export function SpatialModule({
  title,
  description,
  tag,
  state,
  href,
  hrefLabel,
  accent = "blue",
  className,
}: SpatialModuleProps) {
  const content = (
    <GlassPanel
      tone={accent === "gold" ? "feature" : accent === "silver" ? "luxe" : "default"}
      className={cn(
        "group relative overflow-hidden rounded-[28px] p-5 transition duration-300 hover:-translate-y-1 hover:border-border-mid/80",
        accentStyles[accent],
        "shadow-hero",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-6 top-0 h-px",
          accent === "gold"
            ? "bg-gradient-to-r from-transparent via-accent-gold/80 to-transparent"
            : accent === "silver"
              ? "bg-gradient-to-r from-transparent via-accent-silver/70 to-transparent"
              : "bg-gradient-to-r from-transparent via-brand-silver-blue/80 to-transparent",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute -right-10 top-6 h-28 w-28 rounded-full blur-3xl transition duration-500 group-hover:opacity-100",
          accent === "gold"
            ? "bg-accent-gold/12 opacity-80"
            : accent === "silver"
              ? "bg-accent-silver/10 opacity-70"
              : "bg-brand-royal-2/12 opacity-75",
        )}
      />
      <div className="flex items-center justify-between gap-3">
        {tag ? (
          <TagPill accent={accent === "gold" ? "gold" : accent === "silver" ? "silver" : "blue"}>
            {tag}
          </TagPill>
        ) : (
          <span />
        )}
        {state ? <span className="meta-text text-text-faint/90">{state}</span> : null}
      </div>
      <h3 className="mt-4 max-w-[18ch] font-display text-[1.34rem] leading-[1.02] text-text-strong">
        {title}
      </h3>
      <p className="mt-3 max-w-[28ch] text-sm leading-7 text-text-muted">{description}</p>
      {href ? (
        <div className="mt-5 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-text-body">
          {hrefLabel ?? "Open"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      ) : null}
    </GlassPanel>
  );

  if (href) {
    return (
      <motion.div whileHover={{ y: -6, scale: 1.012 }} transition={{ duration: 0.22 }}>
        <Link href={href}>{content}</Link>
      </motion.div>
    );
  }

  return (
    <motion.div whileHover={{ y: -6, scale: 1.012 }} transition={{ duration: 0.22 }}>
      {content}
    </motion.div>
  );
}
