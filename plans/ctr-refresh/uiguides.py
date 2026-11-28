import zipfile, io, csv, os, re, statistics, glob
from datetime import date

BASE = "plans/gsc-2026-11-28"

def dn(i):
    try: return i.filename.encode("cp437").decode("cp866")
    except Exception: return i.filename

def rd(z, want=None):
    with zipfile.ZipFile(z) as zz:
        for i in zz.infolist():
            n = dn(i)
            if not n.lower().endswith(".csv"): continue
            if want and want.lower() not in n.lower(): continue
            d = zz.read(i); t = None
            for e in ("utf-8-sig", "cp1251", "utf-8"):
                try: t = d.decode(e); break
                except Exception: continue
            return list(csv.reader(io.StringIO(t)))
    return []

def num(s):
    s = (s or "").strip().replace("\xa0", "").replace(" ", "").replace("%", "")
    if not s: return None
    try: return float(s.replace(",", "."))
    except Exception: return None

def grp(p):
    if p < 4: return "1-3"
    if p < 7: return "4-6"
    if p < 11: return "7-10"
    if p < 16: return "11-15"
    return "16+"

POST = re.compile(r"^https?://(?:www\.)?setproduct\.com/blog/([a-z0-9][a-z0-9-]*)$")

def collect(f, cur=True):
    out = {}
    for r in rd(os.path.join(BASE, f), "Страниц")[1:]:
        if len(r) < (5 if cur else 9): continue
        u = r[0].strip()
        if "#" in u: continue
        m = POST.match(u)
        if not m: continue
        c, i, p = (num(r[1]) or 0, num(r[2]), num(r[4])) if cur else (num(r[2]) or 0, num(r[4]), num(r[8]))
        if i is None or p is None: continue
        d = out.setdefault(m.group(1), {"clk": 0.0, "imp": 0.0, "posw": 0.0})
        d["clk"] += c; d["imp"] += i; d["posw"] += p * i
    for d in out.values():
        d["pos"] = d["posw"] / d["imp"] if d["imp"] else 0
        d["ctr"] = 100 * d["clk"] / d["imp"] if d["imp"] else 0
    return out

cur = collect("setproduct.com-Performance-on-Search-2026-11-28 (1).zip")
prev = collect("setproduct.com-Performance-on-Search-2026-11-28 (2).zip", False)

flt = {s: v for s, v in cur.items() if v["imp"] >= 200 and v["pos"] <= 15}
med = {}
for g in ("1-3", "4-6", "7-10", "11-15"):
    vals = [v["ctr"] for v in flt.values() if grp(v["pos"]) == g]
    med[g] = statistics.median(vals)

def fm(slug):
    p = "content/blog/" + slug + ".mdx"
    if not os.path.exists(p): return None
    txt = open(p, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---", txt, re.S)
    if not m: return None
    f = m.group(1); o = {}
    for k in ("title", "metaTitle", "description", "date", "category"):
        mm = re.search(rf"^{k}:\s*(?:>-\s*\n)?(.*?)(?=\n[a-zA-Z][a-zA-Z]*:|\Z)", f, re.S | re.M)
        if mm: o[k] = " ".join(x.strip() for x in mm.group(1).strip().strip("\"'").splitlines())
    o["lines"] = txt.count("\n")
    return o

# all blog posts on disk with category
allposts = {}
for p in glob.glob("content/blog/*.mdx"):
    s = os.path.basename(p)[:-4]
    f = fm(s)
    if f: allposts[s] = f

UI = {s: f for s, f in allposts.items() if (f.get("category") or "").strip() == "UI Design"}
print("UI Design posts on disk:", len(UI))
print("with ANY GSC row:", len([s for s in UI if s in cur]))
print("in filter (imp>=200, pos<=15):", len([s for s in UI if s in flt]))

rows = []
for s, f in UI.items():
    v = cur.get(s)
    if not v:
        rows.append({"slug": s, "state": "нет показов", "f": f}); continue
    if s not in flt:
        rows.append({"slug": s, "state": "вне фильтра", "v": v, "f": f}); continue
    g = grp(v["pos"]); m = med[g]; thr = m / 2
    st = "СТРОГО" if v["ctr"] < thr else ("мягко" if v["ctr"] < m else ("на медиане" if abs(v["ctr"] - m) < 0.03 else "выше медианы"))
    age = None
    if f.get("date"):
        try:
            y, mo, d = [int(x) for x in f["date"].split("-")]
            age = (date(2026, 11, 26) - date(y, mo, d)).days
        except Exception: pass
    rows.append({"slug": s, "state": st, "v": v, "m": m, "g": g, "age": age,
                 "missed": v["imp"] * (m - v["ctr"]) / 100, "f": f})

order = {"СТРОГО": 0, "мягко": 1, "на медиане": 2, "выше медианы": 3, "вне фильтра": 4, "нет показов": 5}
rows.sort(key=lambda r: (order.get(r["state"], 9), -r.get("missed", 0)))

print()
print(f"{'slug':<46}{'state':<14}{'clk':>5}{'imp':>7}{'CTR':>7}{'pos':>6}{'med':>6}{'miss':>6}{'age':>6}{'T':>4}{'D':>5}")
for r in rows:
    if "v" in r:
        v = r["v"]
        print(f"{r['slug'][:44]:<46}{r['state']:<14}{int(v['clk']):>5}{int(v['imp']):>7}{v['ctr']:>7.2f}{v['pos']:>6.2f}{(r.get('m') or 0):>6.2f}{int(r.get('missed', 0)):>6}{str(r.get('age') or '?'):>6}{len(r['f'].get('title','')):>4}{len(r['f'].get('description','')):>5}")
    else:
        print(f"{r['slug'][:44]:<46}{r['state']:<14}{'-':>5}{'-':>7}{'-':>7}{'-':>6}{'-':>6}{'-':>6}{'-':>6}{len(r['f'].get('title','')):>4}{len(r['f'].get('description','')):>5}")
