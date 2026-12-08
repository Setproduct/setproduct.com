// Local-only manifest for the image review mode of the tabs vs segmented
// control vs chips guide. Candidates are generated with Seedream v5.5 in the
// Minimalist style. Approved positions are saved under new file names in
// public/blog/assets and drop out of this list.
//
// December 8 revision: the mistakes grid went from four items to eight and the
// release checklist from four points to ten. Both were regenerated, the author
// picked 16 = B and 17 = A, and the picks shipped under new file names:
// `eight-control-mistakes.webp` and `ten-point-controls-checklist.webp`.
// All 17 positions are approved again, so this list is empty.
//
// Candidates live in `public/_review/tvc/` (gitignored).

import type { ReviewEntry } from "./m3e-review";

export const TVC_REVIEW_SLUG = "tabs-vs-segmented-control-vs-chips";

export const TVC_REVIEW: Record<string, ReviewEntry> = {};
