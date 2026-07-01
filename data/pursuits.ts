import type { Pursuit } from "@/data/types";

// Current-pursuits content model: ongoing reading, writing, and training threads.
/** Active pursuits shown on the home and build routes. */
export const pursuits: Pursuit[] = [
  {
    id: "pursuit-reading",
    type: "reading",
    title: "Reading on patience, order, and steadiness",
    note: "Tracing how faith, attention, and inner order shape the way ambition should be carried.",
    status: "Active",
    updatedAt: "Updated 2 days ago",
    link: "/read",
  },
  {
    id: "pursuit-writing",
    type: "writing",
    title: "Revising Anatomy of the Test and new dispatches",
    note: "Building out the writing branch around tests, thresholds, private discipline, and becoming.",
    status: "In draft",
    updatedAt: "Updated this week",
    link: "/read",
  },
  {
    id: "pursuit-studying",
    type: "studying",
    title: "Studying anatomy and the moral texture of medicine",
    note: "Holding precision and reverence together while the pace of training keeps accelerating.",
    status: "Current block",
    updatedAt: "Updated yesterday",
    link: "/build",
  },
  {
    id: "pursuit-training",
    type: "training",
    title: "Keeping the body steady enough for the work",
    note: "Strength, recovery, and physical stewardship without letting training become the point.",
    status: "Steady",
    updatedAt: "Updated this week",
    link: "/build",
  },
  {
    id: "pursuit-researching",
    type: "researching",
    title: "Clarifying research with consequence",
    note: "Following disaster preparedness, bioethics, and questions that can carry both rigor and meaning.",
    status: "Exploring",
    updatedAt: "Updated 3 days ago",
    link: "/explore",
  },
  {
    id: "pursuit-building",
    type: "building",
    title: "Designing a more immersive home for DabbaghMed",
    note: "Turning the archive into a place: more spatial, more reflective, and more worth returning to.",
    status: "Building",
    updatedAt: "Updated today",
    link: "/",
  },
];
