"""GSC export reader for the ctr-refresh cycle 2 repair work.

Usage:
  python3 plans/ctr-refresh/gsc.py page <zip-index>          page totals + top queries
  python3 plans/ctr-refresh/gsc.py queries <zip-index> [n]   raw query rows
  python3 plans/ctr-refresh/gsc.py brand <zip-index>         brand vs general split

Zip index is the number in the file name, e.g. 4 for "...2026-11-28 (4).zip".
"""

import csv
import io
import glob
import os
import re
import sys
import zipfile

DIR = "plans/gsc-2026-11-28"


def zpath(idx):
    if idx == "0":
        return os.path.join(DIR, "setproduct.com-Performance-on-Search-2026-11-28.zip")
    return os.path.join(DIR, "setproduct.com-Performance-on-Search-2026-11-28 (%s).zip" % idx)


def decode(raw):
    for enc in ("utf-8-sig", "utf-8", "cp1251"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", "replace")


def read(idx):
    out = {}
    with zipfile.ZipFile(zpath(idx)) as zz:
        for n in zz.namelist():
            if not n.lower().endswith(".csv"):
                continue
            rows = list(csv.reader(io.StringIO(decode(zz.read(n)))))
            if not rows:
                continue
            head = [h.strip() for h in rows[0]]
            out[n.split("/")[-1]] = (head, rows[1:])
    return out


def num(s):
    s = (s or "").replace(",", ".").replace("\u00a0", "").replace("%", "").strip()
    try:
        return float(s)
    except ValueError:
        return 0.0


def norm(s):
    """GSC headers mix Latin and Cyrillic lookalikes: normalise before matching."""
    return (s or "").replace("K", "К").replace("k", "к").replace("P", "Р").lower()


def pick(sheets, *names):
    for name, (head, rows) in sheets.items():
        h = [norm(x) for x in head]
        if all(any(x.lower() in y for y in h) for x in names):
            return head, rows
    return None, None


def col(head, *cands):
    for i, h in enumerate(head):
        hn = norm(h)
        for c in cands:
            if norm(c) in hn:
                return i
    return None


def page_totals(sheets):
    head, rows = pick(sheets, "страниц", "клики")
    if rows is None:
        head, rows = pick(sheets, "top pages")
    if rows is None:
        return None
    ic = col(head, "клики", "clicks")
    ii = col(head, "показы", "impressions")
    ip = col(head, "позиция", "position")
    iu = col(head, "url", "популярные", "page")
    if None in (ic, ii, ip):
        return None
    res = []
    for r in rows:
        if len(r) <= max(filter(None, [ic, ii, ip])):
            continue
        res.append({
            "url": r[iu] if iu is not None else "",
            "clicks": num(r[ic]),
            "imp": num(r[ii]),
            "pos": num(r[ip]),
        })
    return res


def query_rows(sheets):
    head, rows = pick(sheets, "запрос", "клики")
    if rows is None:
        head, rows = pick(sheets, "top queries")
    if rows is None:
        return []
    iq = col(head, "запрос", "query", "популярные")
    ic = col(head, "клики", "clicks")
    ii = col(head, "показы", "impressions")
    ip = col(head, "позиция", "position")
    if None in (iq, ic, ii, ip):
        return []
    out = []
    for r in rows:
        if len(r) <= 1:
            continue
        out.append({
            "q": r[iq] if iq is not None else r[0],
            "clicks": num(r[ic]),
            "imp": num(r[ii]),
            "pos": num(r[ip]),
        })
    return out


BRAND = re.compile(r"vectorstock|vector stock|setproduct|figma plugin", re.I)


def show_page(idx):
    s = read(idx)
    tot = page_totals(s)
    qs = query_rows(s)
    print("== zip (%s) ==" % idx)
    if tot:
        for t in tot[:6]:
            ctr = (100.0 * t["clicks"] / t["imp"]) if t["imp"] else 0.0
            print("  PAGE %-72s imp=%7.0f clk=%4.0f ctr=%.2f%% pos=%.2f"
                  % (t["url"][:72], t["imp"], t["clicks"], ctr, t["pos"]))
    print("  queries:", len(qs), " sum imp in sheet:", int(sum(q["imp"] for q in qs)))
    tot_imp = sum(q["imp"] for q in qs) or 1
    for q in sorted(qs, key=lambda x: -x["imp"])[:12]:
        ctr = (100.0 * q["clicks"] / q["imp"]) if q["imp"] else 0.0
        share = 100.0 * q["imp"] / tot_imp
        print("   %6.0f %3.0f %6.2f%% %5.2f  %5.1f%%  %s"
              % (q["imp"], q["clicks"], ctr, q["pos"], share, q["q"]))


def show_queries(idx, n=40):
    qs = query_rows(read(idx))
    for q in sorted(qs, key=lambda x: -x["imp"])[:int(n)]:
        ctr = (100.0 * q["clicks"] / q["imp"]) if q["imp"] else 0.0
        print("%7.0f %4.0f %6.2f%% %6.2f  %s" % (q["imp"], q["clicks"], ctr, q["pos"], q["q"]))


def show_brand(idx):
    qs = query_rows(read(idx))
    b = [q for q in qs if BRAND.search(q["q"])]
    g = [q for q in qs if not BRAND.search(q["q"])]
    allimp = sum(q["imp"] for q in qs) or 1
    for label, grp in (("BRAND", b), ("GENERAL", g)):
        imp = sum(q["imp"] for q in grp)
        clk = sum(q["clicks"] for q in grp)
        ctr = (100.0 * clk / imp) if imp else 0.0
        wpos = (sum(q["pos"] * q["imp"] for q in grp) / imp) if imp else 0.0
        print("%-8s n=%3d imp=%6.0f clk=%4.0f ctr=%5.2f%% wpos=%5.2f share=%5.1f%%"
              % (label, len(grp), imp, clk, ctr, wpos, 100.0 * imp / allimp))
    print("\n-- brand rows --")
    for q in sorted(b, key=lambda x: -x["imp"])[:20]:
        ctr = (100.0 * q["clicks"] / q["imp"]) if q["imp"] else 0.0
        print("%7.0f %4.0f %6.2f%% %6.2f  %s" % (q["imp"], q["clicks"], ctr, q["pos"], q["q"]))


if __name__ == "__main__":
    cmd = sys.argv[1]
    idx = sys.argv[2]
    if cmd == "page":
        show_page(idx)
    elif cmd == "queries":
        show_queries(idx, sys.argv[3] if len(sys.argv) > 3 else 40)
    elif cmd == "brand":
        show_brand(idx)
