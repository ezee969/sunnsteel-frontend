# Sunnsteel Design System — v1.0 · LOCKED, amended to v1.1 (§26)

Phase 6 of [ui-restyle-plan.md](ui-restyle-plan.md). Supersedes v0.1, which was
provisional. v0.1's history — how four exploration directions were consolidated,
and which conflicts were resolved which way — is preserved in
[ui-restyle-progress.md](ui-restyle-progress.md) under Visual Decisions and in
the two direction documents.

**LOCKED means: no new design decisions after this point.** Phases 7–15 apply
what is written here. If implementation reveals that a rule cannot hold, that is
a defect report against this document, not licence to decide something new on the
spot — the way v0.1's §4.3/§11.6 contradiction was handled in Phase 5/6.

**What changed from v0.1, in one line each:**

| | v0.1 | v1.0 | Why |
| --- | --- | --- | --- |
| Action colour | Crimson fill | **Ink** (`--primary`) | QA 1 — crimson read as error/danger |
| Crimson | Action | **Destructive only** | Red now means exactly one thing |
| Completion | Gold | **Green (`--success`)** | QA 4, 6 — gold had no singular meaning |
| Gold | Everything earned | **Exceeded expectation only** | QA 4 — records, improvements, streaks |
| Warning | A text colour | **Non-text role only** | Measured: indistinguishable from gold under CVD |
| Inputs | No resting border | **Explicit boundary, both themes** | QA 2, 11 — fields lost their affordance |
| Light `--ink-3` | 2.92:1 | **4.75:1** | Phase 4 measured an AA failure |

**Every colour value in §4 is verified**, not asserted: contrast and
colour-difference figures were computed from the oklch→sRGB transform against the
exact backdrops each role sits on. §4.4 carries the numbers.

---

## 1. What survived the proof of concept, and what did not

Phase 4 applied v0.1 to the active session screen; Phase 5 reviewed it
([ui-poc-review-sol.md](ui-poc-review-sol.md)). §16 logs every QA point and its
disposition.

**The structural direction survived and is kept.** Identity is carried by
structure — Cinzel inscription type, hairline rules instead of card boxes,
near-zero radii, a stone ground, tabular figures. Measured on identical content,
the session screen went from 4768px to 3728px at 1440 (**−22%**) with no
horizontal overflow at any width from 320 to 1440 in either theme. That is the
bet §1.4 of v0.1 made, and it paid.

**The colour semantics did not survive and are replaced.** Crimson-as-action was
the single highest-risk decision in v0.1, flagged as such when it was taken. Two
independent sources rejected it: Phase 4 measured 16 crimson fills on one screen
against a rule permitting one, and Phase 5 reported that the result "reads as a
page full of errors or destructive controls, not successful completion".

It is worth being precise about *why*, because the fix follows from it. v0.1 gave
crimson to the primary action **and** to a repeated list control (the set
checkbox, §11.6), while §4.3 rule 1 permitted one action element per region.
Those cannot both hold on a screen with fifteen sets. Behind that lay a deeper
error: the system had two warm accents, gold and crimson, and assigned each of
them several unrelated jobs. Gold marked progress, set numbers, exercise status,
completion, records, active rules **and** warnings, so "COMPLETE", "IMPROVEMENT"
and "1 set remaining" shared one voice while meaning success, reward and risk.

v1.0 fixes this by giving every accent exactly one job (§4.3) and by moving the
primary control off the accent scale entirely.

**Note on the retreat.** v0.1 §14 offered an A-family retreat that swapped the
action colour to gold. That is *not* what happened here, and it would have made
QA 4 worse. Ink is the primary control colour in Opus-A, Opus-B and Qwen-A —
three of the four explorations — so this is a return to the majority position,
not a new invention.

---

## 2. Correctness fixes carried forward from v0.1

All still apply, and one is now measured rather than asserted.

### 2.1 `--destructive-foreground` equals `--destructive` in light mode

`app/globals.css` today:

```css
--destructive: oklch(0.577 0.245 27.325);
--destructive-foreground: oklch(0.577 0.245 27.325);
```

Identical, so destructive-on-destructive is invisible in light mode only.
`components/ui/button.tsx` hides it by hardcoding `text-white`, which is why it
went unnoticed and why the token is never exercised. **Fixed in §4:**
`--destructive-foreground` is the ivory on-colour, verified at **6.22:1** in
light and **5.88:1** in dark. `button`'s destructive variant stops hardcoding
`text-white`.

### 2.2 Every colour token has a real value per theme

The shipped palette is `oklch(L 0 0)` — chroma zero — for every role except
`--destructive` and five unused `--chart-*`. §4 defines every role twice with
real chroma; dark is a remap of the same roles, not an inversion.

### 2.3 Light mode failed AA on the roles v0.1 assigned to captions

Phase 4 measured this on the rendered screen. v0.1 §4.1 explicitly claimed gold
was "AA on ground and surface"; it was not.

| Role | v0.1 measured | v1.0 computed | AA |
| --- | --- | --- | --- |
| `ink-3` on `surface-sunk` | 2.55 | **4.75** | 4.5 |
| `ink-3` on ground | 2.90 | 4.75 | 4.5 |
| gold as text on `surface-sunk` | 3.44 | **5.30** | 4.5 |
| gold as text on ground | 3.92 | 5.30 | 4.5 |

### 2.4 What must not be touched

- **`input` keeps 16px below `md`.** iOS zoom-on-focus mitigation (TD-29), not a
  type choice. §5.2 and §11.6 preserve it, and §11.6's new field boundary is
  specified so as not to disturb it.
- **No `tailwind.config.ts`.** Tailwind v4 here is CSS-first and nothing loads a
  config via `@config`; one would be silently ignored.
- **No new breakpoints.** v4 defaults `sm`–`2xl` only. An undefined variant emits
  no CSS and no error — TD-28 and TD-29, twice.
- **Radix primitives are styled, never replaced.** Phase 4 nearly swapped
  `Progress` for a styled `div`, which would have silently dropped the
  `progressbar` role and value.

---

## 3. Token architecture

Unchanged from v0.1 and validated by the proof of concept: **keep the shadcn
token names, re-value them, and add roles only where shadcn has no equivalent.**
Phase 4 confirmed the mechanism works — re-valuing the tokens inside a wrapper
moved one whole section onto the new palette with no call-site changes.

### 3.1 Two shadcn tokens are not repurposed

- **`--accent` stays the neutral hover surface.** In shadcn it means "the fill a
  ghost or outline control takes on hover" (30 call sites). It is not a brand
  accent.
- **`--primary` stays ink — and in v1.0 it *is* the action colour.** v0.1 added a
  separate `--action` so that promoting a site to crimson stayed deliberate. With
  the primary control back on ink, that indirection buys nothing and costs
  clarity, so **`--action`, `--action-hover` and `--on-action` are removed.**
  `--primary-hover` is added for the hover step.

### 3.2 Roles added beyond shadcn

| Token | Job | May be text? |
| --- | --- | --- |
| `--surface`, `--surface-sunk` | Panel and well tones | — |
| `--rule`, `--rule-faint` | Structural hairline; row separator | — |
| `--ink-2`, `--ink-3` | Secondary text; tertiary captions | yes |
| `--primary-hover` | Hover step for the one control colour | — |
| `--success`, `--success-strong` | Completion, as text / as mark | yes / no |
| `--honour`, `--honour-strong` | Exceeded expectation, as text / as mark | yes / no |
| `--warning-strong` | Risk. **Non-text only** (§4.3 rule 4) | **no** |
| `--scrim` | Overlay backdrop | — |

Each semantic role has a **text-grade** value cleared to 4.5:1 and, where it is
also drawn as a mark, a **strong** value cleared to 3:1. Warning has only a
strong value, deliberately.

### 3.3 `ink-2` / `ink-3` versus `muted-foreground`

shadcn has one step between foreground and nothing (`muted-foreground`, 183 call
sites); the system needs two. `--muted-foreground` is re-valued to equal
`--ink-2`, and `--ink-3` is added for the caption rank. Sites that should be
`ink-3` are promoted per batch during Phase 8; sites left alone stay correct at
`ink-2`, so no call site is wrong at any point in the migration.

---

## 4. Colour

Values are **oklch**, matching the file they land in. Hex is given as a reviewer
aid and is computed from the same transform used for the contrast figures, so the
two cannot drift.

### 4.1 Light — "Stone"

| Role | Token | oklch | hex |
| --- | --- | --- | --- |
| Ground | `--background` | `oklch(0.935 0.012 88)` | `#ede9e1` |
| Surface | `--card`, `--popover`, `--surface` | `oklch(0.975 0.008 88)` | `#f9f7f1` |
| Sunken | `--surface-sunk` | `oklch(0.893 0.014 86)` | `#e0dbd2` |
| Muted fill | `--muted`, `--secondary`, `--accent` | `oklch(0.912 0.010 87)` | `#e7e3da` |
| Rule | `--rule`, `--border`, `--input` | `oklch(0.750 0.014 84)` | `#b2ada4` |
| Rule, faint | `--rule-faint` | `oklch(0.840 0.010 86)` | `#cdcac3` |
| Ink | `--foreground`, `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground` | `oklch(0.235 0.014 62)` | `#231d17` |
| Ink 2 | `--ink-2`, `--muted-foreground` | `oklch(0.400 0.013 62)` | `#4d4641` |
| Ink 3 | `--ink-3` | `oklch(0.480 0.012 70)` | `#625d56` |
| Action | `--primary` | `oklch(0.235 0.014 62)` | `#231d17` |
| Action hover | `--primary-hover` | `oklch(0.170 0.014 62)` | `#140e09` |
| On action | `--primary-foreground` | `oklch(0.975 0.008 88)` | `#f9f7f1` |
| Success | `--success` | `oklch(0.480 0.100 152)` | `#296d40` |
| Success mark | `--success-strong` | `oklch(0.560 0.110 152)` | `#3a8753` |
| Honour | `--honour` | `oklch(0.455 0.090 90)` | `#6a5407` |
| Honour mark | `--honour-strong` | `oklch(0.575 0.115 90)` | `#93750a` |
| Warning mark | `--warning-strong` | `oklch(0.560 0.130 52)` | `#ae5b1d` |
| Destructive | `--destructive` | `oklch(0.495 0.170 28)` | `#ae2923` |
| On destructive | `--destructive-foreground` | `oklch(0.975 0.008 88)` | `#f9f7f1` |
| Focus ring | `--ring` | `oklch(0.235 0.014 62)` | `#231d17` |
| Scrim | `--scrim` | `oklch(0.235 0.014 62 / 0.42)` | — |

### 4.2 Dark — "Night"

| Role | Token | oklch | hex |
| --- | --- | --- | --- |
| Ground | `--background` | `oklch(0.155 0.010 70)` | `#0f0c08` |
| Surface | `--card`, `--popover`, `--surface` | `oklch(0.205 0.011 70)` | `#1a1612` |
| Sunken | `--surface-sunk` | `oklch(0.118 0.009 70)` | `#070503` |
| Muted fill | `--muted`, `--secondary`, `--accent` | `oklch(0.248 0.011 70)` | `#221e1a` |
| Rule | `--rule`, `--border`, `--input` | `oklch(0.370 0.012 72)` | `#443f39` |
| Rule, faint | `--rule-faint` | `oklch(0.295 0.010 72)` | `#2f2b26` |
| Ink | `--foreground`, `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground` | `oklch(0.940 0.010 88)` | `#eeebe4` |
| Ink 2 | `--ink-2`, `--muted-foreground` | `oklch(0.790 0.010 84)` | `#bdbab3` |
| Ink 3 | `--ink-3` | `oklch(0.640 0.010 80)` | `#8f8c85` |
| Action | `--primary` | `oklch(0.940 0.010 88)` | `#eeebe4` |
| Action hover | `--primary-hover` | `oklch(0.870 0.010 88)` | `#d7d4cd` |
| On action | `--primary-foreground` | `oklch(0.155 0.010 70)` | `#0f0c08` |
| Success | `--success` | `oklch(0.775 0.095 152)` | `#87c898` |
| Success mark | `--success-strong` | `oklch(0.740 0.105 152)` | `#76be8a` |
| Honour | `--honour` | `oklch(0.800 0.100 90)` | `#d7bb70` |
| Honour mark | `--honour-strong` | `oklch(0.840 0.110 90)` | `#e6c873` |
| Warning mark | `--warning-strong` | `oklch(0.760 0.125 52)` | `#ef9963` |
| Destructive | `--destructive` | `oklch(0.660 0.150 28)` | `#df695c` |
| On destructive | `--destructive-foreground` | `oklch(0.155 0.010 70)` | `#0f0c08` |
| Focus ring | `--ring` | `oklch(0.840 0.110 90)` | `#e6c873` |
| Scrim | `--scrim` | `oklch(0.075 0.006 70 / 0.62)` | — |

The focus ring differs per theme on purpose: ink is invisible as a ring on a
near-black ground, so dark uses the honour mark.

### 4.3 Colour rules

System invariants. A violation is a defect, not a variation.

1. **One primary control per region.** Filled `--primary` marks the single most
   important action. A repeated list control is never the primary — that is the
   error v0.1 made with the set checkbox.
2. **`--success` means "done, as planned."** Set complete, exercise complete,
   session complete. It is the completion language and it is the *only*
   completion language.
3. **`--honour` means "better than planned."** Personal records, improvements
   over last time, streaks. Never completion, never status, never decoration.
   **At most two honour marks per viewport**, and never more than one per row.
   This cardinality limit is what v0.1 lacked, and its absence produced 43 gold
   marks on one screen.
4. **`--warning-strong` is a mark, never text.** Risk is carried by an icon plus
   a left rule in `--warning-strong`, with the copy in `--ink` or `--ink-2`.
   Reason, measured: gold and amber cannot be reliably separated by hue. Their
   perceptual distance is ΔEok 0.054–0.109, and under simulated deuteranopia they
   converge to a distance of 3.6–16.7 on a 0–100 scale — i.e. the same colour.
   No pair of values fixes this, so the system removes the collision instead of
   tuning it.
5. **`--destructive` is crimson and means only destruction.** It fills a control
   only when that control destroys data. Elsewhere it is an outline plus text.
   Because nothing else in the system is red, red is unambiguous.
6. **No accent ever fills a large area**, and no accent appears as a gradient.
7. **Disabled is `--ink-3` on `--surface-sunk`**, never a global opacity
   reduction — opacity dims the border and the focus ring with the text.
8. **Colour never carries information alone.** Every state that has a colour also
   has a glyph, a label or a rule: completion has a check, honour has an arrow,
   warning has a triangle, destructive has its wording.

### 4.4 Verification

Computed from the oklch→sRGB transform, worst case across `--background`,
`--surface` and `--surface-sunk`. Text roles target WCAG AA 4.5:1; marks target
3:1.

| Role | Light | Dark | Target |
| --- | --- | --- | --- |
| `ink` | 12.13 | 15.04 | 4.5 |
| `ink-2` | 6.70 | 9.27 | 4.5 |
| `ink-3` | 4.75 | 5.33 | 4.5 |
| `success` | 4.52 | 9.14 | 4.5 |
| `honour` | 5.30 | 9.59 | 4.5 |
| `destructive` | 4.85 | 5.39 | 4.5 |
| `success-strong` | 3.21 | 8.11 | 3.0 |
| `honour-strong` | 3.19 | 10.97 | 3.0 |
| `warning-strong` | 3.54 | 8.05 | 3.0 |
| `primary-foreground` on `primary` | 15.54 | 16.40 | 4.5 |
| `destructive-foreground` on `destructive` | 6.22 | 5.88 | 4.5 |
| `rule` vs its grounds | 1.62 | 1.72 | ≥1.5 |

`ink-2` and `ink-3` are a real step apart (ΔEok 0.080 light, 0.150 dark), which
v0.1's values were not — there they collapsed to nearly the same colour.

**These are computed, not observed.** Phase 7 must re-measure them in the browser
once the tokens land, exactly as Phase 4 did; a computed figure and a rendered
one agreed to within 0.02 last time, but agreement is checked, not assumed.

---

## 5. Typography

Six faces, six jobs. The sixth, the heading face, was added by §35
(2026-11-28), which also narrowed Cinzel to the brand; the fifth, the body
face, by §23 (UX-14, 2026-09-30). Until then this read "four faces, four jobs,
no new font payload".

### 5.1 Loaded weights — a constraint, not a preference

| Face | Loaded | Job |
| --- | --- | --- |
| Archivo | **700, 800 only** | Page and section headings (§35) |
| Cinzel | **600 only** | Wordmark (§18) and the brand word in the landing headline (§35) |
| Bebas Neue | **400 only** | Large numerals only |
| Source Sans 3 | Variable (one file) | Body, body small (§23) |
| Oswald | 400, 500, 600, 700 | Labels, item titles, buttons |
| Space Mono | **400, 700 only** | All data: weights, reps, dates, durations, timers |

Asking for an absent weight synthesises or falls back silently. Every value below
uses a loaded weight. Adding one is a font-payload decision, deliberately taken
once already (CL-07), and is **not** taken here.

**Every loaded weight has a fallback face of its own** (ui-pass lote 8): until a
font arrives, its text is drawn in the local face of that weight, sized to that
weight's width, so the text moves as little as it can when the font comes. The
faces are generated
into `app/styles/font-fallbacks.css` by `scripts/generate-font-fallbacks.mjs`;
a weight added here needs its faces, and a test holds the two together.

### 5.2 Scale

| Rank | Face / weight | Mobile | Desktop | Line | Tracking | Case |
| --- | --- | --- | --- | --- | --- | --- |
| Page title | Archivo 800 | 24 | 32 | 1.15 | -0.02em | Sentence |
| Section heading | Archivo 700 | 16 | 18 | 1.25 | -0.01em | Sentence |
| Panel / item title | Oswald 600 | 15 | 16 | 1.30 | 0.02em | Sentence |
| Body | Source Sans 3 400 | 15 | 15 | 1.60 | 0 | Sentence |
| Body small | Source Sans 3 400 | 14 | 14 | 1.50 | 0 | Sentence |
| Label | Oswald 500 | **12** | 12 | 1.30 | **0.06em** | UPPER |
| Button | Oswald 600 | 14 | 14 | 1 | 0.04em | UPPER |
| Numeral, large | Bebas Neue 400 | 40 | 52 | 0.95 | 0.02em | — |
| Data | Space Mono 400 | 13 | 13 | 1.50 | 0 | — |
| Data, emphatic | Space Mono 700 | 13 | 13 | 1.50 | 0 | — |
| Wordmark | Cinzel 600 | unchanged | — | 0.12em | UPPER |

