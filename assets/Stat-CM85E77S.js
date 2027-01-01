import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Stat.stories-NHhwNUde.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Stat\nimport: "import { Stat } from \'@lsvt/ui\';"\nstatus: beta\nsummary: One headline figure: its label, the value, and what changed, on a flat tile.\nstories: Core/Stat\nrelated: [Card, KeyValue, Badge, Skeleton]\n---\n\n## Anatomy\n\n1. `.ui-stat` — the root `div`: a tile on `--ui-surface` with a neutral 1px hairline and the theme radius, as `Card`. A column of label, row and hint.\n2. `.ui-stat--hero` — the hero tile: the fill rises to `--ui-surface-2` and the muted inks to `--ui-text-2`. The edge stays the same hairline.\n3. `.ui-stat__label` — the label style, small, tracked and uppercase through CSS only; wraps, never truncates.\n4. `.ui-stat__row` — the value on the left and any `Badge` on the right, at least the control height and one line of the figure so a row of tiles lines up, with a value or without; wraps on a narrow tile and the badge drops under the value.\n5. `.ui-stat__value` — the figure in the number font with tabular figures; a long one wraps, never ellipsised.\n6. `.ui-stat__unit` — the unit after the value, in the small UI font and `--ui-text-2`.\n7. `.ui-stat__hint` — the last line: the delta, a separator and the hint, in the muted ink.\n8. `.ui-stat__sep` — the `·` between delta and hint, only when both are given; `aria-hidden`.\n9. `.ui-stat__delta` — what changed, at weight 500, in text colour only: no fill, edge or stripe.\n10. `.ui-stat__delta--up`, `.ui-stat__delta--down` — the direction: up in `--ui-ok-ink`, down in `--ui-bad-ink`.\n11. `.ui-stat__delta--good`, `.ui-stat__delta--bad`, `.ui-stat__delta--neutral` — the tone, which overrides the direction: good in `--ui-ok-ink`, bad in `--ui-bad-ink`, neutral in the muted ink.\n\n## Choosing a variant\n\nStat has one look and a `hero` flag. First match wins.\n\n1. The figure is the one a page leads with → `hero`, once per row of Stats.\n2. Anything else → default.\n\nA tone on what changed is the delta\'s `tone`, never a coloured tile. A figure with a state of its own takes its ink from a node passed as `value`. A different fill or edge is a hook override on an ancestor (`--ui-stat-*`), never a new class.\n\n## When to use\n\nStat shows one figure the user reads at a glance: a share, a count, a median, with what changed since last time. Use a row of Stats at the top of a page for its headline numbers. When the panel is the facts about one thing, several values of equal weight, use `KeyValue`. When the figure only makes sense as a trend, show a chart. When the numbers are many like rows the user compares, use a table.\n\n### Use for\n\n- A shop\'s tiles for the week.\n- An order\'s total price at the head of its detail.\n- The count of open orders.\n\n### Don\'t use for\n\n- A list of facts: use `KeyValue`.\n- A status with no figure: use a `Badge`.\n- A running job\'s progress: use a progress bar.\n- An editable number: use `Field` with an input.\n\n## Content\n\n- A label is a noun phrase in sentence case, with no colon: "Rain water used", "Oldest open order".\n- The value is preformatted by the caller, with thousands separators and fixed decimals ("62.5", "1,350"); the unit goes in `unit` ("%", "days").\n- A delta carries sign, amount, unit and period: "+2.4 pts on last week", "−0.6 on last week". Use the minus sign `−`.\n- `children` is one small inline chart of the same figure, drawn under the hint: a split bar and its legend. It holds no controls.\n- A hint says what the figure is made of: "750 of 1,200 litres".\n- With nothing counted, leave out `value` and say why in `hint`: "No orders open today".\n- A badge is a short verdict: "Safe to plant out", "Refill in 2 days".\n- Stat has no loading or error state. While loading the host renders a `Skeleton` at the tile\'s height in its place; a failed load is an `Alert` in place of the row of tiles, never a Stat with "Error" as its value.\n\n| ✓ Do                                      | ✕ Don\'t                                      |\n| ----------------------------------------- | -------------------------------------------- |\n| "Oldest open order" / "12" / unit "days" | "Oldest open order:" / "12 days" in `value` |\n| "+2.4 pts on last week" with `tone="good"`   | "+2.4" with green as the only signal         |\n| "No orders open today", no value        | value "0" or "—" when nothing was counted    |\n| "Shop" / "Harbour street"       | "shop_4" as a label or value                |\n\n## Accessibility\n\n- No role and no tab stop: a plain `div` of text read in order, label, value, unit, delta, hint ("Rain water used 62.5 % +2.4 pts on last week · 750 of 1,200 litres"). A link the host puts after it is reached in DOM order.\n- The separator is `aria-hidden`, so a screen reader does not say "dot". Uppercase on the label is CSS only.\n- A row of Stats is the host\'s: wrap it in a `section` with an `aria-label` ("This week").\n- Colour is never the only signal: `delta.text` carries the sign and unit. In Dune `--ui-ok-ink` is cream, close to the body text, so the sign is what tells up from down (WCAG 1.4.1).\n- Measured contrast, plain dark / plain light / Dune: value on the tile 15.94 / 17.19 / 14.39; label and unit 9.40 / 8.04 / 8.79; deltas in `--ui-ok-ink` 11.68 / 6.73 / 13.12 and `--ui-bad-ink` 9.10 / 8.12 / 6.71, all above 6:1 on the hero fill too. The hint in `--ui-text-3` is 5.42 / 5.27 / 5.14 on the tile and 5.00 / 4.69 / 4.72 on the hero fill; the hero\'s hint and neutral delta still step up to `--ui-text-2` (8.62 / 7.17 / 8.07), so they read as firmly as the hero\'s value.\n\n## Theming\n\nSet a `--ui-stat-*` hook on any ancestor; never style `.ui-stat` from app CSS. `--ui-stat-bg` sets the tile fill (default `--ui-surface`), `--ui-stat-hero-bg` the hero fill (default `--ui-surface-2`), `--ui-stat-edge` the hairline (default `--ui-line`), `--ui-stat-radius` the corners (default `--ui-radius`), `--ui-stat-pad` the padding (default `--ui-pad`), `--ui-stat-gap` the space between lines (default `--ui-gap`), `--ui-stat-hint-fg` the muted ink of a default tile (default `--ui-text-3`), `--ui-stat-hero-hint-fg` the hero\'s muted ink (default `--ui-text-2`) and `--ui-stat-value-font` the figure\'s font family (default `--ui-font-num`). A hero tile reads only `--ui-stat-hero-hint-fg`, so an ancestor\'s `--ui-stat-hint-fg` leaves it unchanged; set both to change the muted ink of every tile.\n\n## Related\n\n- `Card` — a panel with a title and body; Stat is a tile of its own, never nested in a Card.\n- `KeyValue` — many facts about one thing, of equal weight.\n- `Badge` — the verdict in the row, through the `badge` prop.\n- `Skeleton` — the loading stand-in at the tile\'s height.\n\n## Contract\n\n- **stat/flat-fill** (error, lint) — No border, outline or shadow on `.ui-stat*` from app CSS; the tile\'s hairline is the component\'s own and changes only through `--ui-stat-edge`. Detect: app CSS selecting `.ui-stat*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **stat/hooks-not-selectors** (warning, lint) — Restyle through `--ui-stat-*` hooks on an ancestor. Detect: any app selector containing `.ui-stat`.\n- **stat/hero-prop** (warning, lint) — Hero is the `hero` prop; never write `ui-stat--*` by hand. Detect: a `ui-stat--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-stat--*` selector is exempt, so a quoted name still counts.\n- **stat/neutral-tile** (error, review) — `--ui-stat-edge`, `--ui-stat-bg` and `--ui-stat-hero-bg` stay neutral line or surface tokens (or `transparent`), never a tone or accent colour; good or bad news lives on the delta or a `Badge`.\n- **stat/delta-says-direction** (warning, review) — `delta.text` carries the sign and unit ("+2.4 pts"); colour is never the only signal.\n- **stat/tone-says-meaning** (warning, review) — Set `tone` whenever down is good or up is bad (fewer frozen pots, an older open order); direction alone colours up green and down red.\n- **stat/one-hero** (note, review) — At most one hero per row of Stats.\n- **stat/value-preformatted** (note, review) — `value` is the formatted figure with separators and fixed decimals; the unit goes in `unit`, never in `value` or `label`. A node is fine when it draws that one figure, such as a count-up or a toned number.\n- **stat/children-chart** (warning, review) — `children` is one small inline chart of the same figure, with a text alternative and no control in it.\n- **stat/no-blank-figure** (note, review) — With nothing counted, omit `value` and say why in `hint` ("No orders open today"), never "0", "—" or "N/A".\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Stat\n    label="Rain water used"\n    value="62.5"\n    unit="%"\n    delta={{ direction: \'up\', text: \'+2.4 pts on last week\' }}\n    tone="good"\n    hint="750 of 1,200 litres"\n/>\n```\n\n<!-- story: WithBadge -->\n\n```tsx\n<Stat\n    label="Frost-free nights"\n    value="23"\n    badge={{ variant: \'ok\', text: \'Safe to plant out\' }}\n/>\n```\n\n<!-- story: NoData -->\n\n```tsx\n<Stat label="Oldest open order" hint="No orders open today" />\n```\n\n<!-- story: LongContent -->\n\n```tsx\n<Stat\n    label="Rain water used across every plant-shop greenhouse this year"\n    value="1,350,726,480"\n    delta={{ direction: \'up\', text: \'+9,350 since the spring opening\' }}\n    hint="Read from 118 of 125 greenhouses with a working meter"\n/>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* Flat fill plus a neutral hairline, as Card: surface and bg are too close
       in lightness for the fill alone. Never a coloured edge or stripe. */
    .ui-stat {
        --_stat-muted: var(--ui-stat-hint-fg, var(--ui-text-3));

        display: flex;
        flex-direction: column;
        gap: var(--ui-stat-gap, var(--ui-gap));
        box-sizing: border-box;
        min-width: 0;
        padding: var(--ui-stat-pad, var(--ui-pad));
        border: 1px solid var(--ui-stat-edge, var(--ui-line));
        border-radius: var(--ui-stat-radius, var(--ui-radius));
        background: var(--ui-stat-bg, var(--ui-surface));
        color: var(--ui-text);
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
    }

    /* A fill change only: the edge stays the neutral hairline. text-3 on
       surface-2 only just clears AA, so the hero's muted inks step up to
       text-2. */
    .ui-stat--hero {
        --_stat-muted: var(--ui-stat-hero-hint-fg, var(--ui-text-2));

        background: var(--ui-stat-hero-bg, var(--ui-surface-2));
    }

    .ui-stat__label {
        color: var(--ui-text-2);
        font-size: var(--ui-label-size);
        font-weight: 500;
        letter-spacing: var(--ui-label-track);
        text-transform: var(--ui-label-case);
        overflow-wrap: anywhere;
    }

    /* The floor, the taller of the control height and the figure's line, keeps a
       row of tiles level when one has a badge, or no value; it wraps so a
       narrow tile drops the badge under. */
    .ui-stat__row {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: var(--ui-gap);
        min-height: max(var(--ui-ctl-h), var(--ui-fs-stat));
    }

    /* Wraps, never ellipsised: a figure cut in half is a wrong figure. */
    .ui-stat__value {
        min-width: 0;
        font-family: var(--ui-stat-value-font, var(--ui-font-num));
        font-size: var(--ui-fs-stat);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        letter-spacing: -0.02em;
        line-height: 1;
        overflow-wrap: anywhere;
    }

    .ui-stat__unit {
        margin-left: 4px;
        color: var(--ui-text-2);
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs-sm);
        font-weight: 400;
        letter-spacing: normal;
    }

    .ui-stat__hint {
        color: var(--_stat-muted);
        font-size: var(--ui-fs-sm);
        overflow-wrap: anywhere;
    }

    .ui-stat__sep {
        color: var(--_stat-muted);
    }

    .ui-stat__delta {
        font-weight: 500;
    }

    .ui-stat__delta--up {
        color: var(--ui-ok-ink);
    }

    .ui-stat__delta--down {
        color: var(--ui-bad-ink);
    }

    /* After the direction rules: the tone, when given, decides the colour. */
    .ui-stat__delta--good {
        color: var(--ui-ok-ink);
    }

    .ui-stat__delta--bad {
        color: var(--ui-bad-ink);
    }

    .ui-stat__delta--neutral {
        color: var(--_stat-muted);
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
`,P.jsx(T,{of:u,selector:`.ui-stat__value`}),`
`,P.jsx(T,{of:u,selector:`.ui-stat__label`}),`
`,P.jsx(T,{of:u,selector:`.ui-stat__delta`}),`
`,P.jsx(T,{of:u,selector:`.ui-stat__hint`}),`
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