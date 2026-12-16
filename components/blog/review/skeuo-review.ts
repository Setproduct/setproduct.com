// Local-only manifest for the image review mode of the skeuomorphism guide.
//
// Frames 04 to 13 are under review: three candidates each (A, B, C) generated
// with seedream-v5-5 at 2K. Nothing has been copied into public/blog/assets
// yet, so `current` is empty and the picker opens on the first variant.
//
// Files live in `public/_review/skeuo/` (gitignored) and follow the review
// naming `<asset-file-base>-<variant>.webp`, built by `reviewSrc`.

import type { ReviewEntry } from "./m3e-review";

export const SKEUO_REVIEW_SLUG = "skeuomorphism-design-guide";

export const SKEUO_REVIEW: Record<string, ReviewEntry> = {
  "04-never-left-audio-plugin.webp": {
    pos: "04",
    file: "04-never-left-audio-plugin.webp",
    ratio: "3:4",
    variants: ["A", "B", "C"],
    current: "",
  },
  "05-anatomy-five-layers.webp": {
    pos: "05",
    file: "05-anatomy-five-layers.webp",
    ratio: "1:1",
    variants: ["A", "B", "C"],
    current: "",
  },
  "06-component-recipes-grid.webp": {
    pos: "06",
    file: "06-component-recipes-grid.webp",
    ratio: "16:9",
    variants: ["A", "B", "C"],
    current: "",
  },
  "07-icons-grid-4x3.webp": {
    pos: "07",
    file: "07-icons-grid-4x3.webp",
    ratio: "16:9",
    variants: ["A", "B", "C"],
    current: "",
  },
  "08-icon-construction.webp": {
    pos: "08",
    file: "08-icon-construction.webp",
    ratio: "1:1",
    variants: ["A", "B", "C"],
    current: "",
  },
  "09-dashboard-one-tactile.webp": {
    pos: "09",
    file: "09-dashboard-one-tactile.webp",
    ratio: "3:2",
    variants: ["A", "B", "C"],
    current: "",
  },
  "10-indicator-closeup.webp": {
    pos: "10",
    file: "10-indicator-closeup.webp",
    ratio: "3:4",
    variants: ["A", "B", "C"],
    current: "",
  },
  "11-usability-cost-contrast.webp": {
    pos: "11",
    file: "11-usability-cost-contrast.webp",
    ratio: "3:4",
    variants: ["A", "B", "C"],
    current: "",
  },
  "12-dosage-three-levels.webp": {
    pos: "12",
    file: "12-dosage-three-levels.webp",
    ratio: "16:9",
    variants: ["A", "B", "C"],
    current: "",
  },
  "13-ship-checklist-notebook.webp": {
    pos: "13",
    file: "13-ship-checklist-notebook.webp",
    ratio: "3:4",
    variants: ["A", "B", "C"],
    current: "",
  },
};
