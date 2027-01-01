import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Toggle.stories-BllI_5xD.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Toggle\nimport: "import { Toggle } from \'@lsvt/ui\';"\nstatus: beta\nsummary: An on/off switch inside its own label, for a setting that takes effect the moment it is flipped.\nstories: Core/Toggle\nrelated: [Checkbox, Button, SegmentedControl, Field, Chip, Tabs]\n---\n\n## Anatomy\n\n1. `.ui-toggle` — the root `label`, a row that holds the switch and its label, 8px apart. The whole row is the click target, at least `--ui-ctl-h` tall (28px compact, 36px comfortable), and hovering anywhere on it previews the switch. Its text is `--ui-text` at `--ui-fs` and `--ui-line-height`, in sentence case whatever a page\'s bare `label` rule says. A disabled row shows the `not-allowed` cursor.\n2. `.ui-toggle__switch` — the `role="switch"` element, with `aria-checked`, 28×14px, a flat pill with no edge. Off is `--ui-line-ctl`, on is `--ui-accent` (it carries `data-checked`); under the pointer they go to `--ui-text-3` and `--ui-accent-strong`. Disabled, it carries `data-disabled` and `aria-disabled` and its fill mixes toward `--ui-bg` by `--ui-disabled-opacity`. Its 2px `--ui-focus` ring sits 2px outside it. A hidden input beside it carries `name` into a form.\n3. `.ui-toggle__thumb` — the 10px round knob in `--ui-surface`. It sits on the left when off and slides 14px right when on (`data-checked`). Its position is the state cue that does not rest on colour. Disabled, it fades by `--ui-disabled-opacity`.\n4. `.ui-toggle__label` — the label text after the switch. It wraps under itself, never under the switch, and the switch stays lined up with its first line. Disabled, it fades by `--ui-disabled-opacity`.\n\n## Choosing a variant\n\nToggle has one look and no variant. First match wins.\n\n1. One setting is on or off, and it takes effect the moment it is flipped → Toggle: "Include returns", "In bloom only".\n2. One value is yes or no, and it is saved when the user presses Save → `Checkbox`.\n3. The user picks one of two or more named options for one view → `SegmentedControl`, even when there are only two.\n4. Each option shows its own content → `Tabs`.\n5. The control runs an action, or opens and closes a section → `Button`, with `aria-expanded` for show and hide.\n6. The control shows a filter that is already applied and can be removed → `Chip`.\n\nA different track, thumb or motion is a `--ui-toggle-*` hook on an ancestor, never a new class.\n\n## When to use\n\nToggle turns one setting on or off for the view or the user, and the page reacts at once: a filter that narrows a table, an extra column, a hidden row type. Put it right above or beside what it changes, in a toolbar or a card head, never at the end of a form. One Toggle per setting, each with its own label. Several Toggles stack in a column or sit in one toolbar row.\n\n### Use for\n\n- A sales card: "Include returns" adds the returns as a column.\n- A plants list: "In bloom only" narrows it to the plants with open flowers.\n- An orders list: "Show empty orders".\n- A catalogue filter: "In stock only".\n\n### Don\'t use for\n\n- A value that is saved only when the user presses Save: use `Checkbox`.\n- A choice between named options, such as "Light" or "Dark": use `SegmentedControl`.\n- An action, such as "Reload now": use `Button`.\n- Inside a `Field`: the Field\'s label replaces the Toggle\'s own label as the switch\'s name. Toggle carries its own label, so put it in the form directly.\n\n## Content\n\n- The label is the setting, stated as what is true when the switch is on, in sentence case: "Include returns", "In bloom only", "Show empty orders". Never a question, never "Enable…" or "Toggle…", and never "On" or "Off" text beside the switch: the thumb shows the state.\n- Keep the label short, ideally one to four words. A longer one wraps, but it still names one setting.\n- A count may follow the label in a muted span ("In bloom only 12"). The label is never only a count ("3 empty orders").\n- A Toggle with a consequence the label cannot carry points `describedBy` at the line that explains it, such as the card\'s question.\n- A disabled Toggle says why nearby and points `describedBy` at it: "Include returns is off in spring: the returns desk opens in June." It then stays in the tab order, so a keyboard user hears the reason.\n- `checked` goes with `onCheckedChange`. Use `defaultChecked` when the page only needs to hear about changes. Never pass both `checked` and `defaultChecked`.\n- With `name`, a form gets `name=on` when the switch is on and enabled, and nothing when it is off or disabled.\n- A form reset returns an uncontrolled Toggle to `defaultChecked`, as a checkbox would. A controlled one keeps `checked`: the form does not tell `onCheckedChange`. `form.reset()` and a reset button reset it; a `reset` event a script dispatches does not, as it resets no checkbox.\n- Several clicks in one task, a script\'s and not a user\'s, each flip the switch, as on a checkbox. `onCheckedChange` reports each from the last render, so two clicks in one task both report the same value. It also misses a reset that has applied but not rendered yet. A click in the same task as `form.reset()` is reported from the reset state.\n\n| ✓ Do                                     | ✕ Don\'t                                  |\n| ---------------------------------------- | ---------------------------------------- |\n| "Include returns"                       | "Enable returns?"               |\n| "Show empty orders" with a muted 3   | "3 empty orders"                     |\n| A disabled Toggle with its reason nearby | A disabled Toggle that does not say why  |\n| `checked` with `onCheckedChange`         | `checked` alone, so a click does nothing |\n\n## Accessibility\n\n- The WAI-ARIA switch pattern. The switch is a `<button role="switch">` with `aria-checked`. It is named by its wrapping `label`, so a count inside the label is read with it, and described by `describedBy` when one is given.\n- One Tab stop: the switch. Space flips it, and so does Enter. A click anywhere on the row, the label text and the gap included, flips it once.\n- Disabled without a reason, the switch leaves the tab order. Disabled with `describedBy`, it stays focusable with `aria-disabled`, and Space, Enter and a click do nothing.\n- The state is shown by the thumb\'s position, not by colour alone. On and off tracks are only 1.33 to 2.30:1 apart. The thumb stands 3.59:1 or more off every enabled track (WCAG 1.4.11).\n- In forced colours the switch is drawn in system colours: an outlined track when off and a filled one when on. A disabled switch and its label take the system\'s colour for disabled text. The colour hooks have no effect there.\n- The row is 28px tall in compact and 36px in comfortable, above the 24px target minimum (WCAG 2.5.8).\n- At 320px a long label wraps, and the switch stays 28×14 and lines up with its first line.\n- The track\'s colour and the thumb\'s slide take `--ui-toggle-transition` (plain and Dune set 0.15s), and none under reduced motion.\n- Inside a `Field`, the switch would take the Field\'s label as its name and drop its own. `field/one-input` reports it.\n- Measured contrast, plain dark / plain light / Dune, on the page, a Card and the raised fill:\n    - Label in `--ui-text`: 14.62 to 16.90 / 15.32 to 17.19 / 13.21 to 15.51.\n    - Off track `--ui-line-ctl` against the ground: 3.30 to 3.81 / 3.22 to 3.61 / 3.91 to 4.59.\n    - On track `--ui-accent` against the ground: 7.59 to 8.78 / 4.30 to 4.82 / 7.69 to 9.03.\n    - Thumb against the track, off / on / hovered off / hovered on: 3.59 / 8.28 / 5.41 / 10.20, then 3.62 / 4.83 / 5.25 / 6.44, then 4.25 / 8.37 / 8.79 / 11.69.\n    - Focus ring against the ground: 7.59 to 8.78 / 4.22 to 4.73 / 5.50 to 6.45.\n    - Disabled label 2.81 to 4.60, and disabled track 1.46 to 3.07. These are exempt for an inactive control, and it is why the reason sits nearby.\n\n## Theming\n\nSet a `--ui-toggle-*` hook on any ancestor; never style `.ui-toggle` from app CSS.\n\n- `--ui-toggle-track` sets the off track (default `--ui-line-ctl`), and `--ui-toggle-track-hover` the off track under the pointer (default `--ui-text-3`).\n- `--ui-toggle-track-on` sets the on track (default `--ui-accent`), and `--ui-toggle-track-on-hover` the on track under the pointer (default `--ui-accent-strong`).\n- `--ui-toggle-thumb` sets the thumb (default `--ui-surface`), and `--ui-toggle-thumb-shadow` its shadow (default none).\n- `--ui-toggle-transition` sets the track\'s colour change and the thumb\'s slide (default none; plain and Dune set 0.15s), and it is off under reduced motion.\n- The thumb must stay 3:1 against every enabled track, and both tracks 3:1 against the ground, in every theme.\n\n## Related\n\n- `Checkbox` — a yes-or-no value that a form saves on Save.\n- `Button` — runs an action; a show/hide button carries `aria-expanded`, never a switch.\n- `SegmentedControl` — one of two or more named options for one view.\n- `Field` — a typed value with its label, hint and error; never wraps a Toggle.\n- `Chip` — a filter that is already applied and can be removed.\n- `Tabs` — options that each show their own content.\n\n## Contract\n\n- **toggle/flat-fill** (error, lint) — No border, outline or shadow on `.ui-toggle*` from app CSS: the track is a flat fill and the thumb\'s position is the cue, never an edged track, a coloured stripe beside the row or a replacement focus ring. Detect: app CSS selecting `.ui-toggle*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **toggle/hooks-not-selectors** (warning, lint) — Restyle through `--ui-toggle-*` hooks on an ancestor. Detect: any app selector containing `.ui-toggle`.\n- **toggle/has-label** (error, lint) — Every Toggle names its setting; an empty label leaves the switch unnamed. Detect: a `Toggle` from @lsvt/ui whose `label` is a blank string literal or a blank template with no expressions.\n- **toggle/controlled-pair** (error, lint) — A controlled Toggle takes its handler, and only one source of state: `checked` alone freezes the switch, and `defaultChecked` beside `checked` is ignored. Detect: a `Toggle` from @lsvt/ui with `checked` and no `onCheckedChange`, unless it has a spread attribute or a bare `disabled` or `disabled={true}`; or with both `checked` and `defaultChecked`.\n- **toggle/applies-at-once** (error, review) — A Toggle\'s setting takes effect when it is flipped. A value saved by a later Save is a `Checkbox`; named options are a `SegmentedControl`; an action is a `Button`.\n- **toggle/thumb-stays-the-cue** (error, review) — The thumb\'s position stays the state cue: `--ui-toggle-thumb` keeps 3:1 against every `--ui-toggle-track*` value, the tracks keep 3:1 against the ground in every theme, and none of them is `transparent`.\n- **toggle/disabled-says-why** (warning, review) — A disabled Toggle has its reason in view and points `describedBy` at it, so it stays reachable by keyboard.\n- **toggle/label-is-the-setting** (warning, review) — The label states what is true when on, in sentence case: no question, no "Enable" or "Toggle", no "On" or "Off" beside it, and never only a count.\n- **toggle/short-labels** (note, review) — Labels are one to four words; a consequence goes in the `describedBy` line, not the label.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Toggle label="Water at night" />\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Toggle\n    label="Include returns"\n    defaultChecked\n    describedBy="returns-hint"\n/>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`/* Row layout is reset here so a page's bare \`label\` rule (column, label case) does not reach the switch's label. */
@layer reset, ui;

