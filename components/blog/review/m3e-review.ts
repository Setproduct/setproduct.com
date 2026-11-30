// Local-only manifest for the image review mode of the M3E guide.
//
// Six inline images were regenerated for the November 30 revision, three
// candidates each (A, B, C). The manifest maps the shipped file name to the
// variant that is currently in the article, so the picker opens on the frame
// the reader sees.
//
// Files live in `public/_review/m3e/` (gitignored) and are produced from
// `plans/m3e-guide/v6/candidates/` at the same aspect the article uses, so a
// candidate is judged in the exact slot it will occupy.

export type ReviewEntry = {
  /** Position number in the plan, e.g. "04". */
  pos: string;
  /** File name in public/blog/assets, without the folder. */
  file: string;
  /** Aspect marker used in the article, for the picker's label. */
  ratio: string;
  variants: string[];
  /** Variant currently copied into public/blog/assets. */
  current: string;
};

export const M3E_REVIEW_SLUG = "material-3-expressive-guide";

export const M3E_REVIEW: Record<string, ReviewEntry> = {
  "m3e-home-hero-action-864.webp": {
    pos: "01",
    file: "m3e-home-hero-action-864.webp",
    ratio: "4:5",
    variants: ["A", "B", "C"],
    current: "A",
  },
  "m3e-toggle-bold-morph-states-864.webp": {
    pos: "04",
    file: "m3e-toggle-bold-morph-states-864.webp",
    ratio: "1:1",
    variants: ["A", "B", "C"],
    current: "B",
  },
  "m3e-fab-menu-today-list.webp": {
    pos: "10",
    file: "m3e-fab-menu-today-list.webp",
    ratio: "16:9",
    variants: ["A", "B", "C"],
    current: "A",
  },
  "m3e-photo-editor-pill-toolbar-864.webp": {
    pos: "12",
    file: "m3e-photo-editor-pill-toolbar-864.webp",
    ratio: "2:3",
    variants: ["A", "B", "C"],
    current: "C",
  },
  "m3e-rounded-container-square-table.webp": {
    pos: "15",
    file: "m3e-rounded-container-square-table.webp",
    ratio: "16:9",
    variants: ["A", "B", "C"],
    current: "B",
  },
  "m3e-migration-steps.webp": {
    pos: "18",
    file: "m3e-migration-steps.webp",
    ratio: "16:9",
    variants: ["A", "B", "C"],
    current: "B",
  },
};

export const M3E_FILES = Object.keys(M3E_REVIEW);

const ASSET_RE = /\/blog\/assets\/material-3-expressive-guide\/([a-z0-9-]+\.webp)/;

export function reviewForSrc(src?: string): (ReviewEntry & { name: string }) | null {
  if (!src) return null;
  const m = src.match(ASSET_RE);
  if (!m) return null;
  const entry = M3E_REVIEW[m[1]];
  return entry ? { ...entry, name: m[1] } : null;
}
