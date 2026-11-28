"""Batch 3 variant picker: prints only candidates that pass every rule."""

import re

GENERIC = ("complete", "comprehensive", "ultimate", "definitive")
ANTITHESIS = (", not ", " not ", "not just")
GEN_RE = re.compile(r"\b(" + "|".join(GENERIC) + r")\b", re.I)

V = {
    "top-dashboard-design-examples-ideas": {
        "titles": [
            "Dashboard design examples and ideas, 7 real templates compared",
            "Dashboard design examples and inspiration for 7 product types",
            "Dashboard design examples, 7 templates and what each one proves",
            "Dashboard design examples, 7 templates broken down by purpose",
        ],
        "descs": [
            "Seven dashboard examples from real products, grouped by what they solve. See the components each one uses, why it works and where it breaks.",
            "Dashboard design examples across seven product types, with the components each one relies on, the best practices behind them and a five-question FAQ.",
            "Seven Figma dashboard templates, each broken down by purpose, key features and the design decisions that make it work for that product type.",
        ],
        "card": [
            "Seven dashboard examples from real products, grouped by what they solve, with the components each one uses and where it breaks.",
            "Seven dashboard templates broken down by purpose, key features and the design decisions behind each one.",
        ],
    },
    "toggle-switch-ui-design": {
        "titles": [
            "Toggle switch UI design, anatomy, states and mobile behavior",
            "Toggle switch UI design, when a checkbox does the job better",
            "Toggle switch UI design, anatomy, states and mobile rules",
            "Toggle switch UI design, anatomy, states and seven FAQ answers",
        ],
        "descs": [
            "Toggle switch anatomy, every state, mobile versus desktop behavior and the seven common mistakes that make toggles feel broken.",
            "Toggle switch UI design from anatomy to micro-interactions, with the states, spacing rules and mobile behavior that make them feel instant.",
            "Anatomy, states, alignment, mobile behavior and the seven common mistakes that turn a toggle switch into a guessing game.",
            "Every toggle switch state, the alignment and spacing rules behind them, mobile versus desktop behavior and seven FAQ answers in one place.",
        ],
        "card": [
            "Toggle switch anatomy, every state, mobile versus desktop behavior and the seven common mistakes behind broken toggles.",
            "Toggle anatomy, states, alignment rules and the mobile behavior that makes a switch feel instant.",
        ],
    },
    "breadcrumbs-ui-design": {
        "titles": [
            "Breadcrumbs UI design, styles, states and mobile overflow cases",
            "Breadcrumbs UI design, anatomy, styles and when to skip them",
            "Breadcrumbs UI design, styles, states and mobile overflow rules",
            "Breadcrumbs UI design, styles, states and overflow handling",
        ],
        "descs": [
            "Breadcrumb anatomy, the states that matter and the styling tokens behind them. Plus mobile overflow, truncation and when a breadcrumb hurts navigation.",
            "Breadcrumb styles, states and mobile overflow handled with design tokens, plus the cases where a breadcrumb adds a step instead of saving one.",
            "Anatomy, states, styling tokens and truncation rules for breadcrumbs, with a seven-question FAQ and the patterns that replace them.",
        ],
        "card": [
            "Breadcrumb anatomy, states, styling tokens and mobile overflow, plus the cases where a breadcrumb hurts navigation.",
            "Breadcrumb styles, states and truncation rules, plus the cases where a breadcrumb adds a step instead of saving one.",
        ],
    },
    "chip-ui-design": {
        "titles": [
            "Chip UI design, anatomy, five states and seven real use cases",
            "Chip UI design, how chips differ from tags, badges and pills",
            "Chip UI design, anatomy, five states and filter chip patterns",
            "Chip UI design, anatomy, states and seven production use cases",
        ],
        "descs": [
            "Chip anatomy, five states and seven real use cases, from filter chips to tagging. Plus how a chip differs from a tag, badge and pill in the same screen.",
            "Chips vs tags vs badges vs pills, explained with anatomy, states and seven production use cases, including the filter chip patterns that scale.",
            "Chip anatomy, every state, customization options and seven use cases, plus the filter chip behavior most design systems get wrong.",
        ],
        "card": [
            "Chip anatomy, five states and seven real use cases, plus how a chip differs from a tag, badge and pill.",
            "Chips vs tags vs badges, explained with anatomy, states and seven use cases from filters to tagging.",
        ],
    },
    "slider-ui-design": {
        "titles": [
            "Slider UI design, single and range thumbs with snapping rules",
            "Slider UI design, anatomy, thumb types and snapping",
            "Slider UI design, thumb types, snapping and keyboard support",
            "Slider UI design, anatomy, range thumbs and snapping rules",
        ],
        "descs": [
            "Slider anatomy, single versus range thumbs, step increments and snapping rules, with keyboard support and the mobile interactions that keep a slider usable.",
            "Single and range thumb sliders, step increments and snapping, plus accessibility and the mobile touch behavior that decides whether people can grab it.",
            "Slider anatomy from thumb to track, with snapping rules, keyboard support and the accessibility details that keep range inputs usable.",
        ],
        "card": [
            "Slider anatomy, single versus range thumbs, snapping rules and the mobile touch behavior that keeps them usable.",
            "Single and range thumb sliders, step increments, snapping rules and the keyboard support behind them.",
        ],
    },
    "input-ui-design": {
        "titles": [
            "Input field UI design, anatomy, states and the validation rules",
            "Input field UI design, every state and the validation that fits",
            "Input field UI design, anatomy, states and the error handling",
            "Input field UI design, anatomy, all states and validation",
        ],
        "descs": [
            "Input field anatomy, every state and the validation rules that prevent errors instead of reporting them. Plus input types and the form patterns that scale.",
            "Every input state from focus to error, with validation rules, input types and the customization options that keep long forms readable.",
            "Input anatomy, states and validation patterns, with the error handling and labeling rules that decide whether a form gets finished.",
        ],
        "card": [
            "Input field anatomy, every state and the validation rules that prevent errors instead of reporting them.",
            "Every input state from focus to error, with validation rules and the labeling that keeps long forms readable.",
        ],
    },
    "badge-ui-design": {
        "titles": [
            "Badge UI design, anatomy, styles and how it differs from a chip",
            "Badge UI design, what a badge is and how it differs from a chip",
            "Badge UI design, anatomy, styles and six badge status patterns",
            "Badge UI design, anatomy, every style and status badge patterns",
        ],
        "descs": [
            "Badge anatomy, styles and themes, plus how a badge differs from a chip, tag and pill. Ends with a checklist and a six-question FAQ.",
            "What a badge is, how it differs from a chip and a tag, and the styles that keep status readable at a glance. Checklist and six-question FAQ included.",
            "Badge anatomy, every style and the status patterns that keep counts readable, with a checklist and a six-question FAQ for shipping them.",
        ],
        "card": [
            "Badge anatomy, styles and themes, plus how a badge differs from a chip, tag and pill.",
            "What a badge is, how it differs from a chip and a tag, and the styles that keep status readable.",
        ],
    },
    "pricing-ui-design": {
        "titles": [
            "Pricing page UI design, types, anatomy and the usability rules",
            "Pricing page UI design, plan types and the pricing anatomy",
            "Pricing page UI design, section anatomy and the usability rules",
            "Pricing page UI design, plan types, anchors and usability",
        ],
        "descs": [
            "Pricing section anatomy, plan types and the usability rules that decide which tier people pick. Covers anchors, toggles and the comparison table.",
            "Plan types, pricing section anatomy and the usability rules behind tier choice, with monthly and annual toggles and the comparison table patterns.",
            "How a pricing section is built, from plan types and anchors to the comparison table and the usability rules that move people to a decision.",
        ],
        "card": [
            "Pricing section anatomy, plan types and the usability rules that decide which tier people pick.",
            "Plan types, pricing section anatomy and the usability rules behind tier choice.",
        ],
    },
    "strikethrough-text-deserves-more-love-in-ui": {
        "titles": [
            "Strikethrough text in UI, where it helps and where it misleads",
            "Strikethrough text in UI, pricing, tasks and what it signals",
            "Strikethrough text in UI, when a line through a price helps",
            "Strikethrough text in UI, where a struck price still works",
        ],
        "descs": [
            "Where a line through text earns its place, from discount pricing to task lists, and where it quietly misleads. Includes the accessibility rules.",
            "Strikethrough text in pricing, task lists and tables, with the cases where it clarifies and the cases where it just adds noise to the screen.",
            "A line through a price signals a deal. A line through a task signals progress. Where strikethrough helps, where it misleads and how to keep it accessible.",
        ],
        "card": [
            "Where a line through text earns its place, from discount pricing to task lists, and where it quietly misleads.",
            "A line through a price signals a deal, a line through a task signals progress. Where it helps and where it misleads.",
        ],
    },
    "avatar-ui-design": {
        "titles": [
            "Avatar UI design, fallbacks, stacked groups and presence dots",
            "Avatar UI design, what to show when there is no avatar photo",
            "Avatar UI design, initials, placeholders and avatar stacks",
            "Avatar UI design, fallback strategies and stacked groups",
        ],
        "descs": [
            "Avatar fallbacks, from initials to placeholders, with stacked groups, presence indicators and the sizing rules that keep them readable.",
            "What an avatar shows when there is no photo, with fallback strategies, stacked groups, presence dots and the sizing scale behind them.",
            "Initials, placeholders and generated avatars, plus stacked groups, presence indicators and the sizing rules that keep a list scannable.",
        ],
        "card": [
            "Avatar fallbacks from initials to placeholders, with stacked groups, presence indicators and the sizing rules behind them.",
            "What an avatar shows when there is no photo, with fallback strategies, stacked groups and presence dots.",
        ],
    },
}


