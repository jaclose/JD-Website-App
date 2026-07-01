import type { Project } from "@/data/types";

// Project content model powering the build route's work overview.
/** Flagship and research projects with status, links, and relations. */
export const projects: Project[] = [
  {
    id: "dabbaghmed-relaunch",
    slug: "dabbaghmed-relaunch",
    title: "DabbaghMed Relaunch",
    summary:
      "A more spatial, immersive home for essays, field notes, research, and living ideas. Built as a digital sanctuary rather than a standard blog.",
    status: "Building",
    category: "Digital sanctuary",
    links: [{ label: "Enter the concept", href: "/explore" }],
    relatedIdeaIds: ["the-living-archive", "faith-without-forecasts"],
    relatedEssayIds: ["the-anatomy-of-arrival"],
    startDate: "2026-04-01",
    featured: true,
  },
  {
    id: "fault-lines-and-failures",
    slug: "fault-lines-and-failures",
    title: "Fault Lines and Failures",
    summary:
      "An academic inquiry into earthquake preparedness in Turkey and Syria, focusing on failure, systems, and what vulnerability reveals about public responsibility.",
    status: "Published",
    category: "Research paper",
    links: [{ label: "Read PDF", href: "/docs/fault-lines-and-failures.pdf" }],
    relatedIdeaIds: ["research-with-consequence"],
    relatedEssayIds: ["threads-of-serendipity-veins-of-trial"],
    startDate: "2025-01-22",
  },
  {
    id: "synthetic-salvation",
    slug: "synthetic-salvation",
    title: "Synthetic Salvation",
    summary:
      "A bioethics paper examining transhumanist medicine, the moral maze around enhancement, and what happens when technological ambition outruns wisdom.",
    status: "Published",
    category: "Bioethics paper",
    links: [{ label: "Read PDF", href: "/docs/synthetic-salvation.pdf" }],
    relatedIdeaIds: ["research-with-consequence", "medicine-and-meaning"],
    relatedEssayIds: ["the-anatomy-of-arrival"],
    startDate: "2025-03-01",
  },
  {
    id: "aldol-condensation-paper",
    slug: "aldol-condensation-paper",
    title: "Aldol Condensation Research",
    summary:
      "A chemistry project grounded in stereochemistry, spectroscopy, and the disciplined observation that good science requires.",
    status: "Published",
    category: "Chemistry research",
    links: [{ label: "Read PDF", href: "/docs/aldol-condensation.pdf" }],
    relatedIdeaIds: ["medicine-and-meaning", "research-with-consequence"],
    relatedEssayIds: ["threads-of-serendipity-veins-of-trial"],
    startDate: "2024-11-14",
  },
];
