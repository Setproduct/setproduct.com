import zipfile, io, csv, os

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

for n, slug in [(15, "effective-dashboard"), (16, "white-label"), (17, "where-to-launch")]:
    f = os.path.join(BASE, f"setproduct.com-Performance-on-Search-2026-11-28 ({n}).zip")
    print("=" * 84)
    print(f"({n}) {slug}")
    dev = rd(f, "Устройств")
    print("  DEVICES:")
    for r in dev[:6]:
        print("   ", r)
    dia = rd(f, "Диаграмм")
    print("  TREND (first row + weekly samples):")
    for idx, r in enumerate(dia):
        if idx == 0 or idx % 7 == 0:
            print("   ", r)
    print("  trend rows:", len(dia))