Changed from v0.1: page title 26/34 → **24/32** and tracking 0.06em → 0.045em
(QA 5 — Cinzel's width was truncating titles); section 17 → **16** on mobile;
label 11.5 → **12px** and tracking 0.10em → **0.06em** (QA 3, 10).

**Input text is 16px below `md`, always** — not a design decision (§2.4).

### 5.3 Where each rank may be used

QA 10 found the type system over-applied: widely tracked uppercase micro-caps in
the masthead, the progress panel, every set, every target and every status,
producing "visual chatter around the values users need during a workout". The
scale is therefore now **scoped**, not just sized:

- **Label (uppercase, tracked)** is for **region-level captions only** — the
  masthead summary, a panel heading, a table column header. It is **not** used
  inside a repeated row.
- **Inside a repeated row**, captions are Body small in `--ink-3`, sentence case,
  untracked. A set's "Target: 3-5" is body small, not a micro-cap.
- **Data** is Space Mono wherever a number stands alone (§23.3: a number inside a sentence takes the sentence's face). It is monospaced,
  therefore tabular by construction: weights, volumes, durations and timers stop
  reflowing as digits change.
- **Large numerals** are Bebas, and only where a number is the headline of its
  own block. Bebas-on-everything was the old habit; it does not return.
- **Archivo** takes two ranks only: the page title and, where a screen has
  them, section headings. Never below 16px. **Cinzel** is the wordmark's and
  appears on no heading (§35).

### 5.4 Durations render in a fixed slot

An elapsed time is a live value whose *string length* changes — `formatDuration`
omits seconds when they are zero, so "115h 10m 17s" becomes "115h 10m" once a
minute. Rendered in a shrink-to-fit slot this shifts its neighbours. Durations
therefore render in Space Mono in a slot with a reserved minimum width.

This is the one thing QA 14 was right about, though not for the reason given —
see §16.

### 5.5 The `h1`–`h4` element rule, and how it is retired

`app/globals.css` forces every `h1`–`h4` to Bebas Neue, uppercase, 0.05em — the
rule that flattens four ranks into one texture. It cannot be re-pointed in one
edit without changing every heading in the app at once.

Migration, confirmed working in Phase 4: `.type-*` classes live in
`@layer components`, and a class beats an element selector, so a migrated heading
wins while an unmigrated one keeps working. The element rule is deleted in the
**last** Phase 8 batch. This is the only deliberate transitional overlap in the
system.

---

## 6. Spacing

Base 4. Scale: **4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96**.

| Context | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Region rhythm | 32 | 48 | 64 |
| Panel padding | 16 | 24 | 32 |
| List row padding (vertical) | 12 | 12 | 16 |
| Below a rule, before content | 16 | 16 | 16 |
| Above a rule | 24 | 24 | 24 |
| Page gutter | 16 | 32 | 48 |
| Above the page inscription | 32 | 64 | 96 |

- **More space above a heading than below it, always.**
- **96 appears exactly once per page**, above the page inscription.

**This scale is a convention enforced by review, not by CSS.** Tailwind v4
derives spacing from one `--spacing` multiplier, so `p-5` and `p-7` exist whether
or not the scale names them. Defining `--spacing-region` would add a utility, not
remove the others. Only the page gutter and content cap are tokenised, because
they live in one layout wrapper rather than scattered through markup.

---

## 7. Radii

| Token | Value | Applies to |
| --- | --- | --- |
| `--radius-none` | `0` | Ledger rows, wells, table cells, badges, section blocks |
| `--radius-sm` | `2px` | Buttons, inputs, checkboxes, panels |
| `--radius-md` | `4px` | Dialogs, dropdowns, popovers, toasts |
| `--radius-full` | `9999px` | Avatars only |

### 7.1 Most of the radius migration is a token change

`@theme inline` derives `--radius-sm/md/lg/xl` from `--radius`. Setting
`--radius: 6px` re-points `rounded-sm`→2px and `rounded-md`→4px through the
existing `calc()`, with no markup change — **verified in Phase 4**, where the
whole session screen picked up the new scale from one declaration. That covers
`rounded-sm` (6), `rounded-md` (54), `rounded-lg` (30) and `rounded-xl` (6):
**96 occurrences**.

`--radius-lg` and `--radius-xl` collapse onto 4px rather than being deleted, so
those 36 sites re-point instead of breaking; Phase 15 can normalise them to
`rounded-md` with no visual effect.

The remainder needs per-site work: **`rounded-full` (57)**, mostly badges and
rectangular chips that become 0 or 2px, with avatars keeping it — largely a
Phase 7 job — plus ~23 stragglers (`rounded-2xl`, `rounded-xs`, bare `rounded`).

---

## 8. Shadows and elevation

**Elevation is tonal, not shadowed.** Three steps, in this order: `background`
(ground) → `surface` (panel) → `surface-sunk` (well). In dark the well is
*darker* than the ground, which reads as carved rather than floated.

**One shadow exists**, light mode only:

```css
--shadow-overlay: 0 16px 40px -12px oklch(0.235 0.014 62 / 0.32);
```

It applies to exactly three things: dialogs, dropdowns/popovers, toasts. In dark
it is `none`; overlays separate by `--scrim` plus a 1px `--rule`.

Retired: `shadow-lg` (17), `shadow-md` (9), `shadow-xs` (9), `shadow-inner` (1),
most `shadow-sm` (14), and all three coloured shadows, which belong to no system.

**If a surface needs a shadow to be understood, it is in the wrong tonal step.**

---

## 9. Motion

| Token | Value | Use |
| --- | --- | --- |
| `--motion-fast` | `120ms` | Colour, border and icon tint on hover/focus |
| `--motion-base` | `200ms` | Control state, tab switch, dropdown enter |
| `--motion-slow` | `300ms` | Dialog enter, drawer, theme crossfade, progress width |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Entering or changing |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Leaving |

Exits run at 60–70% of their enter duration: dropdown 140ms, dialog 180ms,
drawer 200ms.

### 9.1 Signature motion

Two, each used in exactly one place — that is what keeps them meaningful.

1. **The rule draw.** A region's heading rule scales in on X from the left over
   240ms `standard`, once per region per visit. Content under it does not fade or
   rise; it is simply there when the rule lands.
2. **Set completion.** A completed set's left mark fills top to bottom over
   300ms and the row settles onto the completed tone. This is the one moment in
   the app that earns reward feedback.

The nav active marker slides between items at 200ms, transform only. That is
chrome, not signature.

### 9.2 Prohibited

No page-level entrance animation — `animate-in fade-in slide-in-from-bottom`
currently runs on whole pages, delays perceived load and is the exact trope the
plan forbids. No fade-up per section, no scale-on-hover, no floating cards, no
glow, no animated gradients. Hover changes colour only, never transform. Press
stays the existing `translate-y-[1px]` at 0ms.

### 9.3 `prefers-reduced-motion`

Both signatures collapse to an instant colour change; everything else becomes
opacity-only at `--motion-fast`. Width and transform animations off.

### 9.4 The session screen animates with CSS only

No `React.memo` anywhere and `groupSetLogsByExercise` rebuilds every object per
call, so every prop into that screen is a fresh reference and it re-renders
broadly (TD-07).

### 9.5 Tailwind v4 has no `--duration-*` namespace

`--ease-*` **is** a v4 theme namespace and yields `ease-standard`. `--duration-*`
is **not**, so `--motion-base` in `@theme` would emit nothing, silently.
Durations are plain `:root` custom properties consumed as
`duration-[var(--motion-base)]`.

**Verified working in Phase 4**: measured 0.12s / 0.2s / 0.3s on rendered nodes,
and `ease-standard` resolved to its curve. This closes v0.1's open question 5.

---

## 10. Responsive

No new breakpoints. Tailwind v4 defaults only: `sm` 640, `md` 768, `lg` 1024,
`xl` 1280, `2xl` 1536.

| Range | Gutter | Content | Behaviour |
| --- | --- | --- | --- |
| < 640 | 16 | fluid | Single column. Ledger rows collapse to two lines: title, then inline data separated by middots. The status mark survives the collapse |
| 640–1023 | 24 | fluid | Ledger keeps three columns |
| 1024–1279 | 32 | 960 | Two-column where content allows |
| 1280–1535 | 48 | 1200 | The open ledger — §10.1 |
| ≥ 1536 | fluid | 1200 | Gutters absorb the extra; line length never exceeds ~90ch |

### 10.1 What ≥1280 is for

`xl:` appears **once** in the whole codebase today; 1440 is 768 stretched. At
`xl` the app becomes an open ledger: ruled tables gain their final columns
(history shows status and volume as right-aligned mono columns), the dashboard
stat row becomes one ruled band rather than a 3×2 card grid, and type steps once
(page title 32 → 36, large numeral 52 → 60).

All of that is column counts and padding inside components that already render
that data. No new region, no new data, no route change.

### 10.2 Wider is not the same as looser

QA 7 found the failure mode this rule exists to prevent: at 1440 three small
numeric fields were stretched across the full 1200px column, leaving hundreds of
pixels between a label and its value. **A field or control never grows past the
width its content needs.** Concretely: numeric entry fields cap at 96px, a data
cluster caps at 480px, and surplus width goes to the gutter or to additional
columns — never to stretching a two-digit number across a third of the screen.

### 10.3 The `sm`/`md` cliff stays

`sm:` is used 290 times against `md:` 51 and `lg:` 26; the app is effectively a
two-state layout. Rebalancing that is a layout rewrite, not a restyle, and would
put all 290 sites in scope. v1.0 adds `xl` behaviour on top and does not
redistribute what is there. **Expect Phase 9 to find 320–639 rendering
identically. That is pre-existing; record it, do not fix it.**

---

## 11. Components

### 11.1 `@theme inline` additions

Every new colour follows the existing pattern: declare the raw variable in
`:root` and `.dark`, then alias it inside `@theme inline`. `inline` means the
generated utility references `var(--x)` rather than re-declaring it, which is why
the `.dark` override works.

```css
@theme inline {
  /* ...existing --color-* aliases, unchanged... */
  --color-surface: var(--surface);
  --color-surface-sunk: var(--surface-sunk);
  --color-rule: var(--rule);
  --color-rule-faint: var(--rule-faint);
  --color-ink-2: var(--ink-2);
  --color-ink-3: var(--ink-3);
  --color-primary-hover: var(--primary-hover);
  --color-success: var(--success);
  --color-success-strong: var(--success-strong);
  --color-honour: var(--honour);
  --color-honour-strong: var(--honour-strong);
  --color-warning-strong: var(--warning-strong);
  --color-scrim: var(--scrim);

  --radius-none: 0px;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 4px;
  --radius-xl: 4px;

  /* --ease-* IS a v4 namespace; --duration-* is NOT (§9.5) */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);

  --shadow-overlay: 0 16px 40px -12px oklch(0.235 0.014 62 / 0.32);
}
```

`--action`, `--action-hover` and `--on-action` from v0.1 are **not** declared.

### 11.2 The custom utility layer

Confirmed working in Phase 4, including that `@layer components` classes beat the
`h1`–`h4` element rule.

```css
:root {
  --motion-fast: 120ms;
  --motion-base: 200ms;
  --motion-slow: 300ms;
  --content-max: 1200px;
  --field-max: 96px;   /* §10.2 */
  --cluster-max: 480px;
}

@layer components {
  .type-page      { /* Cinzel 600, 24→32, 1.20, 0.045em, uppercase */ }
  .type-section   { /* Cinzel 600, 16→18, 1.25, 0.06em,  uppercase */ }
  .type-panel     { /* Oswald 600, 15→16, 1.30, 0.02em */ }
  .type-label     { /* Oswald 500, 12,    1.30, 0.06em,  uppercase */ }
  .type-body      { /* Source Sans 3 400, 15, 1.60 — §23.1, defined by UX-24 */ }
  .type-body-sm   { /* Source Sans 3 400, 14, 1.50 — §23.1, §23.3 */ }
  .type-data      { /* Space Mono 400, 13, 1.50, tabular */ }
  .type-numeral   { /* Bebas 400, 40→52, 0.95, 0.02em */ }

  .rule-heading   { /* 3px double border-bottom in --rule */ }
  .rule-row       { /* 1px border-bottom in --rule-faint */ }
  .mark           { /* 3px left border, transparent by default */ }
  .mark-success   { /* border-left-color: var(--success-strong) */ }
  .mark-honour    { /* border-left-color: var(--honour-strong) */ }
  .mark-warning   { /* border-left-color: var(--warning-strong) */ }

  .ledger-page    { /* max-width var(--content-max), gutters per §10 */ }
  .duration-slot  { /* Space Mono, min-width reserved (§5.4) */ }
}
```

The double rule appears **once per page**, under the page inscription.

### 11.3 What is deleted from the current file

| What | Why |
| --- | --- |
| The 12 `--ss-*` palette variables | Superseded. `--ss-crimson` → `--destructive`; `--ss-gold`/`-2` → `--honour`/`--honour-strong`; the rest unused |
| The three `--ss-grad-*` gradients | Gold and crimson gradients retired; `button`'s `classical`/`bronze` are their only consumers |
| `--chart-1` … `--chart-5` | Nothing reads them; `recharts` was removed in CL-04 |
| The `h1`–`h4` Bebas rule | Replaced by `.type-*` — **deleted last** (§5.5) |
| `.text-gold`, `.border-gold` | Replaced by `text-honour` / `border-honour` |
| `.bg-marble-light` | The marble wash is retired; also kills `button`'s `marble` variant |

`body`'s `duration-300` becomes `var(--motion-slow)`. The cursor policy and
`.hide-scrollbar` stay.

### 11.4 Buttons

Phase 7. Heights 36 / 40 / 44 (sm / default / lg), radius 2px, label Oswald 600
14, press stays `translate-y-[1px]`. Since §23.2 (UX-15) only the filled
variants, `default` and `destructiveSolid`, are uppercase at 0.04em
(`type-button`); every other variant is sentence case at 0.01em
(`type-action`).

| Variant | Treatment | Change from today |
| --- | --- | --- |
| `default` | Solid `--primary`, `--primary-foreground` text | Value only |
| `secondary` | 1px `--rule`, `--surface` fill | |
| `outline` | 1px `--rule`, transparent; hover fills `--surface` | |
| `ghost` | Text only, `--ink-2`; hover ink + underline offset 4 | |
| `destructive` | **1px `--destructive` border + `--destructive` text**, no fill | Stops hardcoding `text-white` (§2.1) |
| `link` | `--primary` text, underline on hover | |
| `classical` | **Retired** | Gold never fills a control |
| `bronze` | **Retired** | Near-duplicate of a retired variant |
| `marble` | **Retired** | Depends on `.bg-marble-light`, deleted |

`destructive` fills only when the control destroys data (§4.3 rule 5); the
outline is the default because most destructive controls sit beside a primary.

Retiring three variants is a public-API change to a primitive used in 50 files.
`grep -r 'variant="classical"'` before the Phase 7 batch and convert call sites
in the same commit; never leave a variant name that silently falls through.

Focus ring: 2px `--ring` at offset 2 — ink in light, honour mark in dark.

### 11.5 Cards

Three variants replace the copied `bg-card/50 + backdrop-blur-sm +
border-border/40` string (~15 call sites), which is deleted. Nothing in this
system is translucent: the blur costs a composite per card to reveal nothing.

| Variant | Treatment | Default for |
| --- | --- | --- |
| `ruled` | No fill, no box. Section heading + `.rule-heading` above, `.rule-row` between items | **Default.** History, records, recent activity, routine cards, search results |
| `panel` | `--surface`, 2px radius, 1px `--rule`, no shadow | Forms: settings, wizard step body |
| `sunk` | `--surface-sunk`, 0 radius | Wells: set-log rows, the email field |

Only three things stay boxed: overlays, the set rows in an active session, and a
screen's single primary call to action.

### 11.6 Inputs — revised from v0.1

v0.1 specified "no resting border — the tonal step is the box". **Phase 5
rejected that** (QA 2): the fields read as a read-only ledger, and because
`Input`'s base class carries `dark:bg-input/30`, dark got wells while light got
none — one component with two models.

v1.0:

- **Every editable field has a visible resting boundary in both themes**: 1px
  `--rule` on all sides, `--surface` fill on a `--surface-sunk` row (light) and
  `--surface` fill on the same row (dark). The fill is specified per theme so no
  primitive-level `dark:` rule decides it by accident.
- Focus: 1px `--ring` border plus a 2px ring at 40%.
- Height 40 desktop / 44 mobile. **16px text below `md`, preserved** (§2.4).
- Invalid: `--destructive` border and ring **plus text** — never colour alone.
- Labels above in Body small `--ink-3`; helper text 12px `--ink-3`.
- **Numeric fields cap at `--field-max` (96px)** and the row's data cluster at
  `--cluster-max` (§10.2).

### 11.7 The set-log row

The densest control in the app and the one Phase 4 proved on, so it is specified
directly rather than left to inference.

- The row is a `sunk` well, square, with a `.mark` on the left.
- **Completion is `--success`**: a checked box in `--success-strong`, a
  `.mark-success` left rule, and the row settling onto a completed tone. Not
  gold, and not the primary control colour.
- Reps / Weight / RPE are bounded fields (§11.6), separated by 1px
  `--rule-faint`, values in Space Mono.
- Captions under each field are Body small in `--ink-3`, sentence case — **not**
  uppercase micro-caps (§5.3).
- An improvement over last time is the row's one honour mark: an arrow glyph plus
  `--honour` text. Absent when there is no improvement.
- Save state is drawn on the checkbox as a ring — `--warning-strong` saving,
  waiting or failed, `--success-strong` saved — and announced to screen
  readers, because colour never carries it alone (§4.3 rule 8). A ring is a
  box-shadow and costs no layout width, which is why it lives there (TD-28).
  The line under the row says which warning it is: a `WifiOff` line while
  the set waits for the connection, a `TriangleAlert` line with Try again
  when it failed (§28.8). (ui-pass lote 12: a failed save was a
  `--destructive` ring and a crimson line; a change that did not save is a
  warning, as its toast is, and crimson stays for destroying data, §4.3
  rule 5.)

### 11.8 Progress is stated once per screen

QA 9 found completion stated six ways on one screen: `COMPLETE 100%`,
`SETS 15/15`, `PROGRESS 100%`, a full bar, per-exercise `COMPLETE`, and every set
checked. **A screen states its overall progress in exactly one place.** Per-item
completion stays, because that is per-item information.

The session's primary action belongs in the masthead region as an inline control,
not in a standalone panel with its own progress bar and full-width button — QA 12
found that composition reads as a generic dashboard "metric card plus giant
button", and at desktop it became the largest object on the page despite being a
terminal action.

### 11.9 Dialogs

- Inset from the viewport by 16 at all widths — **never edge-to-edge** unless it
  is deliberately a sheet with a sheet's cues (QA 8).
- One reading axis: title, body, details and actions all left-aligned. v0.1's
  mix of left title, centred copy and left details had no stable axis.
- Actions in one row where they fit, primary last; when stacked, primary first
  and both full width. The primary is never visually dominant over the content
  it is confirming.
- `--shadow-overlay` in light, none in dark, `--scrim` behind both.
- Radix portals dialogs outside any wrapper, so a scoped palette must travel with
  the content element.

### 11.10 Navigation

- Sidebar as an index column: ground-coloured, no panel fill, 1px `--rule` on its
  right edge, the brand lockup (§18), items Oswald 500 at 14/36px.
- **Active item: no filled block.** A 3px `--honour-strong` left marker, ink text
  at 600, icon in `--honour-strong`. (UX-24, 2026-10-08: the active row also
  takes the `--surface` tone hover uses; that is a tonal step, not a slab, and
  the marker, icon and weight keep it distinct from hover.) The light black slab and dark ivory slab
  both retire — that inversion is the heaviest object on every screen.
- Hover fills `--surface` and darkens text. Hover and active differ by colour,
  not geometry.
- Disabled / `SOON`: `--ink-3`, and `SOON` becomes the bare word at 10px
  uppercase tracked, right-aligned, no border box.
- Topbar 56 mobile / 64 desktop, ground-coloured, 1px `--rule` below, the
  sidebar collapse chevron at its leading edge on desktop (§18.3), page
  inscription with its gold corner brackets, search as a 2px well.
- **The way back** from a page to the page it hangs from (an exercise to
  Exercises, a conversation to All messages) is `BackLink`
  (`components/layout/back-link.tsx`, ui-pass lote 11): an arrow and that
  page's name, `type-body-sm` in `ink-2`, underlined on hover, with the 44px
  area below `md` (§22.3). A way back that is a control of a header (an
  icon, a button in a toolbar) stays that control.

The active-nav marker is the one place `--honour-strong` marks something not
earned. It is grandfathered deliberately: it is a single persistent mark in the
chrome, never adjacent to content honour marks, and it is the app's existing
navigation language.

### 11.11 The masthead

QA 5: at 390 the routine title truncated to "UPPER / LOWER -…" and at 768 — the
worse case, because the summary columns appear while the container is still
narrow — to "UPPER /…". The before state showed it in full.

- The page inscription **wraps to two lines below `lg`** rather than truncating.
- The summary block (elapsed / sets / progress) collapses to its own row below
  `lg`, not below `sm`, so it never competes with the title for width.
- Cinzel tracking drops to 0.045em at the page rank (§5.2).
- Corner brackets stay: one pair per screen, on the inscription. This is the one
  ownable brand device the direction keeps.

### 11.12 Treatment follows semantics

QA 15 read the POC as "token-generated because the visual treatment is more
consistent than the interaction semantics" — the same recipe (condensed uppercase
label, gold accent, hairline rule, tinted well) applied to navigation, editable
data, completion, warning and history alike.

**Rule: surfaces are distinguishable by what they do, not only by tone.**

| Kind | Treatment |
| --- | --- |
| Editable | Bounded field, visible border, `--surface` fill, focus ring |
| Read-only data | No border, no fill, Space Mono on the row ground |
| Status | A `.mark` plus a glyph; no fill |
| Navigation | Ground-coloured, marker on active, no field affordance |
| Terminal action | Filled `--primary`, one per region |

A reviewer must be able to tell an editable field from a read-only value without
reading the label. That is the test.

---

## 12. Raw palette class migration

449 occurrences on ~215 lines in 36 of 141 `.tsx` files. The debt is concentrated,
not scattered: three primitives (`stepper` 22, `toast` 19, `image-cropper` 3),
two auth screens (~52 lines), the sidebar (14), and a long tail.

### 12.1 Per-family map

| Family | Count | Replaced by | When |
| --- | --- | --- | --- |
| `neutral-*` | 168 | Existing tokens (§12.2) | Mechanical, before Phase 8 |
| `amber-*` | 98 | `honour` / `success` / `warning-strong` / `ink-3` (§12.3) | Per batch, Phase 8 |
| `green-*` | 63 | `success` | Mechanical |
| `red-*` | 37 | `destructive` | Mechanical |
| `blue-*` | 32 | `primary` (current step) / `success` (completed step) | Per batch — Forms |
| `emerald-*` | 18 | `success` | Mechanical |
| `gray-*` | 15 | As `neutral-*` | Mechanical |
| `sky-*` | 8 | `primary` — same stepper | Per batch — Forms |
| `yellow-*` | 6 | `warning-strong` | Mechanical |
| `rose-*` | 2 | `destructive` | Mechanical |
| `orange-*` | 2 | `primary` | Mechanical |

**Simpler than v0.1.** With the action colour back on ink, ~20 amber sites that
v0.1 required a per-site "is this an action?" judgement for now map mechanically
to `primary`, and `red-*` no longer needs a destructive-vs-action call at all.

### 12.2 The `neutral-*` / `gray-*` map (183)

| Raw class | ≈ | Replacement |
| --- | --- | --- |
| `text-neutral-500/400/600` | 31 | `text-muted-foreground` |
| `text-neutral-900/950` | 16 | `text-foreground` |
| `text-neutral-100/300` | 17 | `text-foreground` (dark half of a pair) |
| `bg-neutral-100/50/200` | 21 | `bg-muted` |
| `bg-neutral-900/950/800` | 32 | `bg-card` or `bg-background` |
| `border-neutral-*` | 40 | `border-border` |
| `from-`/`to-`/`via-neutral-*` | 13 | Retired with the gradient |

**Mechanical but reviewed per file, never codemodded.** Most sites are light/dark
pairs collapsing into one token, and **any pair that is asymmetric is a design
decision hiding in a class string.** One commit per directory; read the diff.

### 12.3 Why `amber-*` still cannot be mechanical

Gold currently means five things, and v1.0 splits it four ways by meaning, which
is not recoverable from a class name: `honour` (records, improvements),
`success` (completion — the largest share, since much of today's amber and green
both mean "done"), `warning-strong` (risk marks), and `ink-3` (tints that should
never have been coloured). Deciding which needs the surrounding screen.

### 12.4 Sequencing

**Before Phase 8 — mechanical, ~310 occurrences plus 96 radius:**

1. Land the token block (§11.1, §11.3). The whole app moves to Stone/Night in one
   commit with raw classes still overriding in 36 files. Screenshot that
   intermediate state — it shows exactly which surfaces are still off-token.
2. Re-value the radius block: 96 `rounded-*` re-point with no markup change.
3. `neutral-*` + `gray-*` (183), one commit per directory.
4. `green-*` + `emerald-*` → `success` (81), `yellow-*` → `warning-strong` (6),
   `rose-*`/`red-*` → `destructive`. **Note:** 81 green/emerald is more than a
   status role needs — much of it is completion, which is now `success` anyway,
   so this folds in cleanly where v0.1 would have forced a gold/green split.

**Phase 7 — with the primitives (~44):** `stepper`, `toast`, `image-cropper`.
Migrating a primitive inside a Phase 8 page batch would change it under a page
already signed off.

**Phase 8 — per batch (~95):** remaining `amber-*`, the `blue-*`/`sky-*` stepper.
The two auth screens form a self-contained batch: outside the protected shell,
sharing no components with it.

**Alongside, Phase 7:** the 17 hardcoded gold hexes and 20 `rgba(255,215,0,…)` /
`rgba(218,165,32,…)` literals in `button.tsx`, `Sidebar.tsx` and
`components/backgrounds/`. No Tailwind grep catches them — search `#` and
`rgba(`.

---

## 13. Reported, not adopted

Out of scope for a UI-only restyle; belongs in the product roadmap.

1. **A persistent right rail at ≥1280.** Deciding a rail's contents is a
   component-responsibility change. Revisitable as pure layout if Phase 8 finds
   every proposed item already rendered on that page.
2. **A session cannot be abandoned from the session screen.** The only control is
   Finish; its dialog offers Cancel and Finish even with zero sets logged. The
   backend accepts `ABORTED` on the same endpoint. This is also why Phase 4 could
   not test the primary-versus-destructive pairing — the screen has no
   destructive control (§16, QA 1).
3. **`handleFinishAttempt` skips confirmation when every set is complete.** A
   terminal action with no confirmation step. Behavioural, not visual.
4. **Adding a Cinzel weight** (400 or 700). A font-payload decision, deliberately
   reduced once already (CL-07).
5. **The `sm`/`md` cliff** (§10.3). Redistributing 290 `sm:` sites is a layout
   rewrite.
6. **`1 days/week`** — fixed meanwhile in `8148c26`.

---

## 14. Where v1.0 leaves the Phase 4 code

The proof of concept implements **v0.1** and stands as evidence, not as the
target. It is not retrofitted in this phase; Phase 7 brings primitives to v1.0
and Phase 8 brings the session screen with the rest of its batch. The known gaps,
so nobody re-derives them:

- Crimson fills on the primary button and 15 set checkboxes → `--primary` and
  `--success-strong`.
- Gold on set numbers, exercise status and completion → `--success`.
- Uppercase micro-caps inside set rows → Body small (§5.3).
- Inputs with no resting border, and `dark:bg-input/30` giving dark a well that
  light does not have → §11.6.
- The standalone action panel → inline control (§11.8).
- Group-level gold markers on every completed exercise → removed; completion is
  the check plus label (§16, QA 13).
- Unbounded numeric fields at ≥1024 → `--field-max` (§10.2).
- Truncating masthead → two-line wrap below `lg` (§11.11).
- The `.ds-v01` scope and the `-m-3 sm:-m-6` shell bleed are POC-only and go when
  the palette lands globally (§12.4 step 1).

---

## 15. Verification gates

Non-negotiable, because each corresponds to a defect this project has already
shipped once.

1. **Compiled-stylesheet check.** After any change to the stylesheets (`app/styles/`, `app/globals.css`, `app/site.css`), confirm the
   new selectors are in the served CSS before trusting a screenshot. An undefined
   variant emits nothing and no error (TD-28, TD-29), and in Phase 4 a stale
   Turbopack compile silently dropped the entire appended block after a
   `git stash`/`pop` — `touch` did not invalidate it, only a real content change
   did.
2. **Contrast re-measured in the browser** once tokens land, against §4.4.
   Computed and rendered agreed to 0.02 in Phase 4; agreement is checked, not
   assumed.
3. **Both themes, every time.** Half the app is unseen otherwise, and QA 2 was
   precisely a defect that existed in one theme only.
4. **No horizontal overflow** at 320/375/390/430/768/1024/1280/1440.
5. **`npm run verify` with the dev server stopped.** Never while it is running —
   they share `.next/` and the running server then 500s on every route, which
   looks exactly like an auth bug. This happened again during Phase 6.

---

## 16. QA disposition log

Every point from [ui-poc-review-sol.md](ui-poc-review-sol.md), with the decision
and the reason. **A review is input, not instruction** — one point is rejected,
and several are accepted with a different fix from the one implied.

| # | Pri | Summary | Disposition |
| --- | --- | --- | --- |
| 1 | P0 | Crimson fails as the action colour | **Accepted** |
| 2 | P0 | Set fields lose affordance; theme-dependent | **Accepted** |
| 3 | P0 | Light supporting text not viable | **Accepted** |
| 4 | P1 | Gold has no semantic hierarchy | **Accepted, stronger fix** |
| 5 | P1 | Routine title regresses responsively | **Accepted, worse than reported** |
| 6 | P1 | Completion less explicit and scannable | **Accepted** |
| 7 | P1 | 1440 set layout expands, not informs | **Accepted** |
| 8 | P1 | Mobile dialog is an accidental sheet | **Accepted** |
| 9 | P1 | Completion information repeated | **Accepted** |
| 10 | P2 | Type system over-applied at micro level | **Accepted** |
| 11 | P2 | Dark retains box-within-box | **Accepted** (same cause as 2) |
| 12 | P2 | Action panel detached from content | **Accepted** |
| 13 | P2 | Status-marker logic unexplained | **Accepted in substance; observation not reproduced** |
| 14 | P2 | Mobile loses elapsed-time precision | **Rejected** — misattribution |
| 15 | P2 | Generic AI-theme-pass signature | **Accepted as a constraint** |

**1 — Accepted.** Corroborated independently: Phase 4 measured 16 crimson fills
against a rule permitting one. Crimson becomes destructive-only; the primary
control returns to ink — the position three of four explorations held. §4.3, §11.4.
Note that the review's dialog observation ("makes Finish Session look explicitly
dangerous") is the strongest single piece of evidence, because that dialog is the
one place a user is asked to commit.

**2 — Accepted.** Root cause found in code: `Input`'s base class carries
`dark:bg-input/30`, and tailwind-merge treats a `dark:` variant as a different key
from `bg-transparent`, so both survived — dark got a well, light did not. v0.1's
"no resting border" is reversed and the fill is now specified per theme so no
primitive-level `dark:` rule decides it by accident. §11.6.

**3 — Accepted.** Two independent causes, both fixed: token values (`ink-3`
2.92→4.75, gold-as-text 3.92→5.30) and type (label 11.5→12px, tracking
0.10em→0.06em, and micro-caps removed from repeated rows). §4.4, §5.2, §5.3.

**4 — Accepted, with a stronger fix than proposed.** The review asks for a usable
hierarchy; simply re-tuning the golds would not deliver one. Measured: gold and
amber are ΔEok 0.054–0.109 apart and converge to 3.6–16.7 (of 100) under
simulated deuteranopia — no pair of values separates them. So the collision is
removed rather than tuned: completion moves to `--success`, gold is restricted to
"better than planned" with a two-per-viewport cap, and warning stops being a text
colour at all. §4.3 rules 2–4.

**5 — Accepted, and the regression is worse than reported.** Verified in the
frozen captures: 390 truncates to "UPPER / LOWER -…" and **768 to "UPPER /…"**,
because the summary columns appear at `sm` while the container is still narrow.
Fixed by wrapping to two lines below `lg`, collapsing the summary at `lg` not
`sm`, and reducing Cinzel tracking. §11.11.

**6 — Accepted.** Follows from 4: completion returns to green with the check
glyph, and the "3/3 sets completed" wording is restored — Phase 4 shortened it to
"3/3 sets", which was an information change dressed as a style change. §11.7.

**7 — Accepted.** Made a general rule rather than a session-screen fix, because
the same failure will recur on history and search: a field or control never grows
past the width its content needs; surplus width goes to gutters or columns.
§10.2, `--field-max`, `--cluster-max`.

**8 — Accepted.** All four sub-points adopted: inset rather than edge-to-edge, one
left-aligned reading axis, defined button order, and the primary not dominating
the content it confirms. §11.9.

**9 — Accepted.** A screen states overall progress once; per-item completion
stays, being per-item information. §11.8.

**10 — Accepted.** The fix is scope, not size: the tracked uppercase label is now
restricted to region-level captions and forbidden inside repeated rows. §5.3.

**11 — Accepted.** Same root cause as 2 — one set-row surface model, specified
identically in both themes. §11.6, §11.7.

**12 — Accepted.** The standalone panel becomes an inline control in the masthead
region. §11.8.

**13 — Accepted in substance; the specific observation could not be reproduced.**
In the Phase 4 code every completed group receives the identical class, so a
unique full-height marker on one group should not be possible; the dev server was
down for Phase 6 (§15 gate 5) so this could not be re-checked live, and it is not
clear from the captures whether the last group's mark differs or simply reads
that way where the ruled list ends. The substance is right regardless — **a mark
present on every group carries no information** — so group-level markers are
removed and completion is carried by the check plus label. Recorded as
unreproduced rather than silently accepted.

**14 — Rejected.** `formatDuration` (`lib/utils/time-format.utils.ts`) omits
seconds only when they are zero. It is width-independent, shared, and untouched by
this restyle; the 390 capture happened to land on a minute boundary, and the 768
capture of the same screen — taken seconds later — reads "115h 10m 17s". No
content was changed at any breakpoint. **The observation nonetheless points at a
real defect:** a live value whose string length changes shifts its neighbours, so
v1.0 renders durations in a fixed-width mono slot (§5.4). Accepting the fix while
rejecting the diagnosis is deliberate — recording the wrong cause would send Phase
8 looking for a breakpoint rule that does not exist.

**15 — Accepted as a constraint.** The sharpest point in the review and the
hardest to action, because it is about the system rather than any element. Turned
into a testable rule: treatment must vary with interaction semantics, and a
reviewer must be able to tell an editable field from a read-only value without
reading the label. §11.12.

---

## 17. Locked

v1.0 is the reference for Phases 7–15. Changes to it require a defect report
against a specific section, with evidence, and go through Phase 13 rather than
being decided in an implementation batch.

Open items that are **verification**, not decisions:

- Re-measure §4.4 in the browser once the tokens land (§15 gate 2).
- Confirm the new utilities emit in the compiled stylesheet (§15 gate 1).
- QA 13's specific observation, if it recurs once the session screen is rebuilt.

---

## 18. Amendment — the brand lockup (2026-09-17)

An owner-approved identity change, taken deliberately outside an implementation
batch as §17 requires. It is recorded here rather than in a new document because
it re-values two rows of §5 and one line of §11.10.

### 18.1 Why the wordmark changed

The wordmark was Cinzel 900 at 20px, tracked 0.05em, in a shell where `type-page`
and `type-section` are also Cinzel uppercase. Three defects, in order of weight:

1. **No voice of its own.** Set in the same face and case as every page and
   section inscription, the wordmark read as one more heading. Nothing in the
   chrome said "brand".
2. **Wrong optical size.** Cinzel is Trajan-derived display type. At the 20px the
   sidebar actually renders, 900 closes the counters of `S`, `E` and the two
   `N`s; the word thickens rather than reading as carved.
3. **Tracked like a label.** Heavy Roman capitals need 0.10–0.18em to separate at
   that size. 0.05em is a body-label value.

`SUNNSTEEL`'s double `N` compounds all three: Cinzel's wide `N` puts the heaviest,
widest form dead centre in the word.

### 18.2 What the lockup is

A drawn **mark** plus the wordmark, as one object.

The mark is a sun disc above a barbell — the two shapes the existing app icon is
already built from, reduced to five strokes in a 24-unit box so the glyph holds
at 16px. It lives in
[components/brand/sunnsteel-lockup.tsx](../components/brand/sunnsteel-lockup.tsx)
as inline SVG on `currentColor`, not as a `ClassicalIcon`: that component is the
classical *icon set*, loaded by CSS mask from `public/icons/classical/`, and the
brand mark belongs to neither that set nor a second request in the shell header.

The mark carries the authority the 900 weight was being asked for, which is what
lets the wordmark drop to **Cinzel 600 at 0.12em**. `.type-wordmark` also carries
`margin-right: -0.12em`, because `letter-spacing` adds its gap after the last
letter too and that throws off both optical centring and the gap to whatever sits
right of it.

Size the mark to roughly **1.2× the wordmark's cap height** — at `text-xl` that is
`size-6`. Below that ratio the two read as separate objects.

### 18.3 Consequences

- **900 is no longer loaded.** The wordmark was its only consumer, so
  [app/[locale]/(app)/layout.tsx](../app/[locale]/(app)/layout.tsx) now requests Cinzel 600 alone. The identity
  change is net *negative* in font bytes; §13 item 4 is untouched, because no
  weight was added.
- **The public header drops the word below `sm`** and shows the mark alone. TD-35
  had already measured that row at its limit at 320; this buys roughly 40px back
  instead of spending any. The `<Link>` carries `aria-label="Sunnsteel"` in both
  states, so hiding the word costs no accessible name.
- **The splash brackets the whole lockup**, mark included — §11.11 allows one pair
  per screen, and the lockup is one object.
- **The collapsed rail carries the mark, and the collapse chevron moved to the
  topbar.** At `w-20` the sidebar header has 48px of content width; the 40px
  toggle filled it, so the two could not share the row. The chevron now sits in
  the topbar, which is where motion spec §2.3 already named it ("Sidebar collapse
  chevron (topbar)") — so this relocates a control to its documented home rather
  than deciding a new one. On desktop it takes the slot the mobile menu button
  occupies, so the two never coexist. The sidebar header is therefore brand only,
  in both states and at its unchanged 56/64 height: the full lockup expanded, the
  mark alone and centred when collapsed.
- **The app icon is the mark (2026-09-27).** The favicon and every installed-app
  icon replaced the illustrated emblem with the same five strokes, in Night
  `--foreground` on Night `--background`, generated by
  [scripts/generate-brand-icons.mjs](../scripts/generate-brand-icons.mjs). The
  SVG favicon is the bare mark and follows the colour scheme, as the header does;
  the raster icons keep the dark ground because a launcher or tab strip supplies
  no ink of its own.

### 18.4 Verification

Both gates were run on 2026-09-18 against a clean dev compile.

- **§15 gate 1 — compiled stylesheet: pass.** The served CSS carries
  `font-weight: 600; letter-spacing: .12em; margin-right: -.12em`, so the new
  rank is in the bundle and not merely in source.
- **§15 gate 3 — regression sweep: pass, 409/409.** `npm run ui:regression`
  across 320/390/430/768/1024/1280/1440 in both themes: 398 passed in the full
  sweep, and the remaining 11 passed on a targeted re-run after the two
  pre-existing defects below were dealt with. Both themes, the collapsed
  sidebar, the mobile drawer and the splash are covered by that set.

The sweep took three attempts to complete, and the two earlier aborts were
environmental rather than defects: a backend `--watch` restart mid-run, and a
production build written over the running dev server's `.next/` (the failure
mode CLAUDE.md describes — every route 500s and the pages photograph as blank).

**Two pre-existing defects surfaced, neither caused by this change.**

1. **The portfolio seed guard fired on every run.** `e2e/global-setup.ts` gated
   it on `config.projects.some(p => p.name === 'portfolio')`, but
   `FullConfig.projects` is the *configured* project list and never shrinks
   under `--project=regression`. The guard is unrelated to the sweep, so it
   blocked the check CLAUDE.md requires for every UI change. Fixed with
   `runsProject` in `e2e/preconditions.ts`, which reads the flag from
   `FullConfig.argv` and fails closed on anything it cannot parse.
2. **`expectDrawerClosed` asserted the scrim was unmounted.** It cannot be:
   motion spec §2.3 fades the scrim out, and an element cannot animate its own
   opacity after removal, so the layout keeps it mounted for as long as
   `isMobile` holds. Measured on a fresh `/dashboard` at 320 with the drawer
   never opened: one `.bg-scrim`, opacity 0, pointer-events none. The assertion
   now checks that it is not an interaction surface. Note that
   `not.toBeVisible()` would have been a false pass — Playwright's visibility
   check ignores opacity.

---

## 19. Amendment — rank identity (2026-09-23)

> Amended by §37 (2026-11-28): the pigment names and the crest family (§19.3)
> are superseded; the values (§19.1), the rules (§19.2) and the verification
> (§19.4) stand.

An owner-approved addition for `ACH-09`, taken outside an implementation batch
as §17 requires. The six Renaissance ranks (`INITIATE` … `LAUREATE`) each get a
crest and a colour so the rank reads at a glance, the way ranked leagues give
each tier its own crest. Nothing in §4 had a colour free for this: `honour`,
`success`, `warning-strong` and `destructive` each mean exactly one thing, and
a rank is none of them. Two crest families were drawn and compared in both
themes; the owner chose the richer one described in §19.3.

### 19.1 The palette

Six **mark-grade** tokens, named for Renaissance pigments from cheapest to
dearest, on a cool-to-regal hue path that rises in chroma with the rank. The
warm half of the wheel is fully occupied by crimson (28), warning (52), gold
(90) and green (152), so the palette lives in the cool half by necessity, not
taste.

| Token | Pigment | Light oklch | Dark oklch |
| --- | --- | --- | --- |
| `--rank-initiate` | Silverpoint | `oklch(0.53 0.02 240)` | `oklch(0.76 0.02 240)` |
| `--rank-apprentice` | Verdigris | `oklch(0.53 0.08 203)` | `oklch(0.77 0.08 203)` |
| `--rank-artisan` | Azurite | `oklch(0.5 0.115 248)` | `oklch(0.74 0.105 248)` |
| `--rank-maestro` | Ultramarine | `oklch(0.47 0.155 274)` | `oklch(0.7 0.135 274)` |
| `--rank-virtuoso` | Folium | `oklch(0.48 0.15 308)` | `oklch(0.72 0.135 308)` |
| `--rank-laureate` | Tyrian purple | `oklch(0.36 0.12 318)` | `oklch(0.66 0.1 316)` |

They follow §11.1: declared in `:root` and `.dark`, aliased in `@theme inline`
as `--color-rank-*`, consumed as `text-rank-*` on the crest and, since §24, in
the profile header's decoration.

**Laureate was revalued on 2026-10-01** (`ACH-11`, the owner's call). The first
value, `oklch(0.47 0.16 342)` / `oklch(0.72 0.14 342)`, read as pink, above all
in Night. The rank moved toward violet and became darker and less saturated,
closer to the dense, nearly black purple of the historical pigment. Under
higher contrast three light values change as well; §22.2 lists them.

### 19.2 Rules

1. **Rank colour is a mark, never text.** It colours the crest; the rank name
   beside it stays `--foreground`. The values clear 3:1, not 4.5:1, on
   purpose.
2. **A rank colour means that rank and nothing else.** Never completion, a
   record, risk, decoration or a fill behind content. The one exception is the
   holder's own profile header, which §24 decorates. Ranks never borrow
   `honour`, `success`, `warning-strong` or `destructive`, and no other role
   borrows a rank token. This retires the `text-honour` the `/achievements`
   rank title carried: a rank is earned by attendance, not by doing better than
   planned.
3. **The crest is never shown without the rank name** in the same row, so
   neither colour nor silhouette carries the rank alone (§4.3 rule 8). The crest
   is `aria-hidden`.
4. **Only a rank the member holds is coloured.** A rank not yet reached — the
   next rank on `/achievements`, the dashboard's upcoming milestone — draws its
   crest in `--ink-3`.
5. **Ranks do not count toward the honour cap**, because they are not honour;
   there is at most one rank crest per row.
6. **Keyed by the contract's stable rank ID**, never by title or index.
   [lib/utils/rank-identity.ts](../lib/utils/rank-identity.ts) owns the map.

### 19.3 The crest family

Inline SVG on `currentColor` in a 24-unit box, in
[features/achievements/rank-crest.tsx](../features/achievements/rank-crest.tsx) —
not a `ClassicalIcon`, for the reasons §18.2 gives for the brand mark. One
*testa di cavallo* shield, the horse-head shield of Italian Renaissance
heraldry, sits at a fixed place; each rank adds to it, so the ladder reads from
the silhouette alone:

| Rank | Crest |
| --- | --- |
| Initiate | Shield outline and a single point — the first mark on the page |
| Apprentice | A tinted field and a chevron |
| Artisan | A solid field with a bordure, a palla and the chevron cut into it |
| Maestro | Laurel sprigs tied at the base |
| Virtuoso | A star above |
| Laureate | A jewelled crown and the full wreath |

**Two tones only:** the rank colour, and that colour at 22% for the Apprentice
field — a flat tint, never a gradient. The Artisan-and-above cut-outs are an
SVG mask, whose white and black are luminance values rather than colours; they
are the only literals in the component. Minimum size 16px, where the inner
detail becomes texture and the outline and ornaments carry the rank. No glow,
shadow or animation.

Sizes in use: 40px on `/achievements`, 32px in the profile Achievements
section, 24px in the featured row and the dashboard milestone, 20px in the
Settings picker.

### 19.4 Verification

Computed with the §4.4 method, worst case across `--background`, `--surface`
and `--surface-sunk`; marks target 3:1.

| Token | Light | Dark | Nearest locked role (ΔEok, light / dark) |
| --- | --- | --- | --- |
| `rank-initiate` | 3.82 | 8.38 | `ink-3` 0.059 / `success` 0.098 |
| `rank-apprentice` | 3.70 | 8.92 | `success-strong` 0.091 / `success` 0.077 |
| `rank-artisan` | 4.33 | 7.83 | `ink-3` 0.129 / 0.152 |
| `rank-maestro` | 5.18 | 6.56 | `ink-3` 0.166 / 0.157 |
| `rank-virtuoso` | 5.11 | 6.86 | `ink-3` 0.157 / 0.163 |
| `rank-laureate` | 8.37 | 5.52 | `ink-3` 0.173 / 0.108 |

The Laureate row carries the 2026-10-01 value, which is 0.218 / 0.152 from
`destructive`. Two accepted trade-offs. Adjacent ranks sit 0.065–0.126 ΔEok apart, and under
simulated colour-vision deficiency the blue-violet steps converge (as low as
0.019); the silhouette and the printed name carry the order, which is why rule 3
exists. Initiate is a near-neutral cool grey — the unpigmented starting rank —
and sits 0.059 from `ink-3` in light mode, deliberately.

---

## 20. Amendment — long content (2026-09-27)

An owner-approved addition for `UX-01`, taken outside an implementation batch
as §17 requires. The owner's mobile review on 2026-09-27 measured pages that
state everything at once: Progress was 13,329px tall at 390, and Exercises
7,799px. Nothing in v1.0 said how much of a page shows first, and three
one-off answers had grown in its place: a native `<details>` in the Progress
timeline, a `max-height` toggle in the history filters, and a scroll box
inside /routines. These three patterns replace them. Every later `UX-*` item
applies them; none invents a fourth.

**The rule under all three: a page has one scroll.** The owner chose it on
2026-09-27. A list never scrolls in a box of its own inside a page that also
scrolls: on a phone that traps the thumb, chains scrolling unpredictably and
hides rows with no cue. A page whose content is one long list (History,
Exercises, Notifications, Routines) scrolls as a whole, and its controls stay
pinned at the top of `<main>` while it does.

### 20.1 Collapsible section

`components/layout/collapsible-section.tsx`.

- **The heading stays a heading.** Its whole text is a `button` inside the
  `h2` (or `h3`), with `aria-expanded` and `aria-controls`. The accessible
  name is the title, and the state is `aria-expanded`, never colour alone. A
  `ChevronDown` in `--ink-3` turns over when open.
- **A closed section still says something.** An optional one-line summary in
  Body small `--ink-3` shows only while it is closed. It states what the
  section holds, such as "Latest: Romanian Deadlift 85 kg × 10". It must not
  restate the screen's overall progress (§11.8).
- **Nothing animates its height.** The body is `hidden`, not unmounted, so
  its reads still run and it opens instantly. That satisfies §9.3 without a
  reduced-motion branch. The chevron turns without a transition.
- **The member's choice is remembered per device**, in `localStorage` under
  `ss-open:<section id>`. A phone and a desktop want different defaults, so it
  is not an account preference. Storage that throws only means the choice is
  not remembered.
- **Defaults are open, closed, or `'wide'`**: closed below `md`, open from
  it, until the member chooses. `md` is where the protected shell gains its
  sidebar (§10).
- A section that holds a screen's one primary action, or a warning the
  member should not miss, is never collapsible.

### 20.2 Bounded list

`components/layout/show-more.tsx`.

- Inside a page with several sections, a long list shows its first N rows,
  then a ghost "Show N more" that always names the count, then
  "Show fewer". A list that fits shows no control.
- A list that pages from the server keeps its own "Load more", which follows
  the shown rows.
- **Pinned controls.** On a page whose content is one list, the filters,
  search and page actions share one row that is `sticky top-0` inside
  `<main>`. It sits on an opaque `--background`, bled over `<main>`'s padding,
  with no shadow (§8), so the rows pass under it. One row means one: below
  the width where the controls fit, they collapse, for example into a
  `NativeSelect` (`TD-54`), rather than wrap.
- **Nothing lands under the pinned row** (WCAG 2.4.11, ui-pass lote 11).
  The row calls `usePinClearance`, which keeps its measured height, plus
  8px for a focused control's ring, as `<main>`'s `scroll-padding-top`, so a
  control the keyboard reaches going back up, a field code focuses and a
  `#section` link all land below it, ring and all; an anchor adds
  `scroll-mt-6`. The workout and the routine wizard clear their own.

### 20.3 Explanation on demand

`components/layout/explanation.tsx`.

- A page's rules are stated in one line, followed by a ghost "How this
  works" control (an `Info` glyph, the label and a chevron) that reveals the
  full text inline, under a 1px `--rule` left edge.
- **It opens on a tap or the keyboard, never on hover alone**, because touch
  has no hover. `tooltip.tsx` opens on hover and focus and is too small for
  several sentences. The Popover primitive was deleted in `TD-32`.
- It pushes the content below it down instead of floating over it, and it
  starts closed on every visit.
- **The rules stay reachable.** This shortens what is shown first. It never
  removes a rule a page used to state.

---

## 21. Amendment — page tabs (2026-09-27)

An owner-approved addition for `UX-10`, taken outside an implementation batch
as §17 requires. The owner asked to reach each part of a long page directly,
and delegated the groups, pages and links. On 2026-09-27 Settings measured
17,622px at 390 and Progress 6,128px, even after §20. A page that holds
several separate jobs is split into a few tabs, and never into one route per
section: a route per section loses the overview and splits sections that only
make sense together.

`components/layout/page-tabs.tsx`, with its rules in `lib/utils/page-tabs.ts`.

### 21.1 A tab is a route

- **Each tab is a URL segment** (`/progress/body`), under a shared
  `layout.tsx` that owns the masthead and the tab bar, so neither remounts
  when the tab changes. A tab reads only its own data.
- **The bare route is always the first tab**, so every existing link to the
  page keeps working. A view that already lives in a query (Activity's
  `?view=yours`) keeps it; the most specific match is the current tab.
- **Three to six tabs.** Fewer is not worth a bar; more means the groups are
  wrong.

### 21.2 Navigation, not a tablist

- Markup is a `nav` labelled for its page, with a list of links, and
  `aria-current="page"` on the current one. It is not an ARIA `tablist`,
  because every tab changes the URL, and Back must return to the tab before.
- Changing tab is an ordinary navigation (history push) and returns `<main>`
  to the top. The first render never scrolls, so a deep link keeps its
  position.

### 21.3 Look

- One row under the masthead, pinned at the top of `<main>` like §20.2's
  controls: `sticky`, with its negative top cancelling `<main>`'s padding,
  on an opaque `--background` with a 1px `--rule` below and no shadow (§8).
  It sits at `z-20`, above in-page sticky cells such as the muscle heatmap's
  first column. The bar and the tab content share one parent, or the bar
  stops pinning at the end of its wrapper.
- A tab is Button type (§5) in `--ink-2`. The current tab is `--foreground`
  over a 2px ink underline. **Never a filled block, and never `honour`**,
  which §11.10 grandfathers for the sidebar's marker only. Hover changes the
  colour only. The tab is 44px tall below `md` and 40px from it.
- **Below `sm`, the row is one `NativeSelect` labelled "Section"**, which
  navigates when changed. §20.2 collapses a row that does not fit rather
  than wrapping it, and a sideways-scrolling row would hide tabs with no cue.
  From `sm`, the links show.

### 21.4 Old anchors

- In-app links go straight to the tab that holds their target.
- An old `#id` link (a bookmark, a portfolio target, a notification from
  before the split) is forwarded by the bare tab to the tab that now holds
  the element, through `useHashForward`, with rules that match exact ids
  first and then id prefixes (`privacy-*`). Nothing renders while it
  forwards.
- The receiving tab lands on the element with `useScrollToHash` (TD-55).
  That call is made in each tab, not in the layout, because it must re-run
  when a tab mounts.

### 21.5 With §20

- §20 still applies inside a tab. A section that sits alone or with one other
  section in its tab does not collapse, because the tab is already the choice;
  bounded lists stay.
- **Unsaved drafts do not survive a tab change**, exactly as leaving the page
  never kept them. A tab holding a form keeps its one Save on that tab.

## 22. Amendment — higher contrast and larger controls (2026-09-28)

Owner-approved on 2026-09-28 with `A11Y-02`, whose hardest case is the live
workout screen (`LIVE-18`, gym mode). It adds two device preferences on top
of §4 and §10. It changes nothing for a member who has neither, apart from the
44px floor in §22.3, which was a defect.

### 22.1 Two device preferences

- **Higher contrast** and **Larger controls** live in Settings › Account ›
  Display, beside Motion (A11Y-01). Both are stored on the device
  (`ss-contrast`, `ss-controls`) and set as attributes on `<html>` before
  first paint (`data-contrast="more"`, `data-controls="large"`), exactly as
  `data-motion` is.
- **Higher contrast also follows the OS** (`prefers-contrast: more`). Like
  reduced motion, the device choice can add it but never turn off what the
  OS asked for; the checkbox then shows on and disabled, with a line saying
  why.
- **Larger controls is also a switch on the workout screen's masthead**
  (§22.4), the same device choice rather than a second mode.
- Two Tailwind variants carry them: `large-controls:` for sizes and
  `contrast-more:` for a boundary that only exists under higher contrast.
  Colour never comes from a variant; it comes from re-valued tokens.

### 22.2 Higher-contrast tokens

The standard values in §4.1 and §4.2 are unchanged. Under higher contrast
these roles are re-valued; the others keep their standard value because it
already clears the target. The ratios were **measured in the browser** on
2026-09-28, worst case across `--background`, `--surface` and
`--surface-sunk`.

| Role | Light | Measured | Dark | Measured | Target |
| --- | --- | --- | --- | --- | --- |
| `ink` | unchanged | 12.09 | unchanged | 15.11 | 7 |
| `ink-2`, `muted-foreground` | `oklch(0.32 0.013 62)` | 9.27 | `oklch(0.85 0.01 84)` | 11.37 | 7 |
| `ink-3` | `oklch(0.385 0.012 70)` | 7.10 | `oklch(0.715 0.01 80)` | 7.08 | 7 |
| `success` | `oklch(0.375 0.1 152)` | 7.11 | unchanged | 9.20 | 7 |
| `honour` | `oklch(0.385 0.09 90)` | 7.15 | unchanged | 9.62 | 7 |
| `destructive` | `oklch(0.4 0.17 28)` | 7.14 | `oklch(0.735 0.15 28)` | 7.21 | 7 |
| `success-strong` | `oklch(0.475 0.11 152)` | 4.61 | unchanged | 8.14 | 4.5 |
| `honour-strong` | `oklch(0.49 0.115 90)` | 4.54 | unchanged | 11.03 | 4.5 |
| `warning-strong` | `oklch(0.5 0.13 52)` | 4.55 | unchanged | 8.06 | 4.5 |
| `rule`, `border`, `input`, `sidebar-border` | `oklch(0.58 0.014 84)` | 3.10 | `oklch(0.51 0.012 72)` | 3.12 | 3 |
| `rule-faint` | `oklch(0.685 0.01 86)` | 2.06 | `oklch(0.415 0.01 72)` | 2.08 | 2 |
| `rank-initiate` | `oklch(0.485 0.02 240)` | 4.63* | unchanged | 8.38* | 4.5 |
| `rank-apprentice` | `oklch(0.475 0.08 203)` | 4.67* | unchanged | 8.92* | 4.5 |
| `rank-artisan` | `oklch(0.485 0.115 248)` | 4.63* | unchanged | 7.83* | 4.5 |

\* `ACH-11` added the three rank rows on 2026-10-01. They are **computed** with
the §4.4 method, not yet measured in the browser like the rows above them. The
other three ranks already clear 4.5:1 in both themes (in light, Maestro 5.18,
Virtuoso 5.11 and Laureate 8.37) and keep their values. Neighbouring ranks stay
0.066–0.126 ΔEok apart.

- Text roles reach WCAG AAA (7:1). Marks reach 4.5:1. Rules reach 3:1, the
  non-text minimum, so every field and control edge is visible in a bright
  room.
- **`ink-2` stays a step above `ink-3`.** Solving each role alone put both at
  the same light value, which would erase the caption rank (§3.3), so `ink-2`
  goes darker still in light and lighter in dark.
- Roles keep their meanings (§4.3). Nothing moves or changes size.
- **The focus indicator doubles.** Under higher contrast every
  `:focus-visible` element also takes a solid 3px outline in `--ring`, offset
  2px, because several primitives draw their ring at 40% and a translucent
  ring is the first thing bright light washes out.
- **A boundary where the standard design relies on tone.** The set-log
  fields (§11.7) have no resting border and sit in a sunk well; under higher
  contrast they draw a 1px `--rule` border (`contrast-more:`).
- The CSS carries the values twice, for the attribute and for the media
  query, and the two blocks change together, like the reduced-motion pair.
  Light blocks are scoped `:not(.dark)`, because a bare `:root` in the media
  block has the same specificity as `.dark` and would override Night.

### 22.3 Control sizes

**On every touch width, every control on the workout screen is at least
44px**, with or without Larger controls. Before this amendment the rest bar's
+15s and Skip were 36px, the swap, plate and note icons 40px, the Workout Note
button 36px, and the exercise header had no minimum. From `md` they keep their
compact desktop sizes.

Under **Larger controls**, through the primitives, so every page follows:

| Control | Standard | Larger |
| --- | --- | --- |
| Button, default | 40px | 48px |
| Button, `sm` | 36px | 44px |
| Button, `lg` | 44px | 48px |
| Icon button | 40px | 48px |
| Input, native select | 44px / 40px from `md`, 16px / 14px text | 48px, 18px text |
| Checkbox | 16px | 24px |
| Menu item | 44px / 32px from `md` | 48px |

`large-controls:` utilities are emitted after the responsive ones, so they
win over a call site's `md:` size too; that was measured at 1440 (Finish
Session 48px).

### 22.4 The workout screen under Larger controls (gym mode, LIVE-18)

Gym mode is not a separate mode with its own state: it is what the workout
screen does under Larger controls.

- **Bigger working surface:**
  - the Reps, Weight and RPE fields are 56px with 20px digits; placeholders
    stay at 16px so "Reps" fits the column at 320;
  - the completion tick is 32px inside a 56px hit area;
  - the rest countdown is 36px;
  - +15s and Skip are 56px.
- **Fewer secondary actions.**
  - Each exercise's swap, plate calculator and note move into one **More
    for <exercise>** menu, so the header keeps the exercise's name, its
    progress and one control.
  - Each set's "Same as set N", "Use last time" and Remove move into that
    set's own **Set N** menu, which already held its kind. The row keeps
    its fields and its tick.
  - The standard screen keeps every control where it was.
- **The switch is on the masthead**, as a 44px icon button with
  `aria-pressed`. Its glyph changes (zoom in, zoom out) and it takes a
  bordered fill when on, so its state is never carried by colour alone.

### 22.5 Verification

- §15 gate 2 was run for §22.2: every role in both themes, with and without
  higher contrast, measured in the page by painting each token and reading
  its sRGB. The standard values measured within 0.05 of §4.4.
- The regression sweep has two more routes, `session-display` and
  `dashboard-display`: the same pages with both preferences seeded before
  the app runs.

## 23. Amendment — legibility (2026-09-30)

Owner-approved on 2026-09-30 as the first of the `UX-14` to `UX-17` group in
the roadmap's Legibility and learning curve section. The owner's review: the
app reads as condensed, especially on a phone, and a new member meets
everything at once. This section collects the group's rules; each later item
adds its own subsection.

### 23.1 The body face (UX-14)

**Body and body small are Source Sans 3**, loaded from the repository
(`app/styles/fonts.css`) as one variable file (`--font-source-sans`) and
exposed as `--font-sans`, so every unranked run of text and every input
inherits it. Oswald keeps the jobs it does well at small sizes and short
lengths: item titles (`type-panel`), labels (`type-label`) and buttons
(`type-button`).

- **Why:** Oswald is a condensed display face. As running text it set every
  paragraph tight and tall, which is most of what "condensed" meant in the
  review. Source Sans 3 is a humanist sans with open counters that sits beside
  Cinzel and Oswald without competing with either.
- **Chosen from screenshots.** Source Sans 3 and IBM Plex Sans were compared
  with the current face on the dashboard, Progress and Schedule at 390 and
  1440, in both themes, on the owner's account. Plex is wider: Plateau
  watch's rule paragraph ran four lines at 390 where Source Sans 3 and Oswald
  both ran three, and the page moved further down.
- **Payload.** One variable file, the first face added since CL-07: 28.8 kB
  for the Latin range a page downloads (the other ranges load only when a
  character needs them), measured from the production build. It is a
  deliberate font-payload decision, taken once; no other weight or face is
  added with it.
- **Sizes and line heights are unchanged** (§5.2). Source Sans 3 sets wider
  than Oswald at the same size, so a row that sat a text column beside a
  control must let the text wrap inside its own column (`min-w-0 flex-1`)
  rather than letting the control drop to a line of its own; the dashboard
  greeting was the one case found.
- **Not changed:** Cinzel, Bebas Neue and Space Mono, and the generated
  profile card (`profile-card.ts`), which draws its own type on a canvas and
  keeps Oswald as part of the image.

### 23.2 Fewer capitals (UX-15)

**Uppercase belongs to Cinzel inscriptions, short region labels
(`type-label`) and filled actions.** A control that is not filled reads in
sentence case.

- **Two button ranks.** `type-button` (Oswald 600, 14px, 0.04em, uppercase)
  stays on `default` and `destructiveSolid`. The new `type-action` (Oswald
  600, 14px, 0.01em, sentence case) is on `outline`, `secondary`, `ghost`,
  `link` and the destructive outline. The `Button` primitive sets the rank by
  variant, so a call site never picks one; the workout screen's rest-timer
  controls and Discard, which set `type-button` by hand on outline buttons,
  no longer do.
- **Why:** a screen such as the routine page carried six to eight uppercase
  controls side by side, so the region's one filled primary (§4.3 rule 1)
  had nothing left to stand out against. Casing now does that job without a
  new colour or weight.
- **The strings follow.** Uppercase had hidden Title Case labels. Every
  English label a non-filled control can show is sentence case ("Try again",
  "Add goal", "View history"), and the Spanish labels that capitalised a page
  name ("Abrir Ajustes", "Volver a Rutinas") follow suit. Headings, catalog
  names and page names in running text are unchanged. Found by reading the
  computed `text-transform` of every control on 26 signed-in pages, plus the
  labels of dialogs and states those pages did not show.
- **Not changed:** page tabs (§21) stay `type-button`, because a tab row is
  navigation read as a set of labels; filled controls; `type-label`.

### 23.3 Rhythm, measure and one number face (UX-16)

- **Body small is 14px at 1.5**, up from 13 at 1.45. It is the most used rank
  in the app (658 call sites, against 72 `text-sm`): almost every
  explanation, caption and row detail is set in it. Source Sans 3 has a lower
  x-height than the condensed Oswald it replaced (§23.1), roughly 6.3px
  against 7.5px at 13px, so the captions read smaller after UX-14 than
  before it. At 14px they are back near Oswald's apparent size with
  Source Sans's open shapes.
- **A paragraph stops at 70 characters** (`p.type-body-sm`, `max-width:
  70ch`). A centred or right-aligned paragraph, its own or its ancestor's,
  including a responsive `lg:text-right`, keeps its alignment inside the
  measure through `margin-inline: auto` or `margin-left: auto`, so empty
  states stay centred. Below `md` no column is wider than the measure, so the
  rule only shortens desktop lines.
- **A number inside a sentence takes the sentence's face.** An inline
  `span.type-data` or `span.type-data-strong` inside a Body small run
  inherits the family and size and keeps tabular figures (strong is 600).
  §5.3's "Data is Space Mono wherever a number is the point" is narrowed to
  data that stands alone: set fields, timers, durations, ledger columns and
  data lines. "Best 180 kg × 12 · est. 1RM 252 kg" no longer switches face
  three times in one line.
- **Not changed:** the region rhythm (§6: 32 / 48 / 64) and ruled lists.
  Measured at 390, the dashboard already separates its sections by 32px, as
  §6 says; the density came from small type, long lines and mixed faces, not
  from the gaps, and ruled lists stay the default because they are what
  makes a long list scannable. The "16px body below `md`" the roadmap
  carried from `UX-14` was already true: unranked text inherits the
  browser's 16px, and the text that read small was Body small.

### 23.4 A copy budget (UX-17)

- **A section's description is one line on a phone: about 90 characters in
  English, about 110 in Spanish.** The rest of what it says goes behind
  §20.3's "How this works" (`Explanation`): the summary stays visible, the
  full text opens on a tap. Nothing a page stated is deleted, and the long
  text is moved unchanged rather than rewritten; a new summary is written
  only where no existing short line fits, and it must be a true statement on
  its own, never a teaser.
- **What never folds:** warnings and their marks, errors, unsaved states,
  privacy caps, notices that something of the member's is hidden, and any
  sentence a control depends on to be understood before it is used (that a
  private setting does not revoke an existing link, that an activity
  default reaches past entries). §20.1 already says this for sections; it
  applies to sentences too.
- **Mastheads:** a subtitle that describes the page hides below `sm`
  (`HeroSection`), where it cost two or three lines before anything the page
  holds. A subtitle that states a fact or a rule of its own keeps showing
  (`subtitleOnPhone`): the Moderation queue's scope and the muscles an
  exercise trains.
- **Unless the summary would only restate it.** A description already
  close to one line (up to about 115 characters) stands as it is: a summary
  that repeats it behind a toggle that repeats it again costs a control and
  says nothing. The Privacy overview's two lines, the Notifications
  updates line and the record and progression timeline's line (on Progress
  and on an exercise page) are kept whole for that reason.
