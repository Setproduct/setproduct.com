# -*- coding: utf-8 -*-
titles = [
 "White label and private label SEO reseller programs explained",
 "SEO reseller programs, white label plans and real agency margins",
 "White label SEO reseller programs, the plans and the real margins",
 "White label and private label SEO reseller plans and margins",
 "White label and private label SEO reseller programs, with margins",
 "White label SEO reseller programs, private label plans and margins",
]
descs = [
 "How white label and private label SEO reseller programs work, what agencies charge against vendor cost, and the margin math after unbilled account hours.",
 "White label and private label SEO reseller programs explained, with real vendor and client price ranges, the margin math and how to vet a vendor.",
 "What a white label or private label SEO reseller program costs, how agencies mark it up, where margin leaks and what to keep in house.",
 "How SEO reseller plans work for agencies, what white label and private label vendors charge, and the margin math after the unbilled account hours.",
]
BANNED = ["ultimate", "complete", "comprehensive", "definitive"]

print("TITLES")
for i, t in enumerate(titles, 1):
    f = []
    if not (60 <= len(t) <= 65): f.append(f"LEN {len(t)}")
    if ":" in t: f.append("COLON")
    if any(w in t.lower() for w in BANNED): f.append("GENERIC")
    head = " ".join(t.split()[:3]).lower()
    print(f"  {i}. {len(t):>3} | head3='{head}' | {t}  {'| ' + ' '.join(f) if f else '| OK'}")

print("\nDESCRIPTIONS")
for i, t in enumerate(descs, 1):
    f = []
    if not (130 <= len(t) <= 160): f.append(f"LEN {len(t)}")
    if ":" in t: f.append("COLON")
    if any(c in t for c in "→✔➤"): f.append("ARTIFACT")
    print(f"  {i}. {len(t):>3} | {t}  {'| ' + ' '.join(f) if f else '| OK'}")
