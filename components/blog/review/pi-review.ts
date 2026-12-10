// Local-only manifest for the image review mode of the prompt input guide.
// Candidates are generated with Seedream v5.5 in the Minimalist style, four
// variants each, from `.tmp-gen/batch-pi.mjs`.
//
// `current` stays empty while the batch is under review: no candidate has been
// copied into `public/blog/assets/prompt-input-ui-design/` yet, so there is no
// shipped frame to open on. The picker falls back to variant A, and the "в
// статье" marker stays off until the author picks and the file ships.
//
// The cover sits in its own slot (see `PI_REVIEW_COVER`) because the hero
// renders it through `next/image`, not through MDXImage.
//
// Candidates live in `public/_review/prompt-input/` (gitignored) and are named
// `<file>-<variant>.webp`, the exact path the picker builds.

import type { ReviewEntry } from "./m3e-review";

export const PI_REVIEW_SLUG = "prompt-input-ui-design";

/**
 * Cover slot. Not part of `PI_REVIEW`: that record is keyed by the file name
 * inside `public/blog/assets/<slug>/`, and the cover lives at
 * `/blog/covers/<slug>.webp`, so the two are matched by different rules.
 *
 * The set under review keeps one component and varies its material, so a letter
 * is a different physical treatment of the same bar, not a different object:
 * A neumorphic soft plastic, B frosted glass slab, C machined aluminium,
 * D glossy gel UI.
 */
export const PI_REVIEW_COVER: ReviewEntry = {
  pos: "00",
  file: "prompt-input-cover-skeu2.webp",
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
  "prompt-input-auto-grow.webp": {
    pos: "04",
    file: "prompt-input-auto-grow.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-empty-state.webp": {
    pos: "05",
    file: "prompt-input-empty-state.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-ime-composition.webp": {
    pos: "06",
    file: "prompt-input-ime-composition.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-drop-zone.webp": {
    pos: "07",
    file: "prompt-input-drop-zone.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-file-card-states.webp": {
    pos: "08",
    file: "prompt-input-file-card-states.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-mention-menu.webp": {
    pos: "09",
    file: "prompt-input-mention-menu.webp",
    ratio: "2:3",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-context-ring.webp": {
    pos: "10",
    file: "prompt-input-context-ring.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-mode-pill.webp": {
    pos: "11",
    file: "prompt-input-mode-pill.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-model-picker.webp": {
    pos: "12",
    file: "prompt-input-model-picker.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-nine-states.webp": {
    pos: "13",
    file: "prompt-input-nine-states.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-send-to-stop.webp": {
    pos: "14",
    file: "prompt-input-send-to-stop.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-voiceover-status.webp": {
    pos: "15",
    file: "prompt-input-voiceover-status.webp",
    ratio: "16:9",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-dictation-vs-voice.webp": {
    pos: "16",
    file: "prompt-input-dictation-vs-voice.webp",
    ratio: "1:1",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-mobile-plus-menu.webp": {
    pos: "17",
    file: "prompt-input-mobile-plus-menu.webp",
    ratio: "3:4",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
  "prompt-input-anti-patterns.webp": {
    pos: "18",
    file: "prompt-input-anti-patterns.webp",
    ratio: "3:2",
    variants: ["A", "B", "C", "D"],
    current: "",
  },
};
