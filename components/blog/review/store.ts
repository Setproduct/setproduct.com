// Local-only storage for the review mode. The author scrolls a long article
// and comes back, so a choice has to survive a reload; localStorage keeps it
// per browser without touching the repo.
//
// Keys are plan positions ("04", "12"), not array indexes, so a renumbering of
// the article cannot silently move a saved choice onto another image.

// One key per post: positions restart at "01" in every article. The M3E key
// keeps its old name so the author's saved picks survive the generalisation.
function keyFor(slug: string) {
  return slug === "material-3-expressive-guide"
    ? "m3e-review-selection-v2"
    : `review-selection-${slug}`;
}

export type Selection = Record<string, string>;

function read(slug: string): Selection {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(keyFor(slug));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: Selection = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([k, v]) => {
      if (typeof v === "string") out[k] = v;
    });
    return out;
  } catch {
    return {};
  }
}

function write(slug: string, sel: Selection) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(keyFor(slug), JSON.stringify(sel));
  } catch {
    /* private mode, ignore */
  }
}

export function loadSelection(slug: string): Selection {
  return read(slug);
}

export function saveChoice(slug: string, pos: string, variant: string) {
  const sel = read(slug);
  sel[pos] = variant;
  write(slug, sel);
}

export function clearSelection(slug: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(keyFor(slug));
  } catch {
    /* ignore */
  }
}
