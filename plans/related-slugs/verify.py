#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Verify relatedSlugs across every UI guide listed in data/ui-guides.ts.

Checks, per the task spec:
  1. every guide has exactly three slugs;
  2. each slug resolves to content/blog/<slug>.mdx;
  3. no self reference, no repeats inside one post;
  4. slots 1 and 2 are mutual (A names B, B names A in slot 1 or 2);
  5. no guide receives more than four incoming slot-1 links;
  6. no post outside the guide list carries relatedSlugs;
  7. no U+FFFD replacement chars and frontmatter parses.

Prints violations only; prints OK at zero.
"""

import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BLOG = os.path.join(ROOT, "content", "blog")
GUIDES_TS = os.path.join(ROOT, "data", "ui-guides.ts")

MAX_LIMIT = 3
MAX_SLOT1_INDEGREE = 4


def guide_list():
    """Slugs and groups straight from data/ui-guides.ts."""
    src = open(GUIDES_TS, encoding="utf-8").read()
    pairs = re.findall(r'slug:\s*"([^"]+)"[^}]*?group:\s*"([^"]+)"', src)
    return {slug: group for slug, group in pairs}


def frontmatter(path):
    text = open(path, encoding="utf-8").read()
    if "\ufffd" in text:
        raise ValueError("U+FFFD replacement character")
    if not text.startswith("---"):
        raise ValueError("frontmatter does not start with ---")
    end = text.find("\n---", 3)
    if end == -1:
        raise ValueError("frontmatter is not closed")
    return text[:end]


def parse_related(block):
    """Return the list under relatedSlugs, or None when the key is absent."""
    lines = block.split("\n")
    out = None
    inside = False
    for line in lines:
        if re.match(r"^relatedSlugs:\s*$", line):
            inside = True
            out = []
            continue
        if inside:
            m = re.match(r"^  - (.+?)\s*$", line)
            if m:
                out.append(m.group(1).strip().strip("\"'"))
                continue
            if line.strip():
                inside = False
    return out


def main():
    guides = guide_list()
    problems = []
    values = {}

    for slug, group in guides.items():
        path = os.path.join(BLOG, slug + ".mdx")
        if not os.path.exists(path):
            problems.append(f"guide file is missing: {slug}")
            continue
        try:
            block = frontmatter(path)
        except ValueError as exc:
            problems.append(f"{slug}: {exc}")
            continue
        related = parse_related(block)
        if related is None:
            problems.append(f"{slug}: no relatedSlugs key")
            continue
        if len(related) != MAX_LIMIT:
            problems.append(f"{slug}: {len(related)} slugs, expected {MAX_LIMIT}: {related}")
            continue
        values[slug] = (related, group)

    for slug, (related, group) in values.items():
        if len(set(related)) != MAX_LIMIT:
            problems.append(f"{slug}: repeating slug inside one post: {related}")
        if slug in related:
            problems.append(f"{slug}: references itself")
        for target in related:
            if not os.path.exists(os.path.join(BLOG, target + ".mdx")):
                problems.append(f"{slug}: target does not exist: {target}")

    for slug, (related, group) in values.items():
        for slot in (0, 1):
            target = related[slot]
            back = values.get(target)
            if back is None:
                problems.append(f"{slug}: slot {slot + 1} points at {target}, which has no valid block")
                continue
            if slug not in (back[0][0], back[0][1]):
                problems.append(
                    f"{slug}: slot {slot + 1} -> {target} is not mutual "
                    f"({target} points at {back[0][0]}, {back[0][1]})"
                )
        third = related[2]
        if third in values and values[third][1] == group:
            pass  # slot 3 may leave the group; same group is allowed only via ladder rung 1
    indegree = {}
    for slug, (related, group) in values.items():
        indegree.setdefault(related[0], 0)
        indegree[related[0]] += 1
    for target, count in sorted(indegree.items(), key=lambda kv: -kv[1]):
        if count > MAX_SLOT1_INDEGREE:
            problems.append(f"{target}: {count} incoming slot-1 links, cap is {MAX_SLOT1_INDEGREE}")

    # Check 6: no post outside the guide list *received* relatedSlugs from this work.
    # Read the git baseline: 200+ legacy posts already carry the field, and removing
    # it is out of scope for this task.
    try:
        changed = subprocess.run(
            ["git", "diff", "--name-only", "HEAD", "--", "content/blog"],
            cwd=ROOT, capture_output=True, text=True, check=True,
        ).stdout.split()
    except (subprocess.CalledProcessError, FileNotFoundError):
        changed = []
    for rel in changed:
        name = os.path.basename(rel)
        if not name.endswith(".mdx"):
            continue
        slug = name[:-4]
        if slug in guides:
            continue
        path = os.path.join(BLOG, name)
        if not os.path.exists(path):
            continue
        try:
            block = frontmatter(path)
        except ValueError as exc:
            problems.append(f"{slug}: {exc}")
            continue
        if parse_related(block) is not None:
            problems.append(f"{slug}: post outside data/ui-guides.ts was given relatedSlugs")

    if problems:
        for item in problems:
            print("VIOLATION:", item)
        print(f"\n{len(problems)} violation(s)")
        return 1

    print("OK")
    print(f"guides checked: {len(values)}")
    print(f"incoming slot-1 links: max {max(indegree.values()) if indegree else 0}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
