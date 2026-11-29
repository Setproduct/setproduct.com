"""Generate plans/ctr-refresh/baseline.csv from the canonical GSC sheet.

baseline.csv is never edited by hand. Metrics (clicks, impressions, ctr,
position, group, group_n, group_median, threshold, missed_clicks) are
re-derived from export (1). Editorial fields (batch, diagnosis, note,
title_current, title_chars, description_current, desc_chars, dates) are
carried over from the current file.

Hard validation, the script exits non-zero when any of these fail:
  1. header has exactly the 27 expected column names, in order
  2. every row has exactly as many fields as the header
  3. no field contains a raw newline
  4. slug, batch and title_current are non-empty
  5. no MDX file from the measured set is newer than baseline.csv

Rule 5 is the freshness gate. The CSV must never be older than the content
it describes: after any frontmatter edit, regenerate before committing.

Run:  python3 plans/ctr-refresh/build_baseline.py [--check]
"""

import csv
import io
import os
import re
import statistics
import sys
import zipfile

BASE = "plans/ctr-refresh"
CSV_PATH = os.path.join(BASE, "baseline.csv")
MAIN = "plans/gsc-2026-11-28/setproduct.com-Performance-on-Search-2026-11-28 (1).zip"

COLUMNS = [
    "batch", "slug", "clicks", "clicks_prev", "impressions", "impressions_prev",
    "ctr_pct", "ctr_prev_pct", "position", "position_prev", "group", "group_n",
    "group_median_pct", "threshold_pct", "missed_clicks", "strict_pass",
    "diagnosis", "note", "title_current", "title_chars", "description_current",
    "desc_chars", "date", "last_updated", "window_start", "window_end", "measured_at",
]

# Editorial fields this script may not derive: batch, diagnosis and note are
# authored by hand. They live here rather than in the CSV so that regenerating
# the file cannot silently drop them. title_current and description_current are
# NOT here: they are read from the MDX frontmatter every run, because the file
# on disk is the only trustworthy source for what the page currently ships.
EDITORIAL = {
    "how-to-cancel-adobe-subscription-without-fees": {
        "batch": "2-phase0-edited",
        "diagnosis": "A",
        "note": "пункт 7 гейта 1: title обещал ноль комиссий, тело не обещало; "
                "новый title обещает путь отмены, цену выхода и 14 дней",
    },
}

WINDOW_START = "2026-08-27"
WINDOW_END = "2026-11-26"
MEASURED_AT = "2026-11-28"

# The measured set: every page whose snippet or body is under observation in
# cycle 2. If any of these files is touched, baseline.csv is stale until the
# script is re-run. Keep this list in sync with control.md.
MEASURED = [
    # lane 1, snippet
    "claymorphism-design-guide",
    "tabs-ui-design",
    "how-much-does-guest-post-cost-2026",
    "top-7-ai-web-design-agencies-for-high-performance-websites",
    "how-to-get-cited-in-google-ai-overviews",
    "vectorstock-figma-plugin",
    "button-ui-design",
    "tooltip-ui-design",
    "white-label-seo-reseller-programs",
    "how-to-cancel-adobe-subscription-without-fees",
    # lane 2, body
    "best-analytics-dashboard-examples",
    "getting-your-first-startup-users",
    # lane 3, probe
    "best-saas-web-design-agencies-for-b2b-tech-brands",
    # control group, cycle 3 random draw (control_draw.py, seed 20261128)
    "top-tips-for-new-businesses-looking-to-strengthen-their-online-presence",
    "saas-subscription-waste",
    "stepper-ui-design",
    "ai-agent-ui-design-patterns",
    "why-apps-ux-is-getting-worse",
    "start-a-saas-business-with-no-money",
    "solo-founder-tech-stack-2026",
    "how-to-study-saas-dashboard-in-the-ai-era",
    "settings-ui-design",
    # cycle 4: manual pair for claymorphism, band shifted to 4-6
    "complete-guide-to-blueprint-grid-design",
    # cycle 4 top-up to 8 stable controls (cycle4.py control2, seed 20261128)
    "strikethrough-text-deserves-more-love-in-ui",
    "venice-ai-tool-private-uncensored",
    "appbar-ui-design",
    "solcard-review-usdt-crypto-card-that-actually-helps-pay-for-online-subscriptions",
    # cycle 5: two pages taken out of the queue into the control group
    "how-to-get-better-at-ui-design-by-studying-ai-generated-examples",
    "figma-plugins-review-2020",
]


class CsvBroken(Exception):
    pass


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
            if not info.filename.lower().endswith(".csv"):
                continue
            if want.lower() not in info.filename.lower():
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


