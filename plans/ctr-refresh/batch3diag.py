"""Gate 1 diagnosis for the three 'soft' UI Design pages whose exports exist.

For each page: coverage (share of page impressions explained by the query
export), junk share (scraped title concatenations), top real queries, and
whether any head query is missing from the current snippet wording.
"""
import csv
import io
import os
import re
import sys
import zipfile

ARCHIVE_DIR = "plans/gsc-2026-11-28"

TARGETS = {
    "dashboard-ui-design": "(10)",
    "empty-state-ui-design": "(7)",
    "how-to-study-saas-dashboard-in-the-ai-era": "(6)",
}

# canonical page totals from canonical2.py (window 27.08-26.11.2026)
PAGE = {
    "dashboard-ui-design": {"clk": 64, "imp": 15797, "ctr": 0.41, "pos": 7.98, "med": 0.53},
    "empty-state-ui-design": {"clk": 37, "imp": 10166, "ctr": 0.36, "pos": 8.09, "med": 0.53},
    "how-to-study-saas-dashboard-in-the-ai-era": {"clk": 5, "imp": 1467, "ctr": 0.34, "pos": 7.92, "med": 0.53},
}

JUNK = re.compile(
    r"(loopfront|authenticateis|setle\.app|vibbio|vidlab7|\.com |\||\u00b7|"
    r"^\+\"|products? features|reporting dashboards analytics)",
    re.I,
)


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


def open_archive(label):
    for path in os.listdir(ARCHIVE_DIR):
        if not path.endswith(".zip"):
            continue
        if "(%s)" % label.strip("()") in path:
            return zipfile.ZipFile(os.path.join(ARCHIVE_DIR, path))
    return None


def num(s):
    s = (s or "").replace("\u00a0", "").replace(" ", "").replace("%", "")
    s = s.replace(",", ".")
    try:
        return float(s)
    except ValueError:
        return 0.0


def queries(zf):
    target = None
    for info in zf.infolist():
        if "Запрос" in entry_name(info):
            target = info
            break
    if target is None:
        return []
    text = read_text(zf, target)
    rows = list(csv.reader(io.StringIO(text)))
    if not rows:
        return []
    head = [c.strip().lower() for c in rows[0]]
    qi = 0
    ci = next((i for i, h in enumerate(head) if "клик" in h), 1)
    ii = next((i for i, h in enumerate(head) if "показ" in h), 2)
    ti = next((i for i, h in enumerate(head) if "ctr" in h), 3)
    pi = next((i for i, h in enumerate(head) if "позиц" in h), 4)
    out = []
    for r in rows[1:]:
        if len(r) <= max(qi, ci, ii, ti, pi):
            continue
        q = r[qi].strip()
        if not q:
            continue
        out.append(
            {
                "q": q,
                "clk": num(r[ci]),
                "imp": num(r[ii]),
                "ctr": num(r[ti]),
                "pos": num(r[pi]),
            }
        )
    return out


def main():
    for slug, label in TARGETS.items():
        zf = open_archive(label)
        print("=" * 84)
        if zf is None:
            print("%s -- archive %s not found" % (slug, label))
            continue
        rows = queries(zf)
        p = PAGE[slug]
        qimp = sum(r["imp"] for r in rows)
        qclk = sum(r["clk"] for r in rows)
        junk = [r for r in rows if JUNK.search(r["q"])]
        junk_imp = sum(r["imp"] for r in junk)
        print("%s  %s" % (slug, label))
        print(
            "  page: %d clicks / %d impressions / %.2f%% / pos %.2f / median %.2f%% / threshold %.3f%%"
            % (p["clk"], p["imp"], p["ctr"], p["pos"], p["med"], p["med"] / 2)
        )
        print("  queries in export: %d" % len(rows))
        print("  coverage: %.1f%% of impressions (%d of %d)" % (100.0 * qimp / p["imp"], qimp, p["imp"]))
        print("  clicks in export: %d of %d" % (qclk, p["clk"]))
        print("  junk rows: %d, %.1f%% of export impressions" % (len(junk), 100.0 * junk_imp / qimp if qimp else 0))
        clean = [r for r in rows if not JUNK.search(r["q"])]
        clean.sort(key=lambda r: -r["imp"])
        print("  --- top clean queries by impressions ---")
        for r in clean[:14]:
            print(
                "    %6d imp  %5.2f%%  pos %5.2f  clicks %3d  %s"
                % (r["imp"], r["ctr"], r["pos"], r["clk"], r["q"][:70])
            )
        zero = [r for r in clean if r["clk"] == 0 and r["imp"] >= 50]
        zero.sort(key=lambda r: -r["imp"])
        print("  --- 50+ impressions, zero clicks: %d queries ---" % len(zero))
        for r in zero[:10]:
            print("    %6d imp  pos %5.2f  %s" % (r["imp"], r["pos"], r["q"][:70]))
        zf.close()


if __name__ == "__main__":
    main()
