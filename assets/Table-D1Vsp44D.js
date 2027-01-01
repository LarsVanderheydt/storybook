import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Table.stories-DdQe6R4Q.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O="---\ncomponent: Table\nimport: \"import { Table } from '@lsvt/ui';\"\nstatus: beta\nsummary: Rows of the same fields in a labelled scroll region, with column groups, row groups, a row header column, controlled sorting, muted zeros and a row cap.\nstories: Core/Table\nrelated: [Meter, KeyValue, Button, Skeleton, ShowMoreList]\n---\n\n## Anatomy\n\n1. `.ui-table` — the scroll box, a `div` with `role=\"region\"` named by `label` through `aria-label`. It scrolls both ways when the table is wider than it or taller than `--ui-table-max-height`, and only then takes `tabIndex={0}`, measured with a `ResizeObserver`, so a keyboard user can scroll it; a box that fits is no Tab stop.\n2. `.ui-table__table` — the `table`, full width, separate borders with no spacing so sticky cells keep their rules.\n3. `.ui-table__head` — the `thead`, sticky at the top of the scroll box as a whole, so a column group row and the header row under it stay stacked.\n4. `.ui-table__th` — a column header, `th scope=\"col\"`, in `--ui-text-2` at the small size; a column with no group spans both header rows when any column has one. `data-numeric`, `data-align` and `data-group-start` mirror its column. Its own text wraps between words only, inside a `Card` too (an element in it, such as a `Link`, keeps its own wrapping), so a column is never narrower than the longest word of its header and the region scrolls sideways when the columns no longer fit. The sorted header (`aria-sort` `ascending` or `descending`) reads in `--ui-text` at 600. The header over the row header column carries `data-rowheader` and sticks on both axes, above the row headers and the rest of the head, so it stays in the corner after a sideways scroll.\n5. `.ui-table__colgroup` — a column group header, `th scope=\"colgroup\"` spanning its run of columns, in the label size and case. It wraps between words only, like a column header.\n6. `.ui-table__sort` — the native `button` inside a sortable header; the header `th` carries `aria-sort` (`ascending`, `descending`, or `none` until sorted).\n7. `.ui-table__sort-mark` — the `↑` or `↓` after the sorted header's text, in `--ui-font-ui`, `aria-hidden`, as `aria-sort` already says it.\n8. `.ui-table__rowgroup` — a row group's header, `th scope=\"rowgroup\"` across every column, first row of its own `tbody`.\n9. `.ui-table__meta` — the muted text after a row group's label (\"· 12 plants\").\n10. `.ui-table__row` — a body row; hovering it fills its cells with `--ui-table-hover`.\n11. `.ui-table__rowheader` — the `rowHeader` column's cell, `th scope=\"row\"`, sticky on the left with an opaque fill so a sideways scroll keeps the row's name in view. Its text stays on one line (`white-space: nowrap`); on a narrow screen the region scrolls sideways instead of breaking the name. With `rowHeaderWrap` it carries `data-wrap`: the text wraps anywhere and the column gets no narrower than `--ui-table-rowheader-min`. A numeric row header never wraps.\n12. `.ui-table__cell` — a data cell, `td`. A numeric one carries `data-numeric` (tabular figures in `--ui-font-num`, right-aligned, no wrap) and, when its field is the number `0`, `data-zero` (`--ui-text-3`). Text in a non-numeric cell wraps anywhere, never truncates.\n13. `.ui-table__more` — the row after the region holding a secondary `Button` (\"Show all 2,571 plants\") and the cap note; shown only while rows are capped.\n14. `.ui-table__cap-note` — the muted note beside the button (\"Showing 200 of 2,571 plants\"), from `capNote`.\n\n## Choosing a variant\n\nTable has one look and no variant. First match wins.\n\n1. The rows fall into a few named sets (places, teams) → pass `groups`, one `{ label, meta?, rows }` each; `rowCap` does not apply to groups.\n2. A long flat list (thousands of plants) → pass `rows` with `rowCap` (200, for example), `showAllLabel` and `capNote`.\n3. Anything else → pass `rows`.\n\nPass `rowHeaderWrap` when the row headers are long keys or paths with no spaces: they then wrap on a narrow screen, where one line would push the other columns out of view. A header that fits stays on one line. Leave it off for names of a few words. The row header takes its width from the text columns beside it, so keep to one other text column on a narrow screen.\n\nColumns that belong together (Season, Returns) share a `group` and sit next to each other. A different line, padding, hover fill or gap is a hook override on an ancestor (`--ui-table-*`), never a new class.\n\n## When to use\n\nTable shows many records of the same fields, where the reader compares across rows: plants, orders, a list of deliveries. When one record has many facts, use a `KeyValue`. When a few counts make up one whole, use a `Meter`; for a column of shares, put a `Meter` with `layout=\"compact\"` in the column's `cell`, beside the count and percent. When each record carries a long list of its own (a site and the 45 keys it builds), use a list of articles instead, each with a `ShowMoreList`: a table then needs full-width rows.\n\n### Use for\n\n- A plants table, grouped by place.\n- The unsold plants of a greenhouse, capped at 200.\n- A shop's orders and deliveries lists.\n\n### Don't use for\n\n- Layout: Table is for data with headers.\n- One record: use a `KeyValue`.\n- Records that each hold a long list: use a list of articles.\n\n## Content\n\n- `label` names the table and its object: \"Table of the plants\". It is the region's accessible name and is not shown; a visible heading sits above it.\n- `rowHeader` is the column that names each row, usually the first; a link to the record goes in its `cell`.\n- Headers are short nouns in sentence case: \"Unsold\", \"Reserved\". Groups name what their columns count: \"Season\".\n- Pass counts as raw numbers on a `numeric` column; Table prints them with `en-US` grouping (\"2,571\") unless the column has a `cell`. A zero stays in the table, muted, so rows still add up.\n- Zero detection reads the field, and only the number `0` counts (`-0` too, which prints as \"0\"); a string `\"0\"` or a bigint `0n` is not muted. To print a value another way, format it yourself in the column's `cell` and keep the field a number.\n- The default cell prints numbers and strings only. A bigint field renders an empty cell: give its column a `cell`.\n- `rowCap` is rounded down to a whole number. Show all focuses the first revealed row's row header, or that row's first cell when `rowHeader` names no column.\n- Sorting is controlled: Table never sorts. The caller sorts `rows` (or each group's rows), passes the active `sort`, and gets the next one from `onSortChange`: the sorted column flips, another column starts at its `firstDirection` (`descending` for a numeric column, else `ascending`). Per-column comparators and data shapes vary too much for Table to guess them, and the apps that use it already sort upstream.\n- `rowCap` caps flat rows only. Show all keeps the rest shown; to cap again (another greenhouse opens), give the Table a new React `key`.\n- Table has no loading or empty state. While loading the host renders a `Skeleton` in its place; an empty list is a sentence under the section heading (\"No unsold plants.\"); a failed load is an `Alert`.\n\n| ✓ Do                                     | ✕ Don't                                      |\n| ---------------------------------------- | -------------------------------------------- |\n| `grown: 2571` on a numeric column        | `grown: \"2,571\"` as text                     |\n| A zero shown, muted                      | An empty cell for zero                       |\n| `label=\"Table of the plants\"`            | `label=\"Table\"`                              |\n| Rows sorted by the caller, `sort` passed | Unsorted rows and a `sort` that claims order |\n\n## Accessibility\n\n- The scroll box is a `region` named by `label`, so a screen reader can jump to it. It is a Tab stop (`tabIndex={0}`) only while it scrolls: Chromium makes a scrolling box focusable on its own only when nothing inside is, and a sortable header or a link is.\n- Column headers are `th scope=\"col\"`, group headers `scope=\"colgroup\"`, row group headers `scope=\"rowgroup\"` and the `rowHeader` cells `scope=\"row\"`, so each cell is read with its row's name and its column's header.\n- A sortable header is a native `button` inside the `th`; the `th` carries `aria-sort`, and the arrow mark is `aria-hidden`.\n- Show all moves focus to the first revealed row header (`tabIndex={-1}`: no Tab stop, but a click on it later focuses it and draws the ring again), as the click removes the button; its ring sits inside the cell, where the scroll box cannot clip it. The button follows the region in the focus order.\n- Headers use `--ui-text-2` and a zero `--ui-text-3`, both AA on `--ui-bg` in every theme. `--ui-text-3` on `--ui-surface-2` is only 4.5:1 in plain light, so a zero on a hovered row lifts to `--ui-text-2` (measured in `Table.browser.test.tsx`).\n- Focus rings are a 2px `--ui-focus` outline on the region, the sort buttons and the revealed row header.\n\n## Theming\n\nSet a `--ui-table-*` hook on any ancestor; never style `.ui-table` from app CSS. `--ui-table-line` sets the row hairlines (default `--ui-line`), `--ui-table-line-strong` the rule under the header row (default `--ui-line-strong`), `--ui-table-head-fg` the header text (default `--ui-text-2`), `--ui-table-row-pad` the cells' block padding (default `--ui-row-pad`), `--ui-table-bg` the opaque fill of the sticky header and row header column (default `--ui-bg`; set it when the table sits on a surface), `--ui-table-hover` the hovered row's fill (default `--ui-surface-2` at 60% over the table's fill), `--ui-table-rowheader-min` the least width of a row header's text under `rowHeaderWrap` (default `16ch`; near zero lets the column shrink to one character), `--ui-table-group-gap` the space before each column group (default 22px), `--ui-table-zero-fg` a zero's text off hover (default `--ui-text-3`; on a hovered row a zero always lifts to `--ui-text-2`, overriding this hook, to stay AA on the hover fill) and `--ui-table-max-height` the scroll box's height, past which it scrolls with the header pinned (default none). A header or zero colour must stay AA on the table's fill and on the hover fill in both modes.\n\n## Related\n\n- `Meter` — a few counts that make up one whole; often above a Table of the same data. With `layout=\"compact\"`, a share bar inside a cell.\n- `KeyValue` — the facts of one record.\n- `Button` — the secondary Show all button.\n- `Skeleton` — the placeholder while rows load.\n- `ShowMoreList` — the long list of one record, its first items shown.\n\n## Contract\n\n- **table/flat-fill** (error, lint) — No border, outline or shadow on `.ui-table*` from app CSS: rows are separated by hairlines and column groups by a gap, never a vertical rule or a coloured edge. Detect: app CSS selecting `.ui-table*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **table/hooks-not-selectors** (warning, lint) — Restyle through `--ui-table-*` hooks on an ancestor. Detect: any app selector containing `.ui-table`.\n- **table/sort-is-controlled** (error, review) — Table never sorts: pass `rows` already in the order `sort` names, and re-sort in `onSortChange`; a `sort` that does not match the rows' order lies to `aria-sort`.\n- **table/region-label** (error, review) — `label` names what the table lists (\"Plants left on the shelf\"), unique on the page, since it is the region's only name.\n- **table/zero-muted** (warning, review) — Keep `zeroMuted` on and pass zeros as the number `0`, so the cells that need action stand out; turn it off only where a zero is the news.\n- **table/row-header** (error, review) — `rowHeader` names the column that identifies the row; never a count.\n\n## Snippets\n\n<!-- story: RowGroups -->\n\n```tsx\n<Table\n    label=\"Table of the places\"\n    columns={[\n        { key: 'name', header: 'Plant' },\n        { key: 'grown', header: 'Grown', numeric: true },\n        { key: 'unsold', header: 'Unsold', numeric: true },\n    ]}\n    groups={[\n        {\n            label: 'Greenhouse',\n            meta: '· 2 plants',\n            rows: [\n                { name: 'Boston fern', grown: 642, unsold: 124 },\n                { name: 'Aloe', grown: 86, unsold: 0 },\n            ],\n        },\n        {\n            label: 'Outdoors',\n            meta: '· 1 plant',\n            rows: [{ name: 'Lavender', grown: 14031, unsold: 2571 }],\n        },\n    ]}\n    rowKey={(row) => row.name}\n    rowHeader=\"name\"\n/>\n```\n\n<!-- story: Capped -->\n\n```tsx\n<Table\n    label=\"Plants left on the shelf\"\n    columns={[\n        { key: 'label', header: 'Label' },\n        { key: 'checked', header: 'Checked' },\n    ]}\n    rows={Array.from({ length: 250 }, (_, index) => ({\n        label: `plant_label_${index}`,\n        checked: index % 3 === 0 ? 'Yes' : 'No',\n    }))}\n    rowKey={(row) => row.label}\n    rowHeader=\"label\"\n    rowCap={200}\n    showAllLabel={(total) => `Show all ${total} plants`}\n    capNote={(shown, total) => `Showing ${shown} of ${total} plants`}\n/>\n```\n\n<!-- story: WrappedRowHeaders -->\n\n```tsx\n<Table\n    label=\"Table of the label texts\"\n    columns={[\n        { key: 'name', header: 'Text key' },\n        { key: 'place', header: 'Shown on' },\n        { key: 'views', header: 'Views', numeric: true },\n    ]}\n    rows={[\n        {\n            name: 'greenhouse_shelf_label_watering_schedule_for_seedlings_and_cuttings',\n            place: 'Shelf label, under the name of the plant',\n            views: 1204,\n        },\n        {\n            name: 'garden.beds.north.lavender_and_rosemary.label',\n            place: 'Bed list',\n            views: 86,\n        },\n        { name: 'order_total', place: 'Receipt', views: 14031 },\n    ]}\n    rowKey={(row) => row.name}\n    rowHeader=\"name\"\n    rowHeaderWrap\n/>\n```\n"})))()}var A;function j(){return(j=e((()=>{A=`/* Hooks (--ui-table-*) are read with a theme-token fallback; state rules set
   only private --_table-* properties. Hairline rules under rows, no vertical
   rules: a column group starts after a gap. */
@layer reset, ui;

@layer ui {
    .ui-table {
        --_table-bg: var(--ui-table-bg, var(--ui-bg));
        --_table-pad-block: var(--ui-table-row-pad, var(--ui-row-pad));
        --_table-line: var(--ui-table-line, var(--ui-line));
        --_table-hover-mix: color-mix(
            in srgb,
            var(--ui-surface-2) 60%,
            var(--_table-bg)
        );

        min-width: 0;
        max-height: var(--ui-table-max-height, none);
        overflow: auto;
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
    }

    .ui-table:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    .ui-table__table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
    }

    /* The whole head sticks, so a column group row and the row under it stay
       stacked instead of both pinning at top 0. */
    .ui-table__head {
        position: sticky;
        top: 0;
        z-index: 2;
    }

    .ui-table__th,
    .ui-table__colgroup {
        padding: calc(var(--_table-pad-block) / 2) 12px;
        border-block-end: 1px solid
            var(--ui-table-line-strong, var(--ui-line-strong));
        background: var(--_table-bg);
        color: var(--ui-table-head-fg, var(--ui-text-2));
        font-size: var(--ui-fs-sm);
        font-weight: 500;
        line-height: 1.25;
        text-align: start;
        vertical-align: bottom;

        /* A Card body's \`anywhere\` would let auto layout squeeze a column of
           short figures to a few letters of its header. */
        overflow-wrap: normal;
    }

    /* The header over the row header column pins on both axes, above the
       body's row headers (the head's z-index) and the rest of the head. */
    .ui-table__th[data-rowheader] {
        position: sticky;
        left: 0;
        z-index: 1;
    }

    .ui-table__th[aria-sort='ascending'],
    .ui-table__th[aria-sort='descending'] {
        color: var(--ui-text);
        font-weight: 600;
    }

    .ui-table__colgroup {
        border-block-end-color: var(--_table-line);
        font-size: var(--ui-label-size);
        letter-spacing: var(--ui-label-track);
        text-transform: var(--ui-label-case);
    }

    /* Inline, so its text shares the line box of a plain header's. */
    .ui-table__sort {
        display: inline;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        letter-spacing: inherit;
        text-align: inherit;
        cursor: pointer;
    }

    .ui-table__sort:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    .ui-table__sort-mark {
        margin-inline-start: 4px;
        font-family: var(--ui-font-ui);
    }

    .ui-table__rowheader,
    .ui-table__cell {
        padding: var(--_table-pad-block) 12px;
        border-block-end: 1px solid var(--_table-line);
        background: var(--_table-row-bg, transparent);
        color: var(--ui-text);
        text-align: start;
        vertical-align: top;
    }

    /* Long text (a key) wraps rather than widening the table. */
    .ui-table__cell {
        overflow-wrap: anywhere;
    }

    /* Sticky so a narrow scroll keeps the row's name in view; opaque, as the
       cells slide under it. Focused from script after Show all, so its ring
       sits inside the cell, where the scroll box cannot clip it. */
    .ui-table__rowheader {
        position: sticky;
        left: 0;
        z-index: 1;
        background: var(--_table-row-bg, var(--_table-bg));
        font-weight: 500;

        /* On one line: overflow-wrap alone would let auto layout squeeze this
           column to one character; the region scrolls sideways instead. */
        white-space: nowrap;
    }

    /* The floor is what stops that squeeze once the name may break anywhere. */
    .ui-table__rowheader[data-wrap] {
        min-width: var(--ui-table-rowheader-min, 16ch);
        white-space: normal;
        overflow-wrap: anywhere;
    }

    .ui-table__rowheader:focus-visible,
    .ui-table__rowheader:focus,
    .ui-table__cell:focus {
        outline: 2px solid var(--ui-focus);
        outline-offset: -2px;
    }

    .ui-table__th[data-align='end'],
    .ui-table__rowheader[data-align='end'],
    .ui-table__cell[data-align='end'] {
        text-align: end;
    }

    .ui-table__rowheader[data-numeric],
    .ui-table__cell[data-numeric] {
        font-family: var(--ui-font-num);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow-wrap: normal;
    }

    .ui-table__th[data-group-start],
    .ui-table__colgroup[data-group-start],
    .ui-table__rowheader[data-group-start],
    .ui-table__cell[data-group-start] {
        padding-inline-start: var(--ui-table-group-gap, 22px);
    }

    /* A muted zero never sits on the hover fill: on a hovered row it lifts to
       --ui-text-2, as --ui-text-3 on surface-2 is only 4.5:1 in plain light. */
    .ui-table__cell[data-zero],
    .ui-table__rowheader[data-zero] {
        color: var(--_table-zero-fg, var(--ui-table-zero-fg, var(--ui-text-3)));
    }

    .ui-table__row:hover {
        --_table-row-bg: var(--ui-table-hover, var(--_table-hover-mix));
        --_table-zero-fg: var(--ui-text-2);
    }

    .ui-table__rowgroup {
        padding: calc(var(--_table-pad-block) * 2) 12px var(--_table-pad-block);
        border-block-end: 1px solid var(--_table-line);
        color: var(--ui-text);
        font-weight: 600;
        text-align: start;
    }

    .ui-table__meta {
        color: var(--ui-text-3);
        font-weight: 400;
    }

    .ui-table__more {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--ui-gap);
        margin-top: var(--ui-gap);
    }

    .ui-table__cap-note {
        color: var(--ui-text-3);
        font-size: var(--ui-fs-sm);
    }
}
`})))()}function M(e){let t={h2:`h2`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:c}),`
`,P.jsx(b,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:l}),`
`,P.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,P.jsx(C,{of:p,rules:O}),`
`,P.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,P.jsx(a,{of:u,sourceState:`none`}),`
`,P.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,P.jsx(m,{rules:O,heading:`Choosing a variant`}),`
`,P.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,P.jsx(m,{rules:O,heading:`When to use`}),`
`,P.jsx(t.h2,{id:`content`,children:`Content`}),`
`,P.jsx(m,{rules:O,heading:`Content`}),`
`,P.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,P.jsx(m,{rules:O,heading:`Accessibility`}),`
`,P.jsx(T,{of:u,selector:`.ui-table__th`}),`
`,P.jsx(T,{of:u,selector:`.ui-table__cell`}),`
`,P.jsx(T,{of:u,selector:`.ui-table__cell[data-zero]`}),`
`,P.jsx(t.h2,{id:`props`,children:`Props`}),`
`,P.jsx(a,{of:f}),`
`,P.jsx(`div`,{className:`crew-docs-scroll`,children:P.jsx(i,{of:f})}),`
`,P.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,P.jsx(D,{css:A}),`
`,P.jsx(m,{rules:O,heading:`Theming`}),`
`,P.jsx(t.h2,{id:`related`,children:`Related`}),`
`,P.jsx(m,{rules:O,heading:`Related`}),`
`,P.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,P.jsx(y,{rules:O}),`
`,P.jsx(x,{rules:O})]})}function N(e={}){let{wrapper:t}={...o(),...e.components};return t?P.jsx(t,{...e,children:P.jsx(M,{...e})}):M(e)}var P;function F(){return(F=e((()=>{P=t(),n(),s(),d(),k(),j(),h(),v(),S(),w(),E(),g(),_()})))()}F();export{N as default};