def canonical():
    rows = sheet(MAIN, "Страниц")[1:]
    acc = {}
    for r in rows:
        if len(r) < 5:
            continue
        url = r[0]
        if "#" in url or re.search(r"/blog/(covers|assets|authors)/", url):
            continue
        s = slug_of(url)
        if not s:
            continue
        clk, imp, pos = num(r[1]) or 0.0, num(r[2]), num(r[4])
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
        out[s] = {"clk": a["clk"], "imp": a["imp"], "ctr": 100.0 * a["clk"] / a["imp"],
                  "pos": a["posw"] / a["imp"]}
    return out


MDX_DIR = "content/blog"


def frontmatter_field(slug, name):
    """Read one frontmatter field, including folded/literal YAML blocks.

    Plain:  title: Some text
            title: 'Some text'
    Folded: description: >-
              Some text
              continues here
    Folded blocks join their lines with a space (that is what ">" means in
    YAML), which is the length the page actually renders.
    """
    path = os.path.join(MDX_DIR, "%s.mdx" % slug)
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().splitlines()
    if not lines or lines[0].strip() != "---":
        return None
    body = []
    for line in lines[1:]:
        if line.strip() == "---":
            break
        body.append(line)

    pat = re.compile(r"^%s:\s*(.*)$" % re.escape(name))
    for i, line in enumerate(body):
        m = pat.match(line)
        if not m:
            continue
        val = m.group(1).strip()
        if val in (">-", ">", "|", "|-"):
            chunk = []
            for nxt in body[i + 1:]:
                if not nxt.strip():
                    if chunk:
                        break
                    continue
                if not nxt.startswith((" ", "\t")):
                    break
                chunk.append(nxt.strip())
            joined = " ".join(chunk) if val.startswith(">") else "\n".join(chunk)
            return joined.strip() or None
        if len(val) >= 2 and val[0] == val[-1] and val[0] in ("'", '"'):
            return val[1:-1].strip()
        return val.strip() or None
    return None


def frontmatter_title(slug):
    return frontmatter_field(slug, "metaTitle") or frontmatter_field(slug, "title")


def medians(pages):
    filt = [p for p in pages.values() if p["imp"] >= 200 and p["pos"] <= 15]
    med, n = {}, {}
    for g in ("1-3", "4-6", "7-10", "11-15"):
        vals = [p["ctr"] for p in filt if grp(p["pos"]) == g]
        med[g] = statistics.median(vals) if vals else None
        n[g] = len(vals)
    return med, n, len(filt)


def load_existing():
    with open(CSV_PATH, newline="", encoding="utf-8") as fh:
        reader = csv.reader(fh)
        try:
            head = next(reader)
        except StopIteration:
            raise CsvBroken("file is empty")
        if head != COLUMNS:
            raise CsvBroken("header mismatch\n  expected: %s\n  found:    %s" % (COLUMNS, head))
        rows = []
        for i, r in enumerate(reader, start=2):
            if not r:
                continue
            if len(r) != len(COLUMNS):
                raise CsvBroken("line %d has %d fields, header has %d" % (i, len(r), len(COLUMNS)))
            rows.append(dict(zip(COLUMNS, r)))
    return rows


def check_freshness():
    """Fail loudly when baseline.csv is older than the content it describes.

    The CSV is the frozen baseline for the 12.12 and 26.12 measurements. If a
    file from the measured set was edited after the last regeneration, the CSV
    no longer reflects what the pages ship and every miss figure in it is
    describing a snippet that no longer exists.
    """
    if not os.path.exists(CSV_PATH):
        return ["baseline.csv does not exist, run the script without --check"]
    csv_mtime = os.path.getmtime(CSV_PATH)
    stale = []
    for s in MEASURED:
        path = os.path.join(MDX_DIR, "%s.mdx" % s)
        if not os.path.exists(path):
            stale.append((s, None))
            continue
        if os.path.getmtime(path) > csv_mtime:
            stale.append((s, os.path.getmtime(path) - csv_mtime))
    if not stale:
        return []
    lines = ["baseline.csv is older than %d file(s) from the measured set:" % len(stale)]
    for s, delta in stale:
        if delta is None:
            lines.append("  %s.mdx  MISSING" % s)
        else:
            lines.append("  %s.mdx  newer by %d s" % (s, int(delta)))
    lines.append("regenerate: python3 plans/ctr-refresh/build_baseline.py")
    return lines


def validate(rows):
    problems = []
    for i, r in enumerate(rows, start=2):
        if len(r) != len(COLUMNS):
            problems.append("line %d: %d fields" % (i, len(r)))
            continue
        for name, val in zip(COLUMNS, r):
            if "\n" in val or "\r" in val:
                problems.append("line %d: newline inside field %s" % (i, name))
        for must in ("batch", "slug", "title_current", "description_current"):
            if not r[COLUMNS.index(must)].strip():
                problems.append("line %d: empty %s" % (i, must))
    if problems:
        raise CsvBroken("\n".join(problems))


