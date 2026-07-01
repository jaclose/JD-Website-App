import type { FieldNote } from "@/data/types";

// Field-note content model: shorter reflections shown on the read route.
/** Full set of field notes with short body copy and theme tags. */
export const fieldNotes: FieldNote[] = [
  {
    id: "how-we-behave-when-it-matters-least",
    slug: "how-we-behave-when-it-matters-least",
    title: "How We Behave When It Matters Least",
    shortBody:
      "Public discipline is performance; private discipline is faith. The choices we make when no one else is watching remain the clearest portrait of who we have allowed ourselves to become.",
    date: "November 23, 2025",
    themeTags: ["Faith", "Discipline"],
    featured: true,
    pdfUrl: "/docs/field-notes.pdf",
  },
  {
    id: "faith-without-forecasts",
    slug: "faith-without-forecasts",
    title: "Faith Without Forecasts",
    shortBody:
      "Planning helps and caution guides, but both become cages when they demand clarity before obedience. Some doors exist only after you start walking toward them.",
    date: "November 15, 2025",
    themeTags: ["Faith", "Ideas"],
  },
  {
    id: "anatomy-of-value",
    slug: "anatomy-of-value",
    title: "Anatomy of Value",
    shortBody:
      "Value is contextual. The same water bottle costs cents at the market and five dollars at the airport. Choose environments that price you correctly, then live like the tag matches your worth.",
    date: "November 11, 2025",
    themeTags: ["Discipline", "Writing"],
  },
];
