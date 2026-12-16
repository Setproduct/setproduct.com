// Registry of articles that have an image review mode. Each entry maps a post
// slug to the folder with candidates in `public/_review/<dir>/` and to its
// manifest. Adding a new article means adding one line here; the picker, the
// panel and the storage pick it up by slug.

import { M3E_REVIEW, M3E_REVIEW_SLUG, type ReviewEntry } from "./m3e-review";
import { TVC_REVIEW, TVC_REVIEW_SLUG } from "./tvc-review";
import { RETRO_REVIEW, RETRO_REVIEW_SLUG } from "./retro-review";
import { SKEUO_REVIEW, SKEUO_REVIEW_SLUG } from "./skeuo-review";

export type ReviewSet = {
  dir: string;
  entries: Record<string, ReviewEntry>;
  /**
   * Cover candidates. Inline frames live under `/blog/assets/<slug>/` and are
   * matched by `reviewForSrc`; the cover lives at `/blog/covers/<slug>.webp`
   * and is matched by `coverReviewForSrc`, so it needs its own slot.
   */
  cover?: ReviewEntry;
  /** Pickers show up in `npm run dev` without `?review` in the URL. */
  autoOn?: boolean;
};

export type ResolvedEntry = ReviewEntry & { name: string; slug: string; dir: string };

// TVC review is finished again (all 17 images approved), so it no longer turns
// on by itself. Set `autoOn: true` again only while a new batch is under review.
export const REVIEW_SETS: Record<string, ReviewSet> = {
  [M3E_REVIEW_SLUG]: { dir: "m3e", entries: M3E_REVIEW },
  [TVC_REVIEW_SLUG]: { dir: "tvc", entries: TVC_REVIEW },
  // Round three of the retro batch is installed (02 = A, 09 = A), so the pickers
  // are off again. The entry stays as the record of what landed.
  [RETRO_REVIEW_SLUG]: { dir: "retro", entries: RETRO_REVIEW },
  // Frames 04-13 of the skeuomorphism guide are under review: three candidates
  // each, nothing installed yet, so the pickers turn on by themselves locally.
  [SKEUO_REVIEW_SLUG]: {
    dir: "skeuo",
    entries: SKEUO_REVIEW,
    autoOn: true,
  },
};

/** A post has a review mode only while at least one image awaits a choice. */
export function hasReview(slug?: string): boolean {
  const set = slug ? REVIEW_SETS[slug] : undefined;
  return Boolean(set && Object.keys(set.entries).length > 0);
}

const ASSET_RE = /\/blog\/assets\/([a-z0-9-]+)\/([a-z0-9-]+\.webp)/;
const COVER_RE = /\/blog\/covers\/([a-z0-9-]+)\.webp$/;

export function reviewForSrc(src?: string): ResolvedEntry | null {
  if (!src) return null;
  const m = src.match(ASSET_RE);
  if (!m) return null;
  const set = REVIEW_SETS[m[1]];
  const entry = set?.entries[m[2]];
  return entry ? { ...entry, name: m[2], slug: m[1], dir: set.dir } : null;
}

/** Path of one candidate: `/_review/<dir>/<file-base>-<variant>.webp`. */
export function reviewSrc(entry: ResolvedEntry, variant: string) {
  const base = entry.name.replace(/\.webp$/, "");
  return `/_review/${entry.dir}/${base}-${variant}.webp`;
}

/** Cover candidates for the hero, matched on `/blog/covers/<slug>.webp`. */
export function coverReviewForSrc(src?: string): ResolvedEntry | null {
  if (!src) return null;
  const m = src.match(COVER_RE);
  if (!m) return null;
  const set = REVIEW_SETS[m[1]];
  const entry = set?.cover;
  return entry ? { ...entry, name: entry.file, slug: m[1], dir: set.dir } : null;
}
