"""Cycle 2 repair: canonical medians, lane split, missed-click recount.

Rules applied here (fixed before measurement, not tuned after):
  window      2026-08-27 .. 2026-11-26 from export (1), 3-month web search
  filter      impressions >= 200 and position <= 15
  dedupe      drop '#' anchors, drop /blog/covers|assets|authors,
              merge www + non-www per slug
  position    impression-weighted  sum(pos*imp)/sum(imp)
  groups      1-3, 4-6, 7-10, 11-15
  median      plain median of page CTR inside the group
  loss        imp * (median - ctr) / 100
  band rule   pages with position > 15 are excluded from the loss total
"""

import csv
import io
import os
import re
import statistics
import zipfile

BASE = "plans/gsc-2026-11-28"
MAIN = os.path.join(BASE, "setproduct.com-Performance-on-Search-2026-11-28 (1).zip")


def num(s):
    s = (s or "").strip().replace("\xa0", "").replace(" ", "").replace("%", "")
    if not s:
        return None
    try:
        return float(s.replace(",", "."))
    except ValueError:
        return None


def sheet(zpath, want):
    with zipfile.ZipFile(zpath) as zz:
        for info in zz.infolist():
            name = info.filename
            if not name.lower().endswith(".csv"):
                continue
            if want.lower() not in name.lower():
                continue
            raw = zz.read(info)
            for enc in ("utf-8-sig", "utf-8", "cp1251"):
                try:
                    return list(csv.reader(io.StringIO(raw.decode(enc))))
                except UnicodeDecodeError:
                    continue
    return []


def grp(p):
    if p < 4:
        return "1-3"
    if p < 7:
        return "4-6"
    if p < 11:
        return "7-10"
    if p < 16:
        return "11-15"
    return "16+"


def slug_of(url):
    m = re.search(r"/blog/([^/?#]+)", url)
    return m.group(1) if m else None


def load_canonical():
    rows = sheet(MAIN, "Страниц")[1:]
    acc = {}
    for r in rows:
        if len(r) < 5:
            continue
        url = r[0]
        if "#" in url:
            continue
        if re.search(r"/blog/(covers|assets|authors)/", url):
            continue
        s = slug_of(url)
        if not s:
            continue
        clk, imp, ctr, pos = num(r[1]) or 0, num(r[2]), num(r[3]), num(r[4])
        if imp is None or pos is None:
            continue
        a = acc.setdefault(s, {"clk": 0.0, "imp": 0.0, "posw": 0.0})
        a["clk"] += clk
        a["imp"] += imp
        a["posw"] += pos * imp
    out = {}
    for s, a in acc.items():
        if a["imp"] <= 0:
            continue
        out[s] = {
            "slug": s,
            "clk": a["clk"],
            "imp": a["imp"],
            "ctr": 100.0 * a["clk"] / a["imp"],
            "pos": a["posw"] / a["imp"],
        }
    return out


LANE1 = [
    "claymorphism-design-guide",
    "tabs-ui-design",
    "getting-your-first-startup-users",
    "how-much-does-guest-post-cost-2026",
    "top-7-ai-web-design-agencies-for-high-performance-websites",
    "how-to-get-cited-in-google-ai-overviews",
    "vectorstock-figma-plugin",
    "button-ui-design",
    "tooltip-ui-design",
]
LANE2 = ["best-analytics-dashboard-examples"]
LANE3 = ["best-saas-web-design-agencies-for-b2b-tech-brands"]

CYCLE1 = [
    "dashboard-ui-design",
    "empty-state-ui-design",
    "top-dashboard-design-examples-ideas",
    "toggle-switch-ui-design",
    "breadcrumbs-ui-design",
    "chip-ui-design",
    "slider-ui-design",
    "input-ui-design",
    "badge-ui-design",
    "button-ui-design",
    "avatar-ui-design",
    "tooltip-ui-design",
    "pricing-ui-design",
]


