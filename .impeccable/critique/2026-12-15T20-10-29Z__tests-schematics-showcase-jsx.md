---
target: Error summer and proportional stage rect.stage-box pair
total_score: 17
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
target_identity: "file:D:\\Work\\Github Projects\\PID-tuner\\tests\\schematics-showcase.jsx"
target_fingerprint: "sha256:8d69e6933772cb39e15aa4fa013d0fa37eac768ae6e553ec3534cdcba1bcdc5d"
target_path: "D:\\Work\\Github Projects\\PID-tuner\\tests\\schematics-showcase.jsx"
timestamp: 2026-12-15T20-10-29Z
slug: tests-schematics-showcase-jsx
---
# Schematic Stage Pair Inspection

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---:|---|
| 1 | Visibility of System Status | 3/4 | Selecting a stage highlights it and the showcase reports selection. |
| 2 | Match System / Real World | 1/4 | Card IDs, internal stage labels, and P-stage pin legend conflict. |
| 3 | User Control and Freedom | 2/4 | Stages can be changed by click or keyboard, but there is no clear-selection action. |
| 4 | Consistency and Standards | 1/4 | Matching blocks use different frame/title accents and contradictory labels. |
| 5 | Error Prevention | 1/4 | Incorrect identities and pin descriptions can mislead circuit inspection. |
| 6 | Recognition Rather Than Recall | 2/4 | Values and pin numbers are visible, but users must reconcile competing IDs. |
| 7 | Flexibility and Efficiency | 2/4 | Keyboard activation exists; the long showcase has no filtering or quick navigation. |
| 8 | Aesthetic and Minimalist Design | 2/4 | Blueprint styling is cohesive, but stage accents and tight annotations compete. |
| 9 | Error Recovery | 2/4 | Selection can be changed, but there is no way to resolve the underlying label mismatch. |
| 10 | Help and Documentation | 1/4 | Intro explains the workbench, but there is no schematic legend or annotation guidance. |
| **Total** | | **17/40** | **Poor (bounded review of this pair; not a product-wide score)** |

## Design Specificity Verdict

The dark blueprint canvas, mono schematic annotations, and recognizable op-amp/resistor symbols fit PID-tuner specifically. The two components share a 150×195-unit frame, 8-unit corner radius, identical 52×50-unit op-amp triangle, and a horizontal equation divider in the same relative position. Their equations are centered in comparable footers. These are strong foundations for a global component language.

However, the pair's naming does not tell one consistent circuit story. The Error summer card is `u2b` / `U2:B`, while the component says `U1:A`; the P card is `u2c` / `U2:C`, while the component says `U1:B`. The P block's subtitle says TL074 pins 8,9,10 while the visible pins are 6,5,7. Resolve intended identities and pin mappings before styling the labels, or the polished system will make incorrect circuit information look authoritative.

The visual language is partly shared and partly divergent: Error summer uses a muted gray frame and white title, with gray feedback/output conductors and green/pink input paths; P uses a bright cyan frame/title and cyan circuit conductors, while its ground path remains gray. The shared op-amp is cyan in both. This may encode stage identity, but it is not explained consistently. A global system should standardize frame, title, equation/divider, annotation scale, and stroke hierarchy while preserving signal-role colors where they carry circuit meaning.

## Overall Impression

The pair is already geometrically aligned and easy to compare, but the circuit metadata mismatch is the highest-risk problem. The biggest opportunity is to separate universal block anatomy from per-stage signal/accent semantics, after IDs and pin annotations are confirmed.

## What's Working

- Both frames have identical dimensions and corner radius, and their separators/equations align at the same relative height.
- Both use the same op-amp geometry and clearly depict polarity, feedback, output, and ground paths.
- Error-summer input paths use distinct green and pink colors, while neutral gray feedback/ground paths make their roles easier to distinguish.

## Priority Issues

### [P1] Circuit identity and P-stage pin annotations contradict each other

**Why it matters:** The card headers and diagram labels identify different amplifier sections. In the P block, the stated pin set (8,9,10) also disagrees with visible pin numbers (6,5,7). A reader cannot know which information to trust, undermining debugging and circuit comparison.

**Fix:** Confirm the intended op-amp package/section assignment, then make the card key, card subtitle, internal heading, and visible pin map agree. Keep the final IDs as a single source of truth.

**Suggested command:** `$impeccable clarify` after circuit truth is confirmed.

### [P2] Accent and stroke roles vary between otherwise matched blocks

**Why it matters:** The Error block has a gray outline/title and semantically colored inputs; the P block turns its outline, title, and most conductors cyan. This makes the same structural parts read as different component systems and makes it harder to distinguish stage identity from signal meaning.

**Fix:** Define shared tokens for frame fill/stroke, title/subtitle, equation divider, component strokes, and state highlight. Separately define whether wire colors express signal role or stage identity; avoid using one accent for both without a legend.

**Suggested command:** `$impeccable extract` when ready to formalize the shared tokens.

### [P2] Feedback labels and pin annotations have tight clearance

**Why it matters:** `Rf=10k` sits immediately below the feedback resistor, and `Rp=36.0k` is only a couple of SVG units below its resistor. Pin numbers also sit close to conductors. They remain readable in the current capture, but their small clearance makes the diagrams fragile at reduced showcase sizes and risks repeating earlier wire/number collisions.

**Fix:** Establish minimum annotation clearances around resistor bodies and wires, then position labels/pin numbers against those rules rather than by local visual nudging.

**Suggested command:** `$impeccable layout`.

## Cognitive Load

Moderate: 2 of 8 checklist items fail. **Visual hierarchy** is weakened by different accent rules across matching frames and by tight feedback labels. **Working memory** is taxed by the conflicting card/internal IDs and P pin legend. The blocks themselves are grouped clearly; comparing only two choices is manageable.

## Persona Red Flags

- **Jordan (first-timer):** Sees `U2:B` on the Error card but `U1:A` inside it, and has no hint about which is canonical. The P pin subtitle contradicts its pin labels, so the first-time reader cannot confidently interpret it.
- **Sam (keyboard/screen-reader user):** Keyboard activation is supported, and the diagrams expose stage groups, but the accessible button name follows `u1a`/`u1b` while the card labels say `u2b`/`u2c`. Conflicting names make navigation announcements unreliable.
- **Riley (stress tester):** Comparing card IDs, internal headings, and pin numbers immediately reveals inconsistencies. The current showcase offers no source-of-truth hint or way to flag the mismatch from the page.

## Minor Observations

- The Error block is visibly less emphasized than P even when neither is selected; decide whether this is intentional stage coding or an unintended difference.
- The current `Rf`/`Rp` and pin labels are readable at the showcased size, but clearances leave little room for smaller viewports or longer values.
- No obvious pin-number/wire collision appears in the current pair capture; the concern is the narrow clearance, not a confirmed collision.

## Next Discussion

When setting the global style, decide which properties are universal (frame, typography hierarchy, equation footer, stroke weights, annotation clearances) and which remain semantic (signal-wire colors and optional stage accents). The existing geometry is already a good shared baseline.
