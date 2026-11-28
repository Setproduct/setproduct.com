"""Length / colon / generic-word / antithesis validator for batch 3 variants."""

GENERIC = ("complete", "comprehensive", "ultimate", "definitive")
ANTITHESIS = (", not ", " not ", "not just")

TITLES = {
    "empty-state-ui-design": [
        "Empty state UI design, five screen types and message patterns",
        "Empty state UI design for five screen types and blank states",
        "Empty state UI design, five screens and the message patterns",
    ],
    "dashboard-ui-design": [
        "Dashboard UI design, layout patterns and KPI examples that work",
        "Dashboard UI design, three layout patterns and KPI card anatomy",
        "Dashboard UI design, layout patterns and examples by industry",
    ],
}

DESCRIPTIONS = {
    "empty-state-ui-design": [
        "Five screen types and the message patterns that work for each. Empty state UI design with accessibility notes, a pre-launch checklist and plain FAQ.",
        "Empty state UI design across five screens, with message patterns, placeholder visuals, accessibility notes and a checklist to ship them faster.",
        "Blank screens are the first thing many users see. Learn what to write, what to show, and how five screen types change the right answer.",
    ],
    "dashboard-ui-design": [
        "Dashboard UI design rules for showing the right metric in seconds, with three layout patterns, KPI card anatomy, industry examples and a seven-question FAQ.",
        "Pick a dashboard layout before you style it. Three patterns, KPI card anatomy, six industry examples, mobile rules and a seven-question FAQ inside.",
        "Three layout patterns, KPI card anatomy, six industry examples and the mobile rules that keep a dashboard readable after the first screen.",
    ],
}

CARD = {
    "empty-state-ui-design": "Five screen types and the message patterns that work for each. Accessibility notes, a pre-launch checklist and a plain FAQ.",
    "dashboard-ui-design": "Three layout patterns, KPI card anatomy, six industry examples and a mobile checklist for dashboards that stay readable.",
}


def check(label, items, lo, hi):
    print("--- %s" % label)
    for i, s in enumerate(items, 1):
        flags = []
        n = len(s)
        if not lo <= n <= hi:
            flags.append("LEN")
        if ":" in s:
            flags.append("COLON")
        low = s.lower()
        for g in GENERIC:
            if g in low:
                flags.append("GENERIC:" + g)
        for a in ANTITHESIS:
            if a in low:
                flags.append("ANTITHESIS")
        if s[0] != s[0].upper():
            flags.append("lowercase start")
        if "—" in s:
            flags.append("EM-DASH")
        print("  %d. %3d  %-10s %s" % (i, n, ",".join(flags) if flags else "ok", s))


for slug, items in TITLES.items():
    check("TITLE " + slug, items, 60, 65)
for slug, items in DESCRIPTIONS.items():
    check("DESCRIPTION " + slug, items, 130, 160)
check("CARD", list(CARD.values()), 110, 160)
