import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Chip.stories-sOGbIn1q.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Chip\nimport: "import { Chip } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A pill for a tag, a kind or an applied filter, removable when the caller passes onRemove.\nstories: Core/Chip\nrelated: [Badge, Button, Card]\n---\n\n## Anatomy\n\n1. `.ui-chip` — the pill: a flat fill, a neutral 1px hairline on neutral only, never a coloured edge.\n2. `.ui-chip__label` — the text on one line; truncates with an ellipsis and carries the full text as its `title`.\n3. `.ui-chip__remove` — rendered only with `onRemove`: a 16px round button with a 24 × 24 hit area, named "Remove " plus the label.\n4. `.ui-chip--neutral`, `.ui-chip--ok`, `.ui-chip--warn`, `.ui-chip--bad`, `.ui-chip--info` — the tone; set by `variant`, never by hand.\n\n## Choosing a variant\n\nA Badge says what **state** one item is in: Running, Failed, Merged. It is uppercase with a dot. A Chip says what an item **is** or what the view is **filtered by**: a kind, a tag, an applied filter. It is a sentence-case pill. Ask whether the text would change when the item\'s state changes. If it would, use a Badge. Anything the user can remove is always a Chip.\n\nInside Chip, first match wins:\n\n1. The tag means it is gone or broken → `bad`.\n2. It needs action soon → `warn`.\n3. It is healthy or adopted → `ok`.\n4. It is informational and still worth seeing at a glance → `info`.\n5. Otherwise → `neutral`. Every applied filter is `neutral`: a filter is not good or bad.\n\n## When to use\n\n### Use for\n\n- An applied filter above a list or table, removable with its × button.\n- The kind or tag of a row: Handmade, Imported, Low supply.\n- A short list of names an item carries, such as the colours a plant comes in.\n\n### Don\'t use for\n\n- A run, PR or row status: use `Badge`.\n- An action: a chip without `onRemove` is not clickable, and a chip is never a button; use `Button`.\n- A toggle or a filter choice the user picks from: Chip has no pressed state.\n\n## Content\n\n- A label is a noun phrase in sentence case with no full stop, at most four words.\n- A filter chip reads "Field: value"; the value may be the value itself, such as a path or a plant name.\n- Show the label the user reads, never an ID alone: "Plant: Fern", not "plant_36".\n- A row of zero chips renders nothing, not a placeholder.\n- Chip has no loading or error state; the surrounding view owns them.\n\n| ✓ Do                                 | ✕ Don\'t                         |\n| ------------------------------------ | ------------------------------- |\n| "Place: Greenhouse"     | "place=greenhouse."      |\n| "Low supply" as the kind of a plant | "Failed" as the status of a run |\n| "Plant: Fern"                     | "Plant: plant_36"              |\n\n## Accessibility\n\n- The root is a plain `span` with no role; a display-only chip is text in the reading flow and takes no focus.\n- A removable chip\'s button is its only tab stop, in DOM order; Enter and Space activate it natively. Its name is "Remove " plus the label.\n- After a remove, the caller moves focus to the next chip\'s button, the previous one, or the row\'s next control; the button Chip rendered no longer exists.\n- The focus ring is a 2px `--ui-focus` outline on `.ui-chip__remove:focus-visible`.\n- The hit area is 24 × 24 (WCAG 2.2 2.5.8) through the button\'s `::before`.\n- `title` on the label is a mouse convenience; the full text is also in the button\'s name.\n- Label and × meet WCAG AA on every fill in both modes; a hook override must keep 4.5:1. The neutral hairline is decorative and carries no information.\n\n## Theming\n\nSet a `--ui-chip-*` hook on any ancestor; never style `.ui-chip` from app CSS. A bg and an fg hook per variant set its fill and ink (`--ui-chip-neutral-bg`, `--ui-chip-ok-fg`, and so on), `--ui-chip-neutral-edge` neutral\'s hairline (toned chips have no edge), `--ui-chip-radius` the corners, `--ui-chip-font` the font family, `--ui-chip-size` the font size, `--ui-chip-max-w` the widest a chip grows before it truncates, and `--ui-chip-remove-hover` the remove button\'s hover fill.\n\n## Related\n\n- `Badge` — the state of one item; the same five tone names, uppercase and square.\n- `Button` — an action; a chip never acts, it only removes itself.\n- `Card` — a panel whose head or body holds a row of chips.\n\n## Contract\n\n- **chip/flat-fill** (error, lint) — No border, outline or shadow on `.ui-chip*` from app CSS: no tone-coloured edge, top or left stripe, dashed outline or shadow. Detect: app CSS selecting `.ui-chip*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **chip/neutral-edge** (error, review) — A `--ui-chip-neutral-edge` override stays a neutral line token or transparent, never a tone colour; toned chips have no edge.\n- **chip/hooks-not-selectors** (warning, lint) — Restyle through `--ui-chip-*` hooks on an ancestor. Detect: any app selector containing `.ui-chip`.\n- **chip/variant-only** (error, lint) — Tone comes from `variant`: `neutral` | `ok` | `warn` | `bad` | `info`. Detect: type, `className` is omitted from `ChipProperties` and `tone` is not a prop; lint, a `ui-chip--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-chip--*` selector is exempt, so a quoted name still counts.\n- **chip/not-a-badge** (warning, review) — A status is a `Badge`, not a Chip. Detect: a `Chip` whose label comes from a `status` or `state` field, or labels such as Running, Failed, Passed, Merged.\n- **chip/neutral-filter** (warning, lint) — An applied filter is `neutral`. Detect: `onRemove` together with a `variant` that is not the literal `neutral`; a computed variant is reported too.\n- **chip/caller-moves-focus** (warning, review) — The `onRemove` handler moves focus to a neighbouring chip or control. Detect: an `onRemove` that only drops the item and never calls `focus()`.\n- **chip/label-not-id** (note, review) — The label is what the user reads, never an ID alone; at most four words, no full stop.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Chip label="Fern" />\n```\n\n<!-- story: Removable -->\n\n```tsx\n<Chip label="Place: Greenhouse" onRemove={() => {}} />\n```\n\n<!-- story: Variants -->\n\n```tsx\n<Chip label="Low supply" variant="warn" />\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Chip label="Grower: hillside-seeds" onRemove={() => {}} />\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* The border is always 1px so every variant has the same height; only
       neutral shows it, since its fill alone barely leaves the surface. A
       toned fill is set apart by its hue, and a grey line around it reads
       as a bordered box. Never a tone-coloured edge. */
    .ui-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        max-width: var(--ui-chip-max-w, 100%);
        box-sizing: border-box;
        min-width: 0;
        padding: 3px 8px;
        border: 1px solid var(--_chip-edge);
        border-radius: var(--ui-chip-radius, 999px);
        background: var(--_chip-bg);
        color: var(--_chip-fg);
        font-family: var(--ui-chip-font, var(--ui-font-ui));
        font-size: var(--ui-chip-size, var(--ui-fs-sm));
        font-weight: 500;
        line-height: 1;
        vertical-align: middle;
    }

    .ui-chip--neutral {
        --_chip-bg: var(--ui-chip-neutral-bg, var(--ui-surface-2));
        --_chip-fg: var(--ui-chip-neutral-fg, var(--ui-text-2));
        --_chip-edge: var(--ui-chip-neutral-edge, var(--ui-line-strong));
    }

    .ui-chip--ok {
        --_chip-bg: var(--ui-chip-ok-bg, var(--ui-ok-soft));
        --_chip-fg: var(--ui-chip-ok-fg, var(--ui-ok-ink));
        --_chip-edge: transparent;
    }

    .ui-chip--warn {
        --_chip-bg: var(--ui-chip-warn-bg, var(--ui-warn-soft));
        --_chip-fg: var(--ui-chip-warn-fg, var(--ui-warn-ink));
        --_chip-edge: transparent;
    }

    .ui-chip--bad {
        --_chip-bg: var(--ui-chip-bad-bg, var(--ui-bad-soft));
        --_chip-fg: var(--ui-chip-bad-fg, var(--ui-bad-ink));
        --_chip-edge: transparent;
    }

    .ui-chip--info {
        --_chip-bg: var(--ui-chip-info-bg, var(--ui-accent-soft));
        --_chip-fg: var(--ui-chip-info-fg, var(--ui-accent-ink));
        --_chip-edge: transparent;
    }

    /* One line: a wrapped pill turns into a blob and breaks a table row's
       height. The full text stays in the title and the remove button's name. */
    .ui-chip__label {
        min-width: 0;
        /* overflow clips at the padding edge, and a line-height of 1 is
           shorter than the text: the padding gives g, p and y room, the
           negative margin keeps the chip's height. */
        padding-block: 2px;
        margin-block: -2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .ui-chip__remove {
        --_chip-remove-hover: color-mix(in srgb, currentcolor 16%, transparent);

        position: relative;
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        margin-right: -4px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: inherit;
        font: inherit;
        line-height: 1;
        cursor: pointer;
    }

    /* A 24 × 24 hit area around the 16px circle (WCAG 2.5.8). */
    .ui-chip__remove::before {
        content: '';
        position: absolute;
        inset: -4px;
    }

    /* Mixed from the ink, so the hover shows on every tone in both modes. */
    .ui-chip__remove:hover {
        background: var(--ui-chip-remove-hover, var(--_chip-remove-hover));
    }

    .ui-chip__remove:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 1px;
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
`,P.jsx(T,{of:p,selector:`.ui-chip`}),`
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