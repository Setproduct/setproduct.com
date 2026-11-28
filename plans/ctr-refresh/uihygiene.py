"""Hygiene check for UI Design snippets.

For every page whose CTR sits below its group median, verify the things that
can be judged without a per-page query export:
  - title length inside 60..65
  - metaTitle length inside 60..65 (it is what actually reaches the SERP)
  - description length inside 130..160
  - colon in title / metaTitle
  - head term present in the first three words of the title
  - description names a concrete artifact (anatomy, states, examples ...)
"""
import re
import sys

SLUGS = [
    "best-analytics-dashboard-examples",
    "effective-dashboard-design-principles",
    "top-dashboard-design-examples-ideas",
    "chip-ui-design",
    "input-ui-design",
    "badge-ui-design",
    "breadcrumbs-ui-design",
    "dashboard-ui-design",
    "empty-state-ui-design",
    "button-ui-design",
    "tooltip-ui-design",
    "avatar-ui-design",
    "toggle-switch-ui-design",
    "how-to-study-saas-dashboard-in-the-ai-era",
    "pricing-ui-design",
    "strikethrough-text-deserves-more-love-in-ui",
    "slider-ui-design",
    "radio-button-ui-design",
    "carousel-ui-design",
    "notifications-ui-design",
]

ARTIFACT_WORDS = (
    "anatomy", "state", "example", "checklist", "anti-pattern",
    "faq", "mistake", "rule", "spec", "template", "step", "compare",
    "token", "sizes", "variants", "accessib", "pattern",
)

FOLDED = re.compile(r"^([a-zA-Z][a-zA-Z0-9_-]*):\s*[>|]-?\s*$")


def scalar(raw):
    s = raw.strip()
    if len(s) >= 2 and s[0] == s[-1] and s[0] in "\"'":
        s = s[1:-1]
    return " ".join(s.split())


def frontmatter(path):
    text = open(path, encoding="utf-8").read()
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}
    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return {}
    out = {}
    i = 1
    while i < end:
        line = lines[i]
        if line and not line[0].isspace() and ":" in line:
            key, rest = line.split(":", 1)
            key = key.strip()
            if FOLDED.match(line):
                buf = []
                i += 1
                while i < end and (not lines[i].strip() or lines[i][0].isspace()):
                    if lines[i].strip():
                        buf.append(lines[i].strip())
                    i += 1
                out[key] = " ".join(buf)
                continue
            if rest.strip():
                out[key] = scalar(rest)
            else:
                i += 1
                vals = []
                while i < end and lines[i][:1] in (" ", "\t", "-"):
                    vals.append(lines[i].strip().lstrip("- ").strip())
                    i += 1
                out[key] = vals
                continue
        i += 1
    return out


def report(slug):
    path = "content/blog/%s.mdx" % slug
    fm = frontmatter(path)
    title = fm.get("title", "")
    meta = fm.get("metaTitle", "") or title
    desc = fm.get("description", "")
    card = fm.get("cardDescription", "")
    serp_title = meta
    flags = []

    if not 60 <= len(serp_title) <= 65:
        flags.append("SERP title %d" % len(serp_title))
    if ":" in serp_title:
        flags.append("colon in title")
    if not 130 <= len(desc) <= 160:
        flags.append("desc %d" % len(desc))
    if ":" in desc and desc.count(":") > 0:
        pass
    lowered = desc.lower()
    hits = [w for w in ARTIFACT_WORDS if w in lowered]
    if not hits:
        flags.append("desc names no artifact")

    head = slug.replace("-ui-design", "").replace("-ui", "")
    first3 = " ".join(serp_title.lower().split()[:3])
    head_parts = [p for p in head.split("-") if len(p) > 2]
    head_in = any(p in first3 for p in head_parts) if head_parts else False
    if not head_in:
        flags.append("head term not in first 3 words")

    print("=" * 78)
    print(slug)
    print("  SERP title (%d): %s" % (len(serp_title), serp_title))
    print("  title      (%d): %s" % (len(title), title))
    print("  description(%d): %s" % (len(desc), desc))
    print("  cardDesc   (%d): %s" % (len(card), card))
    print("  artifacts in desc: %s" % (", ".join(hits) if hits else "none"))
    print("  FLAGS: %s" % ("; ".join(flags) if flags else "clean"))


if __name__ == "__main__":
    for s in SLUGS:
        report(s)
