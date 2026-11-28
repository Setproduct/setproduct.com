"""Cluster-wide snippet hygiene scan for UI Design posts.

Counts, across every UI Design post on disk:
  - SERP title length buckets (metaTitle ?? title), floor 60 / ceiling 65
  - empty cardDescription
  - Webflow migration characters (check marks, arrows) inside description
  - description outside 130..160
"""
import glob
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from uihygiene import frontmatter  # noqa: E402

JUNK = ("\u2714", "\u2713", "\u27a4", "\u2192", "&check;", "&rarr;")

rows = []
for path in sorted(glob.glob("content/blog/*.mdx")):
    fm = frontmatter(path)
    if str(fm.get("category", "")).strip().strip("\"'") != "UI Design":
        continue
    slug = os.path.basename(path)[:-4]
    title = fm.get("title", "")
    meta = fm.get("metaTitle", "") or title
    desc = fm.get("description", "")
    card = fm.get("cardDescription", "")
    junk = [c for c in JUNK if c in desc or c in card]
    rows.append(
        {
            "slug": slug,
            "n": len(meta),
            "desc": len(desc),
            "card": len(card),
            "junk": junk,
        }
    )

print("UI Design posts on disk: %d" % len(rows))

under = [r for r in rows if r["n"] < 60]
ok = [r for r in rows if 60 <= r["n"] <= 65]
over = [r for r in rows if r["n"] > 65]

print("\nSERP title under 60 chars: %d" % len(under))
print("SERP title 60..65 (compliant): %d" % len(ok))
print("SERP title over 65: %d" % len(over))

print("\n--- UNDER 60, sorted by how much room is wasted ---")
for r in sorted(under, key=lambda x: x["n"]):
    print("  %3d  %s" % (r["n"], r["slug"]))

print("\n--- OVER 65 ---")
for r in sorted(over, key=lambda x: -x["n"]):
    print("  %3d  %s" % (r["n"], r["slug"]))

empty_card = [r for r in rows if r["card"] == 0]
print("\nempty cardDescription: %d" % len(empty_card))
for r in empty_card:
    print("  %s" % r["slug"])

junked = [r for r in rows if r["junk"]]
print("\ndescription/card with Webflow junk chars: %d" % len(junked))
for r in junked:
    print("  %s  %s" % (r["slug"], "".join(r["junk"])))

bad_desc = [r for r in rows if not 130 <= r["desc"] <= 160]
print("\ndescription outside 130..160: %d" % len(bad_desc))
for r in sorted(bad_desc, key=lambda x: x["desc"]):
    print("  %3d  %s" % (r["desc"], r["slug"]))
