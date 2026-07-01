import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Class-name helper that merges Tailwind utilities without conflicts.
/** Merges class values and resolves conflicting Tailwind classes. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
