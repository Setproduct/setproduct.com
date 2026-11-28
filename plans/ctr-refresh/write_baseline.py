import zipfile, io, csv, os, statistics, re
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

POST_RE = re.compile(r"^https?://(?:www\.)?setproduct\.com/blog/([a-z0-9][a-z0-9-]*)$")

def collect(fname, cur=True):
    out = {}
    for r in rd(os.path.join(BASE, fname), "Страниц")[1:]:
        if len(r) < (5 if cur else 9): continue
        u = r[0].strip()
        if "#" in u: continue
        m = POST_RE.match(u)
        if not m: continue
        if cur:
            c, i, pos = num(r[1]) or 0, num(r[2]), num(r[4])
        else:
            c, i, pos = num(r[2]) or 0, num(r[4]), num(r[8])
        if i is None or pos is None: continue
        d = out.setdefault(m.group(1), {"clk": 0.0, "imp": 0.0, "posw": 0.0})
        d["clk"] += c; d["imp"] += i; d["posw"] += pos * i
    for d in out.values():
        d["pos"] = d["posw"] / d["imp"] if d["imp"] else 0
        d["ctr"] = 100 * d["clk"] / d["imp"] if d["imp"] else 0
    return out

cur = collect("setproduct.com-Performance-on-Search-2026-11-28 (1).zip", True)
prev = collect("setproduct.com-Performance-on-Search-2026-11-28 (2).zip", False)

flt = {s: v for s, v in cur.items() if v["imp"] >= 200 and v["pos"] <= 15}
med, cnt = {}, {}
for g in ("1-3", "4-6", "7-10", "11-15"):
    vals = [v["ctr"] for v in flt.values() if grp(v["pos"]) == g]
    med[g] = round(statistics.median(vals), 3) if vals else None
    cnt[g] = len(vals)

def fm(slug):
    p = "content/blog/" + slug + ".mdx"
    if not os.path.exists(p): return {}
    f = re.match(r"^---\n(.*?)\n---", open(p, encoding="utf-8").read(), re.S).group(1)
    o = {}
    for k in ("title", "metaTitle", "description", "date", "lastUpdated"):
        m = re.search(rf"^{k}:\s*(?:>-\s*\n)?(.*?)(?=\n[a-zA-Z][a-zA-Z]*:|\Z)", f, re.S | re.M)
        if m: o[k] = " ".join(x.strip() for x in m.group(1).strip().strip("\"'").splitlines())
    return o

ROWS = [
    ("1-edited", "how-to-cancel-adobe-subscription-without-fees", "soft", "правка внесена 28.11.2026"),
    ("1-rejected", "vectorstock-figma-plugin", "D", "99.3% показов это brand-navigation, 0 запросов с figma/plugin"),
    ("1-rejected", "best-analytics-dashboard-examples", "E", "74.6% показов это склейки 'product features', реальные запросы на позициях 23-52"),
    ("2-proposed", "effective-dashboard-design-principles", "", "нужна выгрузка запросов"),
    ("2-proposed", "white-label-seo-reseller-programs", "", "нужна выгрузка запросов"),
    ("2-proposed", "where-to-launch-startup-2026", "A?", "title 74 символа, обрезается в выдаче"),
]

head = ["batch","slug","clicks","clicks_prev","impressions","impressions_prev","ctr_pct","ctr_prev_pct","position","position_prev","group","group_n","group_median_pct","threshold_pct","missed_clicks","strict_pass","diagnosis","note","title_current","title_chars","description_current","desc_chars","date","last_updated","window_start","window_end","measured_at"]
out = [",".join(head)]

def esc(x): return '"' + (x or "").replace('"', "'") + '"'

for batch, slug, diag, note in ROWS:
    v = cur.get(slug)
    if not v:
        print("MISSING:", slug); continue
    p = prev.get(slug, {"clk": 0, "imp": 0, "ctr": 0, "pos": 0})
    g = grp(v["pos"]); m = med[g]; thr = round(m / 2, 3)
    missed = int(round(v["imp"] * (m - v["ctr"]) / 100))
    f = fm(slug)
    out.append(",".join([
        batch, slug, str(int(v["clk"])), str(int(p["clk"])),
        str(int(v["imp"])), str(int(p["imp"])),
        f"{v['ctr']:.2f}", f"{p['ctr']:.2f}",
        f"{v['pos']:.2f}", f"{p['pos']:.2f}" if p["pos"] else "0",
        g, str(cnt[g]), str(m), str(thr), str(missed),
        "yes" if v["ctr"] < thr else "no",
        diag, esc(note),
        esc(f.get("title", "")), str(len(f.get("title", ""))),
        esc(f.get("description", "")), str(len(f.get("description", ""))),
        f.get("date", ""), f.get("lastUpdated", ""),
        "2026-08-27", "2026-11-26", "2026-11-28",
    ]))

open("plans/ctr-refresh/baseline.csv", "w", encoding="utf-8").write("\n".join(out) + "\n")

print("MEDIANS (canonical):")
for g in ("1-3", "4-6", "7-10", "11-15"):
    print(f"  {g}: n={cnt[g]} median={med[g]}% threshold={round(med[g]/2,3)}%")
print("\nROWS WRITTEN:", len(out) - 1)
for batch, slug, diag, note in ROWS:
    v = cur.get(slug)
    if not v: continue
    g = grp(v["pos"]); m = med[g]; thr = m / 2
    missed = int(round(v["imp"] * (m - v["ctr"]) / 100))
    print(f"  {slug[:46]:<48} {v['ctr']:>6.2f}% vs медиана {m}% | порог {thr:.3f}% | {'СТРОГО' if v['ctr']<thr else 'мягко'} | miss {missed}")
