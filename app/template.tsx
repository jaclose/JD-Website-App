"use client";

import { motion } from "framer-motion";
import { pageReveal } from "@/lib/motion";

// Next.js route template that adds a consistent page-enter transition.
/** Animates route content as pages mount. */
export default function RouteTransitionTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={pageReveal} initial="initial" animate="animate">
      {children}
    </motion.div>
  );
}