- **The dashboard keeps its inscription and greeting** and loses the
  tagline under the greeting ("Track your fitness journey and achieve your
  goals"), which stated nothing about the member's training.
- **A test holds the summaries to the budget** in both languages, so a
  later edit cannot let one grow back into a paragraph.
- **Out of scope:** dialog descriptions, empty states and toasts, which a
  member reads when they asked for them.

### 23.5 Terms defined in place (UX-18)

- **A screen that uses training terms carries one "Terms:" line**
  (`GlossaryLine`): each term is a text button with a dotted underline, and
  its definition opens under the whole line, one at a time, on a tap or the
  keyboard, never on hover. Tapping the open term closes it.
- **Why a line, not the term where it appears.** The terms sit in cells too
  narrow to hold a sentence: the RPE field of a set row and the RIR
  column of the builder are a few characters wide. A definition opened inside them
  would wrap to one word per line, so the line sits at the width of its
  section instead, once per screen, never once per row.
- **Where:** the workout screen (RPE, RIR, set kinds), the builder's day
  (RIR, progression, set kinds), the routine page (rotation for a rotation,
  training block, deload), Progress › Overview (estimated 1RM, RPE, deload)
  and Progress › Strength (estimated 1RM).
- **One source of definitions:** `core.glossary` in every language, keyed
  by `GLOSSARY_TERMS` (`lib/utils/glossary.ts`). A definition states what a
  thing is and how the app treats it, checked against the code it describes
  (the progression rule in the backend's `progression-changes.ts`, the set
  kinds in contracts' `countsAsWork` and `countsForProgression`), and never
  what it does for the member; a test refuses words of benefit or advice.

### 23.6 Advanced options folded (UX-20)

- **The builder's exercise card leads with sets, reps and load.** Its
  progression scheme and weight step, rest, each set's kind and RIR, the
  warm-up ramp and "Do in rounds with next" sit under a ghost **More
  options** control beside the note, with a caption naming what it holds.
  Folded, a set row drops its kind and RIR tracks for a five-track grid
  (`SET_ROW_COLUMNS_SIMPLE`) under matching headings, so nothing shifts
  column.
- **An option in use never folds.** A set that is not a working set, a
  generated warm-up or a link to the next exercise keeps the options shown,
  and the control is not offered (`usesAdvancedOptions`): a folded row can
  never hide a kind or a superset the routine has. The progression scheme,
  rest and RIR always hold a value, so having one is not using it; the
  values are kept and saved whether or not they show.
- **The routine page shows its days first** and folds Sharing, Training
  blocks, Deloads and Versions into one **Planning and sharing** group (a
  §20.1 `CollapsibleSection`, remembered per device and per routine). It
  opens with the page when the routine uses any of it: anyone else can find
  it, it has a training block or a deload, or moderation hid it
  (`planningInUse`). Closed, it keeps one line: who finds the routine and how
  many blocks and deloads it has. Its body stays mounted, so a suggested
  deload (`INTEL-02`) still opens its dialog.
- **Translated on the way:** the builder's "Set N", its kind label, "Rest",
  "Weight", "Note" and the day-name placeholders were English literals.

### 23.7 A phone groups the workout screen's actions (UX-21)

- **Below `sm` the workout screen uses gym mode's grouping** (§22.4) whatever
  the larger-controls setting: each exercise's swap, plate calculator and
  note sit in one **More for <exercise>** menu, and each set's "Same as set
  N", "Use last time" and Remove sit in its **Set N** menu beside its kind.
  `useCompactWorkout` is true under larger controls or at a phone's width
  (`(max-width: 639.98px)`, so it follows a rotation or a resize).
- **Larger controls keeps deciding sizes, and only sizes.** The 56px fields,
  the 32px tick and the large rest controls still come from the
  `large-controls:` variant; a phone without the setting gets the grouping at
  the standard sizes, with every control still at least 44px (§22.3).
- **Why:** a phone's set row had three fill and remove buttons under every
  set, and an exercise header three icon buttons beside a name that then
  wrapped; the actions are the same, they are one tap further away, and the
  fields a set is logged with keep the width.
- The regression sweep's plate-calculator dialog case opens the calculator
  from the menu below 640.

### 23.8 The phone's bottom navigation (UX-22)

- **Below `md` a bottom bar carries the main navigation:** Today
  (`/dashboard`), Train (`/workouts`, which resumes a workout in progress),
  Progress (`/progress`), Community (`/activity`) and More, which opens the
  drawer that still lists every page. The groups are the owner's
  (2026-09-30) and live once, in `NAV_GROUPS` (`lib/utils/nav-groups.ts`):
  Train holds Workouts, Routines and Schedule; Progress holds Progress,
  History and Achievements; Community holds Activity, Discover and
  Notifications; More holds Exercises, Moderation and Settings, and any page
  without an entry of its own.
- **It is the shell column's last row, not a layer.** `<main>` scrolls above
  it, so it never covers content and no page needs bottom padding for it; it
  carries the device's bottom safe area. Toasts sit above it below `md`. It
  steps aside on the workout screen, whose bottom belongs to the rest timer.
- **The active group** is ink over a 2px `honour-strong` top rule with its
  glyph in honour, the same mark the sidebar uses; a page inside a group
  marks the group (`aria-current="true"`). Train carries the count of
  workouts planned today and Community the unread notifications, on the
  glyph as in the collapsed sidebar, with the exact number in the link's
  name. Each item is at least 56px tall.
- **The sidebar and the drawer group their entries under the same headings**
  (Train, Progress, Community, More; Today's one entry needs none), as
  `type-label` rows of a fixed height. The sliding marker counts the heading
  rows above the active entry (`--nav-heading-pitch`), and a collapsed
  sidebar draws each heading as a short rule of the same height.
  In the drawer the rows sit 4px apart rather than 8 and a heading is 24px
  rather than 28; each row stays 44px tall.
- **Settings is pinned under the list**, in the column's footer, and the list
  scrolls above it, so a short window (a small notebook at 650px, a phone in
  landscape) never pushes Settings out of reach. The profile row that sat in
  the footer is gone: it linked to Settings too, and the header's avatar
  already opens the profile menu (2026-10-02, owner's call).
- **The header's menu button stays** below `md`: More and it open the same
  drawer, and the workout screen, which has no bottom bar, keeps a way in.
- Absorbs `NAV-04`: start or resume is Train, within thumb reach.

### 23.9 A dashboard that grows with the account (UX-19)

- **Getting started** is a never-customized layout (the server stores a
  layout equal to the default as null, so the default is exactly that) with
  fewer than three finished workouts. A customized layout is never trimmed,
  and nothing new is stored: the rule lives in `lib/utils/dashboard-growth.ts`
  and reads only what the dashboard's readiness gate already holds.
- **What shows:** the masthead and rank, Today's Workouts, a Getting started
  list, This Week, and each other section once it has something to show —
  Training Stats and Upcoming Milestones after a first finished workout,
  Recent Activity and Personal Records once they hold a row, From Members
  You Follow once the account follows someone. Training Insights waits for
  the third workout, because a plateau needs three sessions of one lift and
  the weekly comparison two complete weeks. The full default returns by
  itself at the third workout.
- **Getting started** is three steps read from the account's own data (a
  routine, a first finished workout, a saved gym), ruled like a section and
  never a filled control — the one primary stays in Today's Workouts. A done
  step keeps its row in `ink-3` with a check; the list leaves once all three
  are done. It is not a DASH-05 section and cannot be moved or hidden. The
  gym read joins the readiness gate only for such an account, so the list
  never arrives after the page.
- **Customize** still lists the stored layout, every section shown, because
  that is what saving keeps, and says in one line why the page shows fewer.

---

## 24. Amendment — rank decoration (2026-10-01)

> Amended by §37 (2026-11-28): the arts of §24.2 and the motif table of §24.4
> are superseded by §37.4; everything else here stands.

Owner-approved for `ACH-11` on 2026-10-01, outside an implementation batch as
§17 requires. The approval was given against two references. The comps sit in
Figma (file `JH3yVonO0CbWpG9qCbCG5M`, frame "ACH-11 approval board"). The
motion was approved on a live prototype. A member's rank dresses their own
profile header. Each rank borrows one Renaissance decorative art and is richer
than the rank below it, so a Laureate's profile is the richest in the product
and an Initiate's is modest but already its own. A first set of hand-drawn comps
was rejected as too basic; the ornament is now generated vector of illustration
quality (§24.6).

### 24.1 Where a rank may decorate

- **Only the profile header**, on the authenticated `/profile/<identifier>`
  and the signed-out `/members/<identifier>`. Never search results,
  relationship lists, the activity feed, the dashboard, `/achievements` or
  Settings; there the rank stays the §19 crest beside its name.
- **Only the rank the member holds**, never the next one.
- **Only when the viewer may see the rank.** A visitor that the member's
  Rank privacy row (`ACH-10`) does not admit gets the neutral header (§11.11),
  and so does an account with no rank yet. The decoration can therefore never
  reveal a hidden rank. The owner always sees their own.
- This is the one place where §19.2 rule 2 lets a rank colour decorate, and
  the one place §4.3 rule 6 bends. Even here **no accent becomes a gradient,
  and no text sits on a pigment fill**. Text sits on a neutral ground
  (`background`, `surface` or `surface-sunk`), and pigment reaches the ground
  only as the two flat tints of §24.3.

### 24.2 The six treatments

| Rank | Art | Frame | Corners and head | Ground | Portrait |
| --- | --- | --- | --- | --- | --- |
| Initiate | Silverpoint | The double rule under the header in pigment, a hairline fleuron at its centre | — | — | A hairline ring with four compass points |
| Apprentice | The workshop | The double rule, with a running-dog (Vitruvian scroll) band on it and a boss at each end | — | — | A twisted copper cord |
| Artisan | Intarsia and strapwork | The header becomes a framed panel on `surface`: an outer and an inner rule | Interlaced eight-point knots with a palla; a bead-and-reel band along the foot | A lozenge diaper | A pearl ring with four palle |
| Maestro | The master's laurels | Framed panel | Acanthus scrolls flowering from rosettes; the Florentine giglio in a cartouche at the head | The giglio, sown | A laurel wreath tied with a ribbon |
| Virtuoso | The starry vault (Scrovegni) | Framed panel on `surface-sunk`, with rinceau bands at head and foot | Star blocks; a star in a radiant ring held by acanthus | Eight-point stars | A closed wreath under a star |
| Laureate | The illuminated page | A full border of rinceaux on a pigment field, all four sides | Flowering medallions; the crown in a laurelled cartouche; festoons of laurel and berries under the head | A pomegranate brocade | A radiant aureole behind a crowned wreath, with ribbons |

Below a 600px header width each treatment uses its compact pieces: smaller
corners, thinner bands and no festoons. The header reads as one region in both
cases. It keeps one filled primary action, and its controls do not change
(except Share's presentation below 600px, §24.7).

### 24.3 Colour

- **Only the holder's rank token and its flat tints.** The tints are:
  - the **field**: the pigment at 10% in Day and 14% in Night (15% and 20%
    inside a cartouche or medallion), behind border bands and cartouches;
  - the **ground pattern**: pigment marks at a single opacity per rank.
- Ornament is **cut into its ground**. Its highlights and veins take the
  ground token beneath it, and its shading takes `ink` in Day and
  `surface-sunk` in Night at about 30%.
- Nothing borrows `honour`, `success`, `warning-strong` or `destructive`.
- **The name's corner brackets** (§11.2 `.corner-brackets`) take the rank
  pigment on a decorated header, so the name is framed by its own rank. They
  keep `honour-strong` on the neutral header.
- **Text does not change.** The name, the rank name, the handle, the join date
  and the counts keep their ink roles in every theme. The §19 crest stays
  beside the rank name, so neither the crest nor the decoration ever carries
  the rank alone.

### 24.4 Motion — the third signature

§9.1 keeps two signatures, each used once. The rank decoration is the third,
and it is used only in the profile header.

1. **Entrance**, once each time the header mounts:
   - the frame draws in from the left: 240ms at Initiate, matching the rule
     draw, rising to 600ms at Laureate, `ease-standard`;
   - the corners and the head appear at `--motion-slow` as it passes;
   - the portrait ornament settles, turning 14° into place;
   - festoons, the aureole and the ground pattern come last.
   The whole entrance finishes within about 1.3s at the top rank. **Text never
   moves**: it is there from the first frame, as §9.1 requires of content.
2. **Ambient**, only while the header is on screen. **Every rank gets the same
   amount**: two motifs at one tempo. The ladder is carried by the design, not
   by how much moves.

   | Rank | Motif 1 | Motif 2 |
   | --- | --- | --- |
   | Initiate | The compass ring turns | The fleuron breathes |
   | Apprentice | The copper cord turns | The waves roll along the band |
   | Artisan | The pearl ring turns | The corner knots turn |
   | Maestro | The pearl ring inside the wreath turns | The corner rosettes turn |
   | Virtuoso | Stars of the vault breathe | The medallion's rays turn |
   | Laureate | The aureole turns and breathes | The corner flowers turn |

   The tempo is shared by every rank:
   - a turning piece makes one revolution every 160s;
   - breathing and twinkling run 8–9s per cycle;
   - the waves roll one period every 7s.

   Ambient motion pauses when the header leaves the screen. It changes opacity
   and rotation only. There is no glow, no gradient, no transform on hover and
   no scale.
3. **Reduced motion**, from either source (§9.3, `A11Y-01`): no entrance and
   no ambient. The finished decoration is simply there.

### 24.5 Higher contrast

Under higher contrast (§22) the ground pattern, every field tint and the
aureole are removed, leaving the whole text column on the plain neutral ground.
The ornament stays, as a mark. The light rank values that do not reach the
§22.2 mark target take the values listed there.

### 24.6 Assets are generated

The ornament is drawn by `scripts/generate-rank-decoration.mjs` from curves:
- leaves with lit and shaded halves and a cut midrib;
- multi-lobed acanthus;
- tapered stems and scrolls, rosettes and flowers;
- interlace, garlands and the aureole.

It writes one JSON module per rank under
`features/profile/rank-decoration/generated/`. The page loads only the module of
the rank it shows. **Never hand-edit a generated file.** Change the generator
and run `npm run rank-decoration:generate`. The colours in it are placeholders
that the stylesheet maps to tokens, so a token change never needs a
regeneration. Repeating pieces (bands and grounds) are tiles drawn as CSS
masks in the pigment.

### 24.7 The compact header (2026-10-07, `UX-23`)

Owner-approved on 2026-10-07 from before and after captures of all six ranks
at 320 and 390. On a phone the decorated header took 344px (Initiate) to 502px
(Laureate) of an 844px screen, so the first screen showed the header and little
else (§23.4: a phone's first screen is the measure). This amends §24.2's "its
controls do not change" for one control, below a 600px header only:

- **Share shows only its icon** and keeps "Share profile" as its accessible
  name. On your own profile, where it is the header's one action, it sits
  beside the portrait at 44px, so the counts are the column's last row. On
  someone else's profile it stays with Follow and Message, at their 36px.
- **The portrait is 64px** (96px from a 600px header, where it was 80px below
  `sm` and 96px from it). The ornament scales with it, and so do its margins.
- **The handle and the join date share a line** at every width, wrapping when
  the column is too narrow for both.
- On your own profile the counts keep clear of the bottom corners
  (Artisan and Maestro take extra room under them), as the actions did.

Measured on the owner's profile at 390: Initiate 344 → 243px, Apprentice
362 → 259, Artisan 424 → 313, Maestro 462 → 345, Virtuoso 474 → 363, Laureate
502 → 387 (410 at 320). From 600px the header is unchanged except for the
shared line, which takes 24px off it. **Not changed:** another member's
header still wraps Follow, Message, the partner action and the menu onto
several rows at 320; a smaller set of visible actions there is a separate
decision.

### 24.8 One height for every rank (2026-11-23)

The owner's request: every rank's decorated header takes the same height, so
that changing rank (on the profile, and on the landing's phone, §33) never
changes the header's size or moves the name. This amends §24.7's measurements,
which were per rank.

- **The vertical room is one for all six ranks**: each slot takes the most any
  rank needs. The top and the portrait's top and foot are Laureate's (the head
  cartouche, the border band, the aureole and ribbons); the foot is Artisan's,
  whose bottom knots reach furthest in from the last row while the header is a
  column, and Laureate's again from 860px, where the actions sit beside the
  text. The per-rank clearances under the actions and the counts are folded
  into that shared foot.
- **Only the horizontal room stays the rank's own**: its border band, its
  corners and its portrait ornament. A rank whose ornament is small leaves the
  rest of the room empty rather than drawing the header shorter.
- `features/profile/rank-decoration/rank-header-layout.ts` holds it, and the
  landing's header (`SiteRankHeader`) reads the same constants.

Measured on the owner's profile with the rank rewritten in the profile read:
432px at 320 and 390 for every rank (Initiate was 266, Laureate 410), 418 at
768, 574 at 1024 and 300 at 1440 (Initiate 164, Laureate 300). **Cost:** a
lower rank's header is as tall as Laureate's, so the first screen on a phone
shows less below it than §24.7 gave. **Not equal:** content that wraps
differently at a rank's own width -- a long name only inside Laureate's
border, or the landing's per-rank description -- still changes the height.

---

## 25. Amendment — dashboard hierarchy (2026-10-02)

Owner-approved for `DASH-06` on 2026-10-02 from before and after captures of
the owner's dashboard at 390 and 1440. It closes group 17 (legibility and
learning curve): every number on the dashboard had the same weight as every
other, and the stat band was the largest object on a phone.

### 25.1 One primary, once

- **Today's Workouts is the dashboard's one boxed piece and its one filled
  action** (§4.3 rule 1, §11.5). The shell's global "Active workout session
  in progress" banner is not shown on `/dashboard`, because the card already
  resumes the session: on a phone the two put two filled Resume controls in
  one screen.

### 25.2 The stat band is one row of lifetime numbers

- **Three numbers until `xl`, four from it:** finished workouts, the
  current streak (with the best beside it), the share of started workouts
  that were finished, and lifetime volume. Each is a `type-label`, a
  `type-numeral` and one `type-body-sm` line saying what it counts. Below
  `xl` the volume is one line under the row rather than a fourth column,
  because the shell leaves the column too narrow for its numeral and unit (at
  1024 the unit dropped to a line of its own; §10.2: a value is never clipped
  to fit a column count).
- **The week is not in it.** Workouts this week and active days restated
  This Week, which already states the week (§11.8: progress is stated once
  per screen).
- **No bars and no grades.** The milestone bars measured against shared app
  constants (FIX-08), which Upcoming Milestones states exactly, and the words
  under each number ("Heavy", "On track", "Resting", "Excellent") graded the
  member, which nothing else on the dashboard does.
- **Numbers follow the language** (`numberFormatter`), grouped: lifetime
  volume reads "150,603 t", never "150603.0".
- Measured on the owner's account: the band went from 451px to 171px at 390
  and from 370px to 132px at 1440.

### 25.3 Ruled bands, not boxes

- **The stat band and This Week's days are ruled bands**: a rule above and
  below and a `rule-faint` hairline between cells, with no box around each
  cell and no rule at either end. Today keeps its inset ring in This Week,
  with its accessible name.
- **Not changed:** the rank masthead, the ruled lists below the band and
  Customize. Recent Activity and Personal Records keep sharing a row from
  `lg`.

---

## 26. Amendment — v1.1 "Ledger and Craft" (2026-10-02)

Owner-directed on 2026-10-02 as a presentation-only redesign: the same
application, routes, controls, data and behaviour, composed and moving more
deliberately. The owner explicitly authorised evolving this LOCKED system for
it; this section is that evolution, recorded once rather than scattered as
exceptions. **Everything §1–§25 says still holds unless a subsection below
names the rule it supersedes.** The coverage record, before/after evidence and
verification live in [ui-redesign-v1.1.md](ui-redesign-v1.1.md).

The direction in one line: **a contemporary training ledger with Renaissance
craft** — disciplined structure, strong inscriptions, precise numbers, elegant
rules, ceremony only where something was earned. Three expressions of one
system, made by composition and emphasis, never by a second palette:

| Expression | Where | Emphasis |
| --- | --- | --- |
| **Train** | Live workout, Today's Workouts, Schedule | The current set, actual values, save state, the next action. Glanceable at arm's length |
| **Review and plan** | Progress, History, Exercises, Routine pages and the builder | Legible evidence, aligned columns, clear ranks, controls grouped with what they change |
| **Identity** | Profile header, Achievements | The §24 decoration and the §19 crests. Unchanged |

### 26.0 How the decisions were tested

Every change below was checked against three external references, and their
advice was taken, adapted or declined on the record (the per-surface log is in
[ui-redesign-v1.1.md §4](ui-redesign-v1.1.md)):

- **Frontend Design** (Anthropic): spend boldness in one place and keep the
  rest quiet; avoid the templated tells — a tracked uppercase eyebrow over
  every heading, monospace used for small labels and for numbers inside
  sentences, labels that add nothing, numbering on content that is not a
  sequence, scattered entrance effects. Sunnsteel's one bold place is the
  inscription (Cinzel with its corner brackets) and, on identity surfaces, the
  §24 decoration. Its rules and zero radii are the brief's own identity and
  stay, though the skill names them as a common default.
- **UI/UX Pro Max**: 44px targets with 8px between them, contrast, a visible
  active state in navigation, focus never hidden by sticky UI (WCAG 2.4.11),
  charts that never separate series by hue alone, errors beside their field.
  Its default for a fitness product — vibrant orange and electric blue,
  block-based, neumorphic — is declined: the owner's brief rules out neon
  fitness dashboards.
- **Web Interface Guidelines** (Vercel): decorative icons `aria-hidden`,
  balanced wraps on headings, tabular figures in number columns,
  `overscroll-behavior: contain` in overlays, `touch-action: manipulation` on
  the tab bar, no `transition: all`, a visible focus replacement wherever an
  outline is removed.

### 26.1 Retained without change

The Stone and Night palettes and every contrast figure (§4, §22.2); the five
faces and the scale (§5, §23); radii (§7); tonal elevation and the one shadow
(§8); the motion tokens and both signatures (§9); ruled lists as the default
(§11.5); the inputs' boundary and 16px rule (§11.6); the colour roles (§4.3);
long content, page tabs, display preferences, legibility, rank decoration and
the dashboard hierarchy (§20–§25). They were reviewed against the 2026-10-02
captures and serve the product; v1.1 does not re-open them.

### 26.2 The running head (supersedes the topbar title in §11.10)

The topbar's page title was a third Cinzel inscription on every screen —
`type-section` in the chrome, above the page's own `type-page` masthead and
its section headings — and on most pages it repeated the masthead word for
word ("ROUTINES" over "ROUTINES"). §5.3 allows Cinzel twice per screen.

- **The topbar title is a running head**, as a printed book carries its
  chapter at the top of each page: `type-panel` (Oswald 600, 15/16px) in the
  page's own case, in `--ink-2`. It still names the page, at every width from
  `sm`, with the same text; it no longer competes with the masthead. (§36,
  2026-11-28: only inside a section -- a section page shows none.) A tracked
  uppercase label was tried first and rejected: it is the eyebrow device
  Frontend Design names as a template tell, and it shouted in the chrome.
- **Inscriptions balance their lines** (`text-wrap: balance` on `type-page`
  and `type-section`), so a wrapped masthead never leaves one word alone.
- **A rank's evidence is a sentence** ("45 sessions · 13 active weeks"), so on
  the dashboard it takes Body small with tabular figures rather than Space
  Mono (§23.3).
- The page masthead (`HeroSection`) and the live workout's masthead stay the
  only inscription at page rank.

### 26.3 One gutter (refines §6 and §10)

The shell's `<main>` padded its content 12px on a phone while the topbar
padded its controls 16px, so every page's left edge sat 4px inside the
chrome's. §6 already names 16.

- **`<main>` carries `--shell-gutter`**: 16px below `sm`, 24px from it. The
  content's edge now continues the topbar's and the bottom bar's.
- **Pinned rows use two utilities instead of hand-cancelled margins**:
  `.shell-pin` (sticky, its top cancelling the gutter) and `.shell-bleed`
  (side margins cancelled, the gutter restored as padding), so a row pinned at
  the top of `<main>` meets the topbar with no strip of scrolled content above
  or beside it, whatever the gutter is. They replace the literal
  `-top-3 sm:-top-6 -mx-3 sm:-mx-6` pairs, which had to change in step with the
  shell by hand.
- **`.ledger-page` inside the shell drops its own side padding below `md`.** It
  was added to the shell's, which gave the workout screen, a routine page and
  a history detail a 28px phone gutter where every other page had 12. From
  `md` it keeps its §10 padding.
- **The workout masthead pins flush**: it is sticky with `.shell-pin` and
  `.shell-bleed`, so sets scrolled beneath it no longer show in a band above
  and beside it.

### 26.4 Mastheads that reach the work sooner

A phone's first screen is the measure (§23.4). Nothing is removed below; each
change is spacing, framing or wrapping.

- **The masthead group.** On the dashboard, the greeting and the rank sit
  closer to the inscription than the regions below do (12px below `sm`,
  instead of the 24px and 32px region gaps), so the three read as one masthead
  and Today's Workouts rises. Regions keep §6's 32px.
- **The live workout's title wraps to two lines below `lg`** rather than
  clamping to one, as §11.11 already requires of an inscription; the day name
  keeps its own line. Its stats row and controls are unchanged.
- **The builder is unboxed below `sm`.** The step body was a bordered,
  24px-padded panel inside the page's own gutter, so a set row had 48px less
  than the screen. Below `sm` the panel loses its box and padding and keeps
  its heading rule; from `sm` it is the §11.5 `panel` it was. Every heading,
  the stepper and the step's own title stay.

### 26.5 Editable reads as editable (enforces §11.7 and §11.12)

§11.7 says the set row's Reps, Weight and RPE are **bounded fields**; the
implementation drew them borderless on the row's well, so a typed "60" and
the "Target: 60 kg" beneath it differed only by size. The §11.12 test — tell
an editable value from a read-only one without reading the label — failed on
the screen where it matters most.

- **Each set field is a bounded cell:** `--surface` fill and a 1px
  `--rule-faint` edge on the row's `--surface-sunk` well (`--rule` under higher
  contrast, as before). The value is Space Mono in `--foreground`; the target
  under it stays Body small `--ink-3`. Field sizes, the 16px rule, gym mode's
  56px/20px and every column width are unchanged.
- **On wide screens the set row stops growing.** From `md` the fields sit in a
  data cluster capped at `--cluster-max`, as §10.2 requires, instead of three
  numbers floating in 300px columns at 1440. The tick stays at the row's end.

### 26.6 Navigation continuity

- **One marker, everywhere navigation has one.** The sidebar's marker already
  slides (§9.1). The phone's bottom bar now has one 2px `honour-strong` rule
  that slides between groups the same way (200ms `standard`, transform only),
  instead of a top border on each item that blinked. Page tabs (§21) get one
  2px ink underline that slides to the current tab when the route changes.
  Each marker appears in place on first paint; reduced motion makes it jump.
- **The active-session banner is a status band**, not a translucent tinted
  box with its own radius: an opaque `--surface` band ruled below, flush
  under the topbar, with the same words and its one Resume (44px below `md`).
  It is the region's one filled control, as before.
- **The topbar on a phone:** its four controls keep their 44px targets but
  stop spending 64px of gaps around the search field, which clipped its own
  placeholder at 390. The field ends its placeholder with an ellipsis rather
  than a cut letter.

### 26.7 Overlays with long content

- **A dialog whose body scrolls keeps its actions in view.** The completion
  recap ran past a phone's screen, with Continue only after scrolling. Its
  footer is pinned to the dialog's bottom edge (`sticky`, on `--popover`, a
  1px `--rule` above it); the body scrolls under it exactly as before.
- Below `sm` the recap's headline figures are one ruled line each, label
  and value on one baseline, and each comparison reads as two lines (label
  and value, then last time and change) instead of four stacked lines. The
  same content serves the history detail. From `sm` both are unchanged.
- **The workout masthead's captions are sentence case** (Body small
  `--ink-3`), and the day name under the title is Body small `--ink-2`
  rather than tracked capitals: the busiest screen in the app no longer has
  five uppercase micro-labels around its figures.

### 26.8 Rows that wrap well

- **A schedule entry's title owns its line.** The routine and day name are
  one line that may wrap; status, block, deload and move notes follow as a
  second, quieter line; the row's actions sit under the text below `sm`
  instead of squeezing it into a 160px column beside them.

### 26.9 Validation

- Matched before/after captures at 390 and 1440 in both themes for every
  changed route, plus 639/640, 767/768, 1023/1024 and 1279/1280 on the shell.
- No horizontal document overflow at any captured width; no new console
  errors.
- Every changed control keeps its handler, label, order and visibility rule:
  checked by diff (§9 of the coverage record) and in the browser.
- Reduced motion from both sources, higher contrast, larger controls and
  Spanish on the changed screens.

---

## 27. Amendment — Train focus (2026-10-09)

**Status: in force.** Drafted under `UX-24` from the owner-approved
[UI/UX audit](ui-audit-2026-10.md) (§6, §7.2) and the owner's four decisions
of 2026-10-08; approved by the owner on 2026-10-08 and implemented by
`LIVE-22` on 2026-10-09. §27.1 and §27.6 describe primitives `UX-24` shipped,
because they change no documented rule. Where building it refined the draft,
the refinement is written into the rule below and marked *(`LIVE-22`)*.

**Why.** The live workout is the one screen that is not a ledger but a task,
and it applied the ledger the wrong way round: every *set* was a boxed well
with bordered fields while the *exercise*, the unit the member works through,
was a heading over a hairline. The prescription was restated on every row
("Target: 8", "Target: 60 kg", "Optional", "RIR 2"), no set was marked as the
current one, a pre-filled target read exactly like a logged value, overall
progress was stated twice, and the screen's one filled control was Finish,
from the first set. The audit measured the first editable field at about 510px
of an 844px phone screen. None of this needs a new colour, face or radius; it
needs the existing roles composed around the current task.

### 27.1 One status vocabulary (shipped, `UX-24`)

`components/ui/status-mark.tsx`. Every status a list or row states is a glyph
plus a word (§4.3 rule 8), the glyph in the role's mark-grade token and the
word in ink:

| State | Glyph | Glyph token | Row rule (`statusMarkRule`) |
| --- | --- | --- | --- |
| done | check | `success-strong` | `.mark-success` |
| current | dotted circle | `foreground` | none |
| upcoming | circle | `ink-3` | none |
| skipped | dash | `ink-3` | none |
| ended early | triangle | `warning-strong` | `.mark-warning` |
| error | cross | `destructive` | none |

No status is drawn as coloured text alone, as an uppercase word inside a
repeated row (§5.3), or as a filled badge. History's rows are its first
consumer.

### 27.2 The unit of work is the box (supersedes §11.5's list, narrowly)

§11.5 read: "Only three things stay boxed: overlays, the set rows in an active
session, and a screen's single primary call to action." It now reads:
**overlays, the current exercise in an active session, and a screen's single
primary call to action.** The current exercise is a `panel` (`--surface`, 1px
`--rule`, 2px radius) with a 3px `.mark` in `--primary` (ink) on its left edge.
Its sets are ruled rows inside it. A box never sits inside another box.

*(`LIVE-22`)* Inside a superset or circuit (§27.4) the group's own left rule
carries the mark, so the current member's panel has no 3px mark of its own,
and below `sm` it gives up its side border and padding too: at 320 with
larger controls the set fields needed that width, and the group's rule
already says where the member's region begins.

### 27.3 The set row (supersedes §11.7's first and third bullets)

- **Only the current set is a well.** The current set — the first required
  open set in session order (`nextSetAfter`, `session-rounds.ts`) — is a
  `--surface-sunk` well with the §26.5 bounded fields and the tick at its
  larger size. "Last time" shows only on it.
- **A done set reads as data** (§11.12's read-only treatment): its values in
  Space Mono on the panel, the ticked box as its glyph, `.mark-success`;
  focusing a field gives it the bounded cell back, so it is edited in place.
- **An upcoming set is a quiet ruled row**: its suggested values in `--ink-3`,
  no field boxes until it is focused or becomes current. *(`LIVE-22`)* An empty
  field on it shows a dash, not "Reps" or "RPE": the column header already
  names it, and the word clipped a narrow field.
- *(`LIVE-22`)* **Below `sm` a row shows only its number** under the "Set"
  column header; the whole "Set 2" stays for screen readers and returns from
  `sm`. The column header is hidden from assistive technology, because every
  field's accessible name already says set, exercise and field ("Set 2 of
  Front Squat: reps").
- *(`LIVE-22`)* **The fills** ("Same as set N", "Use last time") show on the
  current row only; on every other row they and Remove are in its "Set N"
  menu, as gym mode already had them.
- **A pre-filled target is a suggestion** (owner, 2026-10-08): it renders in
  the placeholder tone until the member edits the field or ticks the set, and
  ticking an untouched suggestion logs it, so one-tap logging stays.
- **The prescription is said once.** Each exercise states it on one line under
  its name ("3 × 6–8 · 57.5 kg · RIR 2 · rest 2:00") and its rows sit under one
  column header (Body small `--ink-3`, sentence case). A row carries a caption
  only where it differs from the line (a warm-up, a drop set, an extra set).
- **Inputs are never disabled while saving.** The §11.7 save ring stays; a
  disabled field drops focus and closes a phone's keyboard mid-entry.
- After a tick, focus moves to the next current set's first field and it
  scrolls into view (instantly under reduced motion, §9.3). Reps, weight and
  RPE carry `enterKeyHint`, and Enter on the last field ticks the set.
  *(`LIVE-22`)* Focus moves only after a keyboard tick (Enter, or Space on the
  box): after a tap it would open a phone's keypad the member did not ask
  for, so a tapped tick leaves focus where it was and the next set is still
  marked current. The set fields have no spin buttons; a desktop browser
  reserves their width even unhovered.

The set-completion signature (§9.1) is unchanged.

### 27.4 Exercises outside the current one

- **Done:** its header folded — the `StatusMark` done glyph with "Complete",
  the name, the count and the prescription line — opened by a tap.
  `LIVE-21`'s auto-fold folds it; this is how a folded exercise looks.
  *(`LIVE-22`)* An exercise already done when the page loads starts folded.
- **Upcoming:** its name and prescription line, its sets folded until it
  becomes current or is opened. An exercise begun but not finished stays
  open, so a set left behind is in sight. A member's own fold or open always
  wins over these defaults.
- **Supersets and circuits** share one container: the group label in its
  header ("Superset A · Round 2 of 3"), one continuous 3px rule along its
  left edge — `--primary` while it holds the current set, `--rule`
  otherwise — and each member's letter and number ("A1", "A2").
  *(`LIVE-22`)* The position sits above the member's name, where the round
  line was, rather than as a leading column of its rows: the rows' first
  column is already the set number. No connector lines, no new colour.

### 27.5 Progress and Finish (restates §11.8)

- **Overall progress is stated once:** "4 of 12 sets" with a 2px ink bar (the
  Radix `Progress` primitive, so it keeps its `progressbar` role) in the
  masthead. The separate percentage goes.
- **Finish** (owner, 2026-10-08) sits at the end of the exercise list on a
  phone and inline in the masthead from `md`. It is outline while required sets
  remain, and becomes the screen's one filled control once they are done.
  *(`LIVE-22`)* The "Complete all sets" notice is gone rather than deferred:
  the confirmation dialog already states what remains, so a second statement
  of it said nothing new. Discard follows Finish as the destructive outline
  (§4.3 rule 5).
- The live title wraps (§11.11) and never clamps. *(`LIVE-22`)* Below `lg` the
  figures are one line under the title (Elapsed, Sets, Started) rather than
  three captioned columns, so the pinned masthead takes less of a phone's
  screen, and at `md` the 512px column keeps room for the title beside
  Finish; the elapsed time ticks every second in its `.duration-slot`.
- *(`LIVE-22`)* The glossary line (§23.5) moves below the exercise list,
  before the workout note, rather than behind a masthead control: a
  disclosure in the pinned masthead would have cost a control on every
  screen of the workout for a line read once. Its one source of definitions
  is unchanged.
- *(`LIVE-22`)* The rest bar is pinned to the bottom of `<main>`, not of the
  viewport. Fixed, it spanned the window and centred on it, so from `md` its
  countdown sat under the sidebar; in the page's flow it takes the content
  column whatever the sidebar's width, and the end of the list is never
  under it.

### 27.6 One way a section fails (shipped, `UX-24`)

`components/layout/inline-error.tsx`: a failed read inside a page is a
`.mark-warning` row on `--surface-sunk` with the triangle, a title and the
`useApiErrorMessage` reason in ink, and an outline Try again. A failed read is
a risk to the member's task, not a destruction, so it is never crimson text
(§4.3 rules 4 and 5). A whole route that fails keeps `RouteError`.

### 27.7 Unchanged

The palettes and every contrast figure, the faces and scale, radii, tonal
elevation and the one shadow, the motion tokens and signatures, gym mode's
sizes (§22.4) and the phone's grouped actions (§23.7), the 44px floor (§22.3),
16px inputs below `md`, the rest bar, LP rows, extra sets, set kinds, swaps,
notes and the plate calculator. `--primary` gains one use, the current mark;
it is the action colour, not an accent, so §4.3's accent rules are unaffected,
and `--honour` stays capped and reserved.

### 27.8 Verification (for `LIVE-22`)

The targets: at 390×844 on a fresh three-exercise session, the first editable
field within 300px of the top; overall progress stated once; one filled
control, and not Finish until the required sets are done; the current set
identifiable in a one-second glance; at most two captions per set row;
nothing clipped in Spanish at 320; after a tick, focus on the next set's
first field without the keyboard closing (iOS Safari and Android Chrome).
Both themes, reduced motion, higher contrast and larger controls; the scoped
sweep in English and Spanish.

**Record (2026-10-09, `LIVE-22`).** Measured against the local stack on the
John Doe test account, in headless Chromium:

- **First editable field: about 440px at 390×844, against a target of 300 —
  not met.** It was about 510. The 64px topbar, the pinned masthead (a
  wrapped title, the one figures line and the bar) and the current
  exercise's header, prescription line and column header sit above it; what
  remains is structure §27 keeps, not noise, so the target was optimistic
  rather than the layout wrong. Recorded rather than forced.
- Overall progress once ("1 of 9 sets" with the bar); Finish outline
  while required sets remained; the current set the only
  well; at most two captions per row (the RIR under the number, "Last time").
- Spanish at 320, standard and larger controls, inside a superset (the
  narrowest a row gets): no clipped field, a typed "102.5" fitting its field,
  no horizontal overflow.
- Keyboard: Enter moved reps → weight → RPE and ticked; focus landed on the
  next set's reps field, in a single exercise and across a superset's
  members; an untouched suggestion logged as its weight.
- Two defects older than `LIVE-22` surfaced in its frames and were fixed
  with it: under reduced motion the completion mark (`.mark-fill`) was drawn
  on every exercise, so an untouched one read as done; and the fixed rest bar
  hid its countdown under the sidebar from `md` (§27.5).
- **Not verified:** the keyboard staying open on a real phone (iOS Safari and
  Android Chrome) and a screen reader pass; both need a device.

### 27.9 Match sets and changing the day (2026-11-23, `LIVE-26`, `LIVE-25`)

Authorised with the two items. Nothing here adds a token, a radius, a colour
role or a motion; it places existing parts.

- **A match set is a set row.** Its kind reads under its number like any
  kind ("Match"); its reps caption is its target, "Match 18", from the
  target set's logged reps, or "Matches set 2" until that set has reps. It
  has no weight caption: its load is the target set's, offered as the
  field's suggestion (§27.3). No RIR.
- **Mini-sets sit under the row, inside its rule**, once the set is ticked
  short of its target or holds any: one line -- "Pause a few breaths…" while
  it is current, "3 short of 18…" once the member has moved on, or a success
  check and "Matched" -- with "16 of 18" in `type-data` at its end; then the
  mini-set fields, each a bounded field (§26.5) after a quiet "+", the last
  one with a remove glyph, and a ghost "Mini-set" fill-style control while
  the reps fall short. **No countdown between mini-sets**: a few breaths is
  not a timer, and the exercise's own rest still runs after each tick.
- **Moving an exercise** is a "Move up" / "Move down" pair: inside the
  phone's and gym mode's one exercise menu (§23.7), and from `md` behind one
  glyph control in the exercise header rather than two more glyphs. A move
  that would split a superset or circuit asks first in an alert dialog.
- **"Add an exercise to this day"** is one outline control after the
  exercise list -- never filled: Finish keeps the region's one filled
  control (§28.1) -- opening a dialog with the builder's picker, sets, reps
  and load, and rest and progression under More options (UX-20).
- **Removing a set** (`LIVE-27`) is a destructive "Remove set" item in the set's own menu (§27.3), under the kinds, on a set not yet done; an alert dialog names the plan that changes, with a solid destructive confirm.
- **Removing an exercise** (`LIVE-28`) is a destructive "Remove exercise" item, last and after a separator, in the exercise's **More for <exercise>** menu. The standard header's move control became that More menu (the `MoreHorizontal` glyph, holding Move up, Move down and the removal), so the header keeps one control for every change to the day; gym mode and phones already had the More menu. It is absent on the day's only exercise, which can only be swapped. The alert dialog says how many sets go and the plan that loses it, then only what applies: the done sets that stop counting, the 8-week block that ends with it, the superset or circuit it leaves. The toast names the plan, as a move does.
- **Moving with groups** (`LIVE-29`): a superset or circuit is one place for Move. An exercise on its own moving up or down jumps the whole group; a member's Move up and Move down change places inside its group and are absent at the group's ends; the group's header carries its own **More for <group>** menu (the same `MoreHorizontal` control as an exercise's, aligned with theirs) holding Move up and Move down for the group as one. No move splits a group, so the split confirmation is gone; a member's More menu has **Take out of the superset/circuit** (`Unlink` glyph, before the removal), which puts it on its own right after the group. Toasts: "<group> moved", "<exercise> left the superset", each naming the plan.
- **The builder** shows a match set's reps and load cells as text ("Matches
  set 2", "Set 2's load") and offers Match in the kind select only where one
  may stand.

## 28. Amendment — Core workflows (2026-10-10)

**Status: in force.** From the owner-approved [UI/UX audit](ui-audit-2026-10.md)
§11 Phase C and the owner's decisions of 2026-10-08 (mastheads name the page)
and 2026-10-09 (an archived routine is a status, not a toggle; the Recent
filter goes). Implemented by `UX-25`. Nothing here adds a colour, face, radius
or shadow; it applies rules v1.0 already had to the screens that broke them.

### 28.1 One filled control per region, and it is the task

§4.3 rule 1 restated where pages broke it. A control repeated on every row is
outline or ghost, never filled; the region's one filled control is the thing
the member came to do now:

- **Routines:** Create Routine. A card's Start and Resume are outline; the
  routine's name opens it.
- **A routine's page:** the Start of the day due today -- a rotation's next
  day -- or Resume on the live session's day.
- **Schedule:** today's first action -- the live session's Resume, else the
  first workout planned today, else a rotation's next day when today offers
  nothing. Every other Start stays outline (this narrows `SCHED-03`'s "every
  Start is outline").
- **Workouts:** Train another day. Routines, History and Dashboard are places
  to go, so they are a ruled list of links, not buttons.

### 28.2 A toggle is not a command

`components/ui/toggle-row.tsx`. Every in-page choice -- a view (Schedule's
week or month), a range (Progress, Body), a breakdown, a status (the report
queue), a filter (Routines, the exercise catalog) -- is a `ToggleRow` of
`ToggleOption`s: §21.3's tab look, Button type in `--ink-2` on a rule, the
chosen option `--foreground` over a 2px ink underline, never a fill. They used
the secondary button fill, so a choice read as an action. One-of-several and
independent filters look the same and both say their state with
`aria-pressed`; an independent filter may add a check glyph. Form controls
that pick values (weekday pickers, chips in Settings) are inputs, not
toggles, and are untouched.

### 28.3 The builder: one heading, one box per exercise

- The masthead names the page ("New routine", "Edit routine") with the
  slogan as its subtitle (§28.4). The stepper names the step; the step body
  keeps the step's name only as a screen-reader heading. It used to carry a
  second heading and the step name twice more.
- **The exercise is the box** (the §27.2 rule applied to the builder): the
  step body and a day are ruled regions, and a set is a ruled row inside its
  exercise at every width. They were a panel holding a day panel holding
  exercise panels, with each set a fourth box below `lg`.
- The review step's days and exercises are ruled the same way, and the
  wizard's stock shadcn colours take the system's tokens.

### 28.4 Mastheads name the page

(Owner, 2026-10-08.) A masthead's inscription is the page's name as the
navigation says it; a slogan moves to the subtitle. Below `sm` the running
head is hidden, so the inscription is the page's only name. Dashboard was
"Forge Your Path", History "Training Archive", Progress "Training Progress".

### 28.5 Navigation and status

- The sidebar's current row has no fill (§11.10): the marker and the ink say
  it. The phone's bottom bar draws a destination with the sidebar's glyph for
  it, so one place has one icon.
- **An archived routine is a status** (owner, 2026-10-09): the card's
  disabled Completed toggle is gone, and the schedule note says "Archived"
  with an ink glyph -- never the success colour, which means completed as
  planned. The filter and the routine page's action say Archived and
  Restore.
- A failed sign-in is `AuthNotice`'s warning with the reason in the member's
  language, never the provider's English in crimson (§4.3 rules 4 and 5).

### 28.6 One way to say empty, failed and loading (`UX-26`)

- **Failed:** `InlineError` (§27.6) with Try again, everywhere a section's
  read fails -- never a boxed panel, a crimson line or the error's own
  English. Where several sections come from one read, the page says it once
  in their place (Achievements), rather than leaving the rest blank.
- **Empty:** `EmptyModule` on the ruled ground, never a centred dashed box;
  a one-line absence ("No weighted best yet") is a plain line.
- **Loading:** `LoadingRows` (`components/layout/loading-rows.tsx`) for a
  list -- the ruled rows it will become, announced once -- and an anatomy
  skeleton for anything else; either way a loading block is `role="status"`,
  `aria-busy="true"` and labelled, so it is announced and the sweep waits for
  it. A status that reports something (§28.7) is never busy and never
  labelled.
- **History rows are links** with one summary line: the routine and day with
  the status mark, then when (to the minute), how long, how much and how many
  sets.

### 28.7 Settings saves a choice when it is made (owner, 2026-10-11)

Every Settings control that is one choice -- a select or a switch -- saves
when it changes, and `SaveStatus` (`components/layout/save-status.tsx`)
says "Saving…" then "Saved" in one quiet status line; a failed save puts the
stored value back and raises its toast. The multi-field editors -- the
profile form, goals, training locations, identity and featured
accomplishments -- are forms and keep their one Save. Activity sharing's
defaults keep theirs too, because a default reaches past entries and the
card says so before it is saved.

### 28.8 The connection, and a change waiting for it (`TRUST-03`, 2026-10-14)

Nothing is stored durably while offline (that is `OFFLINE-01`): a change made
without a connection is a write TanStack Query pauses in the page's memory, so
everything that speaks about it says it saves on reconnect only while the page
stays open. `onlineManager` is the one source of the connection state, seeded
from `navigator.onLine`, so what the screen says and what the app does never
disagree.

- **The shell's connection line** (`features/shell/connection-status.tsx`) is a
  §26.6 status band under the topbar, above the active-session band: a glyph
  plus a sentence, `role="status"`. Offline (`WifiOff`, `warning-strong`) it
  says so, and how many changes wait; back online after something waited it
  says they are being saved (`CloudUpload`, `ink-2`), then that they were
  (`Check`, `success-strong`) for four seconds, or how many did not
  (`TriangleAlert`, `warning-strong`) with a Dismiss link until the next
  drop. Online with nothing to report it is absent: a band that is always
  there is chatter. (ui-pass lote 11: the failed line was `X` in
  `destructive`; a change that did not save is a warning, as its toast is,
  and crimson stays for destroying data, §4.3 rule 5.)
- **Leaving with a change waiting asks first** (`beforeunload`), because
  closing the page drops it.
- **A set waiting for the connection says so**: the §11.7 save ring stays
  `warning-strong`, and a `WifiOff` line under the row says it saves when the
  member is back online. "Saving…" is never shown for a write that is not
  being sent.
- **A set that failed to save offers Try again**, a link-style button beside
  "This set didn't save." and its `TriangleAlert` in `warning-strong` (the
  §11.7 ring stays `warning-strong`), which sends the row as it stands, under
  the same rule as any other save.
- **A Settings choice made offline** reads "Waiting for connection" with the
  `WifiOff` glyph in its `SaveStatus` line instead of "Saving…".

## 29. Amendment — Locked capabilities (2026-10-21, `BILL-02`)

**Status: in force.** The owner's decisions of 2026-10-21 at `BILL-02`'s
claim: a capability the account's plan does not include is a **ruled module**
where its content would be, and the comparison is its own page, `/plans`. It
follows the monetization product rule: a locked capability states what it is
and that it is in Pro, without blurred previews, invented data or urgency.
Nothing here adds a colour, face, radius or shadow.

### 29.1 The locked module

`components/layout/locked-module.tsx` (`LockedModule`). It sits where the
section's content would be, on the module's ruled ground like `EmptyModule`
(§28.6), and the section keeps its own heading:

- the capability's name in `type-panel`, beside a `Lock` glyph in `ink-2`
  (16px, `aria-hidden`);
- one sentence of what it does, `type-body-sm` in `ink-3`;
- "Available in Pro" in `type-label`, `ink-2`;
- an outline `sm` **Compare plans** link to `/plans`.

**Ink only.** Never honour, warning, success or a filled control -- a locked
module is never a region's primary (§4.3 rule 1). **Never** a blurred or
faded preview of the content, sample or invented numbers, a countdown, a
discount, "Upgrade now", "Unlock" or any other urgency. A read the plan does
not include is not made at all: the module replaces it, so no refusal is
ever shown as an error.

### 29.2 A locked option in a choice

An option of a `ToggleRow` (§28.2) past the plan -- a strength range, a
window of weeks -- keeps its label with a 14px `Lock` glyph before it and an
accessible name ending ", available in Pro" (`LockedOptionLabel`). Choosing
it is allowed and shows the locked module in the content's place; nothing is
stored. A default never opens on a locked option: a window that would default
past the plan opens at the plan's limit instead.

### 29.3 A limit reached

Where a plan's count is reached (routine versions, goals, training
locations), the control that would add one more is disabled and one line says
so: `PlanLimitNote`, the `Lock` glyph, the rule in `type-body-sm` `ink-3`
("Free keeps 3 goals. Goals past that are paused, never deleted.") and a text
link **Compare plans**. What exists past the limit is kept and shown:
a goal past it reads "Paused: Free evaluates your first 3 goals." in `ink-3`,
with no progress bar and no colour. A capability that runs on after a
downgrade -- a running 8-week block, existing training blocks and deloads,
stored body measurements -- shows as it is, read-only, with the same note in
place of the control that would change it.

### 29.4 Plans

`/plans` (a protected route; the masthead names the page, §28.4): the
account's plan as one `type-panel` line ("You're on Free.", "You're on Pro,
with no end date."), then -- for an account that can buy Pro -- what Pro adds
and the checkout (§30.2), the questions a buyer asks, the comparison and what
is always free. The downgrade rule is the answer to "What happens if I leave
Pro?".

- **The comparison is a table** with a caption, a row header per capability
  in the order of the Pro split and Free and Pro columns; below `sm` each row
  stacks, its two values labelled. Rows are ruled (`divide-rule-faint`), never
  boxed, and nothing in them is coloured: Pro is not "better", it is more.
- The purchase control arrived with `BILL-03` (`PlanCheckout`); its test-mode
  line shows only while payments run in Mercado Pago's sandbox.
- Settings › Account carries **Your plan** first: the plan in words and an
  outline Compare plans.

## 30. Amendment — Offering Pro (2026-11-19, `BILL-05`)

**Status: in force.** The owner's decisions of 2026-11-19 at `BILL-05`'s
claim: Pro is offered by **a card on the dashboard**, never a navigation
entry, and the locked states of §29 do not change; the card, once put away,
**comes back after 30 days**, remembered **on the device**; `/plans` puts **the
offer above and the comparison below**. It follows §29's rule: what Pro does,
stated plainly, with no countdown, discount, urgency or invented data. Nothing
here adds a colour, face, radius or shadow.

### 30.1 The dashboard card

`features/billing/pro-offer.tsx` (`ProOffer`), shown only to an account whose
checkout offers a purchase (`buy` or `resume`), so never on Pro from any
source and never where Pro cannot be bought. It sits **under Today's Workouts
and Getting Started, never above them**, and outside the member's section
order (`DASH-05`), so it cannot be moved over the day's training.

- A ruled section like Getting Started: `rule-heading`, the title **Sunnsteel
  Pro** in `type-section` beside a 16px `Crown` glyph in `ink-3`
  (`aria-hidden`), and a ghost `sm` **Not now** on the heading's row.
- One `type-body` line of what Pro is for, then three outcomes as a
  `list-disc` in `type-body-sm` `ink-2` -- outcomes, never feature names.
- The price in `type-body-sm` `ink-3`, with the trial's length when the
  account still has one, and "Cancel any time."
- An **outline** `sm` **See Pro** link to `/plans`. The dashboard's one
  filled control stays Today's Workouts (§28.1).

**Not now** stores the moment on this device (`ss-pro-offer-put-away-at`);
the card stays away for `PRO_OFFER_AWAY_DAYS` (30) and returns after. Storage
that throws puts it away for the tab only. The card renders nothing until
the device has been read, so no static render shows a card the device then
removes.

### 30.2 Plans

For an account that can buy Pro, `/plans` reads top to bottom as a decision:

1. the plan line (§29.4);
2. **What Pro adds**: `type-section`, one lead line, and the same four
   outcomes as a ruled list (`divide-rule-faint`, `border-y`), each a
   `type-panel` title over a `type-body-sm` `ink-3` description;
3. `PlanCheckout`: the price, the trial, the consent line and **Subscribe with
   Mercado Pago**, the page's one filled control;
4. **Questions**: an `Accordion` (`type="multiple"`, ruled rows) answering
   cancelling, the trial, refunds, how the charge is made and what happens on
   leaving Pro; answers link to Settings › Account, `/baja`,
   `/arrepentimiento` and `/reembolsos` in text links, and every number
   (trial days, the ten days, the price) comes from contracts;
5. the comparison table and what is always free (§29.4).

An account on Pro sees no offer: the plan line, the questions, the table.

## 31. Amendment — Training review (2026-11-20, `INTEL-04`)

**Status: in force.** The owner's decisions at `INTEL-04`'s claim: the
questions are fixed, never free text, and every number a review shows is one
the server computed. A review describes the member's own logs; it never names
a cause, a condition of the body or advice, and the screen says so. Nothing
here adds a colour, face, radius or shadow.

### 31.1 Placement

Progress › Workouts, after session comparison, as its own ruled section
(icon, `type-section` title, one `type-body-sm` `ink-3` line). Free sees
§29's `LockedModule` in its place and no read is made.

### 31.2 Choosing

- **The question** is a `ToggleRow` of the three questions (§28.2), the full
  question below it in `type-body`.
- **The workouts** are a second `ToggleRow` of independent options
  (`aria-pressed`), the member's latest completed workouts as date and day,
  newest first, up to twelve. Above it, ghost `sm` **Last 4 / 8 / 12** buttons
  pick the latest at once (only as many as there are), and **Clear** empties
  the pick; they are commands, so they are buttons, not options. **Never checkboxes**: a ticked box means done as planned
  (§4.3 rule 2). An option wraps rather than truncating, and past the most a
  review reads the unchosen ones are disabled. A hint under it states the
  range and how many are chosen.
- What is sent and to whom, and how many reviews are left this month, are
  `type-body-sm` `ink-3` lines, as for routine drafts.
- **Review** is an outline `sm` button; while it runs, a `role="status"`
  line says it can take up to a minute. There is no streaming and no typing
  effect: the review appears whole, once the server has checked it.

### 31.3 The answer

- `type-panel` "What your logs show" over the question in `type-body-sm`
  `ink-3`.
- The findings are a ruled ordered list in `type-body`. **Every value is a
  fact** rendered in `type-data` with a dotted underline, a link to the
  workout it came from whose title names that workout's date; this is the one
  inline-link style in prose, and it means "cited". An exercise's name is
  plain text.
- **Workouts read**: a `type-label` over a ruled list of links to each
  workout.
- A `type-body-sm` `ink-3` line that a review describes the logs, explains
  no why and is not medical advice, then a ghost **Discard review**. The
  review is kept in the tab for a reload, never on the account.

## 32. Amendment — The body map (2026-11-20, `PROG-15`)

**Status: in force.** The owner's decisions of 2026-11-20 at `PROG-15`'s
claim: a front-and-back figure shaded by how much each muscle was trained,
on Progress for a week and on a routine for its plan; **fixed bands of
weekly sets**, never a share of the busiest muscle; a **ramp of its own** --
verdigris, chosen after a first ink ramp read too faint (§32.1) -- which the
`PROG-03` matrix adopts too; and an **original figure**, approved by the
owner from previews in both themes (the reference app's pose and seams, its
drawing not copied). It adds one token family and no face, radius or shadow.

### 32.1 Intensity is a quantity, so it has its own ramp

No colour role meant "how much": `honour` means better than planned (§4.3
rule 3) and the matrix's honour ramp borrowed it. Six tokens, `--intensity-0`
to `--intensity-5`, hold a **verdigris** ramp -- the patina of bronze, hue
185 in `oklch`, which no role uses (success is 152, the rank pigments start
at 203). In daylight the bands get darker and fuller (L 0.80 to 0.36); in
Night lighter and fuller (L 0.42 to 0.84). `--intensity-0` is the untrained
figure, a neutral a step off the panel (L 0.88 / 0.30).

**Why verdigris (the owner, 2026-11-20).** The first ramp was ink over the
rule; the owner found its greys too close to tell apart. Three were drawn on
the same week in both themes: a higher-contrast ink ramp (still grey, the
middle bands read by lightness alone), verdigris, and a forge ramp from dull
red to white-hot (the most legible, but it borrows the warm hues of honour,
warning and destructive, and turns its order around between themes). The
owner chose verdigris: colour that separates the bands, with no role's
meaning borrowed. Higher contrast keeps the same ramp: the numbers beside the
figure carry the reading (§32.4).

Use the tokens only for a quantity of training: `fill-intensity-*` on the
figure, `bg-intensity-*` on a swatch.

### 32.2 Bands, printed

A muscle's level is its weekly completed-set equivalents (primary 1.0,
secondary 0.5) against fixed edges -- none, under 5, 5 to 10, 10 to 15, 15
to 20, 20 or more (`BODY_MAP_BAND_EDGES` in `lib/utils/body-map.ts`) -- the
same for a week, another week and a routine's plan, so they can be read side
by side. The legend states the bands wherever the ramp appears; the matrix's
"Less … More" scale is replaced by it.

### 32.3 The figure

Generated by `scripts/generate-body-map.mjs` (`npm run body-map:generate`)
from a right-half drawing in `scripts/body-map/`, mirrored, the arms turned
out about the shoulder: path data only, no colour, in
`features/body-map/generated/`, and a test holds it to every muscle group and
to path data. The classical canon of eight heads. Plates fill in their band;
the outline, hands, feet and joints stay `--intensity-0`; seams and
anatomical lines are 1.25px non-scaling strokes in `--surface`, the panel's
ground. The figure sits in a ruled `bg-surface` panel with its legend.

### 32.4 The numbers are the reading

Colour never carries the reading alone (§4.3): beside the figure, a ruled
list names every trained muscle with a swatch and its sets, and a line names
the muscles with none. The list is what a keyboard and a screen reader read;
the figure is one `role="img"` with a summary label. Pointing at a muscle in
either outlines it in the other (a 2px `--foreground` stroke, the row on
`surface-sunk`); a tap on a muscle does the same. Nothing animates.

### 32.5 Where it appears

- **Progress › Load, Muscle distribution**: one week of the loaded window,
  the current one first, with previous and next as ghost icon buttons and
  "This week so far" under the dates; Free reaches back as far as its window
  (§29).
- **A routine's page**: "Muscles it trains", a section open by default, from
  the plan in force today (a block's or a deload's days).
- **The builder's review step**: the weekly (or per-rotation) sets block
  shows the map in place of its plain list.

The panel lays out by its own width (`@container`): from 36rem the list sits
beside the figure, narrower it stacks under it.

## 33. Amendment — The public site (2026-11-21, `SITE-01`)

**Status: in force for the public site only, approved by the owner on
2026-11-21 with `SITE-01`'s comps.** It applies inside the `(site)` route
group and nowhere else; every rule above still stands for the app. It was
drafted from the section specification in
[site-01-landing-plan.md](site-01-landing-plan.md) §12, whose "Needs from
§33" lines it collects, and its text is revised from the built page (phase
5). Its motion parts are mirrored in [ui-motion-spec.md](ui-motion-spec.md)
§9.

