# -*- coding: utf-8 -*-
cands = {
"effective-dashboard-design-principles": {
  "titles": [
    "Dashboard design principles, 8 rules that fix a vague dashboard",
    "8 dashboard design principles for clearer KPI screens",
    "Dashboard design principles, 8 rules and the anti-patterns",
    "Dashboard design principles that actually fix a KPI wall plus 8 rules",
  ],
  "descs": [
    "Eight dashboard design principles with the exact rules on KPIs, color, density and update frequency, plus the anti-patterns and a checklist before you ship.",
    "Eight rules for dashboard design, from the user question to update frequency, with the anti-patterns that hide bad data and a checklist to run before shipping.",
    "Eight dashboard design principles, each with a concrete rule, plus the anti-patterns that make KPI screens unreadable and a pre-ship checklist.",
  ],
},
"white-label-seo-reseller-programs": {
  "titles": [
    "White label and private label SEO reseller programs explained",
    "SEO reseller programs, white label plans and real agency margins",
    "White label SEO reseller programs, the plans and the real margins",
    "White label and private label SEO reseller plans and margins",
  ],
  "descs": [
    "How white label and private label SEO reseller programs work, what agencies charge against vendor cost, and the margin math after unbilled account hours.",
    "White label and private label SEO reseller programs explained, with real vendor and client price ranges, the margin math and how to vet a vendor.",
    "What a white label or private label SEO reseller program costs, how agencies mark it up, where margin leaks and what to keep in house.",
  ],
},
}

BANNED = ["ultimate", "complete", "comprehensive", "definitive", "guide"]

for slug, d in cands.items():
    print("=" * 92)
    print(slug)
    print("  TITLES")
    for i, t in enumerate(d["titles"], 1):
        f = []
        if not (60 <= len(t) <= 65): f.append(f"LEN {len(t)}")
        if ":" in t: f.append("COLON")
        if "—" in t or " - " in t: f.append("DASH")
        if any(w in t.lower() for w in BANNED): f.append("GENERIC")
        print(f"   {i}. {len(t):>3} | {t}  {'| ' + ' '.join(f) if f else '| OK'}")
    print("  DESCRIPTIONS")
    for i, t in enumerate(d["descs"], 1):
        f = []
        if not (130 <= len(t) <= 160): f.append(f"LEN {len(t)}")
        if ":" in t: f.append("COLON")
        if "—" in t or " - " in t: f.append("DASH")
        if "→" in t or "✔" in t or "➤" in t: f.append("ARTIFACT")
        print(f"   {i}. {len(t):>3} | {t}  {'| ' + ' '.join(f) if f else '| OK'}")
