// Local-only storage for the review mode. The author scrolls a long article
// and comes back, so a choice has to survive a reload; localStorage keeps it
// per browser without touching the repo.
//
// Keys are plan positions ("04", "12"), not array indexes, so a renumbering of
// the article cannot silently move a saved choice onto another image.

const KEY = "m3e-review-selection-v2";

export type Selection = Record<string, string>;

function read(): Selection {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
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

function write(sel: Selection) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(sel));
  } catch {
    /* private mode, ignore */
  }
}

export function loadSelection(): Selection {
  return read();
}

export function saveChoice(pos: string, variant: string) {
  const sel = read();
  sel[pos] = variant;
  write(sel);
}

export function clearSelection() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
