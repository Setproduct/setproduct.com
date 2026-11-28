"""Gate 1 diagnosis for all 15 'soft' UI Design pages.

For each: coverage, junk share, honest missed clicks computed from
human-query impressions only, top clean queries, and A/B/D/E signal.
"""
import csv
import io
import os
import re
import sys
import zipfile

ARCHIVE_DIR = "plans/gsc-2026-11-28"

PAGES = {
    "top-dashboard-design-examples-ideas": ("(18)", 18962, 63, 0.57),
    "chip-ui-design": ("(19)", 14333, 92, 0.93),
    "input-ui-design": ("(20)", 13681, 94, 0.93),
    "badge-ui-design": ("(21)", 8294, 52, 0.93),
    "breadcrumbs-ui-design": ("(22)", 11342, 38, 0.53),
    "dashboard-ui-design": ("(10)", 15797, 64, 0.53),
    "empty-state-ui-design": ("(7)", 10166, 37, 0.53),
    "button-ui-design": ("(23)", 8487, 33, 0.53),
    "tooltip-ui-design": ("(24)", 5939, 22, 0.53),
    "avatar-ui-design": ("(25)", 4274, 31, 0.93),
    "toggle-switch-ui-design": ("(26)", 20041, 102, 0.53),
    "how-to-study-saas-dashboard-in-the-ai-era": ("(6)", 1467, 5, 0.53),
    "pricing-ui-design": ("(27)", 2055, 10, 0.53),
    "strikethrough-text-deserves-more-love-in-ui": ("(28)", 2541, 14, 0.57),
    "slider-ui-design": ("(29)", 6688, 35, 0.53),
}

SCRAPE = [
    r"^(best practices|looking for|any recommendations|what do design teams|we.re building)",
    r"(operator dashboard|for task tracking web apps|ui prompt example)",
    r'^[%+"]',
    r"(saasframe|suede|facebook internal)",
    r"(full set of empty and error states)",
    r"\u00b7",
    r"^(loopfront|authenticateis|setle|vibbio|vidlab7)",
    r"(product features reporting dashboards)",
]


def entry_name(info):
    try:
        return info.filename.encode("cp437").decode("cp866")
    except Exception:
        return info.filename


def read_text(zf, info):
    data = zf.read(info)
    for enc in ("utf-8-sig", "cp1251", "utf-8"):
        try:
            return data.decode(enc)
        except UnicodeDecodeError:
            continue
    return data.decode("utf-8", "replace")


def num(s):
    s = (s or "").replace("\u00a0", "").replace(" ", "").replace("%", "").replace(",", ".")
    try:
        return float(s)
    except ValueError:
        return 0.0


def open_archive(label):
    for p in os.listdir(ARCHIVE_DIR):
        if p.endswith(".zip") and "(%s)" % label.strip("()") in p:
            return zipfile.ZipFile(os.path.join(ARCHIVE_DIR, p))
    return None


def queries(zf):
    info = next((i for i in zf.infolist() if "Запрос" in entry_name(i)), None)
    if info is None:
        return []
    rows = list(csv.reader(io.StringIO(read_text(zf, info))))
    head = [c.strip().lower() for c in rows[0]]
    ci = next((i for i, h in enumerate(head) if "клик" in h), 1)
    ii = next((i for i, h in enumerate(head) if "показ" in h), 2)
    pi = next((i for i, h in enumerate(head) if "позиц" in h), 4)
    out = []
    for r in rows[1:]:
        if len(r) <= max(ci, ii, pi) or not r[0].strip():
            continue
        out.append(
            {
                "q": r[0].strip().lower(),
                "clk": num(r[ci]),
                "imp": num(r[ii]),
                "pos": num(r[pi]),
            }
        )
    return out


def is_scrape(q):
    return any(re.search(p, q) for p in SCRAPE)


def main():
    only = sys.argv[1:] or list(PAGES)
    for slug in only:
        label, tot_imp, tot_clk, med = PAGES[slug]
        zf = open_archive(label)
        if zf is None:
            print("%s -- archive %s missing" % (slug, label))
            continue
        rows = queries(zf)
        human = [r for r in rows if not is_scrape(r["q"])]
        hi = sum(r["imp"] for r in human)
        hc = sum(r["clk"] for r in human)
        ctr = 100.0 * hc / hi if hi else 0.0
        missed = hi * (med - ctr) / 100.0 if hi else 0.0
        cover = 100.0 * sum(r["imp"] for r in rows) / tot_imp if tot_imp else 0
        print("=" * 86)
        print("%s  %s" % (slug, label))
        print(
            "  page %d clk / %d imp / %.2f%% / med %.2f%%   | coverage %.1f%%   | queries %d"
            % (tot_clk, tot_imp, 100.0 * tot_clk / tot_imp, med, cover, len(rows))
        )
        print(
            "  human %d imp / %d clk -> ctr %.2f%%  honest missed %.1f"
            % (hi, hc, ctr, missed)
        )
        human.sort(key=lambda r: -r["imp"])
        print("  top clean queries:")
        for r in human[:8]:
            print(
                "    %5d imp  pos %5.2f  clk %3d   %s"
                % (r["imp"], r["pos"], r["clk"], r["q"][:66])
            )
        best = [r for r in human if r["clk"] == 0 and r["imp"] >= 40]
        best.sort(key=lambda r: (r["pos"], -r["imp"]))
        print("  50+ imp zero-click, sorted by best position:")
        for r in best[:5]:
            print(
                "    pos %5.2f  %5d imp   %s" % (r["pos"], r["imp"], r["q"][:66])
            )
        zf.close()


if __name__ == "__main__":
    main()
