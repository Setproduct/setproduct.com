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

def num(s):
    s = (s or "").strip().replace("\xa0", "").replace(" ", "").replace("%", "")
    if not s: return None
    try: return float(s.replace(",", "."))
    except Exception: return None

for n in (15, 16, 17):
    f = os.path.join(BASE, f"setproduct.com-Performance-on-Search-2026-11-28 ({n}).zip")
    if not os.path.exists(f):
        print(n, "MISSING"); continue
    flt = rd(f, "Фильтр")
    d = {}
    for r in flt:
        if len(r) >= 2: d[r[0].strip()] = r[1].strip()
    print("=" * 80)
    print(f"({n}).zip")
    print("  Дата:", d.get("Дата"))
    print("  Страница:", d.get("Страница") or d.get("Страницы") or d.get("Запрос"))
    print("  Вкладка:", d.get("Вкладка") or d.get("Таблица") or "-")
    rows = rd(f, "Запрос")
    if not rows:
        print("  no queries file"); continue
    b = [r for r in rows[1:] if len(r) >= 5 and num(r[2]) is not None]
    b.sort(key=lambda r: -num(r[2]))
    print(f"  queries: {len(b)} | clicks {int(sum(num(r[1]) for r in b))} | imp {int(sum(num(r[2]) for r in b))}")
    for r in b[:12]:
        print(f"    {int(num(r[2])):>5} imp | {r[3]:>7} | pos {r[4]:>6} | {r[0][:68]}")
