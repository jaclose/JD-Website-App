import type { AudioPiece } from "@/data/types";

// Audio-route content: spoken pieces and reflection prompts.
/** Spoken-word audio pieces listed on the audio route. */
export const audioPieces: AudioPiece[] = [
  {
    id: "audio-1",
    title: "The Anatomy of Arrival",
    duration: "12 min",
    date: "October 11, 2025",
    summary:
      "A spoken version of the featured essay with a quieter cadence and a more intimate register.",
    themeTags: ["Medicine", "Faith"],
    href: "/docs/the-anatomy-of-arrival.pdf",
  },
  {
    id: "audio-2",
    title: "How We Behave When It Matters Least",
    duration: "7 min",
    date: "November 23, 2025",
    summary:
      "A field note in spoken form on conduct, private discipline, and what remains when no one is watching.",
    themeTags: ["Faith", "Discipline"],
  },
];

/** Open-ended reflection prompts shown alongside the audio pieces. */
export const reflectionPrompts = [
  "What threshold have you crossed without yet becoming who it asks you to be?",
  "Where are you demanding certainty before obedience?",
  "What does your conduct look like when no one is watching?",
  "Which idea in your life is still a seed, and what season might it need?",
];
