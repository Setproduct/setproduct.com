#!/usr/bin/env python3
"""All numbers for the M3E guide. Reads GSC zips from plans/m3e-guide/gsc/ and prints everything.

Inputs:
  gsc/regex-material.zip  page filter = regex material|m3|expressive, 3 months
  gsc/m3e-canvas.zip      page = www /freebies/m3e-canvas, 3 months
  gsc/site-all.zip        whole site, last 3 months vs previous 3 months
  ../button-group-setproduct.com-Performance-on-Search-2026-10-11/  button-group-guide (older period)

Usage: python3 plans/m3e-guide/metrics.py [section]
  sections: all (default), sources, intents, pages, canvas, devices, oldposts, words, text FILE
"""
import csv, io, re, sys, zipfile, glob, os
from collections import defaultdict, OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
GSC = os.path.join(HERE, "gsc")
QUERY_RE = re.compile(r"material|m3|expressive", re.I)


def read_zip(name, member):
    zf = zipfile.ZipFile(os.path.join(GSC, name))
    for n in zf.namelist():
        if n.startswith(member):
            return list(csv.reader(io.StringIO(zf.read(n).decode("utf-8-sig"))))
    return []


def num(s):
    s = s.replace("%", "").replace(",", ".").strip()
    try:
        return float(s)
    except ValueError:
        return 0.0


# Intent rules: first match wins. Order matters.
INTENTS = OrderedDict([
    ("canvas_nav",      r"ca[nm]?va?s\b|canva\b|画布|inkiai|lnkiai"),
    ("m3e_concept",     r"^m3e$|m3e (design|core|android|web)|material 3 expressive|material expressive|m3 expressive|^m3\?\?$"),
    ("m3e_code",        r"m3e github|github m3e|compose|jetpack|android"),
    ("figma_kit",       r"(material|m3|google).*(figma|kit|sketch|xd)|(figma|kit).*(material|m3)"),
    ("material_you",    r"material you"),
    ("vs_framework",    r" vs |versus"),
    ("material_ui_lib", r"material[ -]?ui|mui|ui material|meterial|metrial|material3|material design (library|system|apps|builder)|google material"),
    ("liquid_glass",    r"liquid glass"),
])


def classify(q):
    for k, rx in INTENTS.items():
        if re.search(rx, q, re.I):
            return k
    return "noise"


def site_queries():
    rows = read_zip("site-all.zip", "Запросы")
    out = []
    for r in rows[1:]:
        if QUERY_RE.search(r[0]):
            out.append(dict(q=r[0], c=num(r[1]), c0=num(r[2]), i=num(r[3]), i0=num(r[4]), pos=num(r[7])))
    return out


def page_queries():
    rows = read_zip("regex-material.zip", "Запросы")
    return [dict(q=r[0], c=num(r[1]), i=num(r[2]), pos=num(r[4])) for r in rows[1:]]


def sec_sources():
    print("== SOURCES")
    for z in sorted(glob.glob(os.path.join(GSC, "*.zip"))):
        f = read_zip(os.path.basename(z), "Фильтры")
        print(os.path.basename(z), "|", " ; ".join(",".join(r) for r in f[1:]))


def sec_intents():
    print("== INTENTS, queries matching regex in query text (site-all, last 3m vs prev 3m)")
    agg = defaultdict(lambda: [0, 0, 0, 0, 0, []])
    for r in site_queries():
        a = agg[classify(r["q"])]
        a[0] += 1; a[1] += r["c"]; a[2] += r["c0"]; a[3] += r["i"]; a[4] += r["i0"]; a[5].append(r["q"])
    print(f"{'intent':16} {'n':>3} {'clk':>6} {'clk0':>5} {'imp':>7} {'imp0':>6}  examples")
    for k in list(INTENTS) + ["noise"]:
        if k in agg:
            a = agg[k]
            print(f"{k:16} {a[0]:3d} {a[1]:6.0f} {a[2]:5.0f} {a[3]:7.0f} {a[4]:6.0f}  {'; '.join(a[5][:4])}")
    print()
    print("== INTENTS, all queries landing on material|m3|expressive pages (regex-material, 3m)")
    agg = defaultdict(lambda: [0, 0, 0, []])
    for r in page_queries():
        a = agg[classify(r["q"])]
        a[0] += 1; a[1] += r["c"]; a[2] += r["i"]; a[3].append((r["i"], r["q"]))
    print(f"{'intent':16} {'n':>3} {'clk':>6} {'imp':>7}  top by impressions")
    for k in list(INTENTS) + ["noise"]:
        if k in agg:
            a = agg[k]
            top = "; ".join(q for _, q in sorted(a[3], reverse=True)[:6])
            print(f"{k:16} {a[0]:3d} {a[1]:6.0f} {a[2]:7.0f}  {top}")
    print()
    print("== M3E concept + code queries, full list (regex-material)")
    for r in sorted(page_queries(), key=lambda r: -r["i"]):
        if classify(r["q"]) in ("m3e_concept", "m3e_code", "material_you", "vs_framework"):
            print(f"  {r['q']:45} clk {r['c']:4.0f} imp {r['i']:5.0f} pos {r['pos']:5.1f}")


