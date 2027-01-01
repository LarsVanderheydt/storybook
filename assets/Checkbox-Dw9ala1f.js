import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Checkbox.stories-UgkaVgdO.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Checkbox\nimport: "import { Checkbox } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A box with its own label that the user ticks or clears, for a yes-or-no value a form saves on Save.\nstories: Core/Checkbox\nrelated: [Toggle, Field, Button, SegmentedControl]\n---\n\n## Anatomy\n\n1. `.ui-checkbox` — the root `label`, a row that holds the box and its label, 8px apart. The whole row is the click target, at least `--ui-ctl-h` tall (28px compact, 36px comfortable), and hovering anywhere on it previews the box. Its text is `--ui-text` at `--ui-fs`, in sentence case whatever a page\'s bare `label` rule says. A disabled row shows the `not-allowed` cursor.\n2. `.ui-checkbox__box` — the native `input type="checkbox"`, 16×16px. Empty, it has a 1px `--ui-line-ctl` edge on `--ui-bg`, as `Input` has. Ticked, the fill and the edge are `--ui-accent`. Under the pointer they go to `--ui-text-3` and `--ui-accent-strong`. Disabled, both mix toward `--ui-bg` by `--ui-disabled-opacity`. Its 2px `--ui-focus` ring sits 2px outside it.\n3. `.ui-checkbox__mark` — the tick in `--ui-on-accent`, shown while the box is ticked. It is the state cue that does not rest on colour. Disabled, it fades by `--ui-disabled-opacity`.\n4. `.ui-checkbox__label` — the label text after the box. It wraps under itself, never under the box, and the box stays lined up with its first line. Disabled, it fades by `--ui-disabled-opacity`.\n\n## Choosing a variant\n\nCheckbox has one look and no variant. First match wins.\n\n1. The value is yes or no, and it is saved when the user presses Save → Checkbox: "Email me the order list".\n2. The change takes effect the moment it is made → `Toggle`.\n3. The user picks one of two or more named options → `SegmentedControl`.\n4. The control runs an action → `Button`.\n\nA different edge, fill or tick is a `--ui-checkbox-*` hook on an ancestor, never a new class.\n\n## When to use\n\nCheckbox holds one yes-or-no value in a form with a Save button. Nothing on the page changes until the form is saved. Several Checkboxes stack in one column with no extra gap.\n\n### Use for\n\n- A settings form: "Email me the order list".\n- An order form: "Pack as a gift".\n- A config form where each value is written to a file on Save.\n\n### Don\'t use for\n\n- A setting that applies at once, such as a filter above a table: use `Toggle`.\n- A choice between named options, such as "Light" or "Dark": use `SegmentedControl`.\n- An action, such as "Reload now": use `Button`.\n- Inside a `Field`: Checkbox carries its own label, so put it in the form directly.\n- Selecting rows, or a parent box over several others: there is no half-ticked state.\n\n## Content\n\n- The label says what is true when the box is ticked, in sentence case: "Email me the order list". Never a question, and never "Enable…".\n- A longer label wraps, but it still names one value.\n- A disabled Checkbox says why nearby and points `describedBy` at it: "The returns desk opens in June." It then stays in the tab order, so a keyboard user hears the reason.\n- `checked` goes with `onCheckedChange`. Use `defaultChecked` when the form reads the value on Save. Never pass both `checked` and `defaultChecked`.\n- With `name`, a form gets `name=on` when the box is ticked and enabled, and nothing when it is empty or disabled.\n- A form reset returns an uncontrolled Checkbox to `defaultChecked`. A controlled one keeps `checked`. Neither calls `onCheckedChange`.\n- Checkbox has no required, error or half-ticked state.\n\n| ✓ Do                                          | ✕ Don\'t                                    |\n| --------------------------------------------- | ------------------------------------------ |\n| "Email me the order list"                     | "Enable emails?"                           |\n| A disabled Checkbox with its reason nearby    | A disabled Checkbox that does not say why  |\n| `checked` with `onCheckedChange`              | `checked` alone, so a click does nothing   |\n\n## Accessibility\n\n- The WAI-ARIA checkbox pattern, from a native `input type="checkbox"`. It is named by its wrapping `label` and described by `describedBy` when one is given. The tick is `aria-hidden`.\n- One Tab stop: the box. Space flips it. A click anywhere on the row, the gap included, flips it once. Enter does what the browser does, which is to submit the form; on a `Toggle` it flips the switch.\n- Disabled without a reason, the box leaves the tab order. Disabled with `describedBy`, it stays focusable with `aria-disabled`, and Space and a click do nothing.\n- The state is shown by the tick, not by colour alone.\n- The row is 28px tall in compact and 36px in comfortable, above the 24px target minimum (WCAG 2.5.8).\n- At 320px a long label wraps, and the box stays 16×16 and lines up with its first line.\n- In forced colours the system draws the box and the tick. A disabled box with a reason then looks enabled apart from its grey label, which is one more reason to keep the reason in view.\n- Nothing moves or fades, so there is nothing to turn off for reduced motion.\n- Measured contrast, plain dark / plain light / Dune, on the page, a Card and the raised fill:\n    - Label in `--ui-text`: 14.62 to 16.90 / 15.32 to 17.19 / 13.21 to 15.51.\n    - Edge `--ui-line-ctl` against the ground: 3.30 to 3.81 / 3.22 to 3.61 / 3.91 to 4.59.\n    - Edge under the pointer: 4.96 to 5.73 / 4.67 to 5.24 / 8.07 to 9.47.\n    - Ticked fill `--ui-accent` against the ground: 7.59 to 8.78 / 4.22 to 4.73 / 7.69 to 9.03.\n    - Ticked fill under the pointer: 9.35 to 10.81 / 5.60 to 6.28 / 10.74 to 12.60.\n    - Tick on the fill, then under the pointer: 8.62 and 10.61 / 4.63 and 6.14 / 9.03 and 12.60.\n    - Focus ring against the ground: 7.59 to 8.78 / 4.22 to 4.73 / 5.50 to 6.45.\n\n## Theming\n\nSet a `--ui-checkbox-*` hook on any ancestor; never style `.ui-checkbox` from app CSS.\n\n- `--ui-checkbox-edge` sets the edge of an empty box (default `--ui-line-ctl`), and `--ui-checkbox-edge-hover` that edge under the pointer (default `--ui-text-3`; Dune sets its own).\n- `--ui-checkbox-bg` sets the fill of an empty box (default `--ui-bg`).\n- `--ui-checkbox-on` sets the fill and the edge of a ticked box (default `--ui-accent`), and `--ui-checkbox-on-hover` both under the pointer (default `--ui-accent-strong`).\n- `--ui-checkbox-mark` sets the tick (default `--ui-on-accent`).\n- `--ui-checkbox-radius` sets the corner (default `--ui-radius-sm`).\n- The edge and both ticked fills must stay 3:1 against the ground, and the tick 3:1 against both ticked fills, in every theme.\n\n## Related\n\n- `Toggle` — a setting that takes effect the moment it is flipped.\n- `Field` — a typed value with its label, hint and error; never wraps a Checkbox.\n- `Button` — the Save that sends the form.\n- `SegmentedControl` — one of two or more named options.\n\n## Contract\n\n- **checkbox/hooks-not-selectors** (warning, lint) — Restyle through `--ui-checkbox-*` hooks on an ancestor. Detect: any app selector containing `.ui-checkbox`.\n- **checkbox/has-label** (error, lint) — Every Checkbox names its value; an empty label leaves the box unnamed. Detect: a `Checkbox` from @lsvt/ui whose `label` is a blank string literal or a blank template with no expressions.\n- **checkbox/controlled-pair** (error, lint) — A controlled Checkbox takes its handler, and only one source of state: `checked` alone freezes the box, and `defaultChecked` beside `checked` is ignored. Detect: a `Checkbox` from @lsvt/ui with `checked` and no `onCheckedChange`, unless it has a spread attribute or a bare `disabled` or `disabled={true}`; or with both `checked` and `defaultChecked`.\n- **checkbox/saved-on-save** (error, review) — A Checkbox\'s value takes effect when its form is saved. A setting that applies at once is a `Toggle`; named options are a `SegmentedControl`; an action is a `Button`. Detect: an `onCheckedChange` that saves, filters or fetches, or a Checkbox with no Save near it.\n- **checkbox/tick-stays-the-cue** (error, review) — The tick stays the state cue: `--ui-checkbox-mark` keeps 3:1 against `--ui-checkbox-on` and `--ui-checkbox-on-hover` in every theme, and none of them is `transparent`.\n- **checkbox/disabled-says-why** (warning, review) — A disabled Checkbox has its reason in view and points `describedBy` at it, so it stays reachable by keyboard.\n- **checkbox/label-is-the-setting** (warning, review) — The label states what is true when the box is ticked, in sentence case: no question and no "Enable".\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Checkbox label="Email me the order list" />\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Checkbox\n    label="Include returns"\n    name="returns"\n    disabled\n    describedBy="returns-reason"\n/>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`/* The row is a grid and resets letter case, so a page's bare \`label\` rule (column, label case) does not reach it. */
@layer reset, ui;

