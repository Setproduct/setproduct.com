// Local-only manifest for the image review mode of the retro UI design guide.
// Ten frames were generated with Seedream v5.5 in the HDR style at 2K, four
// variants each, from `.tmp-gen/batch-retro-seedream.mjs`.
//
// `current` stays empty while the batch is under review: no candidate has been
// copied into `public/blog/assets/retro-ui-design-guide/` yet, so there is no
// shipped frame to open on. The picker falls back to variant A.
//
// Frames 01-04 are already accepted and shipped one at a time by hand, so they
// are not part of this batch. The cover is accepted too and needs no slot.
//
// Candidates live in `public/_review/retro/` (gitignored) and are named
// `<file>-<variant>.webp`, the exact path the picker builds.

import type { ReviewEntry } from "./m3e-review";

export const RETRO_REVIEW_SLUG = "retro-ui-design-guide";

export const RETRO_REVIEW: Record<string, ReviewEntry> = {
  "05-type-system-bank.webp": {
    pos: "05",
    file: "05-type-system-bank.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "B",
  },
  "06-type-terminal-devtool.webp": {
    pos: "06",
    file: "06-type-terminal-devtool.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "D",
  },
  "07-type-pixel-weather.webp": {
    pos: "07",
    file: "07-type-pixel-weather.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "D",
  },
  "08-type-y2k-shop.webp": {
    pos: "08",
    file: "08-type-y2k-shop.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "D",
  },
  "09-who-ships-it-grid.webp": {
    pos: "09",
    file: "09-who-ships-it-grid.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "B",
  },
  "10-anatomy-one-control.webp": {
    pos: "10",
    file: "10-anatomy-one-control.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "C",
  },
  "11-usability-cost-contrast.webp": {
    pos: "11",
    file: "11-usability-cost-contrast.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "12-where-it-breaks-split.webp": {
    pos: "12",
    file: "12-where-it-breaks-split.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "13-dosing-three-levels.webp": {
    pos: "13",
    file: "13-dosing-three-levels.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "C",
  },
  "14-ship-checklist-window.webp": {
    pos: "14",
    file: "14-ship-checklist-window.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "C",
  },
};
