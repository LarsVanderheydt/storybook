import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Collapsible.stories-CtOMuzC8.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Collapsible\nimport: "import { Collapsible } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A native disclosure: one summary line the user opens to show more.\nstories: Core/Collapsible\nrelated: [Card, Tabs, Skeleton, ShowMoreList, Menu]\n---\n\n## Anatomy\n\n1. `.ui-collapsible` — the root `details`, with no fill, edge or margin, and an optional neutral top rule through `--ui-collapsible-rule`.\n2. `.ui-collapsible__summary` — the toggle row, the native `summary`: a flat `--ui-surface-2` fill on hover and the `--ui-focus` ring on keyboard focus. The native marker is hidden.\n3. `.ui-collapsible__marker` — the chevron, `aria-hidden`, pointing right while closed and down while open; it sits in the row\'s left padding, on the first line of a wrapped summary.\n4. `.ui-collapsible__label` — the summary text, which wraps, never ellipsised.\n5. `.ui-collapsible__meta` — the muted count right after the label, in `--ui-text-2` with tabular figures; on a narrow row it drops under the label, and a long one wraps.\n6. `.ui-collapsible__body` — the content under the summary, with the gap above it only while open; absent while `lazy` and closed.\n\n## Choosing a variant\n\nCollapsible has one look and two flags. First match wins.\n\n1. The body measures itself (a chart) → `lazy`.\n2. The fold should start open (the first of a list, a short body) → `defaultOpen`.\n3. Anything else → default.\n\nA count goes in `meta`, never in the summary. A rule between stacked folds is the `--ui-collapsible-rule` hook on their parent, never a border from app CSS.\n\nFolds in one list share one left edge. A fold that belongs under another follows it and names it in muted text in its summary ("Spring bulbs, part of Garden"); it is never indented.\n\n## When to use\n\nCollapsible hides secondary detail behind one line the user opens when they need it: a plant\'s soil mix, its care notes, a long diary. Use it when the page reads fine without the content. When the user switches between peer views, use `Tabs`. When the content is the point of the page, show it.\n\n### Use for\n\n- The soil mix of a plant.\n- A plant\'s care notes.\n- Optional form fields.\n\n### Don\'t use for\n\n- Navigation between views: use `Tabs`.\n- The only content of a page: show it.\n- A list whose first items should show: use `ShowMoreList`.\n- A warning the user must see: use an `Alert`.\n- A menu of actions: use a `Menu`.\n\n## Content\n\n- The summary is a noun phrase in sentence case naming what is inside, with no verb and no "Show" or "Click to expand": "Soil mix", "Care notes", "Spring diary". The chevron says it opens.\n- The summary holds phrasing content only: text, `code`, a count. No link, button, input or heading.\n- The meta is a count or a short qualifier with no brackets: "14 parts", "3 watered", "2 of 5 set".\n- A fold of overflow rows may keep the count as its summary ("12 more"), because the count is the subject there.\n- Collapsible has no empty, loading or error state of its own. An empty body says so ("Nothing mixed in yet.") or the fold is left out; a loading body holds a `Skeleton`, a failed one an `Alert`. The summary never shows a spinner.\n\n| ✓ Do                                | ✕ Don\'t                                             |\n| ----------------------------------- | --------------------------------------------------- |\n| summary "Soil mix", meta "14 parts" | "Show soil mix (14)"                                |\n| "Care notes"                     | "Click to expand care notes"                     |\n| "Optional fields", meta "3 fields"  | "Optional fields:" with a bold count in the summary |\n| body "Nothing mixed in yet."      | an empty body under "Soil mix"                      |\n\n## Accessibility\n\n- Native disclosure: `details` and `summary`, with no ARIA added. Chromium exposes the summary as a disclosure (role `DisclosureTriangle`, which screen readers announce as a button) named by its label, with its expanded state; WebKit and Firefox have not been measured.\n- Keyboard: Tab reaches the summary in DOM order; Enter and Space toggle it, and focus stays on it. A closed body stays mounted but hidden, so its controls are out of the tab order and the accessibility tree until it opens; a `lazy` body is not mounted at all while closed.\n- The marker is `aria-hidden`: the open state is announced natively.\n- No heading inside the summary: in some screen readers it strips the button role. Put the heading before the Collapsible.\n- Find in page opens a closed fold on a match in Chromium; a `lazy` body is not mounted, so it gives that up. Use `lazy` for measured content only.\n- Measured contrast, plain dark / plain light / Dune: label and body in `--ui-text` 16.90 / 16.42 / 15.51 on the page and 15.94 / 17.19 / 14.39 on a surface, 14.62 / 15.32 / 13.21 on the hover fill; meta and marker in `--ui-text-2` 9.40 / 8.04 / 8.79 on a surface and 8.62 / 7.17 / 8.07 on the hover fill; the focus ring in `--ui-focus` at least 7.59 / 4.22 / 5.50 against all three fills (3:1 needed).\n\n## Theming\n\nSet a `--ui-collapsible-*` hook on any ancestor; never style `.ui-collapsible` from app CSS. `--ui-collapsible-fg` sets the summary ink (default `--ui-text`), `--ui-collapsible-marker` the chevron ink (default `--ui-text-2`), `--ui-collapsible-bg-hover` the summary\'s hover fill (default `--ui-surface-2`), `--ui-collapsible-rule` the top rule (default `transparent`; set it to the line token on the parent of stacked folds), `--ui-collapsible-gap` the space above the body (default `--ui-gap`) and `--ui-collapsible-indent` the body\'s left inset (default `0`; 18px lines the body up with the label; it insets the content, never a fold in the same list), `--ui-collapsible-pad-block` the summary\'s block padding and the chevron\'s offset (default `4px`, so a taller row keeps the chevron on its first line) and `--ui-collapsible-label-grow` the label\'s flex-grow (default `0`; `1` lets a grid inside the summary span the full row). `--ui-collapsible-transition` is the theme\'s chevron motion; without it the chevron turns at once, as it does under reduced motion.\n\n## Related\n\n- `Card` — the surface a fold usually sits in; Collapsible has no edge, so there is no double edge.\n- `Tabs` — peer views the user switches between, not hidden detail.\n- `Skeleton` — the loading stand-in inside a lazy body.\n- `ShowMoreList` — a list that shows its first items and hides only the rest.\n- `Menu` — actions behind a ⋯ button, not content.\n\n## Contract\n\n- **collapsible/flat-fill** (error, lint) — No border, outline or shadow on `.ui-collapsible*` from app CSS; the optional rule between folds comes only through `--ui-collapsible-rule`. Detect: app CSS selecting `.ui-collapsible*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **collapsible/hooks-not-selectors** (warning, lint) — Restyle through `--ui-collapsible-*` hooks on an ancestor. Detect: any app selector containing `.ui-collapsible`.\n- **collapsible/plain-summary** (error, lint) — No control in `summary` or `meta`: the summary is the toggle button, so a control in it is unreachable or double-activates. Detect: an `a`, `button`, `input`, `select`, `textarea`, `Button` or `Link` anywhere in either prop of a `Collapsible` from `@lsvt/ui`.\n- **collapsible/one-left-edge** (error, lint) — Folds in one list share one left edge; a nested one names its parent in text and is never indented (the body\'s own inset through `--ui-collapsible-indent` is fine). Detect, on an HTML element straight around a `Collapsible` in a `.map` or `.flatMap` callback, by a ternary or `&&` that reads the item: (1) an inline `paddingLeft`, `paddingInlineStart`, `marginLeft` or `marginInlineStart` that is a literal above zero (a CSS variable counts) on one side and zero or nothing on the other; (2) an added class that a `.css` file the module imports gives one of those properties above zero, by class alone. Either passes when the inline style, or a rule matched by the element\'s tag or class in a file the module imports, sets another start padding or margin, a shorthand of one, or a left border, and when a sibling of the fold or of that element renders conditionally. Every other way of indenting a fold is for review.\n- **collapsible/native-disclosure** (error, review) — No `role`, `aria-expanded`, `tabindex` or click handler added around the summary, and no hand-built `div` disclosure beside a Collapsible; the native `details` carries the state.\n- **collapsible/neutral-rule** (error, review) — `--ui-collapsible-rule`, `--ui-collapsible-marker` and `--ui-collapsible-bg-hover` stay neutral line, text or surface tokens (or `transparent`), never a tone or accent colour.\n- **collapsible/lazy-for-measured** (warning, review) — Use `lazy` only for content that measures itself, such as a chart. Text stays mounted, so find in page can open it.\n- **collapsible/summary-names-content** (warning, review) — The summary is a noun phrase naming what is inside, with no "Show", "Click" or colon. A count goes in `meta`.\n- **collapsible/no-empty-fold** (note, review) — With nothing to show, put the empty message in the body or leave the fold out; never a fold that opens onto nothing.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Collapsible summary="Soil mix">Peat 6 · Sand 5 · Bark 3</Collapsible>\n```\n\n<!-- story: WithMeta -->\n\n```tsx\n<Collapsible summary="Soil mix" meta="14 parts">\n    Peat 6 · Sand 5 · Bark 3\n</Collapsible>\n```\n\n<!-- story: Lazy -->\n\n```tsx\n<Collapsible summary="Water by day" lazy>\n    <div>Chart</div>\n</Collapsible>\n```\n\n<!-- story: LongContent -->\n\n```tsx\n<Collapsible\n    summary="Why the fern on bench 4 (north-greenhouse-under-the-second-roof-window) was repotted twice"\n    meta="3 entries"\n>\n    Peat 6 · Sand 5 · Bark 3\n</Collapsible>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* No fill, edge or margin: a fold inside a surface, so the host's Card or
       page gives the edge and the spacing. The top rule is transparent unless a
       host stacking folds sets the hook to a neutral line. */
    .ui-collapsible {
        display: block;
        min-width: 0;
        border-top: 1px solid var(--ui-collapsible-rule, transparent);
        color: var(--ui-text);
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
    }

    /* The inline bleed puts the marker on the body's left edge, so the hover
       fill reaches into the host's padding. The marker sits in the left
       padding, so a wrapped meta stays beside it, under the label. */
    .ui-collapsible__summary {
        --_collapsible-marker: var(--ui-collapsible-marker, var(--ui-text-2));

        position: relative;
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        column-gap: 6px;
        margin-inline: -6px;
        padding: var(--ui-collapsible-pad-block, 4px) 6px
            var(--ui-collapsible-pad-block, 4px) 24px;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-collapsible-fg, var(--ui-text));
        font-weight: 500;
        line-height: var(--ui-line-height);
        list-style: none;
        cursor: pointer;
    }

    .ui-collapsible__summary::-webkit-details-marker {
        display: none;
    }

    .ui-collapsible__summary:hover {
        --_collapsible-marker: var(--ui-text);

        background: var(--ui-collapsible-bg-hover, var(--ui-surface-2));
    }

    .ui-collapsible__summary:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    /* A box one line high, so the chevron centres on the first line of a
       wrapped summary. */
    .ui-collapsible__marker {
        position: absolute;
        top: var(--ui-collapsible-pad-block, 4px);
        left: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 12px;
        height: 1lh;
        color: var(--_collapsible-marker);
    }

    /* A glyph stroke in a neutral ink, pointing right while closed. */
    .ui-collapsible__marker::before {
        content: '';
        width: 5px;
        height: 5px;
        border-right: 1.5px solid currentColor;
        border-bottom: 1.5px solid currentColor;
        transform: rotate(-45deg);
        transition: var(--ui-collapsible-transition, none);
    }

    /* Child combinators, so an open fold never turns a nested closed one's
       chevron. */
    .ui-collapsible[open]
        > .ui-collapsible__summary
        > .ui-collapsible__marker::before {
        transform: translateY(-2px) rotate(45deg);
    }

    /* Wraps, never ellipsised: the summary is what the user decides by. */
    .ui-collapsible__label {
        flex: var(--ui-collapsible-label-grow, 0) 1 auto;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    /* Moves under the label before it shrinks, then wraps like the label. */
    .ui-collapsible__meta {
        flex: 0 1 auto;
        min-width: 0;
        color: var(--ui-text-2);
        font-weight: 400;
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
    }

    /* The gap is padding on the body, so it exists only while open. */
    .ui-collapsible__body {
        min-width: 0;
        padding-top: var(--ui-collapsible-gap, var(--ui-gap));
        padding-left: var(--ui-collapsible-indent, 0);
        line-height: var(--ui-line-height);
        overflow-wrap: anywhere;
    }

    @media (prefers-reduced-motion: reduce) {
        .ui-collapsible__marker::before {
            transition: none;
        }
    }
}
`})))()}function M(e){let t={h2:`h2`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:f}),`
`,P.jsx(b,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:c}),`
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
`,P.jsx(T,{of:u,selector:`.ui-collapsible__label`}),`
`,P.jsx(T,{of:u,selector:`.ui-collapsible__meta`}),`
`,P.jsx(t.h2,{id:`props`,children:`Props`}),`
`,P.jsx(a,{of:l}),`
`,P.jsx(`div`,{className:`crew-docs-scroll`,children:P.jsx(i,{of:l})}),`
`,P.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,P.jsx(D,{css:A}),`
`,P.jsx(m,{rules:O,heading:`Theming`}),`
`,P.jsx(t.h2,{id:`related`,children:`Related`}),`
`,P.jsx(m,{rules:O,heading:`Related`}),`
`,P.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,P.jsx(y,{rules:O}),`
`,P.jsx(x,{rules:O})]})}function N(e={}){let{wrapper:t}={...o(),...e.components};return t?P.jsx(t,{...e,children:P.jsx(M,{...e})}):M(e)}var P;function F(){return(F=e((()=>{P=t(),n(),s(),d(),k(),j(),h(),v(),S(),w(),E(),g(),_()})))()}F();export{N as default};