### 33.0 Why

The app is a ledger people *operate*; the public site is a page that has to
*persuade* someone who has never opened the app. The owner decided on
2026-11-20 that it should be far more animated than the app -- in the way
Boostcamp's signed-out home is -- with a background video of people training,
the app's own screens animated in phone frames, and motion declared section
by section, richest on desktop. Those decisions contradict §9.2 and parts of
the motion spec on purpose, so they are made here, once, for the site alone,
rather than as local exceptions.

### 33.1 Scope

- **Only the `(site)` route group**: `/` for a signed-out visitor,
  `/features` and its six pages, the three `/use-cases` pages and `/pricing`.
- **Nothing here is precedent for the app.** A pattern this section allows
  (a page entrance, a scroll stage, a video) stays forbidden on every other
  route; reviewing an app change against this section is an error.
- **Unchanged on the site:** every colour role (§4.3), the type faces and
  loaded weights (§5.1), the radius roles, the single shadow for overlays,
  the 0ms press and focus, 16px inputs below `md`, both reduced-motion
  sources and higher contrast.

### 33.2 The Night region

Regions laid over imagery or video -- the hero, the proof band under it, the
closing band, the page headers -- render with the **Night tokens in both
themes** (a `.dark` scope, `data-region="night"`), because the image beneath
is dark either way. The top bar uses that scope while it lies over such a
region and the page's own theme once it leaves it (§33.6). Everywhere else
the page follows the visitor's theme.

