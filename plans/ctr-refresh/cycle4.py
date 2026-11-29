"""Cycle 4 numbers, reproducible. Run from the repo root.

  python3 plans/ctr-refresh/cycle4.py edited     pages whose title changed in the CTR cycle
  python3 plans/ctr-refresh/cycle4.py queue      cumulative queue table, two lists
  python3 plans/ctr-refresh/cycle4.py control    control group after the 2.5x cap
  python3 plans/ctr-refresh/cycle4.py recipe     CSS recipe line count, claymorphism
  python3 plans/ctr-refresh/cycle4.py tabs       head queries of tabs-ui-design, export (3)
  python3 plans/ctr-refresh/cycle4.py anatomy    word counts in claymorphism queries, export (4)
  python3 plans/ctr-refresh/cycle4.py shadows    box-shadow declarations and layers in the recipe
  python3 plans/ctr-refresh/cycle4.py exports    28 pages waiting for an export, three batches
  python3 plans/ctr-refresh/cycle4.py control2   control top-up to 8 stable, below-median count
  python3 plans/ctr-refresh/cycle4.py words      title-word candidates in claymorphism queries, export (4)

Sources: canonical sheet (1) through build_baseline.canonical()/medians(),
single-page exports plans/gsc-2026-11-28/*.zip through gsc.read(), git history.
Every loss is rounded to 0.1 per page before summing, so table rows add up exactly.
"""

import importlib.util
import re
import subprocess
import sys

sys.path.insert(0, "plans/ctr-refresh")
import gsc  # noqa: E402
import cycle3  # noqa: E402

spec = importlib.util.spec_from_file_location("bb", "plans/ctr-refresh/build_baseline.py")
bb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bb)

# Last commit before the first CTR-cycle commit (04ec52ec). Titles are compared to it.
CYCLE_BASE = "97e328de"
COVER_MIN = 50.0
OUTLIER_CAP = 2.5  # control ratio above this is excluded
THIN = 10          # control with fewer clicks is "тонкая"

# Controls drawn in cycle 3 (control_draw.py, seed 20261128), unchanged.
DRAWN = cycle3.CONTROL
# Manual pair for claymorphism (1-3 Design Trends stratum is empty).
MANUAL = {"claymorphism-design-guide": "complete-guide-to-blueprint-grid-design"}
# Cycle 5: two pages taken out of the queue into the control group on the owner's
# order (lowest loss in batch 3, both below their band median).
CYCLE5 = [
    "how-to-get-better-at-ui-design-by-studying-ai-generated-examples",
    "figma-plugins-review-2020",
]

# Queue verdicts with evidence, see repair-gate1.md §26.
# A = ready; everything else waits. Pages absent here wait for an export.
VERDICT = {
    "effective-dashboard-design-principles": ("отложено", "позиция 6.70 на неделе 26.11 против 3.56–4.24, решение после 26.12"),
    "graphic-design-subscription-services": ("E", "длинные без кликов 71.9%, ждёт пробы 12.12"),
    "top-7-ui-ux-design-agencies-for-startups": ("E", "длинные без кликов 95.4%, ждёт пробы 12.12"),
    "liquid-glass-design-explained-a-practical-guide": ("отложено", "0.97x к медиане; `liquid glass` 4 211 показов на 2.19 без кликов похоже на спрос по Apple, тип A не доказан"),
}


def hygiene():
    """Batch 4 hygiene pages: glyph cleanup, not a CTR edit. Never excluded."""
    import csv
    with open(bb.CSV_PATH, newline="", encoding="utf-8") as fh:
        return {r["slug"] for r in csv.DictReader(fh) if "hygiene" in r["batch"]}


def title_of(text):
    m = re.search(r"^title:\s*(.*)$", text, re.M)
    return m.group(1).strip().strip("'\"") if m else ""


