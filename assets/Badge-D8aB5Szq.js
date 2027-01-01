import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Badge.stories-hwu4lytg.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Badge\nimport: "import { Badge } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A short label for the state one item is in, on a flat tone fill with a dot.\nstories: Core/Badge\nrelated: [Chip, Stat, Alert, Card, Button]\n---\n\n## Anatomy\n\n1. `.ui-badge` — the root `span`: a flat tone fill with no edge, stripe or shadow, and the theme\'s small radius (a pill in Dune). It holds a 6px dot in the text colour, drawn by `::before`, then the label. The label is uppercase and tracked through CSS only, on one line, and never truncated.\n2. `.ui-badge--neutral`, `.ui-badge--ok`, `.ui-badge--warn`, `.ui-badge--bad`, `.ui-badge--info` — the tone, set by `variant` and never by hand. Neutral sits on `--ui-surface-2` in `--ui-text-2`; each other tone sits on its soft fill in its ink (`--ui-ok-soft` and `--ui-ok-ink`, and so on; info uses `--ui-accent-soft` and `--ui-accent-ink`).\n\n## Choosing a variant\n\nA Badge says what **state** one item is in: In stock, Failed, Merged. A Chip says what an item **is** or what the view is **filtered by**. If the text would change when the item\'s state changes, use a Badge. If the user can remove it, use a Chip.\n\nInside Badge, first match wins:\n\n1. The item failed, is gone or blocks the user → `bad`: "Wilted", "Out of stock", "2 pests".\n2. It still works but needs action soon → `warn`: "Low supply", "Thirsty", "2 days late".\n3. It is healthy, done or up to date → `ok`: "In stock", "Watered", "Safe to plant out".\n4. It is worth noticing but neither good nor bad → `info`: "Picked", "New", "Running".\n5. Otherwise, including not started, idle or unknown → `neutral`: "Not labelled", "Dormant".\n\nOne state takes one tone everywhere in the app: "In stock" is `ok` on every page. A different fill or ink is a hook override on an ancestor (`--ui-badge-*`), never a new class.\n\n## When to use\n\nBadge shows the state of one item at a glance: a run, a PR, a plant, a delivery. Put it next to the item\'s name, in a table\'s status column or in a card head\'s action slot. When the label says what the item is, use a `Chip`. When the state needs a sentence or an action, use an `Alert`. When it is a figure, use a `Stat`, which can carry a Badge as its verdict.\n\n### Use for\n\n- A plant\'s status in a stock list: In stock, Low supply, Out of stock.\n- A plant\'s label state in a stock table: In stock, Not labelled.\n- A plant\'s health in a card head: Watered, Thirsty, Wilted.\n- A count of pests on a fold\'s summary line: "2 pests".\n\n### Don\'t use for\n\n- A kind, tag or applied filter: use `Chip`.\n- An action or a link: use `Button`; a badge never acts.\n- A message the user must read or act on: use `Alert`.\n- A headline figure: use `Stat`.\n\n## Content\n\n- Write one to three words in sentence case, with no full stop: "Out of stock". The CSS uppercases it; screen readers read it as written.\n- Name the state, not the colour or the code: "Failed", not "Red" or "ERR_2".\n- Count with its noun and plural: "1 pest", "2 pests".\n- Never show an ID alone: "2 days late", not "order_7".\n- With no state, render no badge, never an empty one or "—".\n- Badge has no loading or error state of its own. "Dormant" (neutral) and "Wilted" (bad) are states of the item. A failed load of the page is an `Alert`.\n\n| ✓ Do                         | ✕ Don\'t                                 |\n| ---------------------------- | --------------------------------------- |\n| "Out of stock"             | "OUT OF STOCK" typed in capitals      |\n| "2 pests" as `bad`          | "2" with red as the only signal         |\n| "In stock" as `ok` everywhere | "In stock" as `ok` here and `info` there |\n| "Low supply" as a state      | "Handmade" as a kind (use `Chip`)       |\n\n## Accessibility\n\n- The root is a plain `span` with no role and no tab stop: text in the reading flow, read with its row or summary ("tone, Low supply, 96 sold").\n- The dot is `::before` with empty content, so it is not announced. The uppercase is CSS only, so a screen reader reads the text as written.\n- Colour is never the only signal. The label is the state, and the dot and fill only repeat it (WCAG 1.4.1). The fill measures 1.07 to 1.44:1 on the ground. That is allowed because it is decoration, not the only way to read the state (WCAG 1.4.11).\n- A badge whose state changes while the user waits (Running → Merged) is not a live region. The host announces the change in a `role="status"` region.\n- Badge takes no click and no focus: its type refuses `onClick` and `tabIndex`. An item the user opens is a link or a row action beside the badge.\n- Measured contrast of the label on its fill, plain dark / plain light / Dune: neutral 8.62 / 7.17 / 8.07, ok 8.57 / 6.01 / 9.85, warn 8.27 / 6.63 / 9.06, bad 7.02 / 6.91 / 5.98, info 8.50 / 5.75 / 5.15. All are above 4.5:1 at `--ui-label-size`. A hook override must keep 4.5:1.\n\n## Theming\n\nSet a `--ui-badge-*` hook on any ancestor; never style `.ui-badge` from app CSS.\n\n- Fill and ink per variant:\n    - `--ui-badge-neutral-bg` and `--ui-badge-neutral-fg`, default `--ui-surface-2` and `--ui-text-2`.\n    - `--ui-badge-ok-bg` and `--ui-badge-ok-fg`, default `--ui-ok-soft` and `--ui-ok-ink`.\n    - `--ui-badge-warn-bg` and `--ui-badge-warn-fg`, default `--ui-warn-soft` and `--ui-warn-ink`.\n    - `--ui-badge-bad-bg` and `--ui-badge-bad-fg`, default `--ui-bad-soft` and `--ui-bad-ink`.\n    - `--ui-badge-info-bg` and `--ui-badge-info-fg`, default `--ui-accent-soft` and `--ui-accent-ink`. Dune sets these to its periwinkle.\n- Shape and type:\n    - `--ui-badge-radius` sets the corners (default `--ui-radius-sm`; Dune sets a pill).\n    - `--ui-badge-font` sets the font family (default `--ui-font-ui`).\n    - `--ui-badge-size` sets the font size (default `--ui-label-size`).\n    - `--ui-badge-track` sets the letter spacing (default `--ui-label-track`, so a badge tracks like every other label in the theme).\n    - `--ui-badge-case` sets the text transform (default uppercase).\n- `--ui-badge-dot` sets the dot\'s display (default `block`). Set it to `none` to hide the dot, as the docs page header does.\n\n## Related\n\n- `Chip` — what an item is or what a view is filtered by; the same five tone names, in sentence case, removable.\n- `Stat` — a headline figure; it shows a Badge as its verdict through the `badge` prop.\n- `Alert` — a state that needs a sentence or an action.\n- `Card` — its head\'s action slot holds a Badge for the card\'s verdict.\n- `Button` — an action; a badge never acts.\n\n## Contract\n\n- **badge/flat-fill** (error, lint) — No border, outline or shadow on `.ui-badge*` from app CSS: no coloured edge, top or left stripe, or dashed outline. Detect: app CSS selecting `.ui-badge*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **badge/hooks-not-selectors** (warning, lint) — Restyle through `--ui-badge-*` hooks on an ancestor. Detect: any app selector containing `.ui-badge`.\n- **badge/variant-only** (error, lint) — Tone comes from `variant`: `neutral` | `ok` | `warn` | `bad` | `info`. Detect: a `ui-badge--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-badge--*` selector is exempt, so a quoted name still counts.\n- **badge/tone-fills** (error, review) — A `--ui-badge-*-bg` override stays a soft fill or neutral surface token, never a solid tone or a border colour, and its `-fg` keeps 4.5:1 on it in every theme.\n- **badge/not-a-chip** (warning, review) — A kind, tag or applied filter is a `Chip`, not a Badge. Detect: a Badge whose label comes from a `kind`, `type` or `tag` field, or labels such as Handmade or Imported.\n- **badge/not-a-button** (error, review) — A Badge is never a click target. `BadgeProperties` has no `onClick` or `tabIndex`, so the type refuses those; review that no `role` or other pointer or key handler makes it act like one. An action next to it is a `Button` or a link.\n- **badge/text-says-state** (warning, review) — The label names the state; colour and dot only repeat it. Detect: an empty Badge, a lone number, or a colour word as the label.\n- **badge/one-tone-per-state** (warning, review) — The same state takes the same `variant` on every page; keep the state-to-tone map in one place.\n- **badge/short-label** (note, review) — One to three words in sentence case, no full stop, never an ID alone; the CSS uppercases it.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Badge variant="ok">In stock</Badge>\n```\n\n<!-- story: Variants -->\n\n```tsx\n<Badge variant="warn">Low supply</Badge>\n```\n\n<!-- story: LongContent -->\n\n```tsx\n<Badge variant="neutral">Not labelled since the last delivery</Badge>\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Badge variant="bad">Out of stock</Badge>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    .ui-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 6px;
        border-radius: var(--ui-badge-radius, var(--ui-radius-sm));
        background: var(--_badge-bg);
        color: var(--_badge-fg);
        font-family: var(--ui-badge-font, var(--ui-font-ui));
        font-size: var(--ui-badge-size, var(--ui-label-size));
        font-weight: 500;
        line-height: 1;
        letter-spacing: var(--ui-badge-track, var(--ui-label-track));
        text-transform: var(--ui-badge-case, uppercase);
        white-space: nowrap;
    }

    .ui-badge::before {
        content: '';
        display: var(--ui-badge-dot, block);
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentcolor;
    }

    .ui-badge--neutral {
        --_badge-bg: var(--ui-badge-neutral-bg, var(--ui-surface-2));
        --_badge-fg: var(--ui-badge-neutral-fg, var(--ui-text-2));
    }

    .ui-badge--ok {
        --_badge-bg: var(--ui-badge-ok-bg, var(--ui-ok-soft));
        --_badge-fg: var(--ui-badge-ok-fg, var(--ui-ok-ink));
    }

    .ui-badge--warn {
        --_badge-bg: var(--ui-badge-warn-bg, var(--ui-warn-soft));
        --_badge-fg: var(--ui-badge-warn-fg, var(--ui-warn-ink));
    }

    .ui-badge--bad {
        --_badge-bg: var(--ui-badge-bad-bg, var(--ui-bad-soft));
        --_badge-fg: var(--ui-badge-bad-fg, var(--ui-bad-ink));
    }

    .ui-badge--info {
        --_badge-bg: var(--ui-badge-info-bg, var(--ui-accent-soft));
        --_badge-fg: var(--ui-badge-info-fg, var(--ui-accent-ink));
    }
}
`})))()}function M(e){let t={h2:`h2`,...o(),...e.components};return P.jsxs(P.Fragment,{children:[P.jsx(r,{of:u}),`
`,P.jsx(b,{rules:O}),`
`,P.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,P.jsx(a,{of:c}),`
`,P.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,P.jsx(C,{of:p,rules:O}),`
`,P.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,P.jsx(a,{of:f,sourceState:`none`}),`
`,P.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,P.jsx(m,{rules:O,heading:`Choosing a variant`}),`
`,P.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,P.jsx(m,{rules:O,heading:`When to use`}),`
`,P.jsx(t.h2,{id:`content`,children:`Content`}),`
`,P.jsx(m,{rules:O,heading:`Content`}),`
`,P.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,P.jsx(m,{rules:O,heading:`Accessibility`}),`
`,P.jsx(T,{of:f,selector:`.ui-badge`}),`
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