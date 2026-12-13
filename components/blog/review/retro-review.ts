// Local-only manifest for the image review mode of the retro UI design guide.
// Frames are generated with Seedream v5.5 in the HDR style at 2K, four variants
// each, from `.tmp-gen/batch-retro-seedream.mjs`.
//
// `current` is the variant sitting in the article. A picker shows up only for a
// frame listed here, and only while the set carries `autoOn` in the registry or
// the URL has `?review`. The batch is installed, so the pickers are off.
//
// Round two reopened 03, 09 and 14 because the shipped versions did not match
// the text (a synth where the prose describes a recorder, four unrelated
// products instead of four industries, five empty checkboxes where the prose
// counts six ticked ones). Picks: 03 = A, 09 = B, 14 = C. All three landed under
// new file names, as the project rule requires.
//
// Round one picks, shipped by hand: 05 = B, 06 = D, 07 = D, 08 = D, 10 = C,
// 11 = A, 12 = A, 13 = C. Frames 01, 02 and 04 were accepted and shipped by
// hand and never had a slot. The cover is accepted too and needs no slot.
//
// Candidates live in `public/_review/retro/` (gitignored) and are named
// `<file>-<variant>.webp`, the exact path the picker builds. The keys below are
// the file names currently used in the article, so `reviewForSrc` still binds a
// picker when `?review` asks for one.

import type { ReviewEntry } from "./m3e-review";

export const RETRO_REVIEW_SLUG = "retro-ui-design-guide";

export const RETRO_REVIEW: Record<string, ReviewEntry> = {
  "03-tactile-hardware-recorder.webp": {
    pos: "03",
    file: "03-tactile-hardware-recorder.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "A",
  },
  "09-who-ships-it-grid-v2.webp": {
    pos: "09",
    file: "09-who-ships-it-grid-v2.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "B",
  },
  "14-ship-checklist-window-v2.webp": {
    pos: "14",
    file: "14-ship-checklist-window-v2.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "C",
  },
};
