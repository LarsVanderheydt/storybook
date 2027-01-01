import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./SegmentedControl.stories-CyhVap_R.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O="---\ncomponent: SegmentedControl\nimport: \"import { SegmentedControl } from '@lsvt/ui';\"\nstatus: beta\nsummary: One choice from a few options that filter one view, as a row of buttons inside one neutral edge, each label with an optional count.\nstories: Core/SegmentedControl\nrelated: [Tabs, Chip, Button]\n---\n\n## Anatomy\n\n1. `.ui-segmented` — the root `div role=\"radiogroup\"`, named by `label` through `aria-label`: one row with a 1px neutral edge from `--ui-segmented-edge` (default `--ui-line-ctl`), 2px padding and the control height. It never wraps; past its box it scrolls sideways (`max-width: 100%`, `overflow-x: auto`) with a thin scrollbar, so a classic (Windows, Linux) one covers less of the options.\n2. `.ui-segmented__option` — one `button role=\"radio\"` with `aria-checked`, transparent in `--ui-text-2`. The checked one carries `data-checked` and a flat `--ui-segmented-selected-bg` fill (default `--ui-surface-2`) in `--ui-text` at weight 500; a disabled one carries `data-disabled` and `aria-disabled`, dimmed. Its focus ring is drawn inside it, so the scrolling root never clips it.\n3. `.ui-segmented__label` — the option's name, on one line.\n4. `.ui-segmented__reserve` — an empty `aria-hidden` span inside the label that draws a hidden 500-weight copy of it from `data-label`, so the checked width is reserved and checking an option shifts nothing; no accessible name or text query sees the copy.\n5. `.ui-segmented__count` — the optional count after the label, `en-US` grouping in the number font with tabular figures, always at weight 400 so it reads apart from its label: `--ui-segmented-count-fg` (default `--ui-text-3`) unchecked, the checked ink (`--ui-text`) checked.\n\n## Choosing a variant\n\nSegmentedControl has one look and no variant. First match wins.\n\n1. The choice filters or reorders one list or chart already on screen → SegmentedControl.\n2. The choice swaps whole panels of different content → `Tabs`.\n3. The choice is an action that runs once → a `Button` per action.\n4. The choice is on or off → a `Toggle`.\n\nA different fill, ink, edge or height is a hook override on an ancestor (`--ui-segmented-*`), never a new class.\n\n## When to use\n\nSegmentedControl picks one of two to five options that narrow one view: which keys a list shows, a chart's time range, which runs a table lists. The view stays in place and re-renders. When each option has its own content, use `Tabs`. When the options do not fit a row at the narrowest width a page supports, use a select.\n\n### Use for\n\n- A Show filter over the unsold plants: All / Ready to ship / Needs water, with counts.\n- A dashboard's time range.\n- The filters over a list of orders.\n\n### Don't use for\n\n- Page sections with their own content: use `Tabs`.\n- Labels that describe an item: use a `Chip`, which is never a control.\n- Several independent choices at once: use one `Checkbox` each.\n- More than five options.\n\n## Content\n\n- `label` names what the choice controls: \"Show plants\", \"Time range\". It is the group's accessible name and is not shown, so a visible heading or toolbar label sits near it.\n- An option label is a short phrase in sentence case: \"All\", \"Ready to ship\", \"Needs water\". Labels are unique within a group.\n- Option values are unique within a group: a value is the option's React key and what `value` matches, so two options sharing one both show as checked, and a duplicate warns in development.\n- `count` is the number of items the option keeps; the component prints it (\"2,571\"). Never write the count into the label.\n- Keep the options' order fixed; a zero count stays (\"Needs water 0\"), so the row does not jump.\n- Leave out `value` (and `defaultValue`) only when no option is checked yet; otherwise the first option, usually \"All\", is the default.\n- Controlled or uncontrolled is decided on the first render (`value !== undefined`), as React does for an input, and kept. A later `value={undefined}` is not a clear and does not hand over to `defaultValue`. To clear a controlled group, pass a value no option has, such as `''`: nothing is checked and the first enabled option is the Tab stop.\n- A controlled group checks what `value` says. When the parent does not take the value `onValueChange` hands it, an arrow key still moves focus to the next option, while the check stays where `value` puts it.\n\n| ✓ Do                             | ✕ Don't                        |\n| -------------------------------- | ------------------------------ |\n| `{ label: 'All', count: 2571 }`  | `{ label: 'All (2,571)' }`     |\n| `label=\"Show plants\"`              | `label=\"Segmented control\"`    |\n| Three options that filter a list | Options that each open a panel |\n\n## Accessibility\n\n- The WAI-ARIA radio group pattern, hand-built: the root is a `radiogroup` named by `label`, and each option a `button role=\"radio\"` with `aria-checked`. A screen reader announces \"Show plants, radio group\", then \"All 2,571, radio button, checked, 1 of 3\".\n- An option is a `button` so it is focusable and clickable with no extra handlers; Space checks it, as the pattern asks, and Enter checks it too, as for any button.\n- Roving tabindex: only the checked option is a Tab stop; when none is checked, or the checked one is disabled, the first enabled option is.\n- Left and Up move focus to the previous option and check it, Right and Down to the next, wrapping at either end; Home and End go to the first and the last. In a right-to-left context Left and Right swap; Up and Down do not. The arrow keys skip a disabled option.\n- A disabled option stays in the reading order with `aria-disabled`, never takes focus from the keyboard, and a click on it does nothing.\n- A checked option that is disabled stays checked but is no Tab stop; an arrow key from it, focused by script or pointer, moves to the next or previous enabled option and checks that one.\n- With every option disabled no option is a Tab stop, so the group cannot be reached from the keyboard, as with a disabled native radio group.\n- The count is text inside the option, so the option's name reads the label and then the count, with no `aria-label` override.\n- Unchecked text is `--ui-text-2` on the ground, an unchecked count `--ui-text-3` on the ground and checked text `--ui-text` on `--ui-surface-2`, all AA in every theme; no muted text sits on the checked fill. The edge is `--ui-line-ctl`, 3:1 for a control's boundary.\n- The focus ring is a 2px `--ui-focus` outline drawn 2px inside the option, so a scrolled group shows it whole; focusing an option scrolls it into view.\n\n## Theming\n\nSet a `--ui-segmented-*` hook on any ancestor; never style `.ui-segmented` from app CSS. `--ui-segmented-selected-bg` sets the checked fill (default `--ui-surface-2`), `--ui-segmented-selected-fg` its ink (default `--ui-text`), `--ui-segmented-fg` the unchecked ink (default `--ui-text-2`), `--ui-segmented-count-fg` an unchecked count's ink (default `--ui-text-3`; a checked count takes the checked ink), `--ui-segmented-fg-hover` an unchecked option's ink under the pointer (default `--ui-text`), `--ui-segmented-edge` the group's edge (default `--ui-line-ctl`), `--ui-segmented-height` its height (default `--ui-ctl-h`), `--ui-segmented-radius` its corners (default `--ui-radius-sm`; options take half), `--ui-segmented-pad-x` an option's side padding (default 10px) and `--ui-segmented-transition` the colour change (default none, off under reduced motion). The checked ink must stay 4.5:1 on the checked fill, and the edge a neutral line, never a colour.\n\n## Related\n\n- `Tabs` — switches between panels of different content; SegmentedControl filters one view.\n- `Chip` — labels an item; never a control.\n- `Button` — runs an action once.\n\n## Contract\n\n- **segmented-control/flat-fill** (error, lint) — No border, outline or shadow on `.ui-segmented*` from app CSS: the group's one edge is neutral and the checked option a flat fill, never a coloured border or an accent stripe. Detect: app CSS selecting `.ui-segmented*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **segmented-control/hooks-not-selectors** (warning, lint) — Restyle through `--ui-segmented-*` hooks on an ancestor. Detect: any app selector containing `.ui-segmented`.\n- **segmented-control/not-tabs** (error, review) — A SegmentedControl filters one view; options that each show their own content are `Tabs`, and a label on an item is a `Chip`.\n- **segmented-control/checked-ink** (error, review) — The checked option's label and count never take a muted ink: a `--ui-segmented-selected-fg` value stays 4.5:1 on the checked fill in both modes.\n- **segmented-control/count-prop** (warning, review) — A count is the option's `count`, never text written into its `label`.\n- **segmented-control/few-options** (note, review) — Two to five options that fit a row at the page's narrowest width; more belong in a select.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<SegmentedControl\n    label=\"Show plants\"\n    options={[\n        { value: 'all', label: 'All', count: 2571 },\n        { value: 'ready', label: 'Ready to ship', count: 2183 },\n        { value: 'water', label: 'Needs water', count: 388 },\n    ]}\n    value=\"all\"\n/>\n```\n\n<!-- story: Disabled -->\n\n```tsx\n<SegmentedControl\n    label=\"Time range\"\n    options={[\n        { value: 'day', label: 'Day' },\n        { value: 'week', label: 'Week', disabled: true },\n        { value: 'month', label: 'Month' },\n        { value: 'year', label: 'Year' },\n    ]}\n    value=\"day\"\n/>\n```\n"})))()}var A;function j(){return(j=e((()=>{A=`/* Hooks (--ui-segmented-*) are read with a theme-token fallback; state rules
   set only private --_segmented-* properties, so a hook on an ancestor wins. */
@layer reset, ui;

@layer ui {
    /* A row that outgrows its box scrolls inside it and never wraps. */
    .ui-segmented {
        display: inline-flex;
        box-sizing: border-box;
        max-width: 100%;
        /* min-height: a classic scrollbar grows the root instead of squeezing the options. */
        min-height: var(--ui-segmented-height, var(--ui-ctl-h));
        padding: 2px;
        overflow-x: auto;
        scrollbar-width: thin;
        border: 1px solid var(--ui-segmented-edge, var(--ui-line-ctl));
        border-radius: var(--ui-segmented-radius, var(--ui-radius-sm));
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
        vertical-align: middle;
    }

    .ui-segmented__option {
        display: inline-flex;
        flex: none;
        align-items: center;
        /* Root height less its 2px padding and 1px border on both sides. */
        height: calc(var(--ui-segmented-height, var(--ui-ctl-h)) - 6px);
        gap: 6px;
        margin: 0;
        padding: 0 var(--ui-segmented-pad-x, 10px);
        border: 0;
        border-radius: calc(
            var(--ui-segmented-radius, var(--ui-radius-sm)) / 2
        );
        background: var(--_segmented-bg, transparent);
        color: var(--_segmented-fg, var(--ui-segmented-fg, var(--ui-text-2)));
        font: inherit;
        font-weight: var(--_segmented-weight, 400);
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        transition: var(--ui-segmented-transition, none);
    }

    .ui-segmented__option:hover:not([data-checked], [data-disabled]) {
        --_segmented-fg: var(--ui-segmented-fg-hover, var(--ui-text));
    }

    /* Label and count both take the checked ink: no muted text on surface-2. */
    .ui-segmented__option[data-checked] {
        --_segmented-bg: var(--ui-segmented-selected-bg, var(--ui-surface-2));
        --_segmented-fg: var(--ui-segmented-selected-fg, var(--ui-text));
        --_segmented-count-fg: var(--_segmented-fg);
        --_segmented-weight: 500;
    }

    /* Drawn inside the option, as the scrolling root clips anything outside. */
    .ui-segmented__option:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: -2px;
    }

    .ui-segmented__option[data-disabled] {
        opacity: var(--ui-disabled-opacity);
        cursor: not-allowed;
    }

    /* The reserve's hidden 500-weight copy sets the width, so checking shifts nothing. */
    .ui-segmented__label {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        color: inherit;
    }

    .ui-segmented__reserve {
        height: 0;
        overflow: hidden;
        font-weight: 500;
        visibility: hidden;
    }

    .ui-segmented__reserve::before {
        content: attr(data-label);
    }

    /* Muted on the ground and at 400 even when checked, so it reads apart from its label. */
    .ui-segmented__count {
        color: var(
            --_segmented-count-fg,
            var(--ui-segmented-count-fg, var(--ui-text-3))
        );
        font-family: var(--ui-font-num);
        font-variant-numeric: tabular-nums;
        font-weight: 400;
    }

    @media (prefers-reduced-motion: reduce) {
        .ui-segmented__option {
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
`,P.jsx(T,{of:u,selector:`.ui-segmented__label`}),`
`,P.jsx(T,{of:u,selector:`.ui-segmented__count`}),`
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