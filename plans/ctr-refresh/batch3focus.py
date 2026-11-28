"""Focused check: which query families does each snippet actually answer?

For the three soft pages, group the visible clean queries by whether the head
term they target appears in the current title / metaTitle / description.
"""
import csv
import io
import os
import re
import zipfile

ARCHIVE_DIR = "plans/gsc-2026-11-28"

TARGETS = {
    "dashboard-ui-design": "(10)",
    "empty-state-ui-design": "(7)",
    "how-to-study-saas-dashboard-in-the-ai-era": "(6)",
}

JUNK = re.compile(r"^[%+\"]|loopfront|authenticateis|setle\.app|vibbio|vidlab7|^\+|^\"")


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
        out.append({"q": r[0].strip().lower(), "clk": num(r[ci]), "imp": num(r[ii]), "pos": num(r[pi])})
    return out


def open_archive(label):
    for p in os.listdir(ARCHIVE_DIR):
        if p.endswith(".zip") and "(%s)" % label.strip("()") in p:
            return zipfile.ZipFile(os.path.join(ARCHIVE_DIR, p))
    return None


def family(q):
    q = re.sub(r"[^a-z0-9 ]", " ", q)
    words = [w for w in q.split() if len(w) > 2]
    for head in ("empty state", "empty states"):
        if q.strip().startswith(head):
            return "empty state"
    if "dashboard" in words:
        if "layout" in words:
            return "dashboard layout"
        if "pattern" in words:
            return "dashboard pattern"
        if "example" in words:
            return "dashboard example"
        if "kpi" in words:
            return "dashboard kpi"
        return "dashboard other"
    return "other"


for slug, label in TARGETS.items():
    zf = open_archive(label)
    print("=" * 80)
    print(slug)
    if zf is None:
        print("  archive missing")
        continue
    rows = [r for r in queries(zf) if not JUNK.search(r["q"])]
    fam = {}
    for r in rows:
        k = family(r["q"])
        d = fam.setdefault(k, {"imp": 0.0, "clk": 0.0, "n": 0})
        d["imp"] += r["imp"]
        d["clk"] += r["clk"]
        d["n"] += 1
    total = sum(d["imp"] for d in fam.values())
    print("  total clean query impressions: %d" % total)
    for k, d in sorted(fam.items(), key=lambda kv: -kv[1]["imp"]):
        share = 100.0 * d["imp"] / total if total else 0
        ctr = 100.0 * d["clk"] / d["imp"] if d["imp"] else 0
        print("    %-18s %6d imp  %5.1f%%  ctr %5.2f%%  n=%d" % (k, d["imp"], share, ctr, d["n"]))
    zf.close()
