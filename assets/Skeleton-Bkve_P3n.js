import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Skeleton.stories-CAjYmNn_.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./HooksTable-B-2sBZKj.js";var E;function D(){return(D=e((()=>{E='---\ncomponent: Skeleton\nimport: "import { Skeleton } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A flat placeholder at the size of the content on its way, so the page does not jump when it lands.\nstories: Core/Skeleton\nrelated: [Card, KeyValue, Alert]\n---\n\n## Anatomy\n\n1. `.ui-skeleton` — the root `div`: decorative and `aria-hidden` without a `label`, a polite `role="status"` named by it with one. Never wider than its host.\n2. `.ui-skeleton--block` — the default shape: one box, full width and 4rem high unless `width` and `height` say otherwise, with the theme\'s card radius.\n3. `.ui-skeleton--text` — the text shape: a column of lines with half the theme gap between them.\n4. `.ui-skeleton__line` — one row of the text shape at the font height with the control radius; the last of several is 60 % wide.\n\n## Choosing a variant\n\nFirst match wins.\n\n1. The content is a paragraph, a list of facts or a few lines of text → `variant="text"`, with `lines` set to the expected line count.\n2. Anything else (a chart, a table, list rows, a single figure) → `block`, the default, with `height` set to the content\'s height and `width` only when the content is narrower than its host.\n\nA different fill or radius is a hook override on an ancestor (`--ui-skeleton-*`), never a new class.\n\n## When to use\n\nSkeleton holds the place of content that is on its way, at the size that content will have, so the page does not jump when it arrives. Use it when the shape of the result is known: a card\'s chart, a list\'s rows, a block of facts. When the wait has no known shape, or is an action the user started (saving, running), show the busy state on the control that started it instead. When the load failed or came back empty, Skeleton goes: show an `Alert` or the host\'s empty line.\n\n### Use for\n\n- A card body while its data loads.\n- The next page of rows under a list.\n- A figure inside a `KeyValue` value.\n\n### Don\'t use for\n\n- A button\'s pending state.\n- A failed or empty load.\n- A wait longer than a request: a running job wants progress, not a placeholder.\n\n## Content\n\n- A label reads `Loading <the thing the region shows>`, in sentence case, with no ellipsis and no "Please wait".\n- Label one Skeleton per loading region; its siblings stay decorative, so a screen reader hears one "Loading more customers", not three.\n- The label is never drawn, so its length has no visual effect.\n- Skeleton never stays up after the request settles. The host replaces it with its empty line ("No deliveries this week.") or an `Alert` ("The van list is out of reach. Try again.").\n\n| ✓ Do                          | ✕ Don\'t                          |\n| ----------------------------- | -------------------------------- |\n| "Loading deliveries"            | "Loading" (names nothing)        |\n| "Loading the rain per week" | "Loading..." / "Please wait"     |\n| One labelled, siblings hidden | Every row labelled "Loading row" |\n\n## Accessibility\n\n- Without a `label` (an empty one counts as none) the root is `aria-hidden="true"` with no role. With one it is `role="status"` (an implicit polite live region) with that `aria-label`.\n- A status region inserted already filled is not reliably announced; the label is found in browse mode. A host that needs a guaranteed announcement sets `aria-busy="true"` on the region it is loading.\n- Skeleton has no tab stop and adds none; a control in the host\'s head stays reachable while the body loads.\n- Not text, so no text contrast applies. Against the surface the fill (`--ui-line`) measures 1.27:1 in plain dark, 1.32:1 in plain light and 1.27:1 in Dune; the shine (`--ui-surface-2`) 1.09:1, 1.12:1 and 1.09:1. A decorative placeholder is exempt from WCAG 1.4.11\'s 3:1: the label carries the meaning. A stronger fill is a hook override, not a core change.\n- The shimmer is ambient, one pass per 1.4 s with no flashing. Under `prefers-reduced-motion: reduce` core stops it and holds the flat fill, whatever `--ui-skeleton-animation` says (WCAG 2.3.3).\n\n## Theming\n\nSet a `--ui-skeleton-*` hook on any ancestor; never style `.ui-skeleton` from app CSS. `--ui-skeleton-fill` sets the fill (default `--ui-line`), `--ui-skeleton-shine` the moving highlight (default `--ui-surface-2`), `--ui-skeleton-radius` the block\'s corners (default `--ui-radius`), `--ui-skeleton-line-radius` a line\'s corners (default `--ui-radius-sm`) and `--ui-skeleton-animation` the motion (default the core shimmer; `none` makes it static).\n\n## Related\n\n- `Card` — the usual host; Skeleton sits in the card body under the card\'s real title and question.\n- `KeyValue` — the text shape stands in for its rows while they load.\n- `Alert` — what replaces Skeleton when the load fails.\n\n## Contract\n\n- **skeleton/flat-fill** (error, lint) — No border, outline or shadow on `.ui-skeleton*` from app CSS. Detect: app CSS selecting `.ui-skeleton*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **skeleton/hooks-not-selectors** (warning, lint) — Restyle through `--ui-skeleton-*` hooks on an ancestor. Detect: any app selector containing `.ui-skeleton`.\n- **skeleton/variant-prop** (warning, lint) — The shape is the `variant` prop; never write `ui-skeleton--*` by hand. Detect: a `ui-skeleton--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-skeleton--*` selector is exempt, so a quoted name still counts.\n- **skeleton/neutral-fill** (error, review) — `--ui-skeleton-fill` and `--ui-skeleton-shine` stay neutral line or surface tokens, never a tone or accent colour.\n- **skeleton/one-label-per-region** (warning, review) — Label one Skeleton per loading region; its siblings stay decorative.\n- **skeleton/reduced-motion** (error, review) — App or theme CSS never re-enables motion under `prefers-reduced-motion`; a theme\'s `--ui-skeleton-animation` stays ambient, under 1 Hz, with no flashing.\n- **skeleton/size-like-content** (note, review) — `height` (or `lines`) matches the content it stands in for.\n- **skeleton/not-for-failure** (note, review) — Never left up after the request settles; empty and error are the host\'s line or an `Alert`.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Skeleton />\n```\n\n<!-- story: Labelled -->\n\n```tsx\n<Skeleton label="Loading deliveries" />\n```\n\n<!-- story: Text -->\n\n```tsx\n<Skeleton variant="text" lines={3} label="Loading plant care" />\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Skeleton height="6rem" label="Loading deliveries" />\n```\n'})))()}var O;function k(){return(k=e((()=>{O=`@layer reset, ui;

