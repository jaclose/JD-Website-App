"use client";

import { motion } from "framer-motion";
import { sectionReveal } from "@/lib/motion";

// Wrapper that fades and rises its children into view on scroll.
/** Reveals children with the section-reveal animation when scrolled into view. */
export function MotionReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={sectionReveal}
      initial="initial"
      whileInView="animate"
      transition={{ delay }}
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}
