// Local-only manifest for the image review mode of the prompt input guide.
// Candidates are generated with Seedream v5.5 in the Minimalist style, four
// variants each, from `.tmp-gen/batch-pi.mjs`.
//
// `current` stays empty while the batch is under review: no candidate has been
// copied into `public/blog/assets/prompt-input-ui-design/` yet, so there is no
// shipped frame to open on. The picker falls back to variant A, and the "в
// статье" marker stays off until the author picks and the file ships.
//
// The cover is not listed here: the hero renders it through `next/image`, not
// through MDXImage, so the picker cannot sit in its slot. Cover candidates are
// judged from `public/_review/prompt-input/sheet-00-prompt-input-cover.webp`.
//
// Candidates live in `public/_review/prompt-input/` (gitignored) and are named
// `<file>-<variant>.webp`, the exact path the picker builds.

import type { ReviewEntry } from "./m3e-review";

export const PI_REVIEW_SLUG = "prompt-input-ui-design";

/**
 * Cover slot. Not part of `PI_REVIEW`: that record is keyed by the file name
 * inside `public/blog/assets/<slug>/`, and the cover lives at
 * `/blog/covers/<slug>.webp`, so the two are matched by different rules.
 */
export const PI_REVIEW_COVER: ReviewEntry = {
  pos: "00",
  file: "prompt-input-cover.webp",
  ratio: "16:9",
  variants: ["A", "B", "C", "D"],
  current: "",
};

export const PI_REVIEW: Record<string, ReviewEntry> = {
  "plain-input-vs-prompt-input.webp": {
    pos: "01",
    file: "plain-input-vs-prompt-input.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-anatomy.webp": {
    pos: "02",
    file: "prompt-input-anatomy.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-send-target-size.webp": {
    pos: "03",
    file: "prompt-input-send-target-size.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
};
