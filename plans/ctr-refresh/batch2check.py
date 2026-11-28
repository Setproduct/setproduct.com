import zipfile, io, csv, os, re, statistics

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

# page-level rows incl. anchors
rows = rd(os.path.join(BASE, "setproduct.com-Performance-on-Search-2026-11-28 (1).zip"), "Страниц")[1:]
targets = {
    "effective-dashboard-design-principles": 13196,
    "white-label-seo-reseller-programs": 8327,
    "where-to-launch-startup-2026": 4627,
}
print("=== ALL URL ROWS FOR TARGETS (incl. anchors) ===")
for r in rows:
    if len(r) < 5: continue
    for t in targets:
        if "/blog/" + t in r[0]:
            print(f"  {r[0][:95]:<97} clk {r[1]:>5} imp {r[2]:>7} CTR {r[3]:>7} pos {r[4]:>6}")

print("\n=== QUERY COVERAGE vs PAGE IMPRESSIONS ===")
for n, slug in [(15, "effective-dashboard-design-principles"),
                (16, "white-label-seo-reseller-programs"),
                (17, "where-to-launch-startup-2026")]:
    f = os.path.join(BASE, f"setproduct.com-Performance-on-Search-2026-11-28 ({n}).zip")
    b = [r for r in rd(f, "Запрос")[1:] if len(r) >= 5 and num(r[2]) is not None]
    qi = sum(num(r[2]) for r in b); qc = sum(num(r[1]) for r in b)
    pi = targets[slug]
    print(f"  {slug}: queries {len(b)} | q_imp {int(qi)} | q_clk {int(qc)} | page_imp {pi} | coverage {100*qi/pi:.1f}%")

print("\n=== JUNK PATTERN CHECK (colon / scraped-looking queries) ===")
for n, slug in [(15, "effective"), (16, "white-label"), (17, "where-to-launch")]:
    f = os.path.join(BASE, f"setproduct.com-Performance-on-Search-2026-11-28 ({n}).zip")
    b = [r for r in rd(f, "Запрос")[1:] if len(r) >= 5 and num(r[2]) is not None]
    tot = sum(num(r[2]) for r in b)
    junk = [r for r in b if ":" in r[0] or "·" in r[0] or "+" in r[0] or "site:" in r[0]]
    ji = sum(num(r[2]) for r in junk)
    print(f"  {slug}: junk-ish {len(junk)} q / {int(ji)} imp = {100*ji/tot:.1f}% of query impressions")
    for r in sorted(junk, key=lambda x: -num(x[2]))[:5]:
        print(f"     {int(num(r[2])):>5} imp pos {r[4]:>6} | {r[0][:70]}")
