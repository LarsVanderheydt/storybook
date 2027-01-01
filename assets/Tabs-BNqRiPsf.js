import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Tabs.stories-DltJTZJJ.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O="---\ncomponent: Tabs\nimport: \"import { Tabs } from '@lsvt/ui';\"\nstatus: beta\nsummary: A row of tabs that swaps between panels of different content, one panel visible at a time.\nstories: Core/Tabs\nrelated: [SegmentedControl, Card, Collapsible, Table]\n---\n\n## Anatomy\n\n1. `.ui-tabs` — the root `div`. It holds the row and the visible panel, and shrinks with `min-width: 0` so a long row scrolls instead of widening its container.\n2. `.ui-tabs__list` — the `tablist`, named by `aria-label` or `aria-labelledby`. One row of tabs, 2px apart, over a 1px neutral rule (`--ui-tabs-rule`, default `--ui-line`). It never wraps; past its box it scrolls sideways (`overflow-x: auto`) and fades over 40px at each edge that hides tabs, and the rule is drawn inside it, so the scroll never clips a tab's mark.\n3. `.ui-tabs__tab` — one `button role=\"tab\"` with `aria-selected`, the theme's control height (`--ui-ctl-h`), its label in `--ui-text-2` at `--ui-fs`, on one line. The selected one carries `data-active`, ink `--ui-accent-ink` and a 2px `--ui-accent` mark along its bottom, laid over the rule. Under the pointer it takes a flat `--ui-surface-2` fill, and an unselected label lifts to `--ui-text`. A disabled one carries `data-disabled` and `aria-disabled`, fades by `--ui-disabled-opacity` and is never the default while another tab is enabled. Its 2px `--ui-focus` ring is drawn inside it.\n4. `.ui-tabs__panel` — the `tabpanel` of the selected tab, labelled by that tab, text in `--ui-text` at `--ui-fs` and `--ui-line-height`, below the row. It is a Tab stop unless its content starts with a control, and shows a 2px `--ui-focus` ring outside it while it has keyboard focus. Only the selected tab's panel is mounted.\n\n## Choosing a variant\n\nTabs has one look and no variant. First match wins.\n\n1. Each option shows its own content, and only one shows at a time → Tabs: \"Greenhouses\" and \"Market stalls\", each with its own table.\n2. The options narrow or reorder one list or chart that stays on screen → `SegmentedControl`.\n3. The sections can be open together, or the reader scans down them → one `Collapsible` per section, or headings on one page.\n4. The options are pages with their own address → the page's navigation, never Tabs.\n\nA different ink, mark, rule, pad or font is a `--ui-tabs-*` hook on an ancestor, never a new class.\n\n## When to use\n\nTabs splits one card or page section into two to seven views of different content that the user switches between and never needs side by side. Put the Tabs directly inside the Card or section it divides, with nothing between the row and the panel. The row is as wide as its labels; never stretch the tabs to fill it.\n\n### Use for\n\n- A harvest card: Greenhouses, Market stalls.\n- A project's sections: Overview, Components, Notes, Versions, Integrations.\n\n### Don't use for\n\n- A filter over one view: use `SegmentedControl`.\n- Steps the user must go through in order: show the steps on one page.\n- Content the user compares across views: put it in one `Table`.\n- One option: show its content under a heading, with no tab.\n\n## Content\n\n- A tab label is one to three words in sentence case, a noun phrase for what the panel shows: \"Greenhouses\", \"Notes\". Never a verb (\"Show notes\") and never a count written into the label.\n- Labels are unique within a row, and so are values. A value is the tab's key and what `value` matches, and two items sharing one crash the page.\n- `defaultValue` (or `value`) is one of the items' values. Leave it out to start on the first enabled tab, or on the first tab when none is enabled.\n- Name the row for what it divides, through `aria-label` (\"Harvest by place\") or `aria-labelledby` pointing at the card's visible title.\n- A disabled tab says why in its panel's place or nearby (\"The web shop opens in the first week of April\"). Keep it in the row, so the row does not jump when it turns on.\n- Keep the order fixed. A panel with no data shows its own empty text; its tab stays.\n\n| ✓ Do                                   | ✕ Don't                               |\n| -------------------------------------- | ------------------------------------- |\n| \"Greenhouses\", \"Market stalls\"            | \"Show greenhouses\", \"Market stalls (16)\"       |\n| `aria-label=\"Harvest by place\"`      | `aria-label=\"Tabs\"`                   |\n| Tabs that each show a different table  | Tabs that filter the same table       |\n| One value per item                     | Two items with `value: 'a'`           |\n\n## Accessibility\n\n- The WAI-ARIA tabs pattern, built by hand. The row is a `tablist` named by `aria-label` or `aria-labelledby`; TypeScript refuses Tabs without one. Each tab is a `button role=\"tab\"` with `aria-selected`, and `aria-controls` points at its panel while that panel is mounted. The panel is a `tabpanel` with `aria-labelledby` pointing at its tab.\n- Manual activation, by decision: Tabs takes no `activateOnFocus`. Left and Right move focus along the row and wrap at either end, and Home and End go to the first and the last tab. Enter or Space selects the focused tab. Up and Down do nothing in the horizontal row.\n- One Tab stop for the row: the selected tab on first render, then the last tab the arrow keys reached. Tab from the row goes straight to the first control when the panel's content starts with one, and to the panel itself when it starts with anything else, so a keyboard user can read and scroll it.\n- The exception is Safari (WebKit), where plain Tab skips a native button, link, checkbox, radio or file input that has no `tabindex` of its own. From the row it passes a panel that starts with one and holds no other control Tab reaches; Option+Tab reaches it. A panel that starts with a text input, or with an @lsvt/ui control that sets its own `tabindex` (`SegmentedControl`, `Toggle`, a nested Tabs, a scrolling `Table`; not `Button` or `Link`), works with plain Tab, and so do the tabs themselves.\n- What the panel's content starts with is the first thing in DOM order that is shown, however many wrappers deep:\n    - A control: anything Tab reaches, a scrolling `Table` included, a group with one Tab stop (`SegmentedControl`, a nested Tabs) even when that stop is not its first item, or the `<label>` of a control, such as a `Field`'s.\n    - Not a control: text, headings and visually hidden text included, a picture, a chart, a progress bar or a labelled `Skeleton`, a control Tab skips because it is disabled, or nothing at all.\n    - Passed over: anything `aria-hidden`, `inert`, an `input type=\"hidden\"` or hidden by CSS.\n- The panel checks again whenever its content changes, also when that content loads late without a render of Tabs. A panel that has focus when a control lands first keeps it, and the next Tab goes to that control. In server markup every panel is a Tab stop until the page's script runs.\n- A disabled tab is reachable by the arrow keys and announced as disabled; Enter and Space do nothing on it. It is never the default selection while another tab is enabled.\n- Selection is shown by the 2px mark, not by ink alone. The selected and unselected inks are only 1.05 to 1.23:1 apart. The mark is 4.22:1 or more against the ground in every theme, above the 3:1 a state indicator needs (WCAG 1.4.11).\n- The focus ring is 2px `--ui-focus`, drawn inside the tab so the scrolling row never clips it. Keyboard focus scrolls the focused tab clear of the edge fade. First render, a new selection (a click, or a `value` changed from outside) and items added, removed, reordered or replaced do the same for the selected tab, except that a tab in the row with visible keyboard focus is kept in view instead; focus left by a mouse click does not count. They scroll the row only, never the page, and take no focus. A render that changes only labels or panels leaves the row where the reader scrolled it.\n- A tab is the theme's control height (`--ui-ctl-h`): 28px in plain and Dune and 36px in plain comfortable, above the 24px target minimum (WCAG 2.5.8).\n- The colour change takes `--ui-tabs-transition` (plain and Dune set 0.15s), and none under reduced motion.\n- Measured contrast, plain dark / plain light / Dune, on the page, a Card and the raised fill:\n    - Unselected label in `--ui-text-2`: 8.62 to 9.97 / 7.17 to 8.04 / 8.07 to 9.47.\n    - Selected label in `--ui-accent-ink`: 10.60 to 12.26 / 5.83 to 6.54 / 7.69 to 9.03.\n    - Hovered labels on the hover fill: unselected 14.62 / 15.32 / 13.21, selected 10.60 / 5.83 / 7.69. On the raised fill the hover fill matches the ground (1.00:1), so there only the unselected ink lift shows hover. That is decided: the hover fill gets no see-through tint.\n    - Mark in `--ui-accent` against the ground: 7.59 to 8.78 / 4.22 to 4.73 / 7.69 to 9.03.\n    - Focus ring against the ground: 7.59 to 8.78 / 4.22 to 4.73 / 5.50 to 6.45.\n    - Panel text in `--ui-text`: 14.62 or more / 15.32 or more / 13.21 or more.\n    - Disabled label 2.10 to 3.23. That is exempt for an inactive control, and it is why the reason sits nearby.\n\n## Theming\n\nSet a `--ui-tabs-*` hook on any ancestor; never style `.ui-tabs` from app CSS.\n\n- `--ui-tabs-fg` sets the unselected ink (default `--ui-text-2`), `--ui-tabs-fg-hover` an unselected tab's ink under the pointer (default `--ui-text`), and `--ui-tabs-fg-active` the selected ink (default `--ui-accent-ink`), kept under the pointer.\n- `--ui-tabs-mark` sets the selected mark (default `--ui-accent`), and `--ui-tabs-rule` the row's rule (default `--ui-line`).\n- `--ui-tabs-bg-hover` sets the hover fill (default `--ui-surface-2`).\n- `--ui-tabs-pad-y` sets a tab's top and bottom padding (default `0`); the tab grows past `--ui-ctl-h` only when the padding and label need more.\n- `--ui-tabs-font` (default `--ui-font-ui`), `--ui-tabs-track` (default `normal`) and `--ui-tabs-case` (default `none`) set the label's font, tracking and case.\n- `--ui-tabs-transition` sets the colour change (default none; plain and Dune set 0.15s), and it is off under reduced motion.\n- The mark must stay 3:1 against the ground and the inks 4.5:1, in every theme. The rule stays a neutral line.\n\n## Related\n\n- `SegmentedControl` — filters one view in place; Tabs swaps panels of different content.\n- `Card` — the surface Tabs divides; put the Tabs straight in its body.\n- `Collapsible` — sections that may be open together.\n- `Table` — the usual content of a panel.\n\n## Contract\n\n- **tabs/flat-fill** (error, lint) — No border, outline or shadow on `.ui-tabs*` from app CSS: the selected tab's bottom mark is the only coloured edge, never a top or left stripe, a box around a tab, an edged panel or a replacement focus ring. Detect: app CSS selecting `.ui-tabs*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **tabs/hooks-not-selectors** (warning, lint) — Restyle through `--ui-tabs-*` hooks on an ancestor. Detect: any app selector containing `.ui-tabs`.\n- **tabs/unique-values** (error, lint) — Each tab's value is unique; a repeat crashes the page. Detect: a `Tabs` from @lsvt/ui whose `items` is an array literal in which two object literals share a string-literal `value`.\n- **tabs/known-default** (warning, lint) — `defaultValue` and `value` name one of the items, or the first render selects nothing. Detect: a `Tabs` from @lsvt/ui with a string-literal `defaultValue` or `value` that no entry of an array-literal `items` has, when every entry's `value` is a literal.\n- **tabs/not-a-filter** (error, review) — Tabs swaps panels of different content. Options that narrow one view are a `SegmentedControl`, and pages with their own address are navigation.\n- **tabs/mark-stays-the-cue** (error, review) — The selected tab keeps its bottom mark: a `--ui-tabs-mark` value stays 3:1 against the ground in every theme and is never `transparent`, and `--ui-tabs-rule` stays a neutral line.\n- **tabs/hooks-keep-contrast** (error, review) — `--ui-tabs-fg`, `--ui-tabs-fg-hover` and `--ui-tabs-fg-active` overrides keep 4.5:1 on the ground and on the hover fill, in every theme.\n- **tabs/two-to-seven** (warning, review) — Two to seven tabs. One is a heading; more than seven belong in navigation or a select.\n- **tabs/disabled-says-why** (warning, review) — A disabled tab has its reason in view, and stays in the row so the row does not jump.\n- **tabs/short-labels** (note, review) — Labels are one to three words, sentence case, nouns, with no count.\n- **tabs/panel-tab-stop** (note, review) — Tabs decides whether the panel is a Tab stop, again whenever its content changes: not when that content starts with a control, as Tab then goes from the row straight to it (in Safari, Option+Tab when it is a native button, link, checkbox, radio or file input); yes when it starts with text, a picture or a disabled control. Never hide opening text with `aria-hidden` to get the skip.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Tabs\n    aria-label=\"Project sections\"\n    items={[\n        {\n            value: 'overview',\n            label: 'Overview',\n            panel: '48 pages published in 3 languages. 9 are waiting for a photo, 2 are hidden until the spring.',\n        },\n        {\n            value: 'integrations',\n            label: 'Integrations',\n            panel: 'Connected services.',\n            disabled: true,\n        },\n        {\n            value: 'components',\n            label: 'Components',\n            panel: '26 components have no photo yet.',\n        },\n        { value: 'notes', label: 'Notes', panel: 'Team notes.' },\n        { value: 'versions', label: 'Versions', panel: 'Released versions.' },\n    ]}\n/>\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Tabs\n    aria-label=\"Harvest by place\"\n    defaultValue=\"greenhouses\"\n    items={[\n        {\n            value: 'greenhouses',\n            label: 'Greenhouses',\n            panel: (\n                <Table\n                    label=\"Harvest per greenhouse\"\n                    columns={[\n                        { key: 'name', header: 'Greenhouse' },\n                        { key: 'change', header: 'Change', numeric: true },\n                    ]}\n                    rowHeader=\"name\"\n                    rowKey={(row) => row.name}\n                    rows={[\n                        { name: 'NorthGreenhouseSeedlingsAndCuttings', change: -640 },\n                        { name: 'Fern house', change: 87 },\n                        { name: 'Orchid house', change: 24 },\n                        { name: 'Herb house', change: 9 },\n                    ]}\n                />\n            ),\n        },\n        {\n            value: 'stalls',\n            label: 'Market stalls',\n            panel: (\n                <Table\n                    label=\"Harvest per market stall\"\n                    columns={[\n                        { key: 'name', header: 'Market stall' },\n                        { key: 'change', header: 'Change', numeric: true },\n                    ]}\n                    rowHeader=\"name\"\n                    rowKey={(row) => row.name}\n                    rows={[\n                        { name: 'harbour-street-corner-by-the-fountain', change: -640 },\n                        { name: 'hill-road-market', change: 158 },\n                    ]}\n                />\n            ),\n        },\n        {\n            value: 'web',\n            label: 'Web shop',\n            panel: 'The web shop opens in the first week of April.',\n            disabled: true,\n        },\n    ]}\n/>\n```\n"})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    .ui-tabs {
        min-width: 0;
    }

    .ui-tabs__list {
        /* Wider than the 26px between two labels, so the fade always reaches a letter. */
        --_tabs-fade: 40px;

        display: flex;
        gap: 2px;
        overflow-x: auto;
        /* Read by Tabs.tsx too, to scroll a focused or selected tab clear of the fade. */
        scroll-padding-inline: var(--_tabs-fade);
        /* Inside the padding box, so the scroll clip never cuts the tab's mark; the mark paints over it. */
        box-shadow: inset 0 -1px 0 var(--ui-tabs-rule, var(--ui-line));
    }

    /* The only hint of hidden tabs under overlay scrollbars. Only the alpha of a mask counts: --ui-text is its opaque stop. */
    .ui-tabs__list:is([data-overflow-start], [data-overflow-end]) {
        --_tabs-fade-start: var(--ui-text);
        --_tabs-fade-end: var(--ui-text);

        mask-image: linear-gradient(
            90deg,
            var(--_tabs-fade-start),
            var(--ui-text) var(--_tabs-fade),
            var(--ui-text) calc(100% - var(--_tabs-fade)),
            var(--_tabs-fade-end)
        );
    }

    .ui-tabs__list[data-overflow-start] {
        --_tabs-fade-start: transparent;
    }

    .ui-tabs__list[data-overflow-end] {
        --_tabs-fade-end: transparent;
    }

    /* Control height, so a tab row lines up with the buttons beside it; border-box keeps the bottom-underline mark inside it. */
    .ui-tabs__tab {
        box-sizing: border-box;
        min-height: var(--ui-ctl-h);
        padding: var(--ui-tabs-pad-y, 0) 12px;
        border: 0;
        border-bottom: 2px solid var(--_tabs-mark, transparent);
        background: var(--_tabs-bg, transparent);
        color: var(--_tabs-fg, var(--ui-tabs-fg, var(--ui-text-2)));
        font-family: var(--ui-tabs-font, var(--ui-font-ui));
        font-size: var(--ui-fs);
        letter-spacing: var(--ui-tabs-track, normal);
        text-transform: var(--ui-tabs-case, none);
        white-space: nowrap;
        cursor: pointer;
        transition: var(--ui-tabs-transition, none);
    }

    .ui-tabs__tab:hover:not([data-disabled]) {
        --_tabs-bg: var(--ui-tabs-bg-hover, var(--ui-surface-2));
    }

    /* Not on the active tab: that one keeps its accent ink under the pointer. */
    .ui-tabs__tab:hover:not([data-disabled], [data-active]) {
        --_tabs-fg: var(--ui-tabs-fg-hover, var(--ui-text));
    }

    .ui-tabs__tab[data-active] {
        --_tabs-mark: var(--ui-tabs-mark, var(--ui-accent));
        --_tabs-fg: var(--ui-tabs-fg-active, var(--ui-accent-ink));
    }

    .ui-tabs__tab:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: -2px;
    }

    .ui-tabs__tab[data-disabled] {
        opacity: var(--ui-disabled-opacity);
        cursor: not-allowed;
    }

    .ui-tabs__panel {
        padding-top: var(--ui-pad);
        color: var(--ui-text);
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
    }

    .ui-tabs__panel:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
        .ui-tabs__tab {
            transition: none;
        }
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
`,P.jsx(T,{of:u,selector:`.ui-tabs__tab[data-active]`}),`
`,P.jsx(T,{of:u,selector:`.ui-tabs__tab:not([data-active], [data-disabled])`}),`
`,P.jsx(T,{of:u,selector:`.ui-tabs__panel`}),`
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