def edited():
    files = subprocess.run(["git", "diff", "--name-only", CYCLE_BASE, "HEAD", "--", "content/blog"],
                           capture_output=True, text=True).stdout.split()
    out = []
    hyg = hygiene()
    for f in files:
        s = f.split("/")[-1][:-4]
        if s in hyg:
            continue
        old = subprocess.run(["git", "show", "%s:%s" % (CYCLE_BASE, f)], capture_output=True, text=True).stdout
        if title_of(old) != title_of(open(f, encoding="utf-8").read()):
            out.append(s)
    return sorted(out)


def losses():
    pages = bb.canonical()
    med, _, _ = bb.medians(pages)
    rows = []
    for s, p in pages.items():
        if p["imp"] < 200 or p["pos"] > 15:
            continue
        loss = round(p["imp"] * (med[bb.grp(p["pos"])] - p["ctr"]) / 100, 1)
        if loss > 0:
            rows.append((loss, s, p))
    rows.sort(key=lambda x: (-x[0], x[1]))
    return rows


def controls():
    pages = bb.canonical()
    med, _, _ = bb.medians(pages)
    out = []
    for s in DRAWN + list(MANUAL.values()) + CYCLE5:
        p = pages[s]
        r = p["ctr"] / med[bb.grp(p["pos"])]
        out.append((s, p["clk"], p["imp"], r, bb.grp(p["pos"]),
                    s in MANUAL.values(),
                    "цикл 5, выведена из очереди" if s in CYCLE5 else ""))
    return out


def active_controls():
    return [c for c in controls() if c[3] <= OUTLIER_CAP]


def queue():
    rows = losses()
    ed = set(edited())
    ctl = {c[0] for c in active_controls()}
    cov = cycle3.coverage()

    def tot(xs):
        return len(xs), round(sum(x[0] for x in xs), 1)

    left = rows
    n, l = tot(left)
    print("| Шаг | Убрано страниц | Убрано потери | Осталось страниц | Осталось потери |")
    print("|---|---|---|---|---|")
    print("| 0. Фильтр и потеря > 0 | | | %d | %.1f |" % (n, l))
    steps = [
        ("1. Минус правленые (менялся title)", lambda x: x[1] in ed),
        ("2. Минус контроли", lambda x: x[1] in ctl),
        ("3. Минус покрытие ниже 50%", lambda x: x[1] in cov and cov[x[1]][3] < COVER_MIN),
    ]
    for name, f in steps:
        gone = [x for x in left if f(x)]
        left = [x for x in left if not f(x)]
        gn, gl = tot(gone)
        ln, ll = tot(left)
        assert n - gn == ln and abs(round(l - gl, 1) - ll) < 1e-9, name
        n, l = ln, ll
        print("| %s | %d | %.1f | %d | %.1f |" % (name, gn, gl, ln, ll))
        for x in gone:
            extra = " покрытие %.1f%% (%s)" % (cov[x[1]][3], cov[x[1]][0]) if x[1] in cov else ""
            print("|   `%s` | 1 | %.1f | | |%s" % (x[1], x[0], extra))
    print("\nqueue %d pages, %.1f" % (n, l))

    ready, wait = [], []
    for x in left:
        v = VERDICT.get(x[1])
        if v and v[0] == "A" and x[1] in cov and cov[x[1]][3] >= COVER_MIN:
            ready.append((x, "A", ""))
        elif v:
            wait.append((x, v[0], v[1]))
        else:
            wait.append((x, "нет выгрузки", ""))
    rn, rl = tot([r[0] for r in ready])
    wn, wl = tot([w[0] for w in wait])
    assert rn + wn == n and abs(round(rl + wl, 1) - l) < 1e-9
    print("\nREADY %d pages, %.1f" % (rn, rl))
    for x, t, why in ready:
        print("  %s %.1f %s" % (x[1], x[0], t))
    print("WAIT %d pages, %.1f" % (wn, wl))
    for kind in ("отложено", "E", "нет выгрузки"):
        sub = [w for w in wait if w[1] == kind]
        kn, kl = tot([w[0] for w in sub])
        print(" [%s] %d pages, %.1f" % (kind, kn, kl))
        for x, t, why in sub:
            cv = "%.1f%% (%s)" % (cov[x[1]][3], cov[x[1]][0]) if x[1] in cov else "-"
            print("   %-72s %5.1f clicks %3.0f cov %s %s" % (x[1], x[0], x[2]["clk"], cv, why))


