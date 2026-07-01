import type { IdeaNode } from "@/data/types";

// Idea-tree content model: nodes, positions, and cross-links for the explore scene.
/** Idea nodes with layout coordinates and relations to essays and projects. */
export const ideaNodes: IdeaNode[] = [
  {
    id: "faith-without-forecasts",
    slug: "faith-without-forecasts",
    title: "Faith without forecasts",
    summary:
      "A root theme about obedience without certainty, trust before spreadsheets, and walking toward doors that only appear after movement.",
    category: "Faith",
    state: "root",
    importance: 5,
    x: 30,
    y: 78,
    relatedNodeIds: ["arrival-and-becoming", "private-discipline", "the-living-archive"],
    relatedEssayIds: ["the-anatomy-of-arrival"],
    relatedProjectIds: ["dabbaghmed-relaunch"],
    whyItMatters:
      "This is the root system. It orders the rest of the work before ambition or output can take over.",
    nextStep:
      "Expand the field note into a longer essay on trust, provision, and difficult obedience.",
    updatedAt: "Updated April 6, 2026",
  },
  {
    id: "medicine-and-meaning",
    slug: "medicine-and-meaning",
    title: "Medicine and meaning",
    summary:
      "An ongoing branch about anatomy, study, patienthood, humility, and why medicine keeps pulling ethical and spiritual questions into view.",
    category: "Medicine",
    state: "branch",
    importance: 4,
    x: 35,
    y: 31,
    relatedNodeIds: ["research-with-consequence", "arrival-and-becoming", "training-as-stewardship"],
    relatedEssayIds: ["the-anatomy-of-arrival", "threads-of-serendipity-veins-of-trial"],
    relatedProjectIds: ["synthetic-salvation", "aldol-condensation-paper"],
    whyItMatters:
      "Medicine is the craft being trained, but also the lens through which responsibility and mercy become concrete.",
    nextStep:
      "Shape a medicine section that joins reflective writing with serious academic work.",
    updatedAt: "Updated April 6, 2026",
  },
  {
    id: "research-with-consequence",
    slug: "research-with-consequence",
    title: "Research with consequence",
    summary:
      "A sapling for scholarship that matters beyond resume logic: disaster preparedness, bioethics, science, and work that can still answer to meaning.",
    category: "Research",
    state: "sapling",
    importance: 4,
    x: 60,
    y: 19,
    relatedNodeIds: ["medicine-and-meaning", "the-living-archive"],
    relatedEssayIds: ["threads-of-serendipity-veins-of-trial"],
    relatedProjectIds: ["fault-lines-and-failures", "synthetic-salvation", "aldol-condensation-paper"],
    whyItMatters:
      "It turns private rigor into public usefulness and gives the site a stronger intellectual backbone.",
    nextStep:
      "Connect the published papers to a clearer public-facing research identity on the Build page.",
    updatedAt: "Updated April 6, 2026",
  },
  {
    id: "private-discipline",
    slug: "private-discipline",
    title: "Private discipline",
    summary:
      "A fruit-bearing branch about conduct when no one is watching, restraint that is not performative, and the formation of a steady inner life.",
    category: "Discipline",
    state: "fruit",
    importance: 5,
    x: 72,
    y: 41,
    relatedNodeIds: ["faith-without-forecasts", "arrival-and-becoming", "training-as-stewardship"],
    relatedEssayIds: ["anatomy-of-the-test"],
    relatedProjectIds: ["dabbaghmed-relaunch"],
    whyItMatters:
      "This is one of the clearest practical entry points for returning readers.",
    nextStep:
      "Turn the field notes on conduct, discipline, and tests into a fuller cluster of essays and prompts.",
    updatedAt: "Updated April 6, 2026",
  },
  {
    id: "arrival-and-becoming",
    slug: "arrival-and-becoming",
    title: "Arrival and becoming",
    summary:
      "A writing branch about thresholds, disappointment, maintenance, and the truth that arrival rarely feels like what ambition promised.",
    category: "Writing",
    state: "branch",
    importance: 5,
    x: 50,
    y: 10,
    relatedNodeIds: ["faith-without-forecasts", "medicine-and-meaning", "private-discipline"],
    relatedEssayIds: ["the-anatomy-of-arrival"],
    relatedProjectIds: ["dabbaghmed-relaunch"],
    whyItMatters:
      "This is one of the clearest statements of the site's worldview and emotional register.",
    nextStep:
      "Build a series around waiting, maintenance, and the ethics of carrying what was once only hoped for.",
    updatedAt: "Updated April 6, 2026",
  },
  {
    id: "the-living-archive",
    slug: "the-living-archive",
    title: "The living archive",
    summary:
      "A seed idea for a site that behaves like a sanctuary and archive at once, where essays, field notes, research, and questions remain visibly connected.",
    category: "Ideas",
    state: "seed",
    importance: 5,
    x: 82,
    y: 59,
    relatedNodeIds: ["faith-without-forecasts", "research-with-consequence", "arrival-and-becoming"],
    relatedEssayIds: ["the-anatomy-of-arrival"],
    relatedProjectIds: ["dabbaghmed-relaunch"],
    whyItMatters:
      "It gives the site its most distinctive digital form instead of leaving it as a standard blog.",
    nextStep:
      "Keep evolving the Explore page until the archive feels spatial, navigable, and alive.",
    updatedAt: "Updated April 6, 2026",
  },
  {
    id: "training-as-stewardship",
    slug: "training-as-stewardship",
    title: "Training as stewardship",
    summary:
      "A quieter branch on the body, effort, energy, and how physical steadiness supports study, faithfulness, and long-range service.",
    category: "Training",
    state: "sapling",
    importance: 3,
    x: 58,
    y: 58,
    relatedNodeIds: ["medicine-and-meaning", "private-discipline"],
    relatedEssayIds: [],
    relatedProjectIds: ["dabbaghmed-relaunch"],
    whyItMatters:
      "It keeps becoming embodied without letting the site tip into gym-brand energy.",
    nextStep:
      "Publish the philosophy before turning training into a louder or more tactical section.",
    updatedAt: "Updated April 2, 2026",
  },
];
