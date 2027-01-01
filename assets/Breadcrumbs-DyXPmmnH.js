import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Breadcrumbs.stories-CN2VX4TR.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O=`---
component: Breadcrumbs
import: "import { Breadcrumbs } from '@lsvt/ui';"
status: beta
summary: The trail from the top page to the open one, as links above the page's heading.
stories: Core/Breadcrumbs
related: [Link, Tabs]
---

## Anatomy

1. \`.ui-breadcrumbs\` — the root, a \`nav\` named "Breadcrumb" (or \`label\`). Its text is \`--ui-text-2\` at \`--ui-fs\`, in normal weight. It has no fill, edge or margin: the page sets the space around it, such as 4px between the trail and the heading under it. There is no \`className\`.
2. \`.ui-breadcrumbs__list\` — the \`ol\`, a row that wraps between steps.
3. \`.ui-breadcrumbs__item\` — one \`li\` per step, on a 24px row. An earlier step with an \`href\` is a standalone \`Link\`; an earlier step without one is plain text. The last step is plain text with \`aria-current="page"\`. Before every step but the first, CSS draws a \`/\` in \`--ui-text-3\`.

## Choosing a variant

Breadcrumbs has one look and no variant. First match wins.

1. The page sits under one or more other pages, and the user goes back up → Breadcrumbs: Overview / @acme/plant-shop.
2. There is one way back and no level to show → a standalone \`Link\`: "Back to the list".
3. The views are peers, not levels → \`Tabs\`.

## When to use

One trail per page, above the page's heading. Start at the top page and end at the open one.

### Use for

- A project's page, under a list of projects.
- A plant's page, under its shelf and its greenhouse.

### Don't use for

- The top page itself: it has no page above it.
- The steps of a form or an order: they are not pages to go back to.
- The pages the user came through: the trail shows where the page sits, not the way here.

## Content

- \`items\` go from the top page down to the open one. The last item is the open page.
- Each step has the name of the page it opens, word for word. The last one has the same name as the heading under it.
- An earlier step with no page of its own has no \`href\`, and shows as text. Never give it \`href="#"\`.
- An \`href\` on the last step is not used, so a list built from routes needs no special case.
- A step on another site opens in a new tab, as every \`Link\` does. \`external\` on the item overrides that: \`false\` for an absolute address of the app itself, \`true\` for a separate app on the same site.
- Never type a \`/\`, a \`›\` or an arrow into a label: the separator is drawn.
- A long name wraps and is never cut.
- Empty \`items\` renders nothing. Leave the trail out while the page's name is loading.

| ✓ Do                                           | ✕ Don't                                    |
| ---------------------------------------------- | ------------------------------------------ |
| Overview / Greenhouse / Ferns                  | Home > Back / Ferns page                   |
| A step without a page as \`{ label }\`           | A step without a page with \`href="#"\`      |
| The name of the open page as the last step     | A trail that stops at the page above       |

## Accessibility

- A \`nav\` landmark with an ordered list, as in the WAI-ARIA breadcrumb pattern. When a page has a second trail, give each its own \`label\`.
- \`aria-current="page"\` is on the last step only.
- Tab goes through the links from left to right and skips the steps that are text. Enter follows a link.
- The separator has empty alternative text, so a screen reader does not read it. An older browser that does not know that syntax may read "slash".
- Each step is on a 24px row, so links on wrapped rows keep the target spacing of WCAG 2.5.8.
- At 320px a trail wraps between steps first, then inside a long name. Nothing scrolls sideways.
- Leave 4px clear around a trail inside a clipping container, for the focus ring of its links.
- Measured contrast, plain dark / plain light / Dune, on the page, a Card and the raised fill:
    - Links in the link ink: 10.60 to 12.26 / 5.83 to 6.54 / 7.69 to 9.03.
    - The other steps in \`--ui-text-2\`: 8.62 to 9.97 / 7.17 to 8.04 / 8.07 to 9.47.
    - The separator in \`--ui-text-3\`: 4.96 to 5.73 / 4.67 to 5.24 / 4.74 to 5.56. It carries no meaning, so it has no minimum.

## Theming

Set a \`--ui-breadcrumbs-*\` hook on any ancestor; never style \`.ui-breadcrumbs\` from app CSS.

- \`--ui-breadcrumbs-fg\` sets the ink of the steps that are not links (default \`--ui-text-2\`). Keep it 4.5:1 on the ground and apart from the link ink.
- \`--ui-breadcrumbs-separator\` sets the ink of the \`/\` (default \`--ui-text-3\`).
- \`--ui-breadcrumbs-gap\` sets the space on each side of the \`/\` (default \`--ui-row-pad\`).
- The links take the hooks of \`Link\`.

## Related

- \`Link\` — draws the earlier steps; alone, it is the one way back.
- \`Tabs\` — switches between peer views of one page.

## Contract

- **breadcrumbs/hooks-not-selectors** (warning, lint) — Restyle through \`--ui-breadcrumbs-*\` hooks on an ancestor. Detect: any app selector containing \`.ui-breadcrumbs\`.
- **breadcrumbs/last-is-current** (error, review) — The last item is the open page, since it is the one marked \`aria-current="page"\`. Detect: a last item that names the page above, or a page whose heading has another name.
- **breadcrumbs/no-empty-target** (warning, review) — An earlier step without a page has no \`href\`. Detect: an \`href\` of \`#\` in \`items\`.
- **breadcrumbs/names-match-pages** (note, review) — Each step has the name of the page it opens, with no hand-typed separator.

## Snippets

<!-- story: Default -->

\`\`\`tsx
<Breadcrumbs
    items={[
        { label: 'Overview', href: '#overview' },
        { label: '@acme/plant-shop' },
    ]}
/>
\`\`\`

<!-- story: Deep -->

\`\`\`tsx
<Breadcrumbs
    items={[
        { label: 'Overview', href: '#overview' },
        { label: 'Greenhouse' },
        { label: 'Shelves', href: '#shelves' },
        { label: 'Ferns' },
    ]}
/>
\`\`\`
`})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    .ui-breadcrumbs {
        color: var(--ui-breadcrumbs-fg, var(--ui-text-2));
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
        overflow-wrap: anywhere;
    }

    .ui-breadcrumbs__list {
        display: flex;
        flex-wrap: wrap;
        column-gap: var(--ui-breadcrumbs-gap, var(--ui-row-pad));
        margin: 0;
        padding: 0;
        list-style: none;
    }

    /* A long name wraps under itself, the separator hanging to its left. Each
       row is 24px, so links on wrapped rows keep WCAG 2.5.8's target spacing. */
    .ui-breadcrumbs__item {
        display: flex;
        min-width: 0;
        max-width: 100%;
        padding-block: calc((24px - 1lh) / 2);
    }

    /* The empty alternative text keeps the separator out of what is read
       aloud; a browser without that syntax takes the plain one. */
    .ui-breadcrumbs__item + .ui-breadcrumbs__item::before {
        flex: none;
        margin-inline-end: var(--ui-breadcrumbs-gap, var(--ui-row-pad));
        color: var(--ui-breadcrumbs-separator, var(--ui-text-3));
        content: '/';
        content: '/' / '';
    }
}
`})))()}function M(e){let t={h2:`h2`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:u}),`
`,P.jsx(b,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:c}),`
`,P.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,P.jsx(C,{of:f,rules:O}),`
`,P.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,P.jsx(a,{of:p,sourceState:`none`}),`
`,P.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,P.jsx(m,{rules:O,heading:`Choosing a variant`}),`
`,P.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,P.jsx(m,{rules:O,heading:`When to use`}),`
`,P.jsx(t.h2,{id:`content`,children:`Content`}),`
`,P.jsx(m,{rules:O,heading:`Content`}),`
`,P.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,P.jsx(m,{rules:O,heading:`Accessibility`}),`
`,P.jsx(T,{of:p,selector:`.ui-breadcrumbs`}),`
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