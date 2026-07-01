import type { Essay } from "@/data/types";

// Essay content model powering the read archive and essay detail pages.
/** Full set of essays with body copy, metadata, and theme tags. */
export const essays: Essay[] = [
  {
    id: "the-anatomy-of-arrival",
    slug: "the-anatomy-of-arrival",
    title: "The Anatomy of Arrival",
    subtitle: "Arrival is not relief. Arrival is responsibility.",
    excerpt:
      "The first week of medical school did not feel like a beginning. It felt like stepping back into the storm I once begged to escape, only this time the storm bore my name.",
    summaryLine: "A flagship reflection on thresholds, responsibility, maintenance, and becoming.",
    body: [
      "Life did not bend to the story I carried for years. Meaning was not waiting at the edge of a finish line. It was living in the ache between efforts, in the small, steady acts that nobody claps for, and in the ordinary repetitions that recalibrate the soul.",
      "Anatomy readings, histology slides, prayer, sleep, calling home, and showing up again. Faith and medicine kept teaching the same lesson through different means: stand, bow, repeat. Not to perform, but to be reshaped by the pattern.",
      "So here is my working definition of arrival: arrival is not relief. Arrival is responsibility. It is the privilege of carrying what you asked for without breaking the promise you made while you were asking.",
    ],
    author: "Jafar Dabbagh",
    date: "October 11, 2025",
    readTime: "7 min read",
    themeTags: ["Medicine", "Faith", "Writing"],
    audioUrl: "/audio",
    featured: true,
    pdfUrl: "/docs/the-anatomy-of-arrival.pdf",
  },
  {
    id: "anatomy-of-the-test",
    slug: "anatomy-of-the-test",
    title: "Anatomy of the Test",
    excerpt:
      "I used to think the point of a test was to pass and move on. Now I know the point of a test is to become someone who carries the weight with steadiness, faith, and a quieter kind of strength.",
    summaryLine: "A meditation on examination, pressure, and the deeper curriculum of difficulty.",
    body: [
      "A test reveals more than retained information. It exposes posture, endurance, and whether pressure can refine rather than hollow you out.",
      "The real curriculum of difficulty is not simply competence. It is becoming someone who can carry strain without surrendering reverence.",
    ],
    author: "Jafar Dabbagh",
    date: "November 4, 2025",
    readTime: "6 min read",
    themeTags: ["Discipline", "Faith", "Writing"],
  },
  {
    id: "threads-of-serendipity-veins-of-trial",
    slug: "threads-of-serendipity-veins-of-trial",
    title: "Threads of Serendipity, Veins of Trial",
    excerpt:
      "Ramadan's introspection and resilience meet the pressure of the MCAT in a story about anxiety, providence, unexpected mercy, and the strange gifts that arrive near breaking points.",
    summaryLine: "A longer reflection on trial, timing, providence, and the deeper meaning of strain.",
    body: [
      "The exam loomed like a reckoning, but the deeper trial was not numerical. It was whether fear would close the heart or deepen trust.",
      "Even in corridors of anxiety, serendipity appeared: a conversation, a professor, a reminder that knowledge is not merely for tests but for meaning, connection, and service.",
    ],
    author: "Jafar Dabbagh",
    date: "April 4, 2025",
    readTime: "9 min read",
    themeTags: ["Medicine", "Faith", "Ideas"],
  },
];