def valid(s, lo, hi):
    if not lo <= len(s) <= hi:
        return "LEN %d" % len(s)
    if ":" in s:
        return "COLON"
    if GEN_RE.search(s):
        return "GENERIC"
    low = s.lower()
    for a in ANTITHESIS:
        if a in low:
            return "ANTITHESIS"
    if s[0] != s[0].upper():
        return "lowercase"
    if "\u2014" in s:
        return "EM-DASH"
    return None


picks = {}
for slug, d in V.items():
    picks[slug] = {}
    for key, (lo, hi) in (("titles", (60, 65)), ("descs", (130, 160)), ("card", (90, 160))):
        ok = [(len(s), s) for s in d[key] if not valid(s, lo, hi)]
        print("=== %s / %s" % (slug, key))
        if not ok:
            print("   NONE PASSED")
            for s in d[key]:
                print("     %3d %-12s %s" % (len(s), valid(s, lo, hi), s))
        else:
            for n, s in ok:
                print("   OK %3d  %s" % (n, s))
        picks[slug][key] = ok

print("\n\n########## SUMMARY: first valid per slot")
for slug, d in picks.items():
    line = [slug]
    for key in ("titles", "descs", "card"):
        line.append(d[key][0][1] if d[key] else "MISSING")
    print("\n%s" % line[0])
    print("  T: %s" % line[1])
    print("  D: %s" % line[2])
    print("  C: %s" % line[3])
