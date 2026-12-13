// Local-only manifest for the image review mode of the retro UI design guide.
// Frames are generated with Seedream v5.5 in the HDR style at 2K, four variants
// each, from `.tmp-gen/batch-retro-seedream.mjs`.
//
// `current` stays empty while a frame is under review: the picker opens on
// variant A and the bar says «выберите вариант». A letter in `current` means
// that exact candidate has been copied into `public/blog/assets/` and is the
// frame the reader sees, so the bar can offer «вернуть <letter>».
//
// Round two is in progress: frames 03, 09 and 14 were regenerated from rewritten
// prompts because the shipped versions did not match the article (a synth where
// the text describes a recorder, four wrong industries, five empty checkboxes
// where the text counts six ticked ones). All three open on variant A again.
//
// Round one picks, already shipped by hand and therefore not in this set:
// 05 = B, 06 = D, 07 = D, 08 = D, 09 = B, 10 = C, 11 = A, 12 = A, 13 = C, 14 = C.
// Frames 01, 02 and 04 were accepted and shipped by hand and never had a slot.
// The cover is accepted too and needs no slot.
//
// Candidates live in `public/_review/retro/` (gitignored) and are named
// `<file>-<variant>.webp`, the exact path the picker builds. Only the three
// frames below have candidates: the set carries `autoOn`, so any extra entry
// would put a picker on a frame the author has already approved.

import type { ReviewEntry } from "./m3e-review";

export const RETRO_REVIEW_SLUG = "retro-ui-design-guide";

export const RETRO_REVIEW: Record<string, ReviewEntry> = {
  "03-tactile-hardware-player.webp": {
    pos: "03",
    file: "03-tactile-hardware-player.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "09-who-ships-it-grid.webp": {
    pos: "09",
    file: "09-who-ships-it-grid.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "14-ship-checklist-window.webp": {
    pos: "14",
    file: "14-ship-checklist-window.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
};
