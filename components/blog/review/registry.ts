// Registry of articles that have an image review mode. Each entry maps a post
// slug to the folder with candidates in `public/_review/<dir>/` and to its
// manifest. Adding a new article means adding one line here; the picker, the
// panel and the storage pick it up by slug.

import { M3E_REVIEW, M3E_REVIEW_SLUG, type ReviewEntry } from "./m3e-review";
import { TVC_REVIEW, TVC_REVIEW_SLUG } from "./tvc-review";
import { RETRO_REVIEW, RETRO_REVIEW_SLUG } from "./retro-review";
import { SKEUO_REVIEW, SKEUO_REVIEW_SLUG } from "./skeuo-review";
import { TRENDS_COVER, TRENDS_REVIEW, TRENDS_REVIEW_SLUG } from "./trends-review";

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
  // Every frame of the skeuomorphism guide is picked and installed, so the
  // pickers are off. The entry stays as the record of what landed.
  [SKEUO_REVIEW_SLUG]: { dir: "skeuo", entries: SKEUO_REVIEW },
  // Round six of the trends hub is installed (09 = F, 12 = F, 13 = F,
  // 14 = F), so the pickers are off again. The entry stays as the record.
  [TRENDS_REVIEW_SLUG]: {
    dir: "trends",
    entries: TRENDS_REVIEW,
    cover: TRENDS_COVER,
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
  // The cover file may be named differently from the post slug.
  const slug = REVIEW_SETS[m[1]]
    ? m[1]
    : Object.keys(REVIEW_SETS).find((s) => REVIEW_SETS[s].cover?.file === `${m[1]}.webp`);
  if (!slug) return null;
  const set = REVIEW_SETS[slug];
  const entry = set.cover;
  return entry ? { ...entry, name: entry.file, slug, dir: set.dir } : null;
}