@layer ui {
    .ui-checkbox {
        display: inline-grid;
        grid-template-columns: 16px minmax(0, 1fr);
        column-gap: 8px;
        padding-block: calc((var(--ui-ctl-h) - 1lh) / 2);
        color: var(--ui-text);
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
        letter-spacing: normal;
        text-transform: none;
        cursor: pointer;
    }

    .ui-checkbox__box,
    .ui-checkbox__mark {
        grid-area: 1 / 1;
        box-sizing: border-box;
        width: 16px;
        height: 16px;
        margin: calc((1lh - 16px) / 2) 0 0;
    }

    .ui-checkbox__box {
        --_checkbox-edge: var(--ui-checkbox-edge, var(--ui-line-ctl));
        --_checkbox-fill: var(--ui-checkbox-bg, var(--ui-bg));

        appearance: none;
        /* An input takes the UA font, which would change 1lh in margin. */
        font: inherit;
        cursor: inherit;
        /* As Toggle: a disabled box mixes toward the page background, so the
           focus ring keeps its full contrast. */
        border: 1px solid
            color-mix(
                in srgb,
                var(--_checkbox-edge) var(--_checkbox-alpha, 100%),
                var(--ui-bg)
            );
        border-radius: var(--ui-checkbox-radius, var(--ui-radius-sm));
        background: color-mix(
            in srgb,
            var(--_checkbox-fill) var(--_checkbox-alpha, 100%),
            var(--ui-bg)
        );
    }

    .ui-checkbox .ui-checkbox__box:checked {
        --_checkbox-fill: var(--ui-checkbox-on, var(--ui-accent));
        --_checkbox-edge: var(--_checkbox-fill);
    }

    /* The whole row is the click target, so hovering it previews the box. */
    .ui-checkbox:hover
        .ui-checkbox__box:not(:checked, :disabled, [aria-disabled='true']) {
        --_checkbox-edge: var(--ui-checkbox-edge-hover, var(--ui-text-3));
    }

    .ui-checkbox:hover
        .ui-checkbox__box:checked:not(:disabled, [aria-disabled='true']) {
        --_checkbox-fill: var(--ui-checkbox-on-hover, var(--ui-accent-strong));
    }

    .ui-checkbox__box:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    .ui-checkbox__mark {
        display: none;
        place-items: center;
        pointer-events: none;
    }

    .ui-checkbox__box:checked + .ui-checkbox__mark {
        display: grid;
    }

    /* Two edges of a turned box draw the tick. */
    .ui-checkbox__mark::before {
        box-sizing: border-box;
        width: 6px;
        height: 10px;
        margin-top: -2px;
        border: solid var(--ui-checkbox-mark, var(--ui-on-accent));
        border-width: 0 2px 2px 0;
        rotate: 45deg;
        content: '';
    }

    .ui-checkbox__label {
        grid-column: 2;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .ui-checkbox:has(:disabled, [aria-disabled='true']) {
        cursor: not-allowed;
    }

    .ui-checkbox__box:is(:disabled, [aria-disabled='true']) {
        --_checkbox-alpha: calc(var(--ui-disabled-opacity) * 100%);
    }

    .ui-checkbox__box:is(:disabled, [aria-disabled='true'])
        ~ .ui-checkbox__mark,
    .ui-checkbox__box:is(:disabled, [aria-disabled='true'])
        ~ .ui-checkbox__label {
        opacity: var(--ui-disabled-opacity);
    }

    /* The system drops the fill the drawn tick needs, so it draws both. */
    @media (forced-colors: active) {
        .ui-checkbox__box {
            appearance: auto;
        }

        .ui-checkbox__box:checked + .ui-checkbox__mark {
            display: none;
        }

        .ui-checkbox__box:is(:disabled, [aria-disabled='true'])
            ~ .ui-checkbox__label {
            color: GrayText;
            opacity: 1;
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
`,P.jsx(T,{of:u,selector:`.ui-checkbox__label`}),`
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