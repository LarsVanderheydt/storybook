import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Button.stories-Bts49aW_.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Button\nimport: "import { Button } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A native button for one action, in four weights from primary to danger.\nstories: Core/Button\nrelated: [Card, Alert, Link, Toggle, Tabs, Chip, Badge, ShowMoreList, Menu]\n---\n\n## Anatomy\n\n1. `.ui-btn` — the root, a native `button`, `type="button"` unless given. `style` lands on it, so a margin, `alignSelf`, `marginInlineStart: \'auto\'`, width or grid placement places it without a wrapper; there is no `className`. It is one line high at the theme\'s control height (`--ui-ctl-h`), with the small radius and a 6px gap between an icon and the label. It never shrinks in a flex row, so an `Input` beside it gives way first, and it is never wider than its container. The fill changes on hover and press; a 2px solid `--ui-focus` ring sits 2px outside it on keyboard focus only. Disabled fades fill, edge and label toward `--ui-bg`.\n2. `.ui-btn__label` — the label, in `--ui-fs` at weight 500, on one line: each run of text children. A label too long for its space ends in an ellipsis; the button never wraps or grows taller. An element child sits beside the label, never inside it, so the ellipsis cuts only text.\n3. `.ui-btn__icon` — an element child, such as an `aria-hidden` icon, in its own part beside the label. It never shrinks.\n4. `.ui-btn--primary`, `.ui-btn--secondary`, `.ui-btn--ghost`, `.ui-btn--danger` — the weight, set by `variant` and never by hand. Primary is a solid `--ui-accent` fill in `--ui-on-accent`, `--ui-accent-strong` on hover and press. Secondary, the default, is `--ui-surface` in `--ui-text`, edged in `--ui-line-ctl`, the neutral 3:1 control edge `Input` has too; it is `--ui-surface-2` on hover and `--ui-line` pressed. Ghost has no fill or edge, in `--ui-text-2`, and takes the secondary hover and press fills in `--ui-text`. Danger is a flat `--ui-bad-soft` fill in `--ui-bad-ink` with no edge, mixed toward `--ui-bad` on hover and press.\n\n## Choosing a variant\n\nA Button **does** something on this page: saves, retries, clears. A `Link` **goes** somewhere. An on/off setting is a `Toggle`, a switch between views is `Tabs`, and a state is a `Badge`. None of them is a Button.\n\nInside Button, first match wins:\n\n1. The final step of an action that deletes or cannot be undone → `danger`: "Clear shelf", "Delete order". The step that only opens the confirmation is `secondary`, with an ellipsis: "Clear…".\n2. The one action the view or form exists for → `primary`, at most one per group: "Save", "Retry import", "Add shelf".\n3. A quiet action beside content: a Card head\'s action, show more, cancel, a row\'s expand → `ghost`: "Show all 36 plants", "Cancel", "Export".\n4. Otherwise → `secondary`, the default: "Retry", "Import now", "Preview".\n\nA different fill, ink or edge is a hook on an ancestor (`--ui-btn-*`), never a new class.\n\n## When to use\n\nButton runs one action on the page the user is on. Put the commit at the end of what it acts on: under a form, in a confirmation, at the end of a row. A quiet action that belongs to a whole surface goes in a Card head as a ghost Button. When the action takes the user to another page, use a `Link`. When it flips a setting, use a `Toggle`.\n\n### Use for\n\n- A form\'s commit and its cancel: Save, Cancel.\n- A retry after a failure, beside the `Alert` that explains it: Retry import.\n- A row action in a table: Import now, Clear….\n- Showing more of a list or a group: Show all 36 plants, ▸ 3 with a name.\n\n### Don\'t use for\n\n- Going to another page or a section of one: use `Link`.\n- An on/off setting: use `Toggle`.\n- Switching between peer views: use `Tabs`.\n- Removing a filter: use a removable `Chip`.\n- A state: use `Badge`, which never looks like it acts.\n\n## Content\n\n- Start with a verb, in sentence case, in one to four words, with no full stop: "Retry import", "Show all 36 plants".\n- A label stays on one line. One too long for its space is cut with an ellipsis, and the cut text is not shown anywhere else on screen, so keep labels short enough to fit: the ellipsis is a safety net for a narrow column, not a way to fit a long name. A name the user must read in full goes beside the button.\n- A Button keeps its full width in a flex row. In a row that cannot wrap and is too narrow for its buttons, they overflow it: let the row wrap (`flex-wrap: wrap`), or put each Button in a wrapper with `min-width: 0` so the label truncates instead.\n- End with an ellipsis (…) when the button opens a further step before it acts: "Clear…".\n- While its action runs, the label says so with an ellipsis ("Saving…", "Importing…"), and the button is disabled with `focusableWhenDisabled`. It goes back to its rest label when done.\n- Name the object around the button, not in it: the confirmation asks "Clear Summer herbs for the winter?", and the button reads "Clear shelf". A row\'s "Clear…" gets the name through `aria-label`: "Clear Spring bulbs".\n- A disabled button has its reason in text beside it. With no action possible, leave the button out.\n- Button has no error state. A failure is an `Alert` beside it, and the button reads "Retry".\n- Never write "Click here", "OK", "Yes" or "Submit": say what happens.\n\n| ✓ Do                                   | ✕ Don\'t                                  |\n| -------------------------------------- | ---------------------------------------- |\n| "Retry import"                         | "Click here to retry"                    |\n| "Clear…" then "Clear shelf"        | `danger` on the first "Clear"           |\n| "Saving…", disabled, still focusable   | a spinner with no words                  |\n| "Show all 36 plants"                    | "More"                                   |\n| ▸ with `aria-label="Show 3 orders"`   | ▸ alone                                  |\n\n## Accessibility\n\n- A native `button`, so it needs no role. Tab reaches it in DOM order, and Enter and Space activate it. It is `type="button"` unless given, so a Button in a form never submits by accident; pass `type="submit"` for the form\'s commit.\n- The focus ring shows on keyboard focus only. It is 2px solid `--ui-focus`, drawn 2px outside the button, so leave 4px clear around a button inside a clipping container.\n- Native `disabled` takes the button out of the tab order. `focusableWhenDisabled` keeps it there with `aria-disabled`, so a keyboard user who just pressed it does not lose focus and can still reach it to hear why it is off.\n- The accessible name is the visible label. A glyph-only button (▸, ×) needs an `aria-label`, and any `aria-label` starts with the visible words, so speech users can say what they see (WCAG 2.5.3): "Clear…" is named "Clear Spring bulbs".\n- When the ellipsis cuts the label on screen, the accessible name is still the full label. A cut label gets no `title` tooltip: a tooltip reaches neither keyboard nor touch users, and on a label that fits it only repeats the text.\n- A show/hide button carries `aria-expanded`; for the rest of a capped list, `ShowMoreList` has that button built in. Button has no pressed look, so it takes no `aria-pressed`. An on/off setting is a `Toggle`.\n- Colour is never the only signal: danger says what it deletes in words.\n- The height is the theme\'s control height, 28px in plain and Dune and 36px in plain comfortable, above the 24px target minimum (WCAG 2.5.8).\n- Under reduced motion, the theme\'s transition and the hover lift are off.\n- Measured label contrast on its own fill, plain dark / plain light / Dune:\n    - At rest: primary 8.66 / 4.71 / 9.03, secondary 15.94 / 17.21 / 13.21, danger 8.07 / 7.08 / 5.98. Ghost is 9.97 / 7.68 / 9.47 on `--ui-bg` and 8.62 / 7.17 / 8.07 on `--ui-surface-2`.\n    - On hover: primary 10.66 / 6.29 / 12.60, secondary 14.62 / 15.33 / 11.89, ghost 14.62 / 15.33 / 13.21, danger 6.27 / 6.03 / 5.01.\n    - Pressed: secondary and ghost 12.59 / 13.05 / 11.33; primary and danger as on hover.\n    - All are above 4.5:1. A hook override must keep 4.5:1.\n- The focus ring against the ground it is drawn on measures 8.78 / 4.52 / 6.45 on `--ui-bg` and 7.59 / 4.22 / 5.50 on `--ui-surface-2`. 3:1 is needed.\n- A disabled label measures 1.96 to 4.28. That is exempt for an inactive control, and it is why the reason sits in text beside it.\n- The secondary edge, `--ui-line-ctl`, measures against page, Card and raised fills (`--ui-bg`, `--ui-surface`, `--ui-surface-2`) 3.81 / 3.59 / 3.30 in plain dark, 3.45 / 3.61 / 3.22 in plain light, the same under `prefers-color-scheme`, and 4.59 / 4.25 / 3.91 in Dune. A control edge needs 3:1 (WCAG 1.4.11). Hover and press change the fill only; disabled fades the edge with the rest.\n\n## Theming\n\nSet a `--ui-btn-*` hook on any ancestor; never style `.ui-btn` from app CSS.\n\n- Fill, ink and edge per variant:\n    - Primary: `--ui-btn-primary-bg`, `--ui-btn-primary-fg`, `--ui-btn-primary-border` and `--ui-btn-primary-bg-hover`. The defaults are `--ui-accent`, `--ui-on-accent`, transparent and `--ui-accent-strong`.\n    - Secondary: `--ui-btn-secondary-bg`, `--ui-btn-secondary-fg`, `--ui-btn-secondary-border`, `--ui-btn-secondary-bg-hover` and `--ui-btn-secondary-bg-active`. The defaults are `--ui-surface`, `--ui-text`, `--ui-line-ctl`, `--ui-surface-2` and `--ui-line`. Dune sets the three fills to its own surface steps.\n    - Ghost: `--ui-btn-ghost-bg`, `--ui-btn-ghost-fg`, `--ui-btn-ghost-bg-hover`, `--ui-btn-ghost-fg-hover` and `--ui-btn-ghost-bg-active`. The defaults are transparent, `--ui-text-2`, `--ui-surface-2`, `--ui-text` and `--ui-line`. Dune sets the hover fill.\n    - Danger: `--ui-btn-danger-bg`, `--ui-btn-danger-fg` and `--ui-btn-danger-bg-hover`. The defaults are `--ui-bad-soft`, `--ui-bad-ink`, and `--ui-bad-soft` mixed 15% toward `--ui-bad`.\n- Shape and type:\n    - `--ui-btn-height` sets the height (default `--ui-ctl-h`).\n    - `--ui-btn-pad-x` sets the side padding (default 0.45 of `--ui-ctl-h`, 6px in a `ShowMoreList` and a `Menu`).\n    - `--ui-btn-radius` sets the corners (default `--ui-radius-sm`).\n    - `--ui-btn-font` sets the font family (default `--ui-font-ui`).\n    - `--ui-btn-weight` sets the weight (default 500).\n    - `--ui-btn-track` sets the letter spacing (default normal).\n    - `--ui-btn-case` sets the text transform (default none).\n- Motion:\n    - `--ui-btn-transition` is the theme\'s state motion (default none).\n    - `--ui-btn-shadow-hover` and `--ui-btn-lift-hover` set a hover shadow and lift (default none). Reduced motion drops the transition and the lift.\n\n## Related\n\n- `Card` — its head\'s action slot takes one ghost Button; a commit in the body takes its normal variant.\n- `Alert` — a failure the Button retries; the Button sits beside the Alert, never inside it.\n- `Link` — going to another page or a section of one.\n- `Toggle` — an on/off setting, not a button that stays pressed.\n- `Tabs` — switching between peer views.\n- `Chip` — a removable filter has its own remove control.\n- `Badge` — a state; it never acts, so it never looks like a Button.\n- `ShowMoreList` — a capped list with its own ghost Button for the rest.\n- `Menu` — a ⋯ button that holds the further actions of a row.\n\n## Contract\n\n- **button/flat-fill** (error, lint) — No border, outline or shadow on `.ui-btn*` from app CSS: no coloured edge, top or left stripe, dashed outline or replacement focus ring. Detect: app CSS selecting `.ui-btn*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **button/style-places-the-button** (warning, review) — `style` places the Button (margin, align, width, flex, grid placement) and carries `--ui-btn-*` hooks; no wrapper element just to nudge it. A visual change goes through a hook. Detect: a `span` or `div` whose only child is `<Button>` and whose CSS sets only a margin, alignment or width; `style` with `background`, `color`, `border*`, `outline*`, `boxShadow`, `height` or `padding`.\n- **button/hooks-not-selectors** (warning, lint) — Restyle through `--ui-btn-*` hooks on an ancestor. Detect: any app selector containing `.ui-btn`.\n- **button/variant-only** (error, lint) — Weight comes from `variant`: `primary` | `secondary` | `ghost` | `danger`. Detect: type, `className` is omitted from `ButtonProperties`; lint, a `ui-btn--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-btn--*` selector is exempt, so a quoted name still counts.\n- **button/one-primary** (warning, lint) — At most one primary per group of actions. Detect: two or more `Button` from `@lsvt/ui` with `variant="primary"` among the direct JSX children of one element or fragment.\n- **button/has-name** (error, lint) — Every Button has an accessible name. Detect: a `Button` from `@lsvt/ui` with no `aria-label` or `aria-labelledby` whose children are missing or are only text with no letter or digit, such as ▸ or ×.\n- **button/neutral-edge** (error, review) — `--ui-btn-*-border` stays a neutral line token or transparent, and secondary\'s keeps 3:1 on its ground, `--ui-btn-shadow-hover` stays a soft neutral shadow, never a tone, accent or dashed edge; every `-fg` keeps 4.5:1 on its `-bg` in every theme.\n- **button/danger-commits-only** (warning, review) — `danger` is only the final step of a destructive action; the step that opens the confirmation is `secondary` with an ellipsis.\n- **button/action-not-link** (warning, review) — A Button acts on this page and never navigates; going elsewhere is a `Link`. Detect: type, `render` and `nativeButton` are omitted from `ButtonProperties`, so a button-styled link does not compile; review, an `onClick` that only changes the location.\n- **button/keep-focus-while-busy** (warning, review) — A Button disabled while its own action runs passes `focusableWhenDisabled` and says what is happening: "Saving…".\n- **button/no-pressed-state** (warning, review) — No `aria-pressed`: Button has no pressed look. An on/off setting is a `Toggle`, a view switch is `Tabs`.\n- **button/label-in-name** (warning, review) — An `aria-label` starts with the visible label\'s words: "Clear…" is named "Clear Spring bulbs".\n- **button/verb-label** (note, review) — A verb first, one to four words, sentence case, no full stop; an ellipsis when another step follows.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Button variant="primary">Build now</Button>\n```\n\n<!-- story: Secondary -->\n\n```tsx\n<Button>Build now</Button>\n```\n\n<!-- story: Danger -->\n\n```tsx\n<Button variant="danger">Delete plant list</Button>\n```\n\n<!-- story: FocusableWhenDisabled -->\n\n```tsx\n<Button disabled focusableWhenDisabled>\n    Build now\n</Button>\n```\n\n<!-- story: LongContent -->\n\n```tsx\n<Button>Open @acme/watering-schedule-templates</Button>\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Button variant="danger">Clear shelf</Button>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`/* Hooks (--ui-btn-*) are read here with a theme-token fallback; variant and
   state rules only set the private --_btn-* properties, so a hook set on an
   ancestor is never shadowed by a variant rule on the element. */