@layer ui {
    /* A flat fill only: no edge, outline or shadow, so it reads as a hole the
       content will fill rather than a card of its own. */
    .ui-skeleton {
        box-sizing: border-box;
        max-width: 100%;
    }

    /* The shimmer is the fallback, not \`none\` as for other components' motion:
       it is how a skeleton says "loading", and the keyframes are core's, so a
       theme could not switch it on without naming them. */
    .ui-skeleton--block,
    .ui-skeleton__line {
        background: linear-gradient(
            90deg,
            var(--ui-skeleton-fill, var(--ui-line)) 0%,
            var(--ui-skeleton-shine, var(--ui-surface-2)) 50%,
            var(--ui-skeleton-fill, var(--ui-line)) 100%
        );
        background-size: 200% 100%;
        animation: var(
            --ui-skeleton-animation,
            ui-skeleton-shimmer 1.4s ease-in-out infinite
        );
    }

    .ui-skeleton--block {
        width: 100%;
        height: 4rem;
        border-radius: var(--ui-skeleton-radius, var(--ui-radius));
    }

    .ui-skeleton--text {
        display: flex;
        flex-direction: column;
        gap: calc(var(--ui-gap) / 2);
    }

    .ui-skeleton__line {
        height: var(--ui-fs);
        border-radius: var(--ui-skeleton-line-radius, var(--ui-radius-sm));
    }

    .ui-skeleton__line:last-child:not(:only-child) {
        width: 60%;
    }

    @keyframes ui-skeleton-shimmer {
        from {
            background-position: 100% 0;
        }

        to {
            background-position: -100% 0;
        }
    }

    /* Wins over the hook on purpose: no theme turns motion back on here. */
    @media (prefers-reduced-motion: reduce) {
        .ui-skeleton--block,
        .ui-skeleton__line {
            animation: none;
            background: var(--ui-skeleton-fill, var(--ui-line));
        }
    }
}
`})))()}function A(e){let t={h2:`h2`,...o(),...e.components};return M.jsxs(M.Fragment,{children:[M.jsx(r,{of:c}),`
`,M.jsx(b,{rules:E}),`
`,M.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,M.jsx(a,{of:l}),`
`,M.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,M.jsx(C,{of:p,rules:E}),`
`,M.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,M.jsx(a,{of:u,sourceState:`none`}),`
`,M.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,M.jsx(m,{rules:E,heading:`Choosing a variant`}),`
`,M.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,M.jsx(m,{rules:E,heading:`When to use`}),`
`,M.jsx(t.h2,{id:`content`,children:`Content`}),`
`,M.jsx(m,{rules:E,heading:`Content`}),`
`,M.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,M.jsx(m,{rules:E,heading:`Accessibility`}),`
`,M.jsx(t.h2,{id:`props`,children:`Props`}),`
`,M.jsx(a,{of:f}),`
`,M.jsx(`div`,{className:`crew-docs-scroll`,children:M.jsx(i,{of:f})}),`
`,M.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,M.jsx(T,{css:O}),`
`,M.jsx(m,{rules:E,heading:`Theming`}),`
`,M.jsx(t.h2,{id:`related`,children:`Related`}),`
`,M.jsx(m,{rules:E,heading:`Related`}),`
`,M.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,M.jsx(y,{rules:E}),`
`,M.jsx(x,{rules:E})]})}function j(e={}){let{wrapper:t}={...o(),...e.components};return t?M.jsx(t,{...e,children:M.jsx(A,{...e})}):A(e)}var M;function N(){return(N=e((()=>{M=t(),n(),s(),d(),D(),k(),h(),v(),S(),w(),g(),_()})))()}N();export{j as default};