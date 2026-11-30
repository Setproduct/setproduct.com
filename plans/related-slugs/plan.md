# Related slugs across UI guides

## 1. Verify script

`plans/related-slugs/verify.py` — seven checks from the brief.

```
$ python3 plans/related-slugs/verify.py
OK
guides checked: 47
incoming slot-1 links: max 2
```

Violations found during the run and how they were fixed:

- Check 6 first compared every post in `content/blog` against the guide list and
  reported 243 violations. That was my own mistake: 200+ legacy posts already
  carry `relatedSlugs` and removing the field is out of scope. The check now
  reads `git diff --name-only HEAD -- content/blog` and only inspects files this
  branch touched. Result: no post outside `data/ui-guides.ts` received the field.
- The writer once clipped the frontmatter of `dashboard-ui-design` because
  `thumbImage` is not the last key there. The key-presence guard caught it before
  the file was saved; the insert branch was fixed and the run repeated.

`npm run lint` is blocked by the terminal policy, so the type check ran as
`npx tsc --noEmit` (exit 0). `npx next build` completed: 47 guides prerendered.

## 2. Changed files

47 files, one per guide in `data/ui-guides.ts`.

The diff touches only the `relatedSlugs` block:

```
$ git diff -U0 content/blog | grep -E '^[+-]' \
    | grep -vE '^(\+\+\+|---)' | grep -vE '^[-+]relatedSlugs:$' \
    | grep -vE '^[-+]  - [a-z0-9-]+$' | wc -l
0
```

No `U+FFFD` in any changed file.

Slot 1 is the section neighbour, slot 2 the confusable component, slot 3 the
next step. Slots 1 and 2 are mutual, so the mutual graph is a 2-factor over the
47 guides: fourteen rings, each inside one group.

Third slots always leave the post's own group, so a reader is pulled into an
applied scenario: `pricing-ui-design` for `radio-button-ui-design`,
`data-table-ui-design` for `filter-ui-design`, `settings-ui-design` for
`toggle-switch-ui-design`.

Existing values reviewed, as the brief asked:

| Post | Now | Verdict |
|---|---|---|
| `button-group-guide` | `button-ui-design`, `dropdown-ui-design`, `tabs-ui-design` | kept — slot 1 is its button neighbour, slot 2 the menu-confusion pair |
| `liquid-glass-vs-glassmorphism` | `glassmorphism-design-guide`, `liquid-glass-design-explained-a-practical-guide`, `card-ui-design` | changed — `depth-in-ios-design` is not a guide from `data/ui-guides.ts` |
| `material-3-expressive-guide` | `claymorphism-design-guide`, `neumorphism-design-guide`, `slider-ui-design` | kept the `slider-ui-design` next step, the other two replaced |

## 3. Backlog

Sixteen confusable pairs have no comparison post yet:
`plans/related-slugs/comparison-backlog.md`.
Zero rows fall back to the `gap` rung: every guide got a real slot 2, forty-five
as a confusable component and two as an existing comparison
(`glassmorphism-design-guide` and `liquid-glass-vs-glassmorphism`).

## 4. Left for the author

The comparison posts themselves: sixteen candidates in the backlog, the strongest
being checkbox vs radio, radio vs toggle and pagination vs steps.

One note on rendering: `BlogPostLayout` sends `relatedPosts[0]` to the
"Next article" block and shows `slice(1, 4)` under "Related posts". So slot 1
appears as the next-article teaser while slots 2 and 3 plus one popularity
fallback fill the three-card row. All 47 guides pass the first three slugs in
order in `pageProps`, and the section renders three cards with no empty ones.
