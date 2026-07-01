// Shared TypeScript types for all site content and layout data models.
/** Top-level content theme used to tag and group work. */
export type Theme =
  | "Faith"
  | "Medicine"
  | "Research"
  | "Discipline"
  | "Training"
  | "Ideas"
  | "Writing";

/** Accent color tone applied to UI elements. */
export type AccentTone = "blue" | "gold" | "silver";

/** A long-form essay with body copy and reading metadata. */
export type Essay = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  summaryLine?: string;
  body: string[];
  author: string;
  date: string;
  readTime: string;
  themeTags: Theme[];
  audioUrl?: string;
  featured?: boolean;
  pdfUrl?: string;
};

/** A short reflective field note. */
export type FieldNote = {
  id: string;
  slug: string;
  title: string;
  shortBody: string;
  date: string;
  themeTags: Theme[];
  featured?: boolean;
  pdfUrl?: string;
};

/** Growth stage of an idea in the idea tree. */
export type IdeaState = "seed" | "sapling" | "branch" | "fruit" | "root";

/** A node in the explore idea tree with position and relations. */
export type IdeaNode = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: Theme;
  state: IdeaState;
  importance: 1 | 2 | 3 | 4 | 5;
  x: number;
  y: number;
  relatedNodeIds: string[];
  relatedEssayIds: string[];
  relatedProjectIds: string[];
  whyItMatters: string;
  nextStep: string;
  updatedAt: string;
};

/** A project shown on the build route. */
export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  status: "Building" | "Published" | "Active" | "Emerging" | "Researching";
  category: string;
  links: { label: string; href: string }[];
  relatedIdeaIds: string[];
  relatedEssayIds: string[];
  startDate?: string;
  featured?: boolean;
};

/** An ongoing pursuit or current work thread. */
export type Pursuit = {
  id: string;
  type: "reading" | "writing" | "studying" | "training" | "researching" | "building";
  title: string;
  note: string;
  status: string;
  updatedAt: string;
  link?: string;
};

/** A spoken-word audio piece. */
export type AudioPiece = {
  id: string;
  title: string;
  duration: string;
  date: string;
  summary: string;
  themeTags: Theme[];
  href?: string;
};

/** A single navigation link. */
export type NavItem = {
  label: string;
  href: string;
};

/** Whether a hero node links to a route or scrolls to a section. */
export type HeroNavigationKind = "route" | "section";

/** Identifier for one of the hero's orbit paths. */
export type HeroOrbitPathId = "primary" | "outer" | "halo";

/** Icon key for a hero orbit node. */
export type HeroOrbitIcon = "sparkles" | "book-open" | "notebook" | "compass";

/** Front or back rendering plane for an orbit. */
export type HeroOrbitPlane = "back" | "front";

/** Responsive breakpoint at which a hero orbit node is shown. */
export type HeroOrbitVisibility = "all" | "tablet-up" | "desktop";

/** Depth layer for a hero orbit node. */
export type HeroOrbitDepth = "mid" | "near";

/** Geometry and styling for a single hero orbit ellipse. */
export type HeroOrbitPath = {
  id: HeroOrbitPathId;
  plane: HeroOrbitPlane;
  radiusX: number;
  radiusY: number;
  rotation: number;
  startAngle: number;
  endAngle: number;
  strokeWidth: number;
  opacity: number;
  accent?: AccentTone;
  dashArray?: string;
};

/** Idle drift parameters for an orbiting node. */
export type OrbitDrift = {
  amplitudeX: number;
  amplitudeY: number;
  speed: number;
  phase: number;
};

/** An interactive node placed on a hero orbit. */
export type HeroOrbitNode = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  navigationKind: HeroNavigationKind;
  accent: AccentTone;
  orbitId: HeroOrbitPathId;
  plane: HeroOrbitPlane;
  angle: number;
  icon: HeroOrbitIcon;
  drift: OrbitDrift;
  depth: HeroOrbitDepth;
  visibility?: HeroOrbitVisibility;
  secondary?: boolean;
};

/** Intro copy block for a hero scene. */
export type HeroCopy = {
  eyebrow: string;
  title: string;
  description: string;
  guidance: string;
};

/** Rollout status of a planned home-page movement. */
export type HomeMovementStatus = "live" | "next" | "planned";

/** A stage in the home-page movement roadmap. */
export type HomeMovement = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  status: HomeMovementStatus;
  href?: string;
  sectionId?: string;
};
