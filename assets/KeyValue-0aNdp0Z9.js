import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./KeyValue.stories-B8Upnbkf.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O=`---
component: KeyValue
import: "import { KeyValue } from '@lsvt/ui';"
status: beta
summary: The facts about one thing as label and value rows, split by neutral hairlines.
stories: Core/KeyValue
related: [Card, Badge, Chip]
---

## Anatomy

1. \`.ui-key-value\` — the \`dl\`: rows on the host's surface, with no fill, edge, radius or shadow of its own.
2. \`.ui-key-value__pair\` — one row per item, label left and value right; a neutral 1px hairline under every row but the last. Wraps on a narrow host.
3. \`.ui-key-value__label\` — the \`dt\`: the label style, small, tracked and uppercase through CSS only.
4. \`.ui-key-value__value\` — the \`dd\`: the number font with tabular figures, right-aligned; a long value wraps, never truncates.

## Choosing a variant

KeyValue has no \`variant\`. \`layout="inline"\` sets 2–5 short facts about one record (an order's grower, date and travel time) side by side, label above value; anything longer stays in rows. Choose whether to use it at all; first match wins.

1. The rows are many things with the same fields, or the user sorts, filters or compares across rows → a table.
2. One number is the point of the panel and is read at a glance → a stat.
3. The user edits the values → \`Field\` with inputs.
4. A handful of different facts about one thing → \`KeyValue\`.

A stronger divider is a hook override on an ancestor (\`--ui-key-value-line\`), never a new class.

## When to use

KeyValue lists the facts about **one** thing: a plant, an order, a shop. Each row is a different question with one answer. When the rows are **many things** with the same fields, or the user sorts, filters or compares across rows, use a table. When one number is the point of the panel and should be read at a glance, use a stat. Two columns, label and value, is the whole shape: a third column means a table.

### Use for

- The facts of one item, such as a plant's shelf and the pots on order.
- An order's weight, price and travel time on its detail panel.
- The metadata block beside a detail view.

### Don't use for

- A list of orders or plants: use a table.
- A headline figure: use a stat.
- A form: \`Field\` has inputs, KeyValue only shows.

## Content

- A label is a noun phrase in sentence case, with no colon and no full stop; the layout supplies the separation.
- A value is the fact itself: a number, a name, a short list, "Yes" or "No", "None".
- An absent value reads "None" (or "No"), never an empty value, "—" or "N/A".
- Show what the user reads, never an ID alone: "Shop" / "Harbour street", not "shop_4".
- Units go in the value ("42 s", "3.1 MB"), not the label.
- An empty \`items\` renders nothing; the host shows its own empty line ("No plant details yet.") or hides.
- KeyValue has no loading or error state; the host owns them, and a failed load is an \`Alert\` in place of the list.

| ✓ Do                          | ✕ Don't                                          |
| ----------------------------- | ------------------------------------------------ |
| "Pots on the shelf" / "17"   | "Pots on the shelf:" / "17 pots are on the shelf." |
| "Pots on order" / "None" | "Pots on order" / ""                        |
| "Duration" / "4 m 12 s"       | "Duration (s)" / "252"                           |

## Accessibility

- Native semantics: \`dl\`, \`dt\` and \`dd\` give each pair the term and definition roles; no ARIA is added. The \`div\` around each pair is valid HTML inside a \`dl\`.
- When a page has more than one KeyValue, pass \`aria-labelledby\` (the host heading's id, such as a Card title) or \`aria-label\`.
- KeyValue has no tab stop. A link or \`Button\` in a value is reached in DOM order, top to bottom; a label is never focusable.
- Uppercase is CSS only, so a screen reader reads "Pots on the shelf", not letters.
- Label and value meet WCAG AA on the host's fill in both modes; a hook override must keep 4.5:1. The divider is decorative: the term and definition structure already separates the rows.

## Theming

Set a \`--ui-key-value-*\` hook on any ancestor; never style \`.ui-key-value\` from app CSS. \`--ui-key-value-line\` sets the row divider (default \`--ui-line\`), \`--ui-key-value-label-fg\` the label colour, \`--ui-key-value-value-font\` the value's font family, \`--ui-key-value-row-pad\` the row's vertical padding and \`--ui-key-value-gap\` the space between label and value. \`--ui-key-value-inline-gap\` sets the row and column gap of \`layout="inline"\` (default \`12px 40px\`).

## Related

- \`Card\` — the usual host; KeyValue sits flush in its body under the card's title.
- \`Badge\` — a state inside a value, such as "Failed" for an order's last payment; the tone lives on the badge, never on the row.
- \`Chip\` — a short list of tags in a value.

## Contract

- **key-value/flat-fill** (error, lint) — No border, outline or shadow on \`.ui-key-value*\` from app CSS; the row divider is the component's own and changes only through \`--ui-key-value-line\`. Detect: app CSS selecting \`.ui-key-value*\` with \`border*\` (not \`border-radius\`), \`outline*\` or \`box-shadow\`, unless the value is only \`none\` and zero lengths (\`0 none\`, \`0px\`) or, on a \`border\`, \`border-<side>\` or \`outline\` shorthand, it holds a zero width or a \`none\` style (\`0 solid\`, \`1px none\`). A selected block includes its \`--modifier\` and \`__element\` classes, not an app class that only starts with its name, such as one with a \`-row\` suffix.
- **key-value/hooks-not-selectors** (warning, lint) — Restyle through \`--ui-key-value-*\` hooks on an ancestor. Detect: any app selector containing \`.ui-key-value\`.
- **key-value/no-variant** (error, lint) — KeyValue has no tone. Detect: type, \`className\` is omitted from \`KeyValueProperties\` and \`variant\` is not a prop; lint, a \`--\` modifier class token on the key-value block written by hand, in a string or a template, delimited by whitespace or a quote so \`class="…"\` markup counts; in prose only a selector is exempt, so a quoted name still counts.
- **key-value/neutral-divider** (error, review) — \`--ui-key-value-line\` stays a neutral line token or \`transparent\`, never a tone or accent colour. A tone belongs on a \`Badge\` in the value.
- **key-value/not-a-table** (warning, review) — More than two columns, rows of many like items, or sorting belong in a table.
- **key-value/no-blank-value** (note, review) — An absent value reads "None" (or "No"), never an empty value, "—" or "N/A".
- **key-value/label-not-id** (note, review) — Labels and values are what the user reads, never an ID alone; a label is sentence case with no colon and no full stop.

## Snippets

<!-- story: Default -->

\`\`\`tsx
<KeyValue
    items={[
        { key: 'Shelf label', label: 'Shelf label', value: 'north_bench' },
        { key: 'Pots on the shelf', label: 'Pots on the shelf', value: '17' },
        { key: 'Pots on order', label: 'Pots on order', value: 'None' },
    ]}
/>
\`\`\`

<!-- story: LongValue -->

\`\`\`tsx
<KeyValue
    items={[
        {
            key: 'Shelf label',
            label: 'Shelf label',
            value: 'north_bench_row_4_between_the_ferns_and_the_orchids',
        },
        {
            key: 'Sizes sold out',
            label: 'Sizes sold out',
            value: 'Pots of 9 cm, 11 cm, 12 cm, 14 cm, 17 cm, 19 cm; hanging baskets of 21 cm, 24 cm',
        },
    ]}
/>
\`\`\`
`})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* Rows on the host's surface: no fill, edge, radius or shadow of its own. */
    .ui-key-value {
        display: flex;
        flex-direction: column;
        margin: 0;
        color: var(--ui-text);
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
    }

    /* Wraps so a value too long to sit beside its label drops under it at
       full width instead of squeezing the label. The divider is a neutral
       hairline between rows only, never a tone. */
    .ui-key-value__pair {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 2px var(--ui-key-value-gap, var(--ui-pad));
        padding: var(--ui-key-value-row-pad, var(--ui-row-pad)) 0;
        border-bottom: 1px solid var(--ui-key-value-line, var(--ui-line));
    }

    .ui-key-value__pair:last-child {
        border-bottom: 0;
    }

    .ui-key-value__label {
        flex: 0 1 auto;
        min-width: 0;
        color: var(--ui-key-value-label-fg, var(--ui-text-2));
        font-size: var(--ui-label-size);
        font-weight: 500;
        letter-spacing: var(--ui-label-track);
        text-transform: var(--ui-label-case);
        overflow-wrap: anywhere;
    }

    /* Wraps, never truncates: the value is what the row is read for, and is
       often a list or an id someone copies. */
    .ui-key-value__value {
        flex: 1 1 16ch;
        min-width: 0;
        margin: 0;
        font-family: var(--ui-key-value-value-font, var(--ui-font-num));
        font-variant-numeric: tabular-nums;
        text-align: right;
        overflow-wrap: anywhere;
    }

    /* Inline: pairs side by side, label above value, left-aligned, no
       divider; the host draws any rule around the whole row. */
    .ui-key-value[data-layout='inline'] {
        flex-flow: row wrap;
        gap: var(--ui-key-value-inline-gap, 12px 40px);
    }

    .ui-key-value[data-layout='inline'] > .ui-key-value__pair {
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 2px;
        min-width: 0;
        padding: 0;
        border-bottom: 0;
    }

    .ui-key-value[data-layout='inline'] .ui-key-value__value {
        flex: none;
        text-align: left;
    }
}
`})))()}function M(e){let t={code:`code`,h2:`h2`,p:`p`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:c}),`
`,P.jsx(b,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:f}),`
`,P.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,P.jsx(C,{of:u,rules:O}),`
`,P.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,P.jsx(a,{of:p,sourceState:`none`}),`
`,P.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,P.jsx(m,{rules:O,heading:`Choosing a variant`}),`
`,P.jsxs(t.p,{children:[P.jsx(t.code,{children:`layout="inline"`}),`: the facts row above an order's detail.`]}),`
`,P.jsx(a,{of:l}),`
`,P.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,P.jsx(m,{rules:O,heading:`When to use`}),`
`,P.jsx(t.h2,{id:`content`,children:`Content`}),`
`,P.jsx(m,{rules:O,heading:`Content`}),`
`,P.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,P.jsx(m,{rules:O,heading:`Accessibility`}),`
`,P.jsx(T,{of:p,selector:`.ui-key-value__label`}),`
`,P.jsx(T,{of:p,selector:`.ui-key-value__value`}),`
`,P.jsx(t.h2,{id:`props`,children:`Props`}),`
`,P.jsx(a,{of:u}),`
`,P.jsx(`div`,{className:`crew-docs-scroll`,children:P.jsx(i,{of:u})}),`
`,P.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,P.jsx(D,{css:A}),`
`,P.jsx(m,{rules:O,heading:`Theming`}),`
`,P.jsx(t.h2,{id:`related`,children:`Related`}),`
`,P.jsx(m,{rules:O,heading:`Related`}),`
`,P.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,P.jsx(y,{rules:O}),`
`,P.jsx(x,{rules:O})]})}function N(e={}){let{wrapper:t}={...o(),...e.components};return t?P.jsx(t,{...e,children:P.jsx(M,{...e})}):M(e)}var P;function F(){return(F=e((()=>{P=t(),n(),s(),d(),k(),j(),h(),v(),S(),w(),E(),g(),_()})))()}F();export{N as default};