### 33.3 Type

Three ranks are added, for the site only; every face and weight is already
loaded (§5.1):

| Rank | Face / weight | Size | Line | Tracking | Case | Use |
| --- | --- | --- | --- | --- | --- | --- |
| `type-site-display` | Archivo 800 (the brand word Cinzel 600, §35) | `clamp(30px, 8vw, 70px)` (70px is the approved comp's, measured 2026-11-21) | 1.02 | -0.025em | Sentence | The landing's `h1` |
| `type-site-heading` | Archivo 800 | `clamp(28px, 4.6vw, 64px)` | 1.05 | -0.02em | Sentence | Section `h2`s and the other pages' `h1` |
| `type-site-lead` | Source Sans 3 400 | 18px, 20px from `md` | 1.5 | 0 | Sentence | Sublines, at most 52 characters a line |
| `type-site-numeral` | Bebas Neue 400 | `clamp(40px, 2.9vw, 64px)` (44px at 1536, the comp's) | 0.95 | 0.02em | — | The proof band's figures |

Display headings wrap naturally with `text-wrap: balance` and are measured in
Spanish at 320 and 390; a line that does not fit wraps, and type is never
shrunk to make it fit (the app's rule). **The landing's headline** (the
owner, 2026-12-10, ui-pass lote 9) also starts each sentence on its own line
and keeps the brand with the word before it ("Train with a plan. / Leave the
math / to SUNNSTEEL."), at every width; a sentence longer than its line
still wraps within itself. Headings still take at most two ranks a
screen (§5.3): the page's title and its section headings. Labels,
buttons, data and body keep their ranks.

### 33.4 Colour on the site

- **Roles do not change.** `honour` still means better than planned -- on the
  site, only a record shown inside an example -- and is still capped at two
  marks a viewport; a headline's emphasis is the brand's rule drawn under the
  words, never gold.
- **Pro is never coloured** (§29.4, §30): a plan is told apart by its name,
  the `Crown` glyph in `ink-3` and its content, and the Pro tag is §29.2's
  locked option label, a word.
- **Rank pigments stay marks** (§19): crests in their pigment, names in ink,
  an unreached rank in `ink-3`.
- **The image scrim**: one flat layer of the Night ground (`#0f0c08`) at
  0.64 over video and imagery, **baked into the footage** by
  `scripts/generate-site-video.mjs` -- the video, its poster and the build's
  plate are the pixels the page shows, and the files are smaller -- so the
  page lays no scrim of its own. No gradient (§4.3 rule 6 stands). **Text over imagery reaches 4.5:1 against the brightest
  frame of each video cut**, in both themes: measured 2026-11-21 on the
  approved cuts at five frames a second, the 99.5th-percentile pixel under
  the text column, the desktop hero's LED tubes needing 0.63 and the phone
  cut 0.57. A second layer under the desktop text column only, drafted here
  first, was dropped: its flat edge cut visibly across the subject. Under
  higher contrast the scrim rises to 0.75: `--site-scrim-more`, a CSS layer
  of the Night ground at 0.31 over the baked 0.64.

### 33.5 Surfaces

- **Boxed cards are allowed on the site** -- the tools bento, the analysis
  strip, the plan cards, the scenes' panels, the QR card: `--surface` with a
  `--rule` border and the small radius, **no shadow**; elevation stays tone
  (§8). Lists inside them stay ruled.
- **Callout cards** may overlap a phone frame's corner; they are ruled cards,
  never floating or bobbing.
- **The coverflow** (templates) may scale its neighbours to 85% and dim them
  to 60%; under reduced motion every card is full size and opaque.
- **The mega panel** is an overlay: `--popover`, `shadow-overlay`, small
  radius.
- **Plan cards are equal**: same size, border and treatment; no "featured"
  lift, badge or colour.
- **Illustrative copies of controls** (the privacy rows, a template's
  "Use" inside a mock-up) are `aria-hidden` and never focusable or
  clickable, so nothing invites a tap that does nothing.

### 33.6 The top bar

Transparent with Night tokens over a Night region; once that region's lower
edge passes under it, the page's ground fades in (`--motion-base`) and its
bottom rule draws (240ms). It is sticky and never hides on scroll. It is
present at first paint, never animated in.

### 33.7 Imagery and video

- **Where:** the landing's hero and closing band only. Feature, use-case and
  pricing headers use the Night ground -- with an animated mock-up where their
  specification gives one -- never video.
- **People** are real models from licensed stock footage (the owner,
  2026-11-21: Mixkit's free-licence series in a gym with machines), graded
  black and white with grain: never presented as members, their results or
  testimonials, and never shown endorsing the product; no legible logo,
  branded clothing, sign or visible screen in any frame kept.
- **Weight and loading:** the poster is the LCP element; a clip is requested
  only after first paint (the hero) or near its band (the closing band);
  phones get a separate light cut (about 0.6 MB) or, for the closing band, the
  poster alone; under either reduced-motion source or `Save-Data`, posters
  only.
- **Control:** every looping video has a visible pause control (WCAG 2.2.2),
  44px, after the region's actions in the tab order, remembered on the
  device.
- The 2026-10-01 brand material (the bust, stone, steel) may appear as
  still imagery under the same scrim and contrast rule.

### 33.8 Device frames and mock-ups

- **Frames** are original SVG drawn to the brand's line -- never Apple's or
  Google's -- at 320px (desktop), 280px and 260px.
- **Mock-ups are the app's own components** fed synthetic data (a
  presentational part split from its data hook where needed), never imitations
  and never connected to the API; each carries the "Example" mark (label rank,
  `ink-3`).
- **A mock-up plays a script of at most 5 seconds**, once each time it comes
  into view; **one script runs at a time per viewport**, so grouped mock-ups
  play as a sequence; a mock-up is `aria-hidden` and its section's text says
  what it shows; under reduced motion and without JavaScript it shows its
  final state.

### 33.9 Motion on the public site (the third motion amendment)

**Superseded, for the site only:** §9.2's ban on page entrances and on
per-section fade-ups; the motion spec's rule that an entrance runs once per
region per visit, for mock-up scripts, which replay on re-entry; its rule
against JavaScript timers and `requestAnimationFrame`, for counting numbers
and scripts; and §32.4's "nothing animates", for the site's body-map stage.

**The vocabulary**, every value from the section specification:

| Pattern | Duration | Easing | Animates |
| --- | --- | --- | --- |
| Load sequence (headers) | 500–1100ms, 80–120ms apart | standard | transform, opacity |
| Line rise behind a mask | 900ms, lines 90ms apart (60ms on phones) | standard | transform |
| Section reveal | 600–700ms, a 12px rise | standard | transform, opacity |
| Rule draw at display scale | 480ms | standard | `scaleX` |
| Counting a figure | 1200ms | standard | text, formatted by the language each frame |
| Stage swap | 300ms out, 500ms in, 24px | exit / standard | transform, opacity |
| Coverflow move | 500ms | standard | transform, opacity |
| Body-map band change | 400ms | standard | `fill` |
| Drawing a chart line | 400ms a segment | standard | `stroke-dashoffset` |
| Scroll drift and parallax | tied to the scroll | the timeline's | transform |
| Video over its poster | 600ms | standard | opacity |

**The mechanics:** sticky stages advance by step markers crossing the
viewport's centre (an IntersectionObserver), and drifts are CSS scroll-driven
animations (`animation-timeline: view()`); **never a scroll listener**, and a
browser without scroll-driven animations simply scrolls. **A mock-up with text
right above it rises only to where it rests, never past it** (the verbs'
phones from 768; the ranks' phone and the progress map while stacked, below
1024 -- the owner, 2026-11-23 and 2026-11-30): rising 56px past its rest, it
ran into the line above. CSS keyframes and
transitions first; `framer-motion` (already installed) only where CSS cannot
sequence; no new animation library unless this section records why.

**Still forbidden on the site:** scale or any transform on hover (hover is
colour, §9.2), glow, animated gradients, `filter` and `backdrop-filter`,
animating layout (width, height, margin, padding, grid rows), audio, and
anything that loops past 5 seconds without a pause control.

**Reduced motion, either source:** every section arrives in its final state
-- no entrance, no stage behaviour, no count, no drift, no script, no video
-- laid out as its section specifies. **Without JavaScript:** final states,
stacked layouts, posters. Chrome (the top bar, the footer) never performs.

### 33.10 Exceptions to other amendments

- **§24.1 (rank decoration)**: the site's "Your name" profile header in the
  ranks section is the one place outside a member's own header where a rank
  decoration appears; it is marked "Example" and loads each rank's generated
  pieces only as the visitor approaches it.
- **§32 (body map)**: the site's map uses the same tokens, bands and list;
  only its band changes animate (§33.9).

### 33.11 The install helper

A phone arriving from the closing band's QR code (`/?install=1`) sees the
"Do I need to download anything?" answer open at the top, with the
browser's own install dialog behind one button where the browser offers it
(`beforeinstallprompt`), the two Safari steps on iPhone and iPad, and nothing
in an installed app or on a computer. No page installs itself.

### 33.12 Verification

§15's gates, plus for the site: the sweep's site routes at the seven widths
in both themes and both languages; Lighthouse at 95 or more in all four
categories on phone and desktop (the plan's §5 budget); contrast measured on
each video cut's brightest frame; a reduced-motion pass and a no-JavaScript
pass showing final states; and the network log showing that video, rank
decorations and mock-up islands load only when their sections approach.

### 33.13 Colour, density and direct control (2026-11-22)

The owner reviewed the live landing on 2026-11-22 ("looks boring and empty",
"we can afford some extra color", "scrolling ... is so bad since you have to
go through entire animations") and decided:

- **One accent, on the site only: burnished gold** (`--site-accent`, a
  deeper grade on the page's ground, a brighter one on Night;
  `--site-accent-ink` on it). It marks the hero's carved word, the one filled
  action of the hero, the bar and the closing band, the rule under every
  section heading, the selected week and rank, and what is active, done or
  earned inside an example (plates, the strength line, ticks, the record
  row, the rest bar). It supersedes §33.4's "never gold" for a headline's
  emphasis. **Pro is still never coloured** and Pro's "Try Pro" stays ink;
  rank pigments and the body map's bands keep their roles; honour keeps its
  meaning inside an example (the record card).
- **Mock-ups are Night in both themes**: the phones, the tools' panels, the
  analysis panels, the people scenes and the progress map, so they stand out
  of the page's ground instead of melting into it.
- **No scroll-driven stages.** The four verbs are four phones in a row (two
  by two on tablets, a swipe row on phones) whose scripts play one after
  another; the progress weeks and the six ranks are buttons the reader picks,
  playing through once by themselves when in view until one is picked.
- **A verb's slide fits a phone's window** (the owner, 2026-11-23): its word,
  phone and description show together. On phones the screens' empty foot is
  cut (9 / 15.5) and the phone is zoomed to the window's small viewport less
  the bar and the slide's text, between 0.5 and 1, with steps by height where
  `zoom` cannot take the ratio.
- **The verbs' swipe row says it holds four** (the owner, 2026-11-30:
  nothing did). The next slide's edge shows beside the one in view and
  arrives with it, never waiting for its own reveal; under the row, a pager
  of four ruled segments, the one in view thicker and in the accent, each a
  44px button naming its verb that brings its slide in. Phones only, and
  hidden until the page's JavaScript runs.
- **The first screen is the footage and the headline alone**: the hero fills
  the viewport, so the proof band arrives on scroll; it has one action
  (Start free), which the bar repeats, with the same name, once that has
  scrolled away (the owner, 2026-12-10, ui-pass lote 9; below 1024 it takes
  Sign in's place without moving the bar), and the install line left it
  (the closing band and the questions keep "How to install"). The proof
  band's fourth cell is the
  17 muscles of the body map, not the languages.
- **The landing's text is not selectable**, except the questions (the support
  address and the answers are there to be copied).

The owner's second review (2026-11-22/23) added:

- **No "Example" mark anywhere on the landing.** It read as a label stuck on
  the hero. Phones show a clock in its place; every mock-up stays
  `aria-hidden`, and the hero phone's accessible name still says it is an
  example. This supersedes §33.8's mark.
- **The ranks' profile header sits on a phone** over the dashboard's rank
  line (DASH-11's wording: current rank and evidence, the next rank's
  requirements), so an undecorated rank has a frame like the decorated ones.
  Below 1024 the phone stands between the lead and the ladder.
- **Templates:** Advanced, which has no starter template, shows the 8-week
  block (Pro) as bars of `LP_STEPS`, each its share of the reference max on a
  track that is the whole max. "None of these?" is a line under the cards
  for every level, never a card in the carousel.
- **Scripts in a sequence start as the one before ends** (about 100ms
  later), never after a pause; each section's starts are measured from its
  scripts' real lengths.
- **The headline is "Greatness isn't given. It's forged."** / "La grandeza no
  se regala. Se forja.", gold on the last word(s), and the brand line
  everywhere it was used (title, footer, splash, dashboard).

### 33.14 Heat, light and depth (2026-11-23)

The owner, on the reworked page: "we should add some extra life to it to make
it more eye catching ... more colors, depth, animating some of the cards, make
it more cinematic", then "do what you think is best". The page tells the
forging of its headline. **Site only**; the app's rules stand, and each item
below is a deliberate exception to §§8-9 for the landing:

- **The forge.** The headline's gold word arrives hot, in ember
  (`--site-ember`) with a soft glow, and cools to gold, once, in 1.1s from
  250ms after load (the owner, 2026-11-23: start from the orange-red, then
  the final colour; the first version, white-hot then ember over 2.6s, took
  too long); every section heading's rule cools from ember to gold in 0.9s
  as it draws. These are the
  only glows on the site.
- **Pools of light behind the mock-ups**, in the colour of what they show: gold
  behind the verbs' phones (the pool brightens on the phone whose script is
  playing) and the front template, verdigris (`--intensity-3`) behind the body
  map, and the shown rank's pigment behind the ranks' phone, easing from one
  rank to the next. The closing band glows ember from below. Soft radial and
  linear gradients, never on text, never on controls; Pro is still never
  coloured.
- **One soft shadow under every mock-up** (`--site-shadow`: phones, panels,
  cards over phones, the front template) instead of tone alone.
- **A fine film grain on the bands with footage** (the hero and the closing),
  dropped under higher contrast.
- **Mock-ups lean toward a fine pointer**, at most 6 degrees, and rest flat on
  touch.
- **Drift**: the footage sinks and the phones and the body map rise a little
  slower than the page, on the browser's own scroll timeline (`view()`), never
  a scroll listener; where it is unsupported nothing moves.
- **The examples keep running**: a played script plays again every 6-12s while
  it stays in view (`data-loop`), and the proof band's figures count up once.

Reduced motion (either source) removes every movement above; the colour and
the light remain.

### 33.15 Interludes (2026-11-23)

The last part of the "more cinematic" pass (§33.14), approved with the
footage: **an interlude** paces the long middle of the landing. An interlude
is a full-bleed **Night band of footage, letterboxed to 2.4:1**, carrying one
line at display size and nothing to click. It is not a section: it has no
heading and no action, and the page reads the same without it.

- **Chalk**, after the four verbs and before the tools: "Every rep. Written
  down." / "Cada repetición. Registrada.", the second line the site's gold mark.
- **The bar**, a second band after progress and before the ranks (the top
  rank's requirement counted up, the rank's name in its own pigment), was
  **removed by the owner on 2026-11-23**: it repeated the ranks section that
  follows it. Its footage and copy are gone with it.
- **Footage**: licensed stock like the hero's (§7.2 of the plan), graded and
  scrimmed the same way and cut by `scripts/generate-site-video.mjs
  --interludes`. Computers play the clip, requested within a screen of the
  band, with the pause control every looping clip has; a phone gets a 4:5
  poster and no clip, like the closing band.
- **The letterbox**: two near-black bars edged with a gold hairline. As the
  band scrolls into place the bars close in to the 2.4:1 frame and the footage
  pulls back from 1.14 to rest (a named `view-timeline`, transform only); each
  line then rises from its own mask and the gold word forges as it lands
  (§33.14), not at page load. Grain as on the other footage bands.
- **Type**: the display face at `clamp(24px, 7.2vw, 92px)`, centred.

Reduced motion (either source) shows the poster, the bars at rest and the
lines in place.

### 33.16 The hero, measured at four sizes (2026-11-27)

The owner asked for the hero to be reviewed at 390×844, 768×1024, 1024×768
and 1265×713 against four hypotheses, changing only what the evidence
supported, and for an impressive first screen. Measured on the deployed
page in Spanish, with each cut seeked every 0.2s:

- **The subline is in the Night foreground over footage, not `--ink-2`.**
  §33.4's own measure (the 99.5th-percentile pixel under the text, against
  the brightest frame) put the subline at 3.3-3.7:1 on every size, under
  4.5:1 for 70-83% of the loop; the headline held 4.8:1 and more. In the
  foreground its worst frame is 5.4:1 (5.9:1 on the phone cut). A defect
  fix: size and face keep it under the headline, and no layer was added
  over the footage (§33.4's dropped second scrim stays dropped).
- **A tablet standing up shows the hero phone** (768-1023 wide and at least
  1000 tall, 16px further in than on a computer so its record card clears
  the pause control). With the hero filling the viewport (§33.13), the text
  alone left the lower third of 768×1024 as empty footage; the phone fills
  it with the product working and never overlaps the text in either
  language. Below 1000 tall, and on phones, the text stands alone as
  before. This supersedes the plan's "768-1023: the text alone" (§12.2).
- **The hero's load sequence and the phone's script are built** as the plan
  specified them (§12.2), with two changes: the headline rises **word by
  word** (60ms apart, 45ms on phones, from 150% so Cinzel's accents stay
  hidden), because lines are not known before layout and this runs **at
  first paint in CSS** -- behind `site-anim` it would show the final state
  until hydration and then take it away. Both reduced-motion sources are
  read in CSS (the media query and the attribute the pre-paint script sets).
  The carved word rises hot and cools to gold as it lands (§33.14's forge,
  now timed to its word), then its rule draws (480ms); the subline and the
  action follow, the phone rises last, and its script ticks the heavier
  third set, runs the rest bar down and raises the record that set made
  (3.4s; the runtime replays it every 9s in view and on each return). The
  phone's ticks and rest bar take the site's gold, as §33.13 says examples'
  do; its third set is 85 kg, so the 85 kg record follows from it. The
  mask clips only below a word so the forge's glow is not cut.
- **The pause control follows the action in the tab order** and **a pause
  is remembered on the device** for every band's footage (§33.7 asked for
  both; neither held). A remembered pause keeps the poster and downloads
  nothing until played; reduced motion asked for mid-play stops the clip.
- **Kept as it was:** the video's crop at 768×1024 -- the subject's face
  sits beside the headline's last letters, not behind them, the headline
  holds 4.8:1 there, and every portrait crop of the 16:9 cut either moves
  the subject behind the text or off the frame (a tablet cut would need new
  encodes from the masters); no extra scrim (§33.4). The phone at 1024×768
  standing on the hero's edge is the composition of every computer size
  (§12.2), not a cut-off. Phones get no product detail in the hero: the
  owner made their first screen the footage, the headline, one action and
  the figures (§33.13), and the subline already names what is calculated.

## 34. Amendment — Text selection in the app (2026-11-27, `UX-27`)

**Status: in force.** The owner's question of 2026-11-27: should the signed-in
app stop text being selected, as the landing does (§33.13)? Not everywhere.
A double-click on a tab, a stepper, a week-strip day or +15s selected its
label and read as a broken app, and a long-press on iOS opened the copy
callout; but members copy real content -- exercise and routine names,
weights, notes, messages, the answers on `/plans`. So **controls do not
select, and content does.** The landing is a showcase and turns selection off
almost everywhere; the app is a tool, and only its controls do. No token,
face, radius or motion changes.

### 34.1 The rule

- **A control does not select.** One app-only rule,
  [selection.css](../app/styles/selection.css) (imported by `globals.css`,
  never by `site.css`), catches every control by what it is: `button`,
  `summary`, `label`, the roles `button`, `tab`, `option`, `menuitem`
  (and its checkbox and radio kinds), `checkbox`, `radio` and `switch`, and
  `[data-slot='button']` (a `Button asChild` link). A new control needs
  nothing.
- **A link that is a whole row, cell or tile is a control**, and says so
  with `data-clickable="true"`: the bottom bar, page tabs, the week strip's
  days, notification, conversation, history, search and member rows, the
  dashboard rank. Its destination holds the text worth copying. **A link
  inside a sentence never carries it** and stays selectable, which is why the
  rule names no bare `a`.
- **Fields always select**: an `input`, `textarea`, `select` or
  contenteditable inside a control is reset to `text`.
- **iOS's long-press callout is off on controls**, whole-row links included,
  so a press-and-hold on a nav item no longer offers a link preview. That
  suits an app installed to the home screen.
- **A few things that are not controls are drawn as part of one** and take
  `select-none` where they are written: the rest bar's ticking countdown and
  the workout masthead's elapsed time and sets (the routine's name beside
  them still selects), the body map, and the strength and body-weight charts,
  whose axis text belongs to the drawing.
- **A double- or triple-click on a control selects nothing beside it
  either.** Chromium answers one on unselectable text by selecting the
  nearest selectable line (measured: a triple-click on Schedule's disabled
  This month selected the legend under it).
  [useControlSelectionGuard](../hooks/use-control-selection-guard.ts),
  mounted once in the app root, cancels the default of the second and third
  press on a control -- never the first, which focuses and starts a drag, and
  never on a field or `select-text`. A disabled `Button` takes no pointer
  events, so the guard finds it under the pointer by its box. The click itself
  still fires.
- **A selection is ink on paper**: `::selection` uses `--primary` on
  `--primary-foreground`, the pair `Input` and the site already used, so it
  re-values in Night and under higher contrast.

### 34.2 What never changes

- **Never `select-none` on a page, a section or a card of content**, and
  never on a heading, a name, a number, a note or a message.
- **The rule has zero specificity** (`:where()`), so a control whose text
  must be copied takes `select-text` at its call site; none needs it today.
- The sweep holds it on every route, width and theme (every visible button,
  tab and `data-clickable` link does not select; the page's `h1` does), and
  its `selection` suite double-clicks controls that a second click leaves
  harmless and the page heading.

---

## 35. Amendment — Headings in Archivo (2026-11-28)

An owner-approved identity change, taken outside an implementation batch as
§17 requires. It re-values the heading rows of §5.1, §5.2 and §33.3.

### 35.1 Why

Cinzel set every page title, section heading and site headline in Roman
capitals. The owner disliked it everywhere but the logo, and three costs
were already on record:

1. **The wordmark had no voice of its own** (§18.1, defect 1): it shared its
   face and case with every heading on the screen.
2. **Headings and labels spoke alike.** Cinzel capitals over Oswald capitals
   made two uppercase, tracked voices compete in every region.
3. **Width.** Cinzel's capitals truncated titles (QA 5) and ran Spanish long.

Newsreader (an editorial serif) and Archivo (a grotesque) were compared on the
dashboard; the owner chose Archivo because a serif read as a reading app
rather than a training one.

### 35.2 What changed

- **Page titles are Archivo 800, section headings Archivo 700**, both in the
  copy's own sentence case with slightly negative tracking (§5.2). 700 on
  section headings because 800 at 16px grows heavy when a page carries
  several.
- **The site's display and section headings are Archivo 800** (§33.3), and
  so are the phone mock-ups' screen titles, which stand for page titles.
- **Cinzel stays for the brand only**: the wordmark (§18, unchanged) and the
  brand word inside the landing headline (`type-site-display mark`, Cinzel
  600 capitals at 0.88em), so the name reads as the brand inside a headline
  of Archivo.
- **Payload**: Archivo 700 and 800 are added (latin); Cinzel stays at 600.
- **No copy changed.** Heading copy was already written in sentence case;
  catalog names that are Title Case (achievements, ranks) are proper names
  and keep it.

### 35.3 What does not change

The `type-*` class names, every other rank (Oswald labels, buttons and item
titles, Bebas numerals, Space Mono data, Source Sans 3 body), the
inscription's double rule and corner brackets, and the generated icons, which
draw the mark without the word.

## 36. Amendment — The running head only inside a section (2026-11-28)

An owner-approved change to §26.2, which it narrows. §11.10 and §26.2 still
describe the running head's face, case, colour and place.

### 36.1 Why

§26.2 quieted the topbar title but kept it on every page from `sm`, so on a
section page the desktop still named the page three times: the sidebar's
active row, the running head and the masthead, all the same word
("Dashboard" over "Dashboard"). The running head only adds something where the
masthead names a thing rather than its section -- a routine, a workout, a
conversation -- and there it says where that thing belongs.

### 36.2 What changed

- **A section page shows no running head.** A section page is one the
  sidebar or a page tab names: Dashboard, Workouts, Workout history, Routines,
  Discover routines, Exercises, Schedule, Achievements, Notifications,
  Messages, Activity, Moderation, Search, Plans, Welcome, and every tab of
  Progress and Settings (§21), which share one masthead.
- **A page inside a section keeps it**, naming the section: the live
  workout, a finished workout, the routine builder and editor, a routine, an
  exercise, a conversation and what it carries, a new message, and a profile
  with its relationship lists.
- **The decision is one pure function**, `runningHeadKey`
  ([lib/utils/running-head.ts](../lib/utils/running-head.ts)), keyed by exact
  path so a new section page has to be named there. A route it does not know
  shows none, as before.
- **Nothing takes its place.** The topbar keeps its height; the search field
  starts where the running head would have.

### 36.3 What does not change

The running head's treatment (§26.2), the masthead (§11.11), the sidebar's
active row (§11.10), the sidebar collapse chevron, and the phone, where the
running head was already hidden below `sm`.

### 36.4 The same rule below the masthead (2026-11-28)

The owner approved carrying the rule one step further: a page says a name
once.

- **A section heading that repeats the masthead or the current page tab is
  for screen readers only.** History's "Workout history" heading and the line
  under it ("Browse your past workout sessions with filters.") repeated the
  masthead and its subtitle; Activity's "Following" and "Yours" headings
  repeated the tab above them. Each stays as an `sr-only` `h2` naming its
  section, so the landmark keeps its name; History's pinned row keeps its
  rule and its Filter control, aligned to the end.
- **One word for a workout ended early.** History's status and filter, and an
  exercise's performance history, said "Aborted" where Schedule and the
  Dashboard said "Ended early"; all now say "Ended early" (Spanish
  "Finalizado antes", or "Terminada antes" for a session).
- **A control that cannot act today is not shown.** The routine card's Start
  showed every day, disabled on a day the routine does not train, explained
  only by a hover `title` a phone and a screen reader never get. It now shows
  only when today can start; the schedule note says when the next session is,
  with its value right after its label rather than across the card.
- **The header search's placeholder fits a phone.** Below `sm` it reads
  "Search…"; from `sm` the full scope. The accessible name keeps the full
  scope at every width, and the §26.6 ellipsis still covers a field narrower
  than either.
- **History's filters start closed below 768**, as they were meant to: the
  panel read the phone's width before it was known and opened on every phone.

## 37. Amendment — Gym ranks (2026-11-28)

Owner-approved on 2026-11-28, outside an implementation batch as §17
requires. **Implemented on 2026-11-28**: the §37.3 crest in `RankCrest`, the
§37.1 titles and their style setting (`ACH-13`) and the §37.4 decoration
(`ACH-14`). It replaces the Renaissance imagery of the ranks
only; the rest of the product's identity is unchanged. §37.7's decisions are
still open and are settled before the slices that need them.

### 37.0 Why

The owner is retiring the Renaissance framing of the ranks (Initiate …
Laureate, the *testa di cavallo* crest, the illuminated-page decoration) for
the language of the gym floor: Golden Era bodybuilding and today's gym and
creator culture. The rank measures the same thing as before -- counted
sessions, active weeks and, from the fourth rank, completed work sets
(`ACH-12`) -- and never strength, load, physique or placing. The new art must
not claim any of those either.

### 37.1 Titles and the title style

Context for the visual rules below; the copy itself belongs to
[docs/reference/i18n.md](reference/i18n.md) and `i18n/catalog.ts`.

| Rank ID | Masculine | Feminine | Neutral |
| --- | --- | --- | --- |
| `INITIATE` | Day One · *Día uno* | Day One · *Día uno* | Day One · *Día uno* |
| `APPRENTICE` | Gym Bro · *Gym bro* | Gym Girlie · *Chica del gym* | Gym Regular · *Habitual del gimnasio* |
| `ARTISAN` | Pump Chaser · *A la caza del pump* | Pump Princess · *Princesa del pump* | Pump Chaser · *A la caza del pump* |
| `MAESTRO` | Gym Rat · *Rata de gimnasio* | Gym Rat · *Rata de gimnasio* | Gym Rat · *Rata de gimnasio* |
| `VIRTUOSO` | Gym Freak · *Bestia del gimnasio* | Iron Queen · *Reina del hierro* | Iron Veteran · *Vieja guardia del hierro* |
| `LAUREATE` | Greek God · *Dios griego* | Greek Goddess · *Diosa griega* | Gym Legend · *Leyenda del gimnasio* |

- **The member picks the style** (Masculine, Feminine, Neutral). It defaults
  from the profile's sex and is Neutral when none is set. Where sex is set but
  body metrics are not shared with everyone, the member is asked once, with
  the default preselected, so a shown title never reveals a hidden field.
- **The choice is a Settings choice** (§28.2 `ToggleRow`, saved on change as
  §28.7 requires). It changes the displayed title and description only.
- **One crest and one decoration per rank**, whatever the style (§37.3,
  §37.4): prestige must read the same in every style, and the title already
  carries the voice. **Their colour follows the style since §37.8**
  (2026-11-29): the shapes stay one per rank.
- Titles are proper names and keep Title Case (§35.2). They stay ink; §19.2
  rule 1 is unchanged.

### 37.2 The palette (amends §19.1)

**The six values of §19.1 and §22.2 are kept unchanged**, and the tokens keep
their names, which follow the stable rank IDs. Only the pigment names
(Silverpoint … Tyrian purple) are retired.

The obvious gym palette -- iron, steel, copper, brass, gold -- is not
available: the warm half of the wheel already belongs to `destructive` (28),
`warning` (52), `honour` (90) and `success` (152), and §19.2 rule 2 forbids a
rank borrowing any of them. The verified cool ladder therefore stays. Iron and
steel are carried by the drawing, not the hue.

### 37.3 The crest family: the plate earns its pieces (supersedes §19.3's family)

Inline SVG on `currentColor` in a 24-unit box, in
[features/achievements/rank-crest.tsx](../features/achievements/rank-crest.tsx),
as before. One **weight plate** -- a round plate with a broad rim and a
centre hole -- sits at a fixed place, and each rank adds to it, so the ladder
reads from the silhouette alone and survives `ink-3`:

| Rank | Crest | Reading |
| --- | --- | --- |
| `INITIATE` | The plate as an outline, with its centre hole | The first plate on the bar |
| `APPRENTICE` | The plate tinted (the 22% field) with two grip notches cut through the rim | Your plate, at your gym |
| `ARTISAN` | A solid plate with a flexed arm cut out of its face | The pump |
| `MAESTRO` | Rank 3's plate loaded on a straight bar seen front-on, with a collar each side, widening the silhouette | Real work: the first rank that counts sets |
| `VIRTUOSO` | Rank 4 with a pair of wings, one each side | Above the floor |
| `LAUREATE` | The plate becomes an ancient coin: a classical head-and-shoulders profile wearing a victor's fillet cut into its face, with the bar, the wings and a short olive crown over the rim | The drachma: the plate as a Greek coin, the statue ideal |

- **§19.3's other rules hold**: two tones only (the rank colour, and that
  colour at 22% for the rank-2 field), mask cut-outs from rank 3 with one
  `useId` mask per crest, no glow, shadow, gradient or animation, minimum
  16px, and the sizes in use (40, 32, 24, 20px).
- **At 16-20px the cut-out face is texture**; the outline -- notches, bar,
  wings, crown -- carries the rank.
- **One straight bar, not crossed bars** (owner, 2026-11-28): on the
  prototype board the crossed pair read as legs once the wings joined it.
- **The coin's profile is one profile** that reads as neither sex at crest
  size; the title says God, Goddess or Legend.
- **Never drawn:** a round head with two round ears (a famous trademark), a
  wing that resembles a sportswear mark, trophies, belts or podiums (placing),
  syringes, pills or anything that reads as drugs, anatomy beyond a
  silhouette, text or numbers.

### 37.4 The profile decoration (supersedes §24.2's arts and §24.4's motif table)

Each rank borrows one craft of the gym instead of one Renaissance art, and is
richer than the rank below it. §24.1, §24.3, §24.5, §24.7 and §24.8 are
unchanged, and the frame structure of §24.2 (double rule at ranks 1-2, framed
panel from rank 3, full border at rank 6) is kept so the header layout
constants hold.

| Rank | Craft | Frame | Corners and head | Ground | Portrait |
| --- | --- | --- | --- | --- | --- |
| `INITIATE` | Chalk | The double rule in pigment, a chalk mark at its centre | — | — | A hairline ring with four plate notches |
| `APPRENTICE` | Knurling | The double rule carrying a diamond knurl band, a bar collar at each end | — | — | A collar ring |
| `ARTISAN` | Cast iron | Framed panel on `surface`: an outer and an inner rule | Quarter plates with grip notches; a bolt band along the foot | Rubber-floor speckle | A plate rim with notches |
| `MAESTRO` | The rack | Framed panel | Bar ends with collars; the gym-rat mascot curled around a plate in a cartouche at the head | The floor-tile grid | A ring on a bar, a collar each side |
| `VIRTUOSO` | Iron and wings | Framed panel on `surface-sunk`, chain bands at head and foot | Winged plates; a winged medallion at the head | Knurl diamonds, sown | A winged ring |
| `LAUREATE` | The temple | A full Greek-key border on a pigment field, all four sides | Doric capitals; the coin profile in an olive-crowned medallion at the head; fluted column shafts down the sides | Column fluting | An olive ring under a fillet |

The rat appears only here, at decoration size, where it can be read; never in
the crest.

**Motion** keeps §24.4's entrance, tempo, pause off screen and reduced-motion
rules, and two motifs per rank:

| Rank | Motif 1 | Motif 2 |
| --- | --- | --- |
| `INITIATE` | The notched ring turns | The chalk mark breathes |
| `APPRENTICE` | The collar ring turns | The knurl band rolls |
| `ARTISAN` | The plate rim turns | The corner plates turn |
| `MAESTRO` | The portrait ring turns | The bar collars turn |
| `VIRTUOSO` | The winged ring turns | The chain rolls along its bands |
| `LAUREATE` | The olive ring turns | The Greek key rolls along the border |

**As built (`ACH-14`)**: each rank keeps §24's piece names and sizes, so
§24.8's one header height holds. Day One's chalk mark is a tally (four
strokes and the fifth across). The rank-6 capitals carry a short fluted
shaft below them, which is how the shafts run down the sides; the festoons
and the aureole of §24 are gone, and the rank-5 vault no longer twinkles.
The Greek key rolls down the side bands as well as along the head and foot.

**Assets** stay generated (§24.6): the curves change to plates, knurl,
bolts, chain, wings, Greek key, capitals, fluting, olive, the mascot and the
profile; the placeholder colours, per-rank modules and the rule against
hand-editing are unchanged.

### 37.5 Unchanged

§19.2's six rules, §24.1 (only the holder's header, only a visible rank),
§24.3 (colour), §24.5 (higher contrast), §24.7 and §24.8 (layout), the rank
IDs, the requirements, the Rank privacy row (`ACH-10`), and §33's use of the
ranks on the public site, which shows the new crests and decoration under its
existing exceptions.

### 37.6 Verification

- §19.4's contrast figures stand, because the values do not change.
- Each crest drawn at 16, 20, 24, 32 and 40px in both themes, in its pigment
  and in `ink-3`; the six in a row in `ink-3` must be orderable by silhouette
  alone.
- The generator's placeholder-colour test passes for every new module.
- The longest titles (*Vieja guardia del hierro*, *Habitual del gimnasio*)
  fit the Settings picker, the dashboard masthead and the profile header at
  320 and 390 without truncation; Spanish sweep for those routes.
- Scoped sweep: achievements, profile, dashboard, settings and the site's
  ranks section, in both languages.

### 37.7 Open decisions for the owner

1. **Rank 6's medallion in the decoration**: one profile for every style
   (this draft), or a God, a Goddess and a neutral profile chosen by the
   title style (three generated modules for that rank).
2. **Masculine rank 2 in Spanish** -- *decided 2026-11-28*: the loanword
   *Gym bro*, kept over the rioplatense *Fierrero*, which is not neutral
   Latin American.
3. **Descriptions** -- *decided 2026-11-28*: one per rank (6 per language),
   whatever the title style.
4. **Code names** -- *done 2026-11-28*: the `Renaissance*` identifiers became
   `RANK_DEFINITIONS`, `RankDefinition`, `RankId`, `RankProgress`,
   `rankProgress` and the like (`@sunsteel/contracts@0.118.0`).

### 37.8 Colour by title style (2026-11-29, `ACH-15`)

Owner-approved on 2026-11-29: masculine colours for the Masculine titles and
feminine ones for the Feminine titles. It amends §37.1's "one look per rank"
for colour only, and §37.2's "values unchanged" for those two styles.

- **The colour follows the holder's title style**, exactly as the title does
  (§37.1): the member's own on their screens, `PublicUserProfile.rankTitleStyle`
  on someone else's profile, Neutral on the public site. It is never read
  from the sex, so it reveals nothing the title does not.
- **Neutral keeps §19.1's six values**, and `--rank-<id>` keeps its name.
- **Masculine is iron and steel; Feminine is orchid and rose.** Each ladder
  still rises in depth and chroma, and the warm half of the wheel stays out
  of reach (§37.2): no gold, bronze or brass (`honour`), no forest green
  (`success`), no red (`destructive`).

| Rank | Masculine (`--rank-<id>-masculine`) light / dark | Feminine (`--rank-<id>-feminine`) light / dark |
| --- | --- | --- |
| 1 | Iron `oklch(0.55 0.015 250)` / `oklch(0.79 0.015 250)` | Pearl `oklch(0.53 0.02 330)` / `oklch(0.77 0.02 330)` |
| 2 | Steel `oklch(0.46 0.065 235)` / `oklch(0.69 0.065 235)` | Lilac `oklch(0.51 0.08 300)` / `oklch(0.76 0.08 300)` |
| 3 | Petrol `oklch(0.51 0.08 200)` / `oklch(0.77 0.085 202)` | Orchid `oklch(0.5 0.13 322)` / `oklch(0.73 0.12 322)` |
| 4 | Cobalt `oklch(0.47 0.14 255)` / `oklch(0.72 0.125 255)` | Rose `oklch(0.5 0.14 355)` / `oklch(0.74 0.12 355)` |
| 5 | Royal navy `oklch(0.4 0.15 272)` / `oklch(0.63 0.16 274)` | Fuchsia `oklch(0.47 0.18 338)` / `oklch(0.7 0.16 338)` |
| 6 | Midnight steel `oklch(0.3 0.08 250)` / `oklch(0.86 0.06 232)` | Plum `oklch(0.33 0.12 330)` / `oklch(0.82 0.08 340)` |

**Higher contrast (§22.2)** re-values the light marks under 4.5:1: Iron
`oklch(0.485 0.015 250)`, Petrol `oklch(0.48 0.08 200)`, Pearl
`oklch(0.49 0.02 330)` and Lilac `oklch(0.495 0.08 300)`. Every dark value
already clears 4.5:1.

**Verification**, with §19.4's method (worst case over `background`,
`surface`, `surface-sunk`; ΔEok to the nearest locked role):

