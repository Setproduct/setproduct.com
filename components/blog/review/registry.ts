// Registry of articles that have an image review mode. Each entry maps a post
// slug to the folder with candidates in `public/_review/<dir>/` and to its
// manifest. Adding a new article means adding one line here; the picker, the
// panel and the storage pick it up by slug.

import { M3E_REVIEW, M3E_REVIEW_SLUG, type ReviewEntry } from "./m3e-review";
import { TVC_REVIEW, TVC_REVIEW_SLUG } from "./tvc-review";

export type ReviewSet = {
  dir: string;
  entries: Record<string, ReviewEntry>;
  /** Pickers show up in `npm run dev` without `?review` in the URL. */
  autoOn?: boolean;
};

export type ResolvedEntry = ReviewEntry & { name: string; slug: string; dir: string };

export const REVIEW_SETS: Record<string, ReviewSet> = {
  [M3E_REVIEW_SLUG]: { dir: "m3e", entries: M3E_REVIEW },
  [TVC_REVIEW_SLUG]: { dir: "tvc", entries: TVC_REVIEW, autoOn: true },
};

export function hasReview(slug?: string): boolean {
  return Boolean(slug && REVIEW_SETS[slug]);
}

const ASSET_RE = /\/blog\/assets\/([a-z0-9-]+)\/([a-z0-9-]+\.webp)/;

export function reviewForSrc(src?: string): ResolvedEntry | null {
  if (!src) return null;
  const m = src.match(ASSET_RE);
  if (!m) return null;
  const set = REVIEW_SETS[m[1]];
  const entry = set?.entries[m[2]];
  return entry ? { ...entry, name: m[2], slug: m[1], dir: set.dir } : null;
}
