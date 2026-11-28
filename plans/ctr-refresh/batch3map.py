"""Map every archive in plans/gsc-2026-11-28/ to a blog slug via its Filters.csv.

Prints which of the 14 'soft' UI Design pages already has a per-page query
export, so batch 3 can be diagnosed without waiting for new files.
"""
import glob
import os
import re
import zipfile
import io
import csv

ARCHIVE_DIR = "plans/gsc-2026-11-28"

SOFT = [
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
]


def name(info):
    raw = info.filename
    try:
        return raw.encode("cp437").decode("cp866")
    except Exception:
        return raw


def read_text(zf, info):
    data = zf.read(info)
    for enc in ("utf-8-sig", "cp1251", "utf-8"):
        try:
            return data.decode(enc)
        except UnicodeDecodeError:
            continue
    return data.decode("utf-8", "replace")


def find(zf, needle):
    for info in zf.infolist():
        if needle in name(info):
            return info
    return None


def slug_from_filters(text):
    for url in re.findall(r"https?://[^\s,\"]+", text):
        m = re.search(r"/blog/([a-z0-9][a-z0-9-]+)", url)
        if m:
            return m.group(1)
        m = re.search(r"/blog/([a-z0-9][a-z0-9-]+)", url)
        if m:
            return m.group(1)
    return None


found = {}
for path in sorted(glob.glob(os.path.join(ARCHIVE_DIR, "*.zip"))):
    base = os.path.basename(path)
    letter = re.search(r"\((\d+)\)", base)
    label = "(%s)" % letter.group(1) if letter else base
    with zipfile.ZipFile(path) as zf:
        f = find(zf, "Фильтр")
        if f is None:
            print("%-8s %s  -- no filters file" % (label, base))
            continue
        text = read_text(zf, f)
        urls = re.findall(r"https?://[^\s,\"]+", text)
        slugs = []
        for u in urls:
            m = re.search(r"/blog/([a-z0-9][a-z0-9-]+)", u)
            if m:
                slugs.append(m.group(1))
        slugs = sorted(set(slugs))
        print("%-8s %-24s %s" % (label, ",".join(slugs) if slugs else "(site-wide)", base))
        for s in slugs:
            found.setdefault(s, []).append(label)

print("\n=== SOFT pages: export available? ===")
missing = []
for s in SOFT:
    if s in found:
        print("  HAVE  %-46s %s" % (s, " ".join(found[s])))
    else:
        print("  NEED  %s" % s)
        missing.append(s)
print("\nmissing: %d of %d" % (len(missing), len(SOFT)))