def sec_pages():
    print("== PAGES for material|m3|expressive page filter (merged www / non-www, anchors folded)")
    rows = read_zip("regex-material.zip", "Страницы")
    agg = defaultdict(lambda: [0, 0])
    for r in rows[1:]:
        u = re.sub(r"^https://(www\.)?setproduct\.com", "", r[0]).split("#")[0]
        if r[0].startswith("https://app."):
            u = "app:" + u
        agg[u][0] += num(r[1]); agg[u][1] += num(r[2])
    for u, (c, i) in sorted(agg.items(), key=lambda x: -x[1][1]):
        print(f"  {u:60} clk {c:5.0f} imp {i:6.0f}")
    print("  anchors on m3e-canvas (impressions):")
    for r in rows[1:]:
        if "m3e-canvas#" in r[0]:
            print(f"    {r[0].split('setproduct.com')[1]:45} {('www' if '//www.' in r[0] else 'bare'):4} imp {num(r[2]):5.0f}")


def sec_canvas():
    print("== M3E CANVAS (www only, as exported)")
    rows = read_zip("m3e-canvas.zip", "Запросы")
    tot_c = sum(num(r[1]) for r in rows[1:]); tot_i = sum(num(r[2]) for r in rows[1:])
    by = defaultdict(lambda: [0, 0])
    for r in rows[1:]:
        k = classify(r[0]); by[k][0] += num(r[1]); by[k][1] += num(r[2])
    print(f"  queries {len(rows)-1}, clicks {tot_c:.0f}, impressions {tot_i:.0f}")
    for k, (c, i) in sorted(by.items(), key=lambda x: -x[1][1]):
        print(f"  {k:16} clk {c:5.0f} imp {i:6.0f}")
    print("  non-navigational queries:")
    for r in rows[1:]:
        if classify(r[0]) != "canvas_nav":
            print(f"    {r[0][:60]:60} clk {num(r[1]):3.0f} imp {num(r[2]):4.0f}")


def sec_devices():
    print("== DEVICES / COUNTRIES (regex-material page filter)")
    for member in ("Устройства", "Страны"):
        rows = read_zip("regex-material.zip", member)
        ti = sum(num(r[2]) for r in rows[1:]); tc = sum(num(r[1]) for r in rows[1:])
        for r in rows[1:8]:
            print(f"  {member[:4]} {r[0]:14} clk {num(r[1]):5.0f} ({num(r[1])/tc*100:4.1f}%) imp {num(r[2]):6.0f} ({num(r[2])/ti*100:4.1f}%)")


def sec_oldposts():
    print("== OLD MATERIAL POSTS")
    rows = read_zip("regex-material.zip", "Страницы")
    for slug in ("material-design-redesigned", "material-nextjs-ui-kit"):
        for r in rows[1:]:
            if r[0].endswith("/blog/" + slug):
                print(f"  {slug:28} clk {num(r[1]):3.0f} imp {num(r[2]):5.0f} pos {num(r[4]):5.1f} (3m)")
    p = os.path.join(HERE, "..", "button-group-setproduct.com-Performance-on-Search-2026-10-11", "btn group Запросы.csv")
    f = os.path.join(HERE, "..", "button-group-setproduct.com-Performance-on-Search-2026-10-11", "btn group Фильтры.csv")
    if os.path.exists(p):
        rows = list(csv.reader(open(p, encoding="utf-8-sig")))
        flt = " ; ".join(",".join(r) for r in csv.reader(open(f, encoding="utf-8-sig")))
        print(f"  button-group-guide, export 2026-10-11 [{flt}]")
        tc = sum(num(r[1]) for r in rows[1:]); ti = sum(num(r[2]) for r in rows[1:])
        m3 = [r for r in rows[1:] if re.search(r"material|m3|expressive|split|connected|segmented", r[0], re.I)]
        print(f"    queries {len(rows)-1}, clicks {tc:.0f}, impressions {ti:.0f}; M3-flavoured {len(m3)}:")
        for r in sorted(m3, key=lambda r: -num(r[2]))[:12]:
            print(f"      {r[0]:45} clk {num(r[1]):3.0f} imp {num(r[2]):5.0f} pos {num(r[4]):5.1f}")


