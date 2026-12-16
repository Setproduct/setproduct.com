// Local-only manifest for the image review mode of the skeuomorphism guide.
//
// Frames 04 to 12 landed from the first pick (04 = B, 05 = C, 06 = B, 07 = A,
// 08 = B, 09 = B, 10 = B, 11 = B, 12 = C). Frame 13 was regenerated as a
// tactile interface checklist panel, three candidates (A, B, C) with
// seedream-v5-5 at 2K, and is the only slot still awaiting a pick. Nothing has
// been copied into public/blog/assets for it yet, so `current` is empty and the
// picker opens on the first variant.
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
    current: "",
  },
};