def control():
    allc = controls()
    print("| Контроль | Клики | Показы | Отношение | Полоса | Статус |")
    print("|---|---|---|---|---|---|")
    for s, clk, imp, r, band, manual, src in allc:
        if r > OUTLIER_CAP:
            st = "исключён, выброс > %.1fx" % OUTLIER_CAP
        elif clk < THIN:
            st = "тонкая"
        else:
            st = "стабильный"
        if manual:
            st += ", пара подобрана вручную, полоса смещена"
        if src:
            st += ", " + src
        print("| `%s` | %.0f | %.0f | %.2fx | %s | %s |" % (s, clk, imp, r, band, st))
    act = [c for c in allc if c[3] <= OUTLIER_CAP]
    stable = [c for c in act if c[1] >= THIN]
    thin = [c for c in act if c[1] < THIN]
    for name, g in (("stable", stable), ("thin", thin)):
        clk = sum(c[1] for c in g)
        imp = sum(c[2] for c in g)
        print("%s n=%d clicks=%.0f imp=%.0f pooled CTR=%.3f%%" % (name, len(g), clk, imp, 100 * clk / imp))


def recipe():
    f = "content/blog/claymorphism-design-guide.mdx"
    lines = open(f, encoding="utf-8").read().split("\n")
    inside = blocks = total = nonblank = 0
    sec = False
    for ln in lines:
        if ln.startswith("## "):
            sec = ln.startswith("## CSS recipe")
            continue
        if not sec:
            continue
        if ln.startswith("```css"):
            inside, blocks = 1, blocks + 1
            continue
        if inside and ln.startswith("```"):
            inside = 0
            continue
        if inside:
            total += 1
            nonblank += bool(ln.strip())
    print("css blocks %d, lines %d, non-blank %d" % (blocks, total, nonblank))


def recipe_css():
    f = "content/blog/claymorphism-design-guide.mdx"
    out, sec, inside = [], False, False
    for ln in open(f, encoding="utf-8").read().split("\n"):
        if ln.startswith("## "):
            sec = ln.startswith("## CSS recipe")
            continue
        if sec and ln.startswith("```css"):
            inside = True
            continue
        if inside and ln.startswith("```"):
            inside = False
            continue
        if sec and inside:
            out.append(ln)
    return out


def shadows():
    css = recipe_css()
    decl = 0
    for i, ln in enumerate(css):
        if "box-shadow:" in ln and "transition" not in ln:
            decl += 1
            layers = []
            for nxt in css[i + 1:]:
                layers.append(nxt)
                if nxt.rstrip().split("/*")[0].rstrip().endswith(";"):
                    break
            ins = sum("inset" in x for x in layers)
            print("declaration %d: %d layers, %d inset, %d outer" % (decl, len(layers), ins, len(layers) - ins))
    print("box-shadow declarations %d, inset tokens %d" % (decl, sum(x.count("inset") for x in css)))


