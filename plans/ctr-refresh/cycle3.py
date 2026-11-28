"""Cycle 3 numbers, reproducible. Run from the repo root.

  python3 plans/ctr-refresh/cycle3.py sheets 4      per-sheet sums of export (4)
  python3 plans/ctr-refresh/cycle3.py lengths       query-length split, four verdict pages
  python3 plans/ctr-refresh/cycle3.py coverage      coverage of every single-page export
  python3 plans/ctr-refresh/cycle3.py queue         next-cycle queue, edited pages excluded

Sources: plans/gsc-2026-11-28/*.zip through gsc.read(), canonical sheet (1)
through build_baseline.canonical()/medians(), plans/ctr-refresh/baseline.csv.
"""

import csv
import importlib.util
import os
import re
import sys

sys.path.insert(0, "plans/ctr-refresh")
import gsc  # noqa: E402

spec = importlib.util.spec_from_file_location("bb", "plans/ctr-refresh/build_baseline.py")
bb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bb)


def cycle_edited():
    """Every baseline.csv row edited, cleaned up or probed in cycles 1-2."""
    s = set()
    with open(bb.CSV_PATH, newline="", encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            if any(k in r["batch"] for k in ("edited", "hygiene", "probe")):
                s.add(r["slug"])
    return s

VERDICT = [("15", "effective-dashboard-design-principles"),
           ("32", "graphic-design-subscription-services"),
           ("33", "top-7-ui-ux-design-agencies-for-startups"),
           ("17", "where-to-launch-startup-2026")]
LONG = 4          # a query of 4+ words is "long"
COVER_MIN = 50.0  # coverage floor for the queue

CONTROL = [
    "top-tips-for-new-businesses-looking-to-strengthen-their-online-presence",
    "saas-subscription-waste", "stepper-ui-design", "ai-agent-ui-design-patterns",
    "why-apps-ux-is-getting-worse", "start-a-saas-business-with-no-money",
    "solo-founder-tech-stack-2026", "how-to-study-saas-dashboard-in-the-ai-era",
    "settings-ui-design",
]


def cols(head):
    hn = [gsc.norm(x).lower() for x in head]
    return ([i for i, x in enumerate(hn) if "клик" in x][0],
            [i for i, x in enumerate(hn) if "показ" in x][0])


def sheets(idx):
    for name, (head, rows) in gsc.read(idx).items():
        try:
            ci, ii = cols(head)
        except IndexError:
            continue
        print("%-20s rows=%4d clicks=%5.0f imp=%7.0f" % (
            name, len(rows), sum(gsc.num(r[ci]) for r in rows), sum(gsc.num(r[ii]) for r in rows)))


def queries(idx):
    head, rows = gsc.pick(gsc.read(idx), "Запросы")
    ci, ii = cols(head)
    return [(r[0], gsc.num(r[ci]), gsc.num(r[ii])) for r in rows]


def lengths():
    for idx, slug in VERDICT:
        q = queries(idx)
        tot = sum(x[2] for x in q)
        print("(%s) %s  imp=%.0f clicks=%.0f" % (idx, slug, tot, sum(x[1] for x in q)))
        for lo, hi, lab in ((1, 3, "1-3"), (4, 5, "4-5"), (6, 10 ** 6, "6+")):
            part = [x for x in q if lo <= len(x[0].split()) <= hi]
            print("   %-4s n=%4d imp=%7.0f (%5.1f%%) clicks=%.0f" % (
                lab, len(part), sum(x[2] for x in part), 100 * sum(x[2] for x in part) / tot,
                sum(x[1] for x in part)))
        lz = sum(x[2] for x in q if len(x[0].split()) >= LONG and x[1] == 0)
        print("   long zero-click %.0f of %.0f = %.1f%%" % (lz, tot, 100 * lz / tot))


def coverage():
    out = {}
    for z in sorted(os.listdir(gsc.DIR)):
        m = re.search(r"\((\d+)\)", z)
        idx = m.group(1) if m else "0"
        sh = gsc.read(idx)
        flt = [v for k, v in sh.items() if "ильтр" in k]
        page = [r for r in flt[0][1] if r and "траниц" in r[0]] if flt else []
        if not page or "/blog/" not in page[0][1]:
            continue
        slug = page[0][1].rstrip("/").split("/blog/")[-1]
        if not slug:
            continue
        head, rows = gsc.pick(sh, "Страницы")
        pimp = sum(gsc.num(r[2]) for r in rows if "#" not in r[0])
        qimp = sum(x[2] for x in queries(idx))
        out[slug] = (idx, pimp, qimp, 100 * qimp / pimp if pimp else 0.0)
    return out


def queue():
    pages = bb.canonical()
    med, _, _ = bb.medians(pages)
    edited = set(bb.MEASURED[:13]) | cycle_edited()
    cov = coverage()
    allq = []
    for s, p in pages.items():
        if p["imp"] < 200 or p["pos"] > 15:
            continue
        band = bb.grp(p["pos"])
        loss = p["imp"] * (med[band] - p["ctr"]) / 100
        if loss > 0:
            allq.append((loss, s, p, band))
    allq.sort(key=lambda x: -x[0])

    def total(xs):
        return "%d pages, %.1f" % (len(xs), sum(x[0] for x in xs))

    print("positive loss:        ", total(allq))
    e = [x for x in allq if x[1] in edited]
    print("minus edited:         ", total(e))
    rest = [x for x in allq if x[1] not in edited]
    c = [x for x in rest if x[1] in CONTROL]
    print("minus new control:    ", total(c))
    rest = [x for x in rest if x[1] not in CONTROL]
    low = [x for x in rest if x[1] in cov and cov[x[1]][3] < COVER_MIN]
    print("minus coverage < 50%: ", total(low))
    for x in low:
        print("    %s %.1f  coverage %.1f%% (%s)" % (x[1], x[0], cov[x[1]][3], cov[x[1]][0]))
    q = [x for x in rest if x not in low]
    print("QUEUE:                ", total(q))
    for i, (loss, s, p, band) in enumerate(q, 1):
        cv = "%.1f%% (%s)" % (cov[s][3], cov[s][0]) if s in cov else "no export"
        print("%2d | %s | %.1f | clicks %.0f | %s | %s" % (i, s, loss, p["clk"], band, cv))
    print("1-10: %.1f   11-%d: %.1f" % (sum(x[0] for x in q[:10]), len(q), sum(x[0] for x in q[10:])))


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "sheets":
        sheets(sys.argv[2])
    elif cmd == "lengths":
        lengths()
    elif cmd == "coverage":
        for s, v in sorted(coverage().items()):
            print("%-70s (%s) page %7.0f queries %7.0f coverage %5.1f%%" % (s, v[0], v[1], v[2], v[3]))
    elif cmd == "queue":
        queue()
    else:
        print(__doc__)