@layer reset, ui;

@layer ui {
    .ui-btn {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        gap: 6px;
        min-width: 0;
        max-width: 100%;
        height: var(--ui-btn-height, var(--ui-ctl-h));
        /* --_btn-pad-x is the padding of the component around it: ShowMoreList and Menu set it. */
        padding: 0
            var(--ui-btn-pad-x, var(--_btn-pad-x, calc(var(--ui-ctl-h) * 0.45)));
        border: 1px solid
            color-mix(
                in srgb,
                var(--_btn-border, transparent) var(--_btn-alpha, 100%),
                transparent
            );
        border-radius: var(--ui-btn-radius, var(--ui-radius-sm));
        background: color-mix(
            in srgb,
            var(--_btn-bg) var(--_btn-alpha, 100%),
            var(--_btn-fade-to, var(--ui-bg))
        );
        color: color-mix(
            in srgb,
            var(--_btn-fg) var(--_btn-alpha, 100%),
            var(--ui-bg)
        );
        box-shadow: var(--_btn-shadow, none);
        translate: var(--_btn-lift, none);
        font-family: var(--ui-btn-font, var(--ui-font-ui));
        font-size: var(--ui-fs);
        font-weight: var(--ui-btn-weight, 500);
        letter-spacing: var(--ui-btn-track, normal);
        text-transform: var(--ui-btn-case, none);
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        transition: var(--ui-btn-transition, none);
    }

    /* One line: a label wider than the button's container ends in an
       ellipsis rather than wrapping to a taller button or overflowing; the
       full text stays the accessible name. The root does not shrink, so in a
       flex row an Input beside it gives way first. The block padding keeps
       descenders inside the clip at line-height 1. */
    .ui-btn__label {
        min-width: 0;
        padding-block: 0.15em;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Only the label gives way: an icon beside it keeps its size. */
    .ui-btn__icon {
        display: inline-flex;
        flex-shrink: 0;
    }

    .ui-btn:hover:not([data-disabled]) {
        --_btn-shadow: var(--ui-btn-shadow-hover, none);
        --_btn-lift: var(--ui-btn-lift-hover, none);
    }

    .ui-btn:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    .ui-btn--primary {
        --_btn-bg: var(--ui-btn-primary-bg, var(--ui-accent));
        --_btn-fg: var(--ui-btn-primary-fg, var(--ui-on-accent));
        --_btn-border: var(--ui-btn-primary-border, transparent);
    }

    .ui-btn--primary:hover:not([data-disabled]),
    .ui-btn--primary:active:not([data-disabled]) {
        --_btn-bg: var(--ui-btn-primary-bg-hover, var(--ui-accent-strong));
    }

    .ui-btn--secondary {
        --_btn-bg: var(--ui-btn-secondary-bg, var(--ui-surface));
        --_btn-fg: var(--ui-btn-secondary-fg, var(--ui-text));
        --_btn-border: var(--ui-btn-secondary-border, var(--ui-line-ctl));
    }

    .ui-btn--secondary:hover:not([data-disabled]) {
        --_btn-bg: var(--ui-btn-secondary-bg-hover, var(--ui-surface-2));
    }

    .ui-btn--secondary:active:not([data-disabled]) {
        --_btn-bg: var(--ui-btn-secondary-bg-active, var(--ui-line));
    }

    /* A ghost has no fill to fade, so a disabled one stays see-through on any surface. */
    .ui-btn--ghost {
        --_btn-fade-to: transparent;
        --_btn-bg: var(--ui-btn-ghost-bg, transparent);
        --_btn-fg: var(--ui-btn-ghost-fg, var(--ui-text-2));
    }

    .ui-btn--ghost:hover:not([data-disabled]) {
        --_btn-bg: var(--ui-btn-ghost-bg-hover, var(--ui-surface-2));
        --_btn-fg: var(--ui-btn-ghost-fg-hover, var(--ui-text));
    }

    .ui-btn--ghost:active:not([data-disabled]) {
        --_btn-bg: var(--ui-btn-ghost-bg-active, var(--ui-line));
        --_btn-fg: var(--ui-btn-ghost-fg-hover, var(--ui-text));
    }

    /* Flat fill, no border: a coloured border on a rounded box breaks the house visual rule. */
    .ui-btn--danger {
        --_btn-bg: var(--ui-btn-danger-bg, var(--ui-bad-soft));
        --_btn-fg: var(--ui-btn-danger-fg, var(--ui-bad-ink));
    }

    .ui-btn--danger:hover:not([data-disabled]),
    .ui-btn--danger:active:not([data-disabled]) {
        --_btn-bg: var(
            --ui-btn-danger-bg-hover,
            color-mix(in oklch, var(--ui-bad-soft) 85%, var(--ui-bad))
        );
    }

    /* Mixes fill and text toward the page background in sRGB, which is what
       opacity composites to on --ui-bg, so the label keeps opacity's contrast
       on its fill while the focus ring of a focusableWhenDisabled button keeps
       full strength. The border fades toward transparent, so a variant with no
       border gets none. */
    .ui-btn[data-disabled],
    .ui-btn:disabled {
        --_btn-alpha: calc(var(--ui-disabled-opacity) * 100%);

        cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
        .ui-btn {
            transition: none;
            translate: none;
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
`,P.jsx(T,{of:u,selector:`.ui-btn`}),`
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