def anatomy():
    head, rows = gsc.pick(gsc.read("4"), "Запросы")
    ci, ii = cycle3.cols(head)
    tot = sum(gsc.num(r[ii]) for r in rows)
    print("export (4): %d query rows, %.0f impressions" % (len(rows), tot))
    for w in ("anatomy", "shadow", "css", "recipe", "inset", "ui"):
        m = [r for r in rows if w in r[0].lower().split() or (w in ("css", "shadow") and w in r[0].lower())]
        im = sum(gsc.num(r[ii]) for r in m)
        print("word %-8s rows %3d imp %6.0f clicks %3.0f share %.2f%%"
              % (w, len(m), im, sum(gsc.num(r[ci]) for r in m), 100 * im / tot))
        for r in sorted(m, key=lambda r: -gsc.num(r[ii]))[:5]:
            print("    %-45s imp %5.0f clicks %3.0f pos %s" % (r[0], gsc.num(r[ii]), gsc.num(r[ci]), r[4]))


def waiting():
    rows = losses()
    ed = set(edited())
    ctl = {c[0] for c in active_controls()}
    cov = cycle3.coverage()
    out = []
    for x in rows:
        if x[1] in ed or x[1] in ctl or x[1] in VERDICT or x[1] in CYCLE5:
            continue
        if x[1] in cov:
            continue
        out.append(x)
    return out


def exports():
    rows = waiting()
    assert len(rows) == 26, len(rows)
    print("| # | Партия | slug | Потеря | Клики | Показы | Полоса | Покрытие | Листы | Окно | Статус |")
    print("|---|---|---|---|---|---|---|---|---|---|---|")
    for i, (loss, s, p) in enumerate(rows, 1):
        batch = 1 if i <= 13 else 2
        st = "запросить сейчас" if batch == 1 else "после партии 1"
        print("| %d | %d | `%s` | %.1f | %.0f | %.0f | %s | нет выгрузки | Запросы, Страницы | 3 месяца | %s |"
              % (i, batch, s, loss, p["clk"], p["imp"], bb.grp(p["pos"]), st))
    for b, (lo, hi) in enumerate(((0, 13), (13, 26)), 1):
        print("batch %d: %d pages, loss %.1f" % (b, len(rows[lo:hi]), round(sum(x[0] for x in rows[lo:hi]), 1)))
    print("total %d pages, loss %.1f" % (len(rows), round(sum(x[0] for x in rows), 1)))


CONTROL_SEED = 20261128
STABLE_TARGET = 8
BELOW_TARGET = 4


def control_pool():
    """Stable non-candidates, same exclusions as control_draw.py plus cycle 4 rules.

    Pool = filter pages (imp >= 200, pos <= 15) that are
      not edited in the cycle (title diff or any baseline batch),
      not a candidate (loss < 5),
      not touched since 2026-11-14,
      at or above half of the band median and at or below 2.5x,
      not already a control,
      stable (clicks >= 10).
    """
    import control_draw as cd
    pages = bb.canonical()
    med, _, _ = bb.medians(pages)
    ed = set(edited()) | cd.cycle_edited()
    touched = cd.touched_since(cd.CUTOFF_DATE)
    have = {c[0] for c in controls()}
    pool = []
    for s, p in sorted(pages.items()):
        if p["imp"] < 200 or p["pos"] > 15:
            continue
        b = bb.grp(p["pos"])
        r = p["ctr"] / med[b]
        loss = round(p["imp"] * (med[b] - p["ctr"]) / 100, 1)
        if s in ed or s in touched or s in have or loss >= cd.LOSS_CANDIDATE:
            continue
        if r < 0.5 or r > OUTLIER_CAP or p["clk"] < THIN:
            continue
        pool.append((s, p["clk"], p["imp"], p["ctr"], r, b))
    return pool


