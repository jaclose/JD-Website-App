import type { Theme } from "@/data/types";

// Theme taxonomy: descriptions and destination routes for each theme.
/** All themes with a description and the route they lead to. */
export const themes: Array<{
  id: Theme;
  description: string;
  href: string;
}> = [
  {
    id: "Faith",
    description: "Trust, worship, obedience, waiting, and the inner order that steadies the rest.",
    href: "/explore",
  },
  {
    id: "Medicine",
    description: "Training, anatomy, service, patienthood, and the moral texture of care.",
    href: "/build",
  },
  {
    id: "Research",
    description: "Scholarship with consequence, rigor with meaning, and public usefulness.",
    href: "/build",
  },
  {
    id: "Discipline",
    description: "Private conduct, repeated effort, and the shape of becoming under pressure.",
    href: "/read",
  },
  {
    id: "Training",
    description: "Embodied steadiness, stewardship, and physical support for long-range work.",
    href: "/build",
  },
  {
    id: "Ideas",
    description: "Seeds, outlines, systems, and the unfinished questions still asking for time.",
    href: "/explore",
  },
  {
    id: "Writing",
    description: "Essays and field notes that turn reflection into durable public language.",
    href: "/read",
  },
];

/** Convenience list of just the theme labels. */
export const themeLabels: Theme[] = themes.map((theme) => theme.id);