def main():
    pages = load_canonical()
    filt = [p for p in pages.values() if p["imp"] >= 200 and p["pos"] <= 15]
    med = {}
    n = {}
    for g in ("1-3", "4-6", "7-10", "11-15"):
        vals = [p["ctr"] for p in filt if grp(p["pos"]) == g]
        med[g] = statistics.median(vals) if vals else None
        n[g] = len(vals)

    print("CANONICAL MEDIANS, window 2026-08-27..2026-11-26")
    print("in-filter pages:", len(filt), "| clean slugs:", len(pages))
    for g in ("1-3", "4-6", "7-10", "11-15"):
        print(f"  {g:<6} n={n[g]:>3}  median={med[g]:.4f}%  threshold={med[g]/2:.4f}%")

    compat = {4: "4-6", 7: "7-10", 11: "11-15"}
    print("\nOLD MEDIANS STORED IN baseline.csv: 4-6 1.26 | 7-10 0.599 | 11-15 0.395 | out 0.168")

    def lane_report(name, slugs):
        """Loss sums only positive shortfalls: a page above its median
        cannot hand clicks back to a page that failed to earn them."""
        total = 0.0
        total_old = 0.0
        over = 0.0
        rows = []
        for s in slugs:
            p = pages.get(s)
            if not p:
                rows.append((s, None))
                continue
            g = grp(p["pos"])
            m = med.get(g)
            if m is None:
                rows.append((s, None))
                continue
            miss = p["imp"] * (m - p["ctr"]) / 100
            old_m = {"7-10": 0.599, "11-15": 0.395, "4-6": 1.26}.get(g, 0.168)
            miss_old = p["imp"] * (old_m - p["ctr"]) / 100
            excluded = p["pos"] > 15
            if not excluded:
                if miss > 0:
                    total += miss
                else:
                    over += miss
            if miss_old > 0:
                total_old += miss_old
            rows.append((s, dict(p=p, g=g, m=m, miss=miss, miss_old=miss_old, excluded=excluded)))
        print(f"\n--- {name} ---")
        for s, d in rows:
            if d is None:
                print(f"  {s:<54} NO DATA in canonical sheet")
                continue
            flag = ""
            if d["excluded"]:
                flag = "  << вне полосы, в сумму не входит"
            elif d["miss"] <= 0:
                flag = "  << выше медианы, в сумму не входит"
            print(f"  {s[:54]:<54} imp={d['p']['imp']:>7.0f} ctr={d['p']['ctr']:>5.2f}% "
                  f"pos={d['p']['pos']:>5.2f} {d['g']:>5} med={d['m']:>5.2f}% "
                  f"miss={d['miss']:>7.1f}{flag}")
        print(f"  TOTAL new (bands, positive only): {total:.1f} | "
              f"excess above median (not subtracted): {over:.1f} | "
              f"old medians, positive only: {total_old:.1f}")
        return total

    t1 = lane_report("LANE 1 snippet", LANE1)
    t2 = lane_report("LANE 2 body", LANE2)
    t3 = lane_report("LANE 3 probe", LANE3)
    print("\nGRAND TOTAL (new, bands only):", round(t1 + t2 + t3, 1))
    print("LANE1 old-median total for comparison: see above")

    print("\n--- CYCLE 1 PAGES under cycle 2 medians ---")
    for s in CYCLE1:
        p = pages.get(s)
        if not p:
            print(f"  {s:<50} NO DATA")
            continue
        g = grp(p["pos"])
        m = med.get(g)
        thr = m / 2 if m else None
        ok = (p["imp"] >= 200 and p["pos"] <= 15 and thr is not None and p["ctr"] < thr)
        verdict = "still candidate" if ok else "falls out"
        why = []
        if p["imp"] < 200:
            why.append("imp<200")
        if p["pos"] > 15:
            why.append("pos>15")
        if thr is not None and p["ctr"] >= thr:
            why.append("ctr>=half-median")
        print(f"  {s[:50]:<50} imp={p['imp']:>7.0f} ctr={p['ctr']:>5.2f}% pos={p['pos']:>5.2f} "
              f"{g:>5} thr={thr if thr is None else round(thr,3)} -> {verdict} {','.join(why)}")


if __name__ == "__main__":
    main()
