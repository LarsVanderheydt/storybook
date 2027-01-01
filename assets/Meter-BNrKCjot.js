import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./Meter.stories-aroYi-Im.js";import{a as g,c as _,i as v,n as y,o as b,r as x,s as S,t as C}from"./Snippets-CAxSx_RY.js";import{n as w,t as T}from"./Anatomy-lIYfV2c6.js";import{n as E,t as D}from"./ContrastTable-B0wFtyq5.js";import{n as O,t as k}from"./HooksTable-B-2sBZKj.js";var A;function j(){return(j=e((()=>{A='---\ncomponent: Meter\nimport: "import { Meter } from \'@lsvt/ui\';"\nstatus: beta\nsummary: How a whole splits into parts, as one flat bar of segments over a legend of label, count and share, or as a 56px bar alone in a table cell.\nstories: Core/Meter\nrelated: [Stat, Progress, KeyValue]\n---\n\n## Anatomy\n\n1. `.ui-meter` — the root `figure`, named by `label` through `aria-label`: a column of the bar, then the legend. With `layout="compact"` it is a `span` holding the bar alone, inline and 56px wide, all of it `aria-hidden`.\n2. `.ui-meter__bar` — one flat bar, 8px high with the control radius, holding a segment per part; no edge, no track in the stacked layout, and `aria-hidden`, since the legend carries the numbers (in `layout="compact"`, the cell\'s own text). The 2px gaps between segments show the ground, so neighbours never touch.\n3. `.ui-meter__seg` — one part, as wide as its share of the sum (of `total` in `layout="compact"`), at least 3px so a tiny share stays visible. A zero segment carries `data-zero` and stays a 1px sliver. The floors together, and the gaps together, each take at most a fifth of the bar, so many segments never make it scroll and the rest of the bar goes to the parts in proportion.\n4. `.ui-meter__seg--tone-1`, `.ui-meter__seg--tone-2`, `.ui-meter__seg--tone-3`, `.ui-meter__seg--tone-4`, `.ui-meter__seg--tone-5`, `.ui-meter__seg--tone-6` — the segment\'s fill, from its `--ui-meter-tone-*` hook (`--ui-meter-tone-1` for tone 1), else the theme\'s series colour (`--ui-s1`).\n5. `.ui-meter__rest` — `layout="compact"` only: what the segments leave of `total`, a flat fill in `--ui-meter-track`, at least 3px so a share just short of the whole never looks full. Absent when nothing is left.\n6. `.ui-meter__legend` — the `ul` under the bar, one item per segment in the bar\'s order; wraps onto more lines when narrow.\n7. `.ui-meter__item` — one `li`: swatch, label, count, then the share.\n8. `.ui-meter__swatch` — an 8px flat square in the segment\'s fill; `aria-hidden`.\n9. `.ui-meter__swatch--tone-1`, `.ui-meter__swatch--tone-2`, `.ui-meter__swatch--tone-3`, `.ui-meter__swatch--tone-4`, `.ui-meter__swatch--tone-5`, `.ui-meter__swatch--tone-6` — the swatch\'s fill, the same hook as its segment.\n10. `.ui-meter__label` — the part\'s name in `--ui-text`; wraps, never truncates.\n11. `.ui-meter__count` — the count, printed by `formatValue`, in the number font with tabular figures.\n12. `.ui-meter__share` — the share of the sum to one decimal ("87.4%") in `--ui-text-2`, "<0.1%" for a non-zero share under 0.1% and ">99.9%" for a share over 99.9% short of the whole, so only the whole reads "100.0%"; left out for a zero count, and when every count is zero.\n\n## Choosing a variant\n\n`layout` first; first match wins.\n\n1. A table cell that prints the count and the share as text, under a header that names the figure → `layout="compact"`, with `total` when the segments are only some of the parts.\n2. Anything else → leave `layout` out; the stacked figure prints its own numbers.\n\nThen each segment\'s `tone`; first match wins.\n\n1. A part has a colour of its own meaning across the page (state "Unsold" in every chart) → pass its `tone`, and set its `--ui-meter-tone-*` hook on an ancestor.\n2. Anything else → leave `tone` out; segments take tones 1 to 6 in order.\n\nA different height, gap, compact width or fill is a hook override on an ancestor (`--ui-meter-*`), never a new class.\n\n## When to use\n\nMeter shows how one whole splits into a few parts: the stock of a greenhouse, spend by category, an online share. The parts add up to the whole, and the reader wants both the shape and the numbers. When there is one part against a limit, use a `Stat` or a `Progress`; the exception is a table column of shares, where each cell holds a one-segment `layout="compact"` Meter beside its count and percent. When the parts change over time, show a chart. When there are many parts or they do not add up to a whole, use a table or a `KeyValue`.\n\n### Use for\n\n- The stock split of a greenhouse\'s plants.\n- The share of plants sold online.\n- The cost split of an order.\n- One part\'s share of a row\'s total, in a table cell: `layout="compact"`.\n\n### Don\'t use for\n\n- One figure outside a table cell: use a `Stat`.\n- A running job\'s progress: use a `Progress`.\n- Parts that overlap or do not add up to a whole.\n- More than six parts: tones repeat, so use a table.\n\n## Content\n\n- `label` names the whole and its object: "Greenhouse stock", "Spend by category". It is the figure\'s accessible name and is not shown.\n- A segment label is a short noun in sentence case: "Sold", "Unsold", "Rent". Labels are unique within a meter.\n- Counts are raw numbers, 0 or more; `formatValue` prints them ("5,244" by default, `$12.00` for money). A negative or non-finite count (NaN, Infinity) is drawn as 0 and reaches `formatValue` as 0, so the legend matches the bar and the shares never turn NaN. The share is always the component\'s.\n- Keep a zero part in `segments` when the reader expects it ("Lost 0"), so the parts still add up to the whole.\n- In `layout="compact"` the cell prints the count, the bar, then the percent, with a space character between the two numbers so the text reads "624 10.4%", not "62410.4%". Fixed grid tracks (the `Compact` snippet) line the counts up down the column. Print the share as the legend does: "<0.1%" and ">99.9%" at the edges. At a count of 0 the cell is the muted "0" alone, with no Meter.\n- A `total` that is not finite, or is below the sum of the segments, counts as the sum: the bar is full.\n- Meter has no loading or error state. While loading the host renders a `Skeleton` at its height; a failed load is an `Alert` in its place.\n\n| ✓ Do                                   | ✕ Don\'t                                     |\n| -------------------------------------- | ------------------------------------------- |\n| `value: 5244` with the default format  | `label: "Sold (5,244)"`                     |\n| "Lost 0" kept in the legend              | Dropping a zero part so the total looks off |\n| `label="Greenhouse stock"`            | `label="Chart"`                             |\n| A table for twelve parts               | A Meter whose tones repeat                  |\n| "624", compact Meter, "10.4%" in a cell | A compact Meter with no number beside it    |\n\n## Accessibility\n\n- The root is a `figure` named by `label`, so a screen reader announces one figure ("Greenhouse stock, figure"), then its list.\n- The bar and every swatch are `aria-hidden`: colour and width carry nothing the legend does not. The legend is a list, each item read in order as "Sold 5,244 87.4%".\n- `layout="compact"` is decoration: root and bar are `aria-hidden`, with no `figure` and no name. The cell\'s text is its text equivalent and the column header names it, so a screen reader reads the cell once ("Unsold, 624 10.4%"). A segment\'s `label` is not exposed there.\n- The compact track (`--ui-line`) is faint on the ground, which is allowed because the percent beside the bar says the same (WCAG 1.4.11).\n- Colour is never the only signal: every part\'s name, count and share is text, in the legend or, for `layout="compact"`, the cell and its header (WCAG 1.4.1).\n- Marks are 3:1 on the ground: the default tones fall back to the series colours `--ui-s1` to `--ui-s6`, which `themeContrast.browser.test.tsx` measures on bg and surface in plain dark, plain light and Dune.\n- Label and count in `--ui-text` and the share in `--ui-text-2` meet AA on bg and surface in every theme.\n\n## Theming\n\nSet a `--ui-meter-*` hook on any ancestor; never style `.ui-meter` from app CSS. `--ui-meter-tone-1` to `--ui-meter-tone-6` set each tone\'s fill (default `--ui-s1` to `--ui-s6`), `--ui-meter-height` the bar\'s height (default 8px), `--ui-meter-gap` the space between segments (default 2px, narrower when the gaps would take more than a fifth of the bar), `--ui-meter-radius` the bar\'s corners (default `--ui-radius-sm`) and `--ui-meter-legend-gap` the space between the bar and the legend (default `--ui-gap`). For `layout="compact"`, `--ui-meter-width` sets the bar\'s width (default 56px) and `--ui-meter-track` the fill of what `total` leaves (default `--ui-line`). A tone hook must stay 3:1 on the ground it sits on in both modes.\n\n## Related\n\n- `Stat` — one headline figure; a Meter often sits under a row of Stats.\n- `Progress` — how far one task has got, against 100%.\n- `KeyValue` — facts about one thing that do not add up to a whole.\n\n## Contract\n\n- **meter/flat-fill** (error, lint) — No border, outline or shadow on `.ui-meter*` from app CSS: segments and swatches are flat fills and the bar has no edge. Detect: app CSS selecting `.ui-meter*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **meter/hooks-not-selectors** (warning, lint) — Restyle through `--ui-meter-*` hooks on an ancestor. Detect: any app selector containing `.ui-meter`.\n- **meter/tone-prop** (warning, review) — A segment\'s tone is its `tone` prop and its colour a `--ui-meter-tone-*` hook; never write a `ui-meter__seg--tone-*` or `ui-meter__swatch--tone-*` class by hand.\n- **meter/legend-kept** (error, review) — In the stacked layout the legend is the text equivalent of the bar; never hide it from sight or from assistive tech. A bar with no legend is `layout="compact"`, never a stacked Meter with its legend hidden by CSS.\n- **meter/compact-cell-text** (error, review) — A `layout="compact"` Meter sits in a table cell that shows its count and its share as visible text, under a column header that names the figure; never use it on its own, and render none at a count of 0.\n- **meter/tone-contrast** (error, review) — A `--ui-meter-tone-*` value stays 3:1 on the ground the meter sits on, in both modes.\n- **meter/whole-of-parts** (note, review) — `segments` are the parts of one whole, at most six; parts that overlap or do not add up belong in a table. With `total` (`layout="compact"`), they may be some of the parts of that total.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Meter\n    label="Greenhouse stock"\n    segments={[\n        { label: \'Sold\', value: 5244 },\n        { label: \'Lost\', value: 0 },\n        { label: \'Held\', value: 132 },\n        { label: \'Unsold\', value: 624 },\n    ]}\n/>\n```\n\n<!-- story: ZeroSegment -->\n\n```tsx\n<Meter\n    label="Cactus stock"\n    segments={[\n        { label: \'Sold\', value: 86 },\n        { label: \'Lost\', value: 0 },\n        { label: \'Held\', value: 0 },\n        { label: \'Unsold\', value: 0 },\n    ]}\n/>\n```\n\n<!-- story: CustomFormat -->\n\n```tsx\n<Meter\n    label="Spend by category"\n    segments={[\n        { label: \'Rent\', value: 940.5 },\n        { label: \'Seeds\', value: 215.75 },\n        { label: \'Post\', value: 12 },\n    ]}\n    formatValue={(value) => `$${value.toFixed(2)}`}\n/>\n```\n\n<!-- story: Compact -->\n\n```tsx\n<span\n    style={{\n        display: \'inline-grid\',\n        gridTemplateColumns: \'6ch var(--ui-meter-width, 56px) 6ch\',\n        alignItems: \'center\',\n        gap: 8,\n    }}\n>\n    <span>1,620</span>\n    <Meter\n        layout="compact"\n        segments={[{ label: \'Unsold\', value: 1620, tone: 4 }]}\n        total={3600}\n    />{\' \'}\n    <span>45.0%</span>\n</span>\n```\n'})))()}var M;function N(){return(N=e((()=>{M=`@layer reset, ui;

@layer ui {
    .ui-meter {
        display: flex;
        flex-direction: column;
        gap: var(--ui-meter-legend-gap, var(--ui-gap));
        min-width: 0;
        margin: 0;
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs-sm);
    }

    /* Sits on the line of the cell text that carries its numbers. */
    .ui-meter[data-layout='compact'] {
        display: inline-block;
        flex: none;
        width: var(--ui-meter-width, 56px);
        vertical-align: middle;
    }

    /* No edge, and no track in the stacked layout: the gaps show the ground, so neighbouring
       segments never touch, and the legend carries the numbers. Gaps and
       floors each take at most a fifth of the bar (--_meter-n segments), so
       it never scrolls and the floors never flatten the big parts. */
    .ui-meter__bar {
        display: flex;
        gap: min(
            var(--ui-meter-gap, 2px),
            20% / max(var(--_meter-n, 1) - 1, 1)
        );
        height: var(--ui-meter-height, 8px);
        overflow: hidden;
        border-radius: var(--ui-meter-radius, var(--ui-radius-sm));
    }

    /* Width comes from the inline flex-grow, a share of the free space. */
    .ui-meter__seg {
        flex: 0 1 0;
        min-width: min(3px, 20% / var(--_meter-n, 1));
        background: var(--_meter-fill);
    }

    .ui-meter__seg[data-zero] {
        flex: 0 0 min(1px, 20% / var(--_meter-n, 1));
        min-width: 0;
    }

    /* The floor of a segment, so 99.9% never looks full. */
    .ui-meter__rest {
        flex: 0 1 0;
        min-width: min(3px, 20% / var(--_meter-n, 1));
        background: var(--ui-meter-track, var(--ui-line));
    }

    .ui-meter__legend {
        display: flex;
        flex-wrap: wrap;
        gap: calc(var(--ui-gap) / 2) calc(var(--ui-gap) * 2);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .ui-meter__item {
        display: flex;
        align-items: center;
        gap: calc(var(--ui-gap) / 2);
        min-width: 0;
    }

    .ui-meter__swatch {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 1px;
        background: var(--_meter-fill);
    }

    .ui-meter__label {
        color: var(--ui-text);
        overflow-wrap: anywhere;
    }

    .ui-meter__count {
        color: var(--ui-text);
        font-family: var(--ui-font-num);
        font-variant-numeric: tabular-nums;
    }

    .ui-meter__share {
        color: var(--ui-text-2);
        font-family: var(--ui-font-num);
        font-variant-numeric: tabular-nums;
    }

    /* Tone rules set only the private fill, so a hook on an ancestor wins. */
    .ui-meter__seg--tone-1,
    .ui-meter__swatch--tone-1 {
        --_meter-fill: var(--ui-meter-tone-1, var(--ui-s1));
    }

    .ui-meter__seg--tone-2,
    .ui-meter__swatch--tone-2 {
        --_meter-fill: var(--ui-meter-tone-2, var(--ui-s2));
    }

    .ui-meter__seg--tone-3,
    .ui-meter__swatch--tone-3 {
        --_meter-fill: var(--ui-meter-tone-3, var(--ui-s3));
    }

    .ui-meter__seg--tone-4,
    .ui-meter__swatch--tone-4 {
        --_meter-fill: var(--ui-meter-tone-4, var(--ui-s4));
    }

    .ui-meter__seg--tone-5,
    .ui-meter__swatch--tone-5 {
        --_meter-fill: var(--ui-meter-tone-5, var(--ui-s5));
    }

    .ui-meter__seg--tone-6,
    .ui-meter__swatch--tone-6 {
        --_meter-fill: var(--ui-meter-tone-6, var(--ui-s6));
    }
}
`})))()}function P(e){let t={h2:`h2`,...o(),...e.components};return I.jsxs(I.Fragment,{children:[I.jsx(r,{of:m}),`
`,I.jsx(S,{rules:A}),`
`,I.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,I.jsx(a,{of:f}),`
`,I.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,I.jsx(T,{of:h,rules:A}),`
`,I.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,I.jsx(a,{of:d,sourceState:`none`}),`
`,I.jsx(a,{of:u,sourceState:`none`}),`
`,I.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,I.jsx(g,{rules:A,heading:`Choosing a variant`}),`
`,I.jsx(t.h2,{id:`compact-in-a-table-cell`,children:`Compact in a table cell`}),`
`,I.jsx(a,{of:p}),`
`,I.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,I.jsx(g,{rules:A,heading:`When to use`}),`
`,I.jsx(t.h2,{id:`content`,children:`Content`}),`
`,I.jsx(g,{rules:A,heading:`Content`}),`
`,I.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,I.jsx(g,{rules:A,heading:`Accessibility`}),`
`,I.jsx(D,{of:d,selector:`.ui-meter__label`}),`
`,I.jsx(D,{of:d,selector:`.ui-meter__count`}),`
`,I.jsx(D,{of:d,selector:`.ui-meter__share`}),`
`,I.jsx(t.h2,{id:`props`,children:`Props`}),`
`,I.jsx(a,{of:c}),`
`,I.jsx(`div`,{className:`crew-docs-scroll`,children:I.jsx(i,{of:c})}),`
`,I.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,I.jsx(k,{css:M}),`
`,I.jsx(g,{rules:A,heading:`Theming`}),`
`,I.jsx(t.h2,{id:`related`,children:`Related`}),`
`,I.jsx(g,{rules:A,heading:`Related`}),`
`,I.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,I.jsx(x,{rules:A}),`
`,I.jsx(C,{rules:A})]})}function F(e={}){let{wrapper:t}={...o(),...e.components};return t?I.jsx(t,{...e,children:I.jsx(P,{...e})}):P(e)}var I;function L(){return(L=e((()=>{I=t(),n(),s(),l(),j(),N(),_(),b(),w(),E(),O(),v(),y()})))()}L();export{F as default};