def control2():
    import random
    cur = [c for c in active_controls() if c[1] >= THIN]
    cyl5 = [c for c in active_controls() if c[6]]
    pool = control_pool()
    below = [x for x in pool if x[4] < 1]
    above = [x for x in pool if x[4] >= 1]
    need = STABLE_TARGET - len(cur) - len(below)
    drawn = random.Random(CONTROL_SEED).sample(above, max(need, 0))
    print("current stable %d, below median among them %d" % (len(cur), sum(c[3] < 1 for c in cur)))
    print("pool %d (below median %d, at/above %d)" % (len(pool), len(below), len(above)))
    print("| Контроль | Как попал | Полоса | Клики | Показы | CTR | Отношение |")
    print("|---|---|---|---|---|---|---|")
    for s, clk, imp, r, band, manual, src in cyl5:
        print("| `%s` | %s | %s | %.0f | %.0f | %.2f%% | %.2fx |"
              % (s, src or "цикл 5", band, clk, imp, 100 * clk / imp, r))
    for s, clk, imp, r, band, manual, src in cur:
        how = "цикл 3" + (", пара вручную, полоса смещена" if manual else "")
        print("| `%s` | %s | %s | %.0f | %.0f | %.2f%% | %.2fx |" % (s, how, band, clk, imp, 100 * clk / imp, r))
    for s, clk, imp, ctr, r, band in below:
        print("| `%s` | цикл 4, ниже медианы, весь пул | %s | %.0f | %.0f | %.2f%% | %.2fx |" % (s, band, clk, imp, ctr, r))
    for s, clk, imp, ctr, r, band in drawn:
        print("| `%s` | цикл 4, жребий seed %d | %s | %.0f | %.0f | %.2f%% | %.2fx |" % (s, CONTROL_SEED, band, clk, imp, ctr, r))
    new = [(x[0], x[1], x[2]) for x in below + drawn]
    allc = [(c[0], c[1], c[2]) for c in cur] + new
    nb = sum(c[3] < 1 for c in cur) + len(below)
    clk = sum(x[1] for x in allc)
    imp = sum(x[2] for x in allc)
    print("stable n=%d, below median %d, clicks %.0f, imp %.0f, pooled CTR %.3f%%" % (len(allc), nb, clk, imp, 100 * clk / imp))
    print("below-median target %d met: %s" % (BELOW_TARGET, nb >= BELOW_TARGET))


def words():
    head, rows = gsc.pick(gsc.read("4"), "Запросы")
    ci, ii = cycle3.cols(head)
    tot = sum(gsc.num(r[ii]) for r in rows)
    print("export (4): %d query rows, %.0f impressions" % (len(rows), tot))
    for w in ("examples", "gallery", "screens", "screenshot"):
        m = [r for r in rows if w in r[0].lower()]
        im = sum(gsc.num(r[ii]) for r in m)
        print("%-12s rows %3d imp %5.0f clicks %3.0f share %.2f%%"
              % (w, len(m), im, sum(gsc.num(r[ci]) for r in m), 100 * im / tot))
        for r in sorted(m, key=lambda r: -gsc.num(r[ii]))[:4]:
            print("     %-40s imp %4.0f clk %2.0f pos %s" % (r[0], gsc.num(r[ii]), gsc.num(r[ci]), r[4]))


def tabs():
    head, rows = gsc.pick(gsc.read("3"), "Запросы")
    ci, ii = cycle3.cols(head)
    pi = 4
    for q in ("tabs ui", "tabs design", "tab design", "tab ui", "tabs ui design", "tab ui design"):
        r = [x for x in rows if x[0].strip().lower() == q][0]
        c, i = gsc.num(r[ci]), gsc.num(r[ii])
        print("%-15s imp %5.0f clicks %3.0f CTR %.2f%% pos %s" % (q, i, c, 100 * c / i, r[pi]))
    for w in ("anatomy", "state", "checklist"):
        m = [x for x in rows if w in x[0].lower()]
        print("word %-10s queries %d imp %.0f" % (w, len(m), sum(gsc.num(x[ii]) for x in m)))


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "edited":
        for s in edited():
            print(s)
    else:
        {"queue": queue, "control": control, "recipe": recipe, "tabs": tabs,
         "anatomy": anatomy, "shadows": shadows,
         "exports": exports, "control2": control2, "words": words}.get(cmd, lambda: print(__doc__))()
