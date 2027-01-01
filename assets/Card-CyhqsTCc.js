import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Card.stories-B-Rqcpdn.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Card\nimport: "import { Card } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A flat surface that groups related content under an optional heading.\nstories: Core/Card\nrelated: [Alert, Badge, Button, Link]\n---\n\n## Anatomy\n\n1. `.ui-card` — the container: a flat surface fill with a neutral 1px hairline edge, no colour.\n2. `.ui-card__head` — rendered when `title` or `action` is set; wraps on a narrow card.\n3. `.ui-card__heading` — holds the title and question; keeps its space when empty so the action stays right.\n4. `.ui-card__title` — the `h2` heading, semibold.\n5. `.ui-card__question` — optional muted line under the title: the question the card answers.\n6. `.ui-card__action` — optional single control at the right of the head; never shrinks.\n7. `.ui-card__body` — the content; long paths and URLs wrap inside it.\n8. `.ui-card__foot` — optional meta or commit row under a hairline.\n\n## Choosing a variant\n\nCard has one look and no `variant`. Choose whether to use it at all; first match wins.\n\n1. A message about the surface (failed, done, heads up) → `Alert`, not a card.\n2. The state of one row, item or run → `Badge`.\n3. A group of related content with its own heading, or one KPI → `Card`.\n4. Anything else → a plain `<section>` on the page, no surface.\n\nA recessed or flush card is a hook override on an ancestor (`--ui-card-bg`, `--ui-card-edge`), never a new class.\n\n## When to use\n\n### Use for\n\n- A panel on an overview or admin page: a ranked list, a chart, a table, with the question it answers.\n- A KPI tile: a body-only card with a label and one number.\n- A wizard step: the step\'s form in the body, Back/Next in the foot.\n\n### Don\'t use for\n\n- Wrapping a whole page or another card: no cards inside cards.\n- Giving one message a box: use `Alert`.\n- Decoration around content that already has a heading and whitespace.\n\n## Content\n\n- Title: sentence case, at most five words, no full stop.\n- Question: a real question ending in "?", saying what the card answers. Leave it out rather than restate the title.\n- Body: the card\'s own content; an empty state is one sentence in the body ("No deliveries this week."), the title stays.\n- Loading keeps the title and question, with placeholders in the body, so the layout does not jump.\n- An error inside the card is an `Alert variant="bad"` as the body\'s first child, not a red card.\n- Action: one control, a ghost `Button` or a standalone `Link`; more than one belongs in the body.\n- Card does not style links in its head, body or foot: use `Link`, `variant="standalone"` in the action or foot and inline in a sentence. A plain `a` keeps the browser\'s colours.\n- Foot: meta ("Counted 12 minutes ago") or the card\'s commit (a wizard\'s Back/Next), never a second title.\n\n| ✓ Do                                                               | ✕ Don\'t                                                  |\n| ------------------------------------------------------------------ | -------------------------------------------------------- |\n| Title "Best sellers", question "Which plants left the shelves first?" | Title "Best Sellers." with a question "Best sellers" |\n| Body "No deliveries this week." under the title "Deliveries".        | An empty card with no title and no sentence.             |\n| An `Alert` with the error inside the card\'s body.                  | A card with a red border to say it failed.               |\n\n## Accessibility\n\n- The card is a `section` with no accessible name, so a page of cards is not a page of regions. Pass `aria-labelledby` (the title\'s id) when a card must be a landmark.\n- The title is always an `h2`; place cards where an `h2` fits the page outline.\n- `questionId` sets the question\'s id, so a control in the body can `aria-describedby` it.\n- The card is not focusable and has no keyboard behaviour; tab order is action, body, foot, the same as the visual order.\n- Title, question and foot text meet WCAG AA on the fill in both modes; a hook override must keep 4.5:1. The hairline edge is decorative and carries no information.\n\n## Theming\n\nSet a `--ui-card-*` hook on any ancestor; never style `.ui-card` from app CSS. `--ui-card-bg` sets the fill, `--ui-card-edge` the edge and the foot line, `--ui-card-radius` the corners, `--ui-card-pad` the padding, `--ui-card-gap` the space between heading and action, `--ui-card-font` the font family and `--ui-card-foot-justify` the foot alignment.\n\n## Related\n\n- `Alert` — a message about a surface; inside a card, it goes in the body.\n- `Badge` — the state of one item, such as a row in the card\'s body.\n- `Button` — the action slot takes one ghost Button; a commit in the foot takes its normal variant.\n- `Link` — a way to another page, in the action, body or foot.\n\n## Contract\n\n- **card/flat-fill** (error, lint) — No coloured border, top or left stripe, dashed outline or shadow on `.ui-card`. Detect: app CSS selecting `.ui-card` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **card/hooks-not-selectors** (warning, lint) — Restyle through `--ui-card-*` hooks on an ancestor. Detect: any app selector containing `.ui-card`.\n- **card/no-variant** (error, lint) — Card has no tone. Detect: type, `className` is omitted from `CardProperties` and `variant` is not a prop; lint, a `--` modifier class token on the card block written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a selector is exempt, so a quoted name still counts.\n- **card/no-nesting** (warning, lint) — No Card inside a Card. Detect: `<Card` among a Card\'s children.\n- **card/one-action** (warning, lint) — The head holds at most one control. Detect: a fragment, an array, or more than one control (`Button`, `Link`, `button`, `a`, `input`, `select`, `textarea`) in `action`.\n- **card/error-as-alert** (note, review) — A failure inside a card is an `Alert` in the body, not a restyled card.\n- **card/title-short** (note, review) — Title ≤ 5 words, sentence case, no full stop. Detect: word count, trailing `.`.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Card\n    title="Best sellers"\n    question="Which plants left the shelves first in the shops of this town?"\n    foot="Counted 12 minutes ago"\n>\n    Fern, Moss and Ivy make up 54 % of all sales.\n</Card>\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Card\n    title="Watering of north-greenhouse/bench-4/seedlings-and-cuttings"\n    question="Which file draws the butterflies over this bench?"\n>\n    packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow/ButterflyTrailOverlayHorizonGlow.stories.tsx\n</Card>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* Flat fill plus a neutral hairline: surface and bg are too close in
       lightness for the fill alone to separate. Never a coloured edge. */
    .ui-card {
        --_card-pad: var(--ui-card-pad, var(--ui-pad));
        --_card-edge: var(--ui-card-edge, var(--ui-line));

        min-width: 0;
        border: 1px solid var(--_card-edge);
        border-radius: var(--ui-card-radius, var(--ui-radius));
        background: var(--ui-card-bg, var(--ui-surface));
        color: var(--ui-text);
        font-family: var(--ui-card-font, var(--ui-font-ui));
        font-size: var(--ui-fs);
    }

    /* Wraps so a long title takes the line and the action drops under it. */
    .ui-card__head {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        justify-content: space-between;
        gap: 4px var(--ui-card-gap, var(--ui-pad));
        padding: calc(var(--_card-pad) - 2px) var(--_card-pad) 0;
    }

    .ui-card__heading {
        flex: 1 1 12rem;
        min-width: 0;
    }

    .ui-card__title {
        margin: 0;
        color: var(--ui-text);
        font-size: var(--ui-fs);
        font-weight: 600;
        line-height: 1.3;
        overflow-wrap: anywhere;
    }

    .ui-card__question {
        margin: 2px 0 0;
        color: var(--ui-text-3);
        font-size: var(--ui-fs-sm);
        overflow-wrap: anywhere;
    }

    .ui-card__action {
        flex-shrink: 0;
        margin-left: auto;
        white-space: nowrap;
    }

    .ui-card__body {
        padding: calc(var(--_card-pad) - 2px) var(--_card-pad) var(--_card-pad);
        overflow-wrap: anywhere;
    }

    .ui-card__foot {
        display: flex;
        flex-wrap: wrap;
        justify-content: var(--ui-card-foot-justify, space-between);
        gap: var(--ui-gap);
        padding: var(--_card-pad);
        /* Follows the edge hook, so a flush card has no foot line either. */
        border-top: 1px solid var(--_card-edge);
        color: var(--ui-text-2);
        font-size: var(--ui-fs-sm);
    }
}
`})))()}function M(e){let t={h2:`h2`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:u}),`
`,P.jsx(b,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:l}),`
`,P.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,P.jsx(C,{of:c,rules:O}),`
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
`,P.jsx(T,{of:p,selector:`.ui-card`}),`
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