| | Light contrast | Dark contrast | Nearest locked role (light / dark) |
| --- | --- | --- | --- |
| Masculine 1–6 | 3.52, 5.10, 4.02, 5.01, 6.99, 9.90 | 9.29, 6.55, 8.94, 7.23, 4.95, 11.86 | ink-3 0.075 (rank 1) … success 0.077 (rank 3, dark) |
| Feminine 1–6 | 3.87, 4.30, 4.66, 4.71, 5.49, 9.41 | 8.58, 8.15, 7.12, 7.35, 6.21, 9.93 | ink-3 0.056 (rank 1, as §19.4 accepts for the unpigmented start) … destructive 0.093 (Rose, light) |

Neighbouring ranks sit at least 0.062 ΔEok apart in both themes; as in
§19.4, the silhouette and the printed name carry the order where colour
vision converges them.

## 38. Amendment — One page column (2026-11-28)

An owner-approved change to §10 and §11.11. It adds no width: it says where
a section page's column sits.

### 38.1 Why

Every section page centred its own width -- 768, 896, 1152 or none -- so the
masthead (§11.11) started at a different place on each page. At 1280, with
the sidebar open, it sat 280px from the left on Dashboard, 296 on History
(which also padded itself 16px lower), 312 on Notifications and Settings, 320
on Activity and 384 on Messages. Moving through the sidebar, the page title
jumped. Discover had no masthead at all: a section-rank heading with an icon,
the only page the sidebar names without one.