def sec_words():
    """Volume model. Coverage per section is an editorial input; script sums it."""
    print("== VOLUME MODEL")
    plan = [
        ("what is M3E",                    "m3e_concept", 220),
        ("what changed vs M3 (table)",     "m3e_concept", 350),
        ("shape (H2 + 2 H3)",              "m3e_concept", 520),
        ("color and emphasis",             "m3e_concept", 300),
        ("typography",                     "m3e_concept", 250),
        ("motion (H2 + 1 H3)",             "m3e_concept", 450),
        ("components (6 H3)",              "m3e_concept", 1020),
        ("where to spend expressiveness",  "task",        350),
        ("where M3E hurts",                "task",        300),
        ("Jetpack Compose",                "m3e_code",    700),
        ("web status and M3E Canvas",      "m3e_web",     350),
        ("migration",                      "task",        450),
        ("accessibility",                  "task",        300),
        ("anti-patterns",                  "task",        250),
        ("checklist",                      "task",        150),
        ("FAQ (7 x 60)",                   "faq",         420),
    ]
    body = sum(w for _, _, w in plan)
    extra = round(body * 0.10)
    for n, k, w in plan:
        print(f"  {n:34} {k:12} {w:5d}")
    print(f"  {'sections':34} {'':12} {body:5d}")
    print(f"  {'+10% intro and close':34} {'':12} {extra:5d}")
    print(f"  {'TOTAL':34} {'':12} {body + extra:5d}")


META = {
    "title_work": "Material 3 Expressive, a practical guide for product teams",
    "title_alt":  "Material 3 Expressive (M3E), a practical guide for product teams",
    "desc_1": "Where Material 3 Expressive pays off and where it hurts dense screens. Shape and motion rules, Compose 1.5 code and a migration checklist for M3 apps.",
    "desc_2": "A product team guide to Material 3 Expressive. Learn which screens deserve springs and morphing shapes, then migrate an M3 app with Compose 1.5 code.",
    "desc_3": "Most Material 3 Expressive APIs went stable in Compose 1.5.0. See what changed from M3, where expressive UI helps or hurts, and how to migrate step by step.",
}


def sec_titleev():
    print("== TITLE EVIDENCE (regex-material page export, impressions; canvas_nav excluded)")
    rows = [r for r in page_queries() if classify(r["q"]) != "canvas_nav"]
    groups = OrderedDict([
        ("abbr m3e*",            r"\bm3e\b"),
        ("full material 3 expressive / material expressive", r"material 3 expressive|material expressive|m3 expressive"),
        ("compose / jetpack / android", r"compose|jetpack|android"),
        ("figma + expressive/m3e", r"(m3e|expressive).*figma|figma.*(m3e|expressive)"),
        ("year 2025/2026",       r"202[5-7]"),
        ("vs + m3e/expressive",  r"(m3e|expressive).* vs |vs .*(m3e|expressive)"),
        ("web / browser + m3e/expressive", r"(m3e|expressive).*(web|browser)"),
        ("github + m3e/expressive", r"(m3e|expressive).*github|github.*(m3e|expressive)"),
    ])
    for k, rx in groups.items():
        m = [r for r in rows if re.search(rx, r["q"], re.I)]
        print(f"  {k:52} q {len(m):2d} imp {sum(r['i'] for r in m):5.0f} clk {sum(r['c'] for r in m):3.0f}")


def sec_meta():
    print("== META LENGTHS (chars, colon, em-dash, U+FFFD)")
    for k, v in META.items():
        print(f"  {k:11} {len(v):3d}  colon={':' in v}  emdash={chr(8212) in v}  fffd={chr(65533) in v}  | {v}")


def sec_text(path):
    """Prompt / text word counts for images.md and fragments."""
    t = open(path, encoding="utf-8").read()
    n = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'-]*", t))
    print(f"words {n}")


if __name__ == "__main__":
    s = sys.argv[1] if len(sys.argv) > 1 else "all"
    if s == "text":
        sec_text(sys.argv[2]); sys.exit()
    fns = dict(sources=sec_sources, intents=sec_intents, pages=sec_pages, canvas=sec_canvas,
               devices=sec_devices, oldposts=sec_oldposts, words=sec_words, meta=sec_meta,
               titleev=sec_titleev)
    for k, fn in fns.items():
        if s in ("all", k):
            fn(); print()