@layer ui {
    .ui-toggle {
        display: inline-flex;
        flex-direction: row;
        align-items: flex-start;
        gap: 8px;
        padding-block: calc((var(--ui-ctl-h) - 1lh) / 2);
        color: var(--ui-text);
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
        letter-spacing: normal;
        text-transform: none;
        cursor: pointer;
    }

    .ui-toggle__switch {
        position: relative;
        flex: none;
        width: 28px;
        height: 14px;
        /* A button takes the UA font, which would change 1lh in margin-top. */
        font: inherit;
        appearance: none;
        margin-top: calc((1lh - 14px) / 2);
        padding: 0;
        border: 0;
        border-radius: 99px;
        /* As Button: a disabled track mixes toward the page background in sRGB,
           which is what opacity composites to on --ui-bg. */
        background: color-mix(
            in srgb,
            var(--_toggle-track, var(--ui-toggle-track, var(--ui-line-ctl)))
                var(--_toggle-alpha, 100%),
            var(--ui-bg)
        );
        cursor: pointer;
        transition: var(--ui-toggle-transition, none);
    }

    /* The whole row is the click target, so hovering it previews the switch. */
    .ui-toggle:hover .ui-toggle__switch:not([data-disabled]) {
        --_toggle-track: var(--ui-toggle-track-hover, var(--ui-text-3));
    }

    .ui-toggle__switch[data-checked] {
        --_toggle-track: var(--ui-toggle-track-on, var(--ui-accent));
    }

    .ui-toggle:hover .ui-toggle__switch[data-checked]:not([data-disabled]) {
        --_toggle-track: var(
            --ui-toggle-track-on-hover,
            var(--ui-accent-strong)
        );
    }

    .ui-toggle__switch:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    .ui-toggle__thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--ui-toggle-thumb, var(--ui-surface));
        box-shadow: var(--ui-toggle-thumb-shadow, none);
        transition: var(--ui-toggle-transition, none);
    }

    .ui-toggle__thumb[data-checked] {
        transform: translateX(14px);
    }

    .ui-toggle__label {
        min-width: 0;
    }

    /* Fades the track, thumb and label, not the row, so the focus ring of a
       disabled switch with a reason keeps its full contrast. */
    .ui-toggle:has(.ui-toggle__switch[data-disabled]) {
        cursor: not-allowed;
    }

    .ui-toggle__switch[data-disabled] {
        --_toggle-alpha: calc(var(--ui-disabled-opacity) * 100%);

        cursor: not-allowed;
    }

    .ui-toggle__thumb[data-disabled],
    .ui-toggle:has(.ui-toggle__switch[data-disabled]) .ui-toggle__label {
        opacity: var(--ui-disabled-opacity);
    }

    @media (prefers-reduced-motion: reduce) {
        .ui-toggle__switch,
        .ui-toggle__thumb {
            transition: none;
        }
    }

    /* The system drops every author fill, so the switch is drawn in system
       colours. The thumb moves 1px in to make room for the edge. */
    @media (forced-colors: active) {
        .ui-toggle__switch {
            border: 1px solid ButtonText;
            background: ButtonFace;
        }

        .ui-toggle__switch[data-checked] {
            border-color: Highlight;
            background: Highlight;
        }

        .ui-toggle__switch[data-disabled] {
            border-color: GrayText;
        }

        .ui-toggle__switch[data-checked][data-disabled] {
            background: GrayText;
        }

        .ui-toggle__thumb {
            top: 1px;
            left: 1px;
            background: ButtonText;
        }

        .ui-toggle__thumb[data-checked] {
            background: HighlightText;
        }

        .ui-toggle__thumb[data-disabled] {
            background: GrayText;
            opacity: 1;
        }

        .ui-toggle__thumb[data-checked][data-disabled] {
            background: ButtonFace;
        }

        .ui-toggle:has(.ui-toggle__switch[data-disabled]) .ui-toggle__label {
            color: GrayText;
            opacity: 1;
        }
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
`,P.jsx(T,{of:u,selector:`.ui-toggle__label`}),`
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