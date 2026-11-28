import zipfile, io, csv, os, re

BASE = "plans/gsc-2026-11-28"

def dn(i):
    try: return i.filename.encode("cp437").decode("cp866")
    except Exception: return i.filename

def names(z):
    with zipfile.ZipFile(z) as zz:
        return [dn(i) for i in zz.infolist()]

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

for n, slug in [(15, "effective-dashboard"), (16, "white-label"), (17, "where-to-launch")]:
    f = os.path.join(BASE, f"setproduct.com-Performance-on-Search-2026-11-28 ({n}).zip")
    print("=" * 84)
    print(f"({n}).zip  {slug}")
    print("  sheets:", names(f))
    rows = rd(f, "Вид")
    if rows:
        print("  SEARCH APPEARANCE:")
        for r in rows[:12]:
            print("   ", r)

print("\n=== metaTitle / title for the three ===")
for s in ["effective-dashboard-design-principles", "white-label-seo-reseller-programs", "where-to-launch-startup-2026"]:
    t = open(f"content/blog/{s}.mdx", encoding="utf-8").read()
    fm = re.match(r"^---\n(.*?)\n---", t, re.S).group(1)
    print("-" * 78)
    print(s)
    for k in ("title", "metaTitle", "description", "cardDescription", "date"):
        m = re.search(rf"^{k}:\s*(?:>-\s*\n)?(.*?)(?=\n[a-zA-Z][a-zA-Z]*:|\Z)", fm, re.S | re.M)
        if m:
            v = " ".join(x.strip() for x in m.group(1).strip().strip("\"'").splitlines())
            print(f"  {k} ({len(v)}): {v}")

print("\n=== effective: position buckets of its queries ===")
f = os.path.join(BASE, "setproduct.com-Performance-on-Search-2026-11-28 (15).zip")
b = [r for r in rd(f, "Запрос")[1:] if len(r) >= 5 and num(r[2]) is not None]
tot = sum(num(r[2]) for r in b)
for lo, hi, label in [(0, 3, "1-3"), (3, 7, "4-6"), (7, 11, "7-10"), (11, 16, "11-15"), (16, 999, "16+")]:
    sub = [r for r in b if lo <= num(r[4]) < hi]
    i = sum(num(r[2]) for r in sub); c = sum(num(r[1]) for r in sub)
    print(f"  {label}: {len(sub)} q | {int(i)} imp ({100*i/tot:.1f}%) | {int(c)} clk | CTR {100*c/i if i else 0:.2f}%")

print("\n=== white-label: position buckets ===")
f = os.path.join(BASE, "setproduct.com-Performance-on-Search-2026-11-28 (16).zip")
b = [r for r in rd(f, "Запрос")[1:] if len(r) >= 5 and num(r[2]) is not None]
tot = sum(num(r[2]) for r in b)
for lo, hi, label in [(0, 3, "1-3"), (3, 7, "4-6"), (7, 11, "7-10"), (11, 16, "11-15"), (16, 999, "16+")]:
    sub = [r for r in b if lo <= num(r[4]) < hi]
    i = sum(num(r[2]) for r in sub); c = sum(num(r[1]) for r in sub)
    print(f"  {label}: {len(sub)} q | {int(i)} imp ({100*i/tot:.1f}%) | {int(c)} clk")
print("\n  queries containing 'private label':")
for r in sorted([x for x in b if "private label" in x[0]], key=lambda x: -num(x[2])):
    print(f"    {int(num(r[2])):>5} imp | pos {r[4]:>6} | {r[0][:60]}")
print("  queries containing 'plan' or 'package' or 'software' or 'pricing':")
for r in sorted([x for x in b if any(k in x[0] for k in ("plan", "package", "software", "pricing", "cost"))], key=lambda x: -num(x[2]))[:10]:
    print(f"    {int(num(r[2])):>5} imp | pos {r[4]:>6} | {r[0][:60]}")