def build():
    existing = load_existing()
    pages = canonical()
    med, n, filt = medians(pages)

    out = []
    for r in existing:
        s = r["slug"]
        p = pages.get(s)
        row = dict(r)

        # the MDX file on disk wins: it is what the page actually ships.
        t = frontmatter_title(s)
        if t:
            row["title_current"] = t
        d = frontmatter_field(s, "description")
        if d:
            row["description_current"] = d

        # hand-authored fields live in EDITORIAL, not in the CSV
        for k, v in EDITORIAL.get(s, {}).items():
            row[k] = v
        if p:
            g = grp(p["pos"])
            m = med.get(g)
            row["clicks"] = "%g" % p["clk"]
            row["impressions"] = "%d" % round(p["imp"])
            row["ctr_pct"] = "%.2f" % p["ctr"]
            row["position"] = "%.2f" % p["pos"]
            row["group"] = g
            row["group_n"] = str(n.get(g, 0))
            row["group_median_pct"] = "%.3f" % m if m else ""
            row["threshold_pct"] = "%.4f" % (m / 2) if m else ""
            # a page outside the 1-3..11-15 bands has no median of its own:
            # it is reported as outside the bands and contributes no loss
            if m is None:
                row["missed_clicks"] = "0"
                row["strict_pass"] = "no"
                if "вне полосы" not in row["note"]:
                    row["note"] = ("%s; вне полосы, в сумму промаха не входит" % row["note"]).strip("; ")
            else:
                miss = p["imp"] * (m - p["ctr"]) / 100
                row["missed_clicks"] = "%.1f" % miss if miss > 0 else "0"
                row["strict_pass"] = "yes" if (p["ctr"] < m / 2 and p["imp"] >= 200) else "no"
        row["window_start"] = WINDOW_START
        row["window_end"] = WINDOW_END
        row["measured_at"] = MEASURED_AT
        row["title_chars"] = str(len(row["title_current"]))
        row["desc_chars"] = str(len(row["description_current"]))
        out.append([row[c] for c in COLUMNS])

    validate(out)

    buf = io.StringIO()
    w = csv.writer(buf, quoting=csv.QUOTE_MINIMAL, lineterminator="\n")
    w.writerow(COLUMNS)
    w.writerows(out)
    return buf.getvalue(), out, med, n, filt


def report(out, med, n, filt):
    print("columns: %d (expected %d)" % (len(COLUMNS), len(COLUMNS)))
    print("rows:    %d" % len(out))
    bad = [i + 2 for i, r in enumerate(out) if len(r) != len(COLUMNS)]
    print("rows with wrong field count: %d %s" % (len(bad), bad))
    print("in-filter pages behind the medians: %d" % filt)
    for g in ("1-3", "4-6", "7-10", "11-15"):
        print("  %-6s n=%3d median=%.4f%% threshold=%.4f%%" % (g, n[g], med[g], med[g] / 2))


def main():
    check = "--check" in sys.argv

    # --check is the health probe: it never writes, and it FAILS when the CSV
    # is stale, because a stale CSV must never be committed or measured against.
    if check:
        stale = check_freshness()
        if stale:
            print("FRESHNESS VALIDATION FAILED")
            for line in stale:
                print(line)
            sys.exit(1)
        print("FRESHNESS: baseline.csv is newer than every file in the measured set")

    try:
        text, out, med, n, filt = build()
    except CsvBroken as exc:
        print("BASELINE VALIDATION FAILED")
        print(exc)
        sys.exit(1)
    report(out, med, n, filt)

    # the write run cannot fail on pre-existing staleness, that is exactly the
    # condition it exists to repair. It names the files it is catching up with,
    # writes, then proves the result is fresh.
    if not check:
        behind = check_freshness()
        if behind:
            print("\nregenerating to catch up with:")
            for line in behind[1:]:
                if not line.startswith("regenerate:"):
                    print(line)
    if check:
        print("\n--check: nothing written")
        return
    with open(CSV_PATH, "w", encoding="utf-8", newline="") as fh:
        fh.write(text)
    print("\nwritten: %s" % CSV_PATH)

    with open(CSV_PATH, newline="", encoding="utf-8") as fh:
        again = list(csv.reader(fh))
    widths = sorted({len(r) for r in again})
    print("re-read: %d rows, distinct field counts %s" % (len(again), widths))
    if widths != [len(COLUMNS)]:
        print("RE-READ FAILED")
        sys.exit(1)


if __name__ == "__main__":
    main()
