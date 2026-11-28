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
    """Return slug -> {clk, imp, pos} merged over www/non-www, posts only, no anchors."""
    out = {}
    skipped_img = skipped_anchor = 0
    for r in rd(os.path.join(BASE, fname), "Страниц")[1:]:
        need = 5 if cur else 9
        if len(r) < need: continue
        url = r[0].strip()
        if "#" in url:
            skipped_anchor += 1; continue
        m = POST_RE.match(url)
        if not m:
            skipped_img += 1; continue
        slug = m.group(1)
        if cur:
            c, i, pos = num(r[1]) or 0, num(r[2]), num(r[4])
        else:
            c, i, pos = num(r[2]) or 0, num(r[4]), num(r[8])
        if i is None or pos is None: continue
        d = out.setdefault(slug, {"clk": 0.0, "imp": 0.0, "posw": 0.0})
        d["clk"] += c; d["imp"] += i; d["posw"] += pos * i
    for d in out.values():
        d["pos"] = d["posw"] / d["imp"] if d["imp"] else 0
        d["ctr"] = 100 * d["clk"] / d["imp"] if d["imp"] else 0
    print(f"{fname}: posts kept {len(out)} | anchor rows skipped {skipped_anchor} | non-post rows skipped {skipped_img}")
    return out

cur = collect("setproduct.com-Performance-on-Search-2026-11-28 (1).zip", True)
prev = collect("setproduct.com-Performance-on-Search-2026-11-28 (2).zip", False)

flt = {s: v for s, v in cur.items() if v["imp"] >= 200 and v["pos"] <= 15}
print("\nCANONICAL FILTER N:", len(flt))
med = {}
for g in ("1-3", "4-6", "7-10", "11-15"):
    vals = [v["ctr"] for v in flt.values() if grp(v["pos"]) == g]
    med[g] = statistics.median(vals) if vals else None
    print(f"  {g}: n={len(vals)} median={round(med[g],3) if med[g] else None}% threshold={round(med[g]/2,3) if med[g] else None}%")

strict = []
for s, v in flt.items():
    g = grp(v["pos"]); m = med[g]
    if m is None or v["ctr"] >= m / 2: continue
    strict.append((s, v, m, v["imp"] * (m - v["ctr"]) / 100))
strict.sort(key=lambda t: -t[3])
print("\nCANONICAL STRICT:", len(strict))

def fm(slug):
    p = "content/blog/" + slug + ".mdx"
    if not os.path.exists(p): return {}
    f = re.match(r"^---\n(.*?)\n---", open(p, encoding="utf-8").read(), re.S).group(1)
    o = {}
    for k in ("title", "metaTitle", "description", "date", "lastUpdated"):
        m = re.search(rf"^{k}:\s*(?:>-\s*\n)?(.*?)(?=\n[a-zA-Z][a-zA-Z]*:|\Z)", f, re.S | re.M)
        if m: o[k] = " ".join(x.strip() for x in m.group(1).strip().strip("\"'").splitlines())
    return o

print(f"\n{'slug':<48}{'clk':>5}{'imp':>7}{'CTR':>7}{'pos':>6}{'med':>6}{'miss':>6}{'age':>5}")
for s, v, m, missed in strict:
    f = fm(s); age = "?"
    if f.get("date"):
        try:
            y, mo, d = [int(x) for x in f["date"].split("-")]
            age = (date(2026, 11, 26) - date(y, mo, d)).days
        except Exception: pass
    print(f"{s[:46]:<48}{int(v['clk']):>5}{int(v['imp']):>7}{round(v['ctr'],2):>7}{round(v['pos'],2):>6}{m:>6}{int(missed):>6}{str(age):>5}")

print("\n=== VERIFY KEY PAGES ===")
for s in ["how-to-cancel-adobe-subscription-without-fees", "claymorphism-design-guide", "tabs-ui-design",
          "vectorstock-figma-plugin", "best-analytics-dashboard-examples", "jupiter-solana-swap-lend-and-referral-guide",
          "radio-button-ui-design", "notifications-ui-design", "dashboard-ui-design"]:
    v = cur.get(s)
    if not v: print(f"  {s}: NOT IN EXPORT"); continue
    m = med[grp(v["pos"])]
    print(f"  {s}: {int(v['clk'])}clk {int(v['imp'])}imp CTR {v['ctr']:.2f}% pos {v['pos']:.2f} group {grp(v['pos'])} median {m}%")

print("\n=== DROP QUEUE (merged) ===")
for s, v in cur.items():
    p = prev.get(s)
    if not p or p["clk"] == 0: continue
    dclk = (v["clk"] - p["clk"]) / p["clk"]
    dpos = v["pos"] - p["pos"]
    dimp = (v["imp"] - p["imp"]) / p["imp"] if p["imp"] else 0
    if dclk <= -0.30 and dpos >= 3:
        print(f"  {s[:44]:<46} clk {int(p['clk'])}->{int(v['clk'])} ({dclk*100:+.0f}%) pos {p['pos']:.2f}->{v['pos']:.2f} ({dpos:+.2f}) imp {int(p['imp'])}->{int(v['imp'])} ({dimp*100:+.0f}%)")
