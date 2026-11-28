import zipfile, io, csv, os, statistics, re
from datetime import date
from collections import Counter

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

rows = rd(os.path.join(BASE, "setproduct.com-Performance-on-Search-2026-11-28 (1).zip"), "Страниц")[1:]
recs = []
for r in rows:
    if len(r) < 5: continue
    c, i, ctr, pos = num(r[1]), num(r[2]), num(r[3]), num(r[4])
    if None in (i, ctr, pos): continue
    recs.append({"url": r[0], "clk": c or 0, "imp": i, "ctr": ctr, "pos": pos})

print("TOTAL URL ROWS:", len(recs))
anchored = [x for x in recs if "#" in x["url"]]
clean = [x for x in recs if "#" not in x["url"]]
print("anchor rows:", len(anchored), "| clean rows:", len(clean))
print("anchor impressions:", int(sum(x["imp"] for x in anchored)), "| anchor clicks:", int(sum(x["clk"] for x in anchored)))

# duplicate slugs among clean rows?
def slug(u):
    m = re.search(r"/blog/([^/?#]+)", u)
    return m.group(1) if m else None

slugs = [slug(x["url"]) for x in clean]
dup = {k: v for k, v in Counter(slugs).items() if v > 1}
print("duplicate slugs among clean URLs:", len(dup))
for k, v in list(dup.items())[:10]:
    print("  ", k, v, [x["url"] for x in clean if slug(x["url"]) == k])

# also check non-blog URLs
nonblog = [x for x in clean if slug(x["url"]) is None]
print("non-blog clean rows:", len(nonblog), "sample:", [x["url"] for x in nonblog[:3]])

flt = [x for x in clean if x["imp"] >= 200 and x["pos"] <= 15]
print("\nIN FILTER:", len(flt))
med = {}
for g in ("1-3", "4-6", "7-10", "11-15"):
    vals = [x["ctr"] for x in flt if grp(x["pos"]) == g]
    med[g] = statistics.median(vals) if vals else None
    print(f"  {g}: n={len(vals)} median={med[g]}% threshold={round(med[g]/2,4) if med[g] else None}%")

# sanity: is CTR in export == clicks/impressions?
bad = 0
for x in flt[:200]:
    calc = 100 * x["clk"] / x["imp"]
    if abs(calc - x["ctr"]) > 0.02:
        bad += 1
print("\nrows where exported CTR != clicks/impressions (first 200):", bad)

# top strict by missed
strict = []
for x in flt:
    g = grp(x["pos"]); m = med[g]
    if m is None: continue
    if x["ctr"] < m / 2:
        strict.append((x, m, x["imp"] * (m - x["ctr"]) / 100))
strict.sort(key=lambda t: -t[2])
print("\nSTRICT:", len(strict))
for x, m, missed in strict[:15]:
    print(f"  {slug(x['url'])[:46]:<48}{int(x['clk']):>5}clk{int(x['imp']):>7}imp{x['ctr']:>6}%pos{x['pos']:>6} med{m:>5}% miss{int(missed):>6}")
