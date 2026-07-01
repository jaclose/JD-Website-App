import type { NavItem } from "@/data/types";

// Canonical navigation definitions shared across header and footer surfaces.
/** Main top-level navigation used in the header. */
export const mainNav: NavItem[] = [
  { label: "Read", href: "/read" },
  { label: "Explore", href: "/explore" },
  { label: "Build", href: "/build" },
  { label: "Begin", href: "/begin" },
];

/** Secondary navigation used beside the primary nav. */
export const utilityNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Audio", href: "/audio" },
  { label: "Contact", href: "/contact" },
];

/** Footer links for the broader site map. */
export const footerLinks: NavItem[] = [
  { label: "Essays", href: "/read" },
  { label: "Field Notes", href: "/read#field-notes" },
  { label: "Research", href: "/build#research" },
  { label: "Projects", href: "/build#projects" },
  { label: "Current Pursuits", href: "/build#pursuits" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Newsletter", href: "/#newsletter" },
];

/** Outbound links shown in the footer connect section. */
export const socialLinks = [
  { label: "Current Site", href: "https://jafardabbagh.com/author/jafardabbagh/" },
  { label: "Archive", href: "https://jafardabbagh.wordpress.com" },
  { label: "Email", href: "mailto:hello@dabbaghmed.com" },
];
