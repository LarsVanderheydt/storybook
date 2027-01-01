import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./ShowMoreList.stories-qdBcQve0.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: ShowMoreList\nimport: "import { ShowMoreList } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A list that shows its first items, with a button under it for the rest.\nstories: Core/ShowMoreList\nrelated: [Button, Collapsible, Table]\n---\n\n## Anatomy\n\n1. `.ui-show-more-list` — the root, a `div` with no fill, edge or block margin: the host sets the space around it. It reaches 6px into the host\'s padding on both sides, so the text lines up with the host and the focus ring stays clear of it. There is no `className`.\n2. `.ui-show-more-list__list` — the `ul`, named by `label`, in one column unless `--ui-show-more-list-columns` is set.\n3. `.ui-show-more-list__item` — one `li` per shown item, in `--ui-text`, at least 24px high, with no line or fill. Long text wraps anywhere, never truncates. The first item past `cap` takes focus when the list opens, with a 2px ring inside its edge.\n4. `.ui-show-more-list__more` — the row under the list with a ghost `Button`. It is there only when there are more items than `cap`.\n\n## Choosing a variant\n\nShowMoreList has one look and no variant. First match wins.\n\n1. The first few items say what the list holds, and the rest is there for who needs it → ShowMoreList.\n2. The page reads fine with nothing of the list → `Collapsible`, which hides all of it.\n3. The items have the same fields to compare → `Table` with `rowCap`.\n\nShort items in a wide host read better in columns: set `--ui-show-more-list-columns` to `400px auto` on an ancestor. A narrow host then still gets one column.\n\n## When to use\n\nA record carries a long list of its own, and the first items are enough for most readers: the keys a file builds, the files in a change, the tags on a plant.\n\n### Use for\n\n- The 45 keys a file builds, 12 of them at first.\n- The files in a change, under its title.\n- A list of links inside a Card.\n\n### Don\'t use for\n\n- A list a user searches or compares: use a `Table`.\n- Items that all matter, such as errors to fix: show them all.\n- Loading more from a server: ShowMoreList has every item from the start.\n\n## Content\n\n- `label` names the items: "Keys this file builds", not "List". It is not shown.\n- `cap` is rounded down and is at least 1. Pick what fits the place, such as 12 short keys. With one item more than `cap` the button hides a single item, so a slightly higher `cap` may read better.\n- The button says how many items are hidden: "Show 33 more", then "Show fewer". The default text groups a large count: "Show 1,204 more".\n- Name the items when you can, with `moreLabel` and `lessLabel`: "Show 33 more keys", "Show 1 more key", "Show fewer keys". Keep both short: the button cuts a long text off on a phone.\n- `renderItem` gives text, a `code` or a `Link`. One line of content reads best.\n- The list always starts closed. To close it again for another record, give it a new React `key`.\n- ShowMoreList has no empty, loading or error state. The host shows a sentence for an empty list, a `Skeleton` while it loads and an `Alert` when it failed.\n\n| ✓ Do                                 | ✕ Don\'t                              |\n| ------------------------------------ | ------------------------------------ |\n| "Show 33 more keys"                  | "More…"                              |\n| `label="Keys this file builds"`      | `label="List"`                       |\n| All 13 items with `cap={13}`         | `cap={12}` that hides the last one   |\n\n## Accessibility\n\n- A `ul` named by `label`, then the button. The `ul` has `role="list"`, because Safari drops the role of a list without markers.\n- The button has `aria-expanded`, and `aria-controls` with the id of the list. Enter and Space press it, as any native button.\n- Opening moves focus to the first new item (`tabIndex={-1}`: no Tab stop, but a click on it later focuses it and draws the ring again), so a screen reader goes on where the list stopped. Tab then goes to a link in that item, or to the next control.\n- The ring also shows after a mouse press, as it marks where the new items start. With columns the items move between columns, and the ring shows where to go on.\n- Closing with the keyboard keeps focus on the button. After a mouse click it does in Chromium; Safari does not focus a button that is clicked, so there no element has focus. When the shorter list would leave the button off the screen, the page scrolls just far enough to show it.\n- Nothing takes focus when the list mounts.\n- Each item is at least 24px high, so links in neighbouring items keep the target spacing of WCAG 2.5.8.\n- Give the host at least 6px of side padding. In a host against the edge of the screen the 6px reach can make the page scroll sideways.\n- Measured contrast, plain light / plain dark / Dune:\n    - Items in `--ui-text`: 16.48 / 16.83 / 15.51 on the page and 17.27 / 15.91 / 14.39 on a Card.\n    - The button in its ghost ink: 7.72 / 9.96 / 9.47 on the page and 8.09 / 9.41 / 8.79 on a Card.\n    - The focus ring in `--ui-focus`: 4.53 / 8.77 / 6.45 on the page and 4.74 / 8.29 / 5.98 on a Card. 3:1 is needed.\n\n## Theming\n\nSet a `--ui-show-more-list-*` hook on any ancestor; never style `.ui-show-more-list` from app CSS.\n\n- `--ui-show-more-list-columns` sets the columns of the list, as the CSS `columns` value (default `auto`, one column).\n- `--ui-show-more-list-column-gap` sets the space between columns (default 32px).\n- The button takes the hooks of `Button`. Its side padding is 6px here, so its text lines up with the items; a padding hook you set for `Button` wins.\n\n## Related\n\n- `Button` — the ghost button under the list.\n- `Collapsible` — hides its whole body behind one line.\n- `Table` — many records of the same fields; its `rowCap` shows the rest once and does not hide it again.\n\n## Contract\n\n- **show-more-list/hooks-not-selectors** (warning, lint) — Restyle through `--ui-show-more-list-*` hooks on an ancestor. Detect: any app selector containing `.ui-show-more-list`.\n- **show-more-list/label-names-items** (error, review) — `label` says what the items are and is unique on the page, since it is the list\'s only name. Detect: "List", "Items" or the same `label` on two lists.\n- **show-more-list/no-hand-built** (warning, review) — A capped list with a button for the rest is a ShowMoreList. Detect: a `slice` of a list with a hand-wired `aria-expanded` Button after it.\n- **show-more-list/nothing-urgent-hidden** (warning, review) — An item the user must act on always shows. Detect: errors or warnings in `items`.\n\n## Snippets\n\n<!-- story: Labelled -->\n\n```tsx\n<ShowMoreList\n    items={Array.from({ length: 45 }, (_, index) => `pot_label_${index + 1}`)}\n    itemKey={(key) => key}\n    renderItem={(key) => key}\n    cap={12}\n    label="Keys of the pot labels"\n    moreLabel={(hidden) =>\n        `Show ${hidden} more ${hidden === 1 ? \'key\' : \'keys\'}`\n    }\n    lessLabel="Show fewer keys"\n/>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* The bleed keeps the text on the host's left edge while the focus ring
       of an item stays clear of it. */
    .ui-show-more-list {
        min-width: 0;
        margin-inline: -6px;
        color: var(--ui-text);
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
    }

    .ui-show-more-list__list {
        columns: var(--ui-show-more-list-columns, auto);
        column-gap: var(--ui-show-more-list-column-gap, 32px);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    /* Each item is at least 24px, so links in neighbouring items keep WCAG
       2.5.8's target spacing. Long text (a key) wraps, never truncates. */
    .ui-show-more-list__item {
        padding: calc((24px - 1lh) / 2) 6px;
        break-inside: avoid;
        overflow-wrap: anywhere;
    }

    /* Focused from script after a press, so :focus-visible would miss a mouse;
       inset, so no neighbour or column edge covers the ring. */
    .ui-show-more-list__item:focus {
        outline: 2px solid var(--ui-focus);
        outline-offset: -2px;
    }

    /* The button's padding is the items', so its label starts where they do. */
    .ui-show-more-list__more {
        --_btn-pad-x: 6px;

        margin-top: var(--ui-gap);
        scroll-margin-block: var(--ui-gap);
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
`,P.jsx(T,{of:u,selector:`.ui-show-more-list__item`}),`
`,P.jsx(T,{of:u,selector:`.ui-btn`}),`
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