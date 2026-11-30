#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Write the relatedSlugs block into the 47 UI guides, in batches of ten.

Only the relatedSlugs key is touched. After every batch the script checks the
files of that batch for U+FFFD and for frontmatter integrity (opening ---,
closing ---, unchanged key set, no key lost or duplicated).

Usage:
    python3 plans/related-slugs/write.py            # dry run, shows the diff summary
    python3 plans/related-slugs/write.py --apply    # writes
    python3 plans/related-slugs/write.py --apply --batch 3   # only batch 3 (1-based)
"""

import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BLOG = os.path.join(ROOT, "content", "blog")
DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "slugs.json")
BATCH = 10


def split_frontmatter(text):
    if not text.startswith("---"):
        raise ValueError("no frontmatter")
    end = text.find("\n---", 3)
    if end == -1:
        raise ValueError("frontmatter not closed")
    return text[3:end], text[end:]


def keys_of(block):
    out = []
    for line in block.split("\n"):
        m = re.match(r"^([A-Za-z][A-Za-z0-9_]*):", line)
        if m:
            out.append(m.group(1))
    return out


def replace_block(block, slugs):
    """Return frontmatter with relatedSlugs replaced or inserted."""
    lines = block.split("\n")
    start = None
    for i, line in enumerate(lines):
        if re.match(r"^relatedSlugs:\s*$", line):
            start = i
            break

    new_lines = ["relatedSlugs:"] + ["  - " + s for s in slugs]

    if start is not None:
        stop = start + 1
        while stop < len(lines) and re.match(r"^(\s+-\s+.*|\s*)$", lines[stop]):
            if not lines[stop].strip():
                break
            stop += 1
        return "\n".join(lines[:start] + new_lines + lines[stop:])

    # No key yet: insert after thumbImage, otherwise just before the end.
    anchor = None
    for i, line in enumerate(lines):
        if re.match(r"^thumbImage:", line):
            anchor = i
    if anchor is None:
        for i, line in enumerate(lines):
            if re.match(r"^(cardDescription|readingTimeText):", line):
                anchor = i
    if anchor is None:
        return "\n".join(lines + new_lines)
    head = lines[:anchor + 1]
    rest = lines[anchor + 1:]
    return "\n".join(head + new_lines + rest)


def main():
    apply = "--apply" in sys.argv
    only = None
    if "--batch" in sys.argv:
        only = int(sys.argv[sys.argv.index("--batch") + 1])

    mapping = json.load(open(DATA, encoding="utf-8"))
    order = list(mapping)

    total_written = 0
    for index in range(0, len(order), BATCH):
        batch_no = index // BATCH + 1
        if only is not None and batch_no != only:
            continue
        chunk = order[index:index + BATCH]
        print(f"\n=== batch {batch_no}: {len(chunk)} files ===")
        touched = []
        for slug in chunk:
            path = os.path.join(BLOG, slug + ".mdx")
            original = open(path, encoding="utf-8").read()
            block, tail = split_frontmatter(original)
            before_keys = keys_of(block)
            new_block = replace_block(block, mapping[slug])
            new_text = "---" + new_block + tail
            after_keys = keys_of(new_block)

            # integrity: no key lost, the only allowed addition is relatedSlugs
            lost = [k for k in before_keys if k not in after_keys]
            added = [k for k in after_keys if k not in before_keys]
            if lost or added not in ([], ["relatedSlugs"]):
                raise SystemExit(f"{slug}: keys lost {lost}, unexpectedly added {added}")
            if after_keys.count("relatedSlugs") != 1:
                raise SystemExit(f"{slug}: relatedSlugs appears {after_keys.count('relatedSlugs')} times")
            if "\ufffd" in new_text:
                raise SystemExit(f"{slug}: U+FFFD found after replacement")

            # round-trip: everything outside the block is untouched
            if new_text[new_text.find("\n---", 3):] != original[original.find("\n---", 3):]:
                raise SystemExit(f"{slug}: body changed, refusing to write")

            if new_text != original:
                touched.append(slug)
                if apply:
                    open(path, "w", encoding="utf-8").write(new_text)

        total_written += len(touched)
        print(f"  changed: {len(touched)}")
        for slug in touched:
            print(f"    {slug}: {', '.join(mapping[slug])}")

        # batch-level re-read check
        for slug in chunk:
            path = os.path.join(BLOG, slug + ".mdx")
            text = open(path, encoding="utf-8").read()
            if "\ufffd" in text:
                raise SystemExit(f"{slug}: U+FFFD in saved file")
            block, _ = split_frontmatter(text)
            if keys_of(block).count("relatedSlugs") != 1:
                raise SystemExit(f"{slug}: relatedSlugs lost in saved file")
        print("  post-batch check: clean")

    print(f"\ntotal changed: {total_written} ({'written' if apply else 'dry run'})")


if __name__ == "__main__":
    main()
