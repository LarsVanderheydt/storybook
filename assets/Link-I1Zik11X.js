import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-ZhRs7Ns5.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Link.stories-BKFGY-NQ.js";import{a as m,d as h,f as g,i as _,m as v,n as y,o as b,p as x,r as S,t as C}from"./Snippets-Dxq3rmgR.js";import{n as w,t as T}from"./ContrastTable-DmouwxEb.js";import{n as E,t as D}from"./HooksTable-P5zbrvNv.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Link\nimport: "import { Link } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A native anchor to another page or a section of one, in the theme\'s accent ink.\nstories: Core/Link\nrelated: [Button, Card, Alert, Table]\n---\n\n## Anatomy\n\n1. `.ui-link` — the root, a native `a` in `--ui-accent-ink`, `--ui-text` on hover. Font, size and weight come from the text around it. `style` lands on it; there is no `className`. A 2px solid `--ui-focus` ring sits 2px outside it on keyboard focus only. A long link wraps anywhere and is never cut.\n2. `.ui-link__label` — the children, and the part that carries the underline.\n3. `.ui-link__arrow` — rendered only with `external`: an `aria-hidden` ↗ that stays with the last word and is never underlined.\n4. `.ui-link__hint` — rendered only with `external`: visually hidden " (opens in a new tab)", part of the accessible name.\n5. `.ui-link--inline`, `.ui-link--standalone` — the look, set by `variant` and never by hand. Inline is underlined at rest; standalone is underlined on hover only.\n\n## Choosing a variant\n\nA Link **goes** somewhere. A `Button` **does** something on this page. If pressing it changes data or opens a step here, use a Button.\n\nInside Link, first match wins:\n\n1. It sits in a sentence or closes one, as in an `Alert` → `inline`, the default. Accent ink is under 3:1 against body text, and in an info Alert it can be the same colour, so the underline marks it.\n2. Its place already marks it: a Card\'s action or foot, a table\'s name column, a list of links → `standalone`.\n\nAdd `external` in either variant when the target is another site and should open in a new tab.\n\n## When to use\n\n### Use for\n\n- The follow-up at the end of an `Alert`: Open the log.\n- The way on from a `Card`: Open history, in its foot or action.\n- A row\'s name in a `Table`, when the row has its own page.\n- A pull request, a document or a page on another site, with `external`.\n\n### Don\'t use for\n\n- An action on this page: use `Button`.\n- Switching between peer views: use `Tabs`.\n- A target that is missing: render the text without a link.\n\n## Content\n\n- Name the destination: "Open history", "PR #83", "the build log". Never "click here" or "read more".\n- Sentence case, no full stop inside the link.\n- Link the few words that name the target, not the whole sentence.\n- Never type an arrow or "(new tab)" by hand: `external` adds both.\n- Link has no disabled, loading or error state.\n\n| ✓ Do                                          | ✕ Don\'t                                     |\n| --------------------------------------------- | ------------------------------------------- |\n| "Import stopped. Open the log" (last 3 words) | "Click here to see the log"                 |\n| `<Link external>` for a pull request          | `PR #83 ↗` typed into the label           |\n| Plain "No record" when there is no record     | A link with `href="#"`                      |\n\n## Accessibility\n\n- A native `a` with an `href`: Tab reaches it in reading order and Enter follows it. It needs no role or `tabIndex`.\n- An external link\'s name is its text plus "(opens in a new tab)". An `aria-label` replaces both, so leave it out when the visible text is enough; when it is needed, start it with the visible words (WCAG 2.5.3) and end it with "(opens in a new tab)".\n- Visited and active links look like the rest state.\n- In a list of links, leave at least 24px from one row to the next (WCAG 2.5.8).\n- Leave 4px clear around a link inside a clipping container, for the focus ring.\n- Both inks meet WCAG AA on the page, Card and raised fills and all four Alert fills in every theme; the focus ring is at least 3:1 on each. A hook override must keep 4.5:1.\n\n## Theming\n\nSet a `--ui-link-*` hook on any ancestor or in `style`; never style `.ui-link` from app CSS. `--ui-link-fg` sets the ink at rest (default `--ui-accent-ink`) and `--ui-link-fg-hover` the ink on hover (default `--ui-text`). A table\'s name column sets `--ui-link-fg` to `--ui-text`, so a column of names does not turn accent.\n\n## Related\n\n- `Button` — an action on this page; it never navigates.\n- `Card` — its action or foot takes one standalone Link.\n- `Alert` — takes one inline Link, at the end of its body.\n- `Table` — a name column of standalone Links in text ink.\n\n## Contract\n\n- **link/variant-only** (error, lint) — The look comes from `variant`: `inline` | `standalone`. Detect: type, `className` is omitted from `LinkProperties`; lint, a `ui-link--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-link--*` selector is exempt, so a quoted name still counts.\n- **link/hooks-not-selectors** (warning, lint) — Restyle through `--ui-link-*` hooks on an ancestor. Detect: any app selector containing `.ui-link`.\n- **link/goes-somewhere** (warning, review) — A Link navigates; an action is a `Button`. Detect: an `href` of `#` or `javascript:`, or an `onClick` that calls `preventDefault` and changes data.\n- **link/inline-in-text** (warning, review) — A link inside a sentence is `inline`, so it keeps its underline. Detect: `variant="standalone"` with text before or after it in the same sentence.\n- **link/names-target** (note, review) — The text names the destination, with no hand-typed arrow, and an `aria-label` starts with the visible words. Detect: "click here", "here", "read more" or ↗ in the children.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Link href="#log">Open the log</Link>\n```\n\n<!-- story: Standalone -->\n\n```tsx\n<Link href="#history" variant="standalone">\n    Open history\n</Link>\n```\n\n<!-- story: External -->\n\n```tsx\n<Link\n    href="https://github.com/acme/plant-shop/pull/83"\n    variant="standalone"\n    external\n>\n    PR #83\n</Link>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    .ui-link {
        /* Holds the absolute hint, so it never scrolls an outer box. */
        position: relative;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-link-fg, var(--ui-accent-ink));
        text-decoration: none;
        overflow-wrap: anywhere;
    }

    .ui-link--inline {
        --_link-line: underline;
    }

    .ui-link--standalone {
        --_link-line: none;
    }

    .ui-link:hover {
        --_link-line: underline;

        color: var(--ui-link-fg-hover, var(--ui-text));
    }

    .ui-link:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    /* The label carries the underline, so the arrow beside it has none. */
    .ui-link__label {
        text-decoration: var(--_link-line) 1px;
        text-underline-offset: 3px;
    }

    /* Some systems draw this arrow as a coloured emoji. */
    .ui-link__arrow {
        font-variant-emoji: text;
    }

    .ui-link__hint {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
}
`})))()}function M(e){let t={h2:`h2`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:c}),`
`,P.jsx(x,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:l}),`
`,P.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,P.jsx(m,{of:f,rules:O}),`
`,P.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,P.jsx(a,{of:p,sourceState:`none`}),`
`,P.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,P.jsx(h,{rules:O,heading:`Choosing a variant`}),`
`,P.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,P.jsx(h,{rules:O,heading:`When to use`}),`
`,P.jsx(t.h2,{id:`content`,children:`Content`}),`
`,P.jsx(h,{rules:O,heading:`Content`}),`
`,P.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,P.jsx(h,{rules:O,heading:`Accessibility`}),`
`,P.jsx(T,{of:p,selector:`.ui-link`}),`
`,P.jsx(t.h2,{id:`props`,children:`Props`}),`
`,P.jsx(a,{of:u}),`
`,P.jsx(`div`,{className:`crew-docs-scroll`,children:P.jsx(i,{of:u})}),`
`,P.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,P.jsx(D,{css:A}),`
`,P.jsx(h,{rules:O,heading:`Theming`}),`
`,P.jsx(t.h2,{id:`related`,children:`Related`}),`
`,P.jsx(h,{rules:O,heading:`Related`}),`
`,P.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,P.jsx(S,{rules:O}),`
`,P.jsx(C,{rules:O})]})}function N(e={}){let{wrapper:t}={...o(),...e.components};return t?P.jsx(t,{...e,children:P.jsx(M,{...e})}):M(e)}var P;function F(){return(F=e((()=>{P=t(),n(),s(),d(),k(),j(),v(),g(),b(),w(),E(),_(),y()})))()}F();export{N as default};