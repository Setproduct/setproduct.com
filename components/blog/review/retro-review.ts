// Local-only review manifest. Round three rewrote frames 02 and 09 for edition 3
// and both landed as variant A. Nothing awaits a pick, so the set stays off and
// keeps only the record of what shipped.
//
// Round one: 05 = B, 06 = D, 07 = D, 08 = D, 10 = C, 11 = A, 12 = A, 13 = C.
// Round two: 03 = A, 09 = B, 14 = C.
// Round three: 02 = A, 09 = A.
// Frames 01, 04 and the cover never had picker slots.

import type { ReviewEntry } from "./m3e-review";

export const RETRO_REVIEW_SLUG = "retro-ui-design-guide";

export const RETRO_REVIEW: Record<string, ReviewEntry> = {
  "02-six-eras-timeline.webp": {
    pos: "02",
    file: "02-six-eras-timeline.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "09-who-ships-it-grid-v3.webp": {
    pos: "09",
    file: "09-who-ships-it-grid-v3.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
};
