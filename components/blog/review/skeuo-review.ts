// Local-only manifest for the image review mode of the skeuomorphism guide.
//
// Every frame is picked and installed, so the pickers stay off and the entry
// keeps only the record of what shipped.
//
// First pick: 04 = B, 05 = C, 06 = B, 07 = A, 08 = B, 09 = B, 10 = B, 11 = B,
// 12 = C. Frame 13 was regenerated as a tactile interface checklist panel and
// picked second: 13 = B.
//
// Files live in `public/_review/skeuo/` (gitignored) and follow the review
// naming `<asset-file-base>-<variant>.webp`, built by `reviewSrc`.

import type { ReviewEntry } from "./m3e-review";

export const SKEUO_REVIEW_SLUG = "skeuomorphism-design-guide";

export const SKEUO_REVIEW: Record<string, ReviewEntry> = {
  "13-ship-checklist-notebook.webp": {
    pos: "13",
    file: "13-ship-checklist-notebook.webp",
    ratio: "3:4",
    variants: ["A", "B", "C"],
    current: "B",
  },
};
