// Local-only manifest for the image review mode of the UI design trends hub.
//
// Picked and installed: cover = I, 01 = L, 02 = G, 03 = F, 04 = A, 05 = D,
// 06 = C, 07 = B, 08 = A, 09 = F, 10 = A, 11 = B, 12 = F, 13 = F, 14 = F,
// 15 = C.
// Round six closed: frames 09, 12, 13 and 14 were generated again in letters
// E-H, and the picked F is in `public/blog/assets`. The pickers are off.
//
// Files live in `public/_review/trends/` (gitignored) and follow the review
// naming `<asset-file-base>-<variant>.webp`, built by `reviewSrc`.

import type { ReviewEntry } from "./m3e-review";

export const TRENDS_REVIEW_SLUG = "ui-design-trends";

export const TRENDS_COVER: ReviewEntry = {
  pos: "00",
  file: "ui-design-trends-2027.webp",
  ratio: "16:9",
  variants: ["I", "J", "G", "H"],
  current: "I",
};

export const TRENDS_REVIEW: Record<string, ReviewEntry> = {
  "refund-task-2026-vs-2027.webp": {
    pos: "01",
    file: "refund-task-2026-vs-2027.webp",
    ratio: "16:9",
    variants: ["J", "K", "L", "M"],
    current: "L",
  },
  "agent-queue-approval.webp": {
    pos: "02",
    file: "agent-queue-approval.webp",
    ratio: "16:9",
    variants: ["E", "I", "G", "H"],
    current: "G",
  },
  "generated-flight-card.webp": {
    pos: "03",
    file: "generated-flight-card.webp",
    ratio: "3:4",
    variants: ["E", "F", "G", "I"],
    current: "F",
  },
  "voice-note-review.webp": {
    pos: "04",
    file: "voice-note-review.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "glass-tab-bar-photo.webp": {
    pos: "05",
    file: "glass-tab-bar-photo.webp",
    ratio: "3:4",
    variants: ["A", "E", "C", "D"],
    current: "D",
  },
  "glass-content-vs-navigation.webp": {
    pos: "06",
    file: "glass-content-vs-navigation.webp",
    ratio: "16:9",
    variants: ["E", "B", "C", "D"],
    current: "C",
  },
  "expressive-player-states.webp": {
    pos: "07",
    file: "expressive-player-states.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "B",
  },
  "retro-mixer-window.webp": {
    pos: "08",
    file: "retro-mixer-window.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "blueprint-api-landing.webp": {
    pos: "09",
    file: "blueprint-api-landing.webp",
    ratio: "16:9",
    variants: ["E", "F", "G", "H"],
    current: "F",
  },
  "command-palette-tracker.webp": {
    pos: "10",
    file: "command-palette-tracker.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "adaptive-mail-three-widths.webp": {
    pos: "11",
    file: "adaptive-mail-three-widths.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "B",
  },
  "accessible-payment-error.webp": {
    pos: "12",
    file: "accessible-payment-error.webp",
    ratio: "3:4",
    variants: ["E", "F", "G", "H"],
    current: "F",
  },
  "default-hero-vs-own-hero.webp": {
    pos: "13",
    file: "default-hero-vs-own-hero.webp",
    ratio: "16:9",
    variants: ["E", "F", "G", "H"],
    current: "F",
  },
  "trend-fit-map.webp": {
    pos: "14",
    file: "trend-fit-map.webp",
    ratio: "16:9",
    variants: ["E", "F", "G", "H"],
    current: "F",
  },
  "feature-flag-rollout.webp": {
    pos: "15",
    file: "feature-flag-rollout.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "C",
  },
};
