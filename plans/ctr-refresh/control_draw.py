"""Random control group for cycle 3, reproducible.

Run from the repo root:
  python3 plans/ctr-refresh/control_draw.py

Every number printed here comes from the canonical GSC sheet
(plans/gsc-2026-11-28/... (1).zip, sheet "Страницы") through
build_baseline.canonical() and build_baseline.medians().

Method, fixed before the draw:
  1. Edited side = the 13 pages in lanes 1-3 (build_baseline.MEASURED[:13]).
  2. Pool = pages in the filter (impressions >= 200, position <= 15) that
     a. are not on the edited side and not in any cycle 1-2 batch marked
        edited, hygiene or probe in baseline.csv;
     b. are not a next-cycle candidate (absolute loss >= 5 clicks);
     c. had no commit to their MDX file on or after 2026-11-14;
     d. have CTR at or above half of their band median (acceptance floor);
     e. are not design-skills-for-ai-agents-compared (4.01x outlier).
     CTR is used only as the lower floor in (d). There is no upper filter,
     so pages below the median stay in the pool.
  3. Strata = (band, category). Category is the frontmatter `category`.
  4. Edited pages are processed in slug order. For each stratum the pool is
     sorted by slug and drawn with random.Random(SEED).sample without
     replacement, so two edited pages in one stratum never get the same
     control. Ties cannot occur: the draw is positional on a sorted list.
  5. An edited page whose stratum is empty stays unmatched and is listed.
"""

import csv
import importlib.util
import os
import random
import subprocess

SEED = 20261128
CUTOFF_DATE = "2026-11-14"
LOSS_CANDIDATE = 5.0
OUTLIER = "design-skills-for-ai-agents-compared"

spec = importlib.util.spec_from_file_location("bb", "plans/ctr-refresh/build_baseline.py")
bb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bb)


def touched_since(date):
    out = subprocess.run(
        ["git", "log", "--since=%s" % date, "--name-only", "--pretty=format:", "--", "content/blog"],
        capture_output=True, text=True).stdout.split()
    return {os.path.basename(x)[:-4] for x in out if x.endswith(".mdx")}


def cycle_edited():
    s = set()
    with open(bb.CSV_PATH, newline="", encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            if any(k in r["batch"] for k in ("edited", "hygiene", "probe")):
                s.add(r["slug"])
    return s


def main():
    pages = bb.canonical()
    med, n, _ = bb.medians(pages)
    edited = bb.MEASURED[:13]
    excluded = set(edited) | cycle_edited() | {OUTLIER}
    recent = touched_since(CUTOFF_DATE)

    pool = {}
    dropped = {"edited": 0, "candidate": 0, "recent": 0, "floor": 0}
    for s, p in pages.items():
        if p["imp"] < 200 or p["pos"] > 15:
            continue
        band = bb.grp(p["pos"])
        m = med[band]
        ratio = p["ctr"] / m
        loss = max(0.0, p["imp"] * (m - p["ctr"]) / 100)
        if s in excluded:
            dropped["edited"] += 1
            continue
        if loss >= LOSS_CANDIDATE:
            dropped["candidate"] += 1
            continue
        if s in recent:
            dropped["recent"] += 1
            continue
        if ratio < 0.5:
            dropped["floor"] += 1
            continue
        cat = bb.frontmatter_field(s, "category") or "-"
        pool.setdefault((band, cat), []).append(s)

    print("seed %d, pool strata %d, dropped %s" % (SEED, len(pool), dropped))
    rng = random.Random(SEED)
    need = {}
    for s in sorted(edited):
        p = pages[s]
        key = (bb.grp(p["pos"]), bb.frontmatter_field(s, "category") or "-")
        need.setdefault(key, []).append(s)

    rows, unmatched = [], []
    for key in sorted(need):
        cands = sorted(pool.get(key, []))
        k = len(need[key])
        picks = rng.sample(cands, min(k, len(cands))) if cands else []
        for i, e in enumerate(need[key]):
            if i < len(picks):
                rows.append((e, picks[i], key, len(cands)))
            else:
                unmatched.append((e, key, len(cands)))

    print("\n| Правленая | Контроль | Полоса | Категория | Пул страты | Показы | CTR | Поз. | Медиана | Отношение |")
    print("|---|---|---|---|---|---|---|---|---|---|")
    for e, c, (band, cat), size in rows:
        p = pages[c]
        print("| `%s` | `%s` | %s | %s | %d | %d | %.2f%% | %.2f | %.4f%% | %.2fx |" % (
            e, c, band, cat, size, round(p["imp"]), p["ctr"], p["pos"], med[band], p["ctr"] / med[band]))
    print("\nunmatched:")
    for e, (band, cat), size in unmatched:
        print("  %s  stratum %s / %s, pool %d" % (e, band, cat, size))
    ratios = [pages[c]["ctr"] / med[k[0]] for _, c, k, _ in rows]
    print("\nmatched %d, min ratio %.2fx, max %.2fx, all >= 0.5x: %s" % (
        len(rows), min(ratios), max(ratios), all(r >= 0.5 for r in ratios)))


if __name__ == "__main__":
    main()