### 38.2 What changed

- **One column, one left edge.** Every page the sidebar or a page tab names
  sits in `.page-column` ([shared.css](../app/styles/shared.css)): the §10
  content column, `--content-max` (1200px), whose left edge is the shell's
  gutter until <main> is wider than 1200 and then where a centred 1200px
  column would start. The masthead starts there on every page, at every
  width.
- **A narrower page keeps its measure, not its own centre.** A page that
  reads best narrower sets `--page-measure` (Messages and History 768px,
  History back to 1200 from `xl` for its ledger columns; Activity,
  Notifications, Moderation, Plans and Settings 896px). It is narrower on the
  right only; its masthead's rule ends where its content does.
- **<main> always reserves its scrollbar** (`scrollbar-gutter: stable`).
  Without it a page that scrolls centred its column about 8px left of one
  that did not, wherever the column is centred (above 1504px with the
  sidebar open).
- **No page pads itself.** History's own 16px padding is gone, so its
  masthead sits where every other page's does, and its pinned row needs only
  the shell's `shell-bleed`.
- **Discover has the masthead**, `HeroSection` with its name, and its scope
  line under it. The compass icon went with the old heading: no masthead
  carries one.

### 38.3 What does not change

The gutters (§10 and §26.3), `--content-max`, the masthead's treatment
(§11.11), and pages inside a section (a routine, a workout, a history detail),
which keep `.ledger-page`.
