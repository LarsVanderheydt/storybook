import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,s as p,t as m}from"./Input.stories-uQczU_xG.js";import{a as h,c as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./Snippets-CAxSx_RY.js";import{n as C,t as w}from"./Anatomy-lIYfV2c6.js";import{n as T,t as E}from"./ContrastTable-B0wFtyq5.js";import{n as D,t as O}from"./HooksTable-B-2sBZKj.js";var k;function A(){return(A=e((()=>{k='---\ncomponent: Input\nimport: "import { Field, Input } from \'@lsvt/ui\';"\nstatus: beta\nsummary: A one-line native text input, named and described by the Field around it.\nstories: Core/Input\nrelated: [Field, Button, KeyValue, Toggle]\n---\n\n## Anatomy\n\n1. `.ui-input__frame` — a `span` round the input, so it can sit inside a `label`. It is the box an app lays out: a block that fills its container\'s width and shrinks with `min-width: 0`, in a flex row or a grid as in a column, and Input\'s `style` lands on it, so a width, flex or margin moves the field and its mark together. A `--ui-input-*` hook set in `style` still reaches the input. It has no fill, edge or stripe of its own.\n2. `.ui-input` — the native `input`; every prop but `style`, `ref` included, lands on it. `onValueChange` gets the new value and the change event, after `onChange`. It is one line high at the theme\'s control height (`--ui-ctl-h`), fills the frame, with the small radius and the value in `--ui-fs`. It has a 1px neutral `--ui-line-ctl` edge on a `--ui-bg` fill. The edge lifts to `--ui-text-3` on hover, and a 2px `--ui-focus` ring replaces it on focus. Invalid takes a flat `--ui-bad-soft` fill, keeps the neutral edge, and pads its inline end by 30px so a long value clips before the mark; a disabled one keeps the plain padding and shows no mark. Disabled fades by `--ui-disabled-opacity`. Read-only drops the edge and the hover lift for a faint flat tint, and keeps the focus ring.\n3. `.ui-input__mark` — a bold "!" in `--ui-bad-ink`, in a 14px box 8px from the input\'s inline end and centred on it. It is `aria-hidden`, ignores the pointer, and shows only while the input is invalid and not disabled. It always renders, so clearing an error does not remount the input and drop focus.\n4. `.ui-input__leading` — the optional `leading` glyph, such as a search icon, in a 14px box 8px from the input\'s inline start and centred on it, in `--ui-text-3`. It renders only when `leading` is a value other than `undefined`, `null` or `false`, so `cond && <Icon />` is safe; then the input pads its inline start to 30px so the value starts 8px clear of it. It is `aria-hidden`, ignores the pointer so a click lands in the input, and fades with a disabled input. It is decoration: never a button, a link or the field\'s name.\n\n## Choosing a variant\n\nInput has no `variant`. Its look follows its state, and its `type` follows the value. Every Input sits in a `Field`, which gives it a label, a hint and an error. The one exception: a filter that is the only control above a list or table, and has a search glyph, may stand alone, named by `aria-label`. A value shown on a page that is not a form is a `KeyValue`. An on/off setting is a `Toggle`.\n\nInside Input, first match wins:\n\n1. The user can read or copy the value but not change it → `readOnly`, with a hint that says why: "Set when the order was placed". It stays in the tab order.\n2. The field does not apply for a short while → `disabled` on the Field, with a hint that says why: "Closed while the greenhouse counts its stock". It leaves the tab order.\n3. The value is a secret → `type="password"`, `autoComplete="off"`: Door code.\n4. The value is a web address → `type="url"`. A filter over a list or table → `type="search"` with a search glyph in `leading`, named by its Field\'s label or, alone, by `aria-label`: "Search plants".\n5. Otherwise → the default `type="text"`.\n\nA failed value is never set on the Input. Pass `error` to its Field. A different fill, ink or edge is a `--ui-input-*` hook on an ancestor, never a new class.\n\n## When to use\n\nInput takes one line of text the user types: a name, a size, an address, a code, a filter. Put it in a `Field`, and stack Fields in one column no wider than 480px, 16px apart, with the form\'s commit under the last one. The Input takes its container\'s width; set the width on the column, not on the Input.\n\n### Use for\n\n- A form value: Seed packet, Pot size, Shelf address, Door code.\n- A filter above a list or table: Search plants.\n- A value the user may copy but not change, among fields they can: a read-only Seed packet.\n\n### Don\'t use for\n\n- Text over one line, such as a note or a description. Input never wraps.\n- A choice from a fixed list, or an on/off setting: use `Toggle` for on/off, and `Checkbox` for a yes-or-no value saved on Save.\n- A value on a page the user only reads: use `KeyValue`.\n- A button inside the field, in `leading` or anywhere else: put the `Button` beside the Field.\n\n## Content\n\n- The placeholder is an example value, never the label or the instruction, because it disappears as the user types: "grower/plant", "9 cm". The instruction goes in the Field\'s hint.\n- A lone filter\'s `aria-label` says what it filters, in sentence case: "Search plants". A placeholder does not replace it.\n- A read-only field\'s hint says why it cannot change: "Set when the order was placed". A disabled field\'s hint says why it is off and, when it can, when that ends: "Closed while the greenhouse counts its stock".\n- Show a value the user typed back to them as they typed it. Never trim, case or reformat it while they type.\n\n| ✓ Do                                                             | ✕ Don\'t                                         |\n| ---------------------------------------------------------------- | ----------------------------------------------- |\n| placeholder "grower/plant", hint "grower/plant, as on the packet"        | placeholder "Enter the seed packet" and no label |\n| `readOnly` Seed packet, hint "Set when the order was placed" | a disabled Seed packet the keyboard cannot reach |\n| `error` on the Field                                             | `aria-invalid` on the Input                     |\n| `type="password"` for a door code                            | a door code in a plain text field                   |\n\n## Accessibility\n\n- A native `input`. Tab reaches it in DOM order. Inside a Field, the label\'s `for` names it through the id Field hands it, so leave `id` to the Field: an `id` passed inside one wins and breaks that label link. Its `aria-describedby` lists the caller\'s own ids first, then the hint, then the error. That holds in the server markup as well as after mount.\n- Outside a Field, `aria-label`, `aria-labelledby`, a wrapping `label` or `title` names it. A placeholder is not a name.\n- Field\'s `error` sets `aria-invalid="true"`. The invalid fill is faint: 1.03 to 1.37:1 against the ground. The error\'s words are the cue; the fill and the "!" mark only repeat them (WCAG 1.4.1), and the mark never replaces them. So an Input is never marked invalid without a Field to say why.\n- The mark is `aria-hidden`: the name, the description and the invalid state a screen reader hears are the same with it as without. A disabled Field drops `aria-invalid` but keeps `data-invalid` on the input, so the mark\'s rule skips a disabled input: a faded field never carries a full-ink mark.\n- A disabled Input leaves the tab order, so a keyboard user never hears its hint. Input keeps the native `disabled` and has no `focusableWhenDisabled`, unlike Button: a value the user should still reach is `readOnly`, which stays in the tab order. Disable only for a short while, with the reason visible beside the field.\n- Read-only is announced as read-only, and it keeps the focus ring. It drops the edge and the hover lift so it does not invite typing. Its tint is 1.12 to 1.17:1 against the ground; the label and the value identify it.\n- The focus ring is 2px solid `--ui-focus`, drawn over the edge. It needs no clear space around the field.\n- The height is the theme\'s control height: 28px in plain and Dune, and 36px in plain comfortable. That is above the 24px target minimum (WCAG 2.5.8).\n- Set `type` and `autoComplete` for the value, so phones show the right keyboard and browsers fill the user\'s own details (WCAG 1.3.5).\n- Measured contrast, plain dark / plain light / Dune, on the page, a Card and the raised fill. The Input\'s own fill is `--ui-bg`, so its text figures hold on every ground:\n    - Value in `--ui-text`: 16.90 / 16.42 / 15.51. When invalid: 12.29 / 14.62 / 12.82.\n    - Placeholder in `--ui-text-faint`: 5.73 / 4.80 / 4.59. When invalid, in `--ui-text-2`: 7.25 / 6.84 / 7.83.\n    - Read-only value on its tint: 12.49 or more / 13.63 or more / 11.30 or more.\n    - Edge in `--ui-line-ctl` against the ground: 3.30 to 3.81 / 3.22 to 3.61 / 3.91 to 4.59. A control edge needs 3:1 (WCAG 1.4.11). On hover: 4.96 to 5.73 / 4.67 to 5.24 / 8.07 to 9.47.\n    - Focus ring against the ground: 7.59 to 8.78 / 4.22 to 4.73 / 5.50 to 6.45.\n    - Invalid mark in `--ui-bad-ink` on the invalid fill: 7.02 / 6.91 / 5.98. A state mark needs 3:1 (WCAG 1.4.11); the fill is opaque, so the figure holds on every ground.\n    - Disabled value 2.82 to 4.75, placeholder 1.82 to 2.21, and edge 1.60 to 2.05. That is exempt for an inactive control, and it is why the reason sits in the hint.\n\n## Theming\n\nSet a `--ui-input-*` hook on any ancestor; never style `.ui-input` from app CSS.\n\n- `--ui-input-bg` sets the fill (default `--ui-bg`), and `--ui-input-fg` the value ink (default `--ui-text`).\n- `--ui-input-border` sets the edge (default `--ui-line-ctl`), and `--ui-input-border-hover` the hover edge (default `--ui-text-3`; Dune sets `--d-text-2`).\n- `--ui-input-placeholder` sets the placeholder ink (default `--ui-text-faint`).\n- `--ui-input-invalid-bg` sets the invalid fill (default `--ui-bad-soft`), and `--ui-input-invalid-placeholder` the invalid placeholder (default `--ui-text-2`).\n- `--ui-input-invalid-mark` sets the invalid mark\'s ink (default `--ui-bad-ink`).\n- `--ui-input-readonly-bg` sets the read-only fill (default `--ui-text` at 6% over the ground).\n- `--ui-input-leading-fg` sets the leading glyph\'s ink (default `--ui-text-3`).\n- `--ui-input-radius` sets the corners (default `--ui-radius-sm`).\n- The height is the theme\'s `--ui-ctl-h`, shared with Button, and has no Input hook.\n\n## Related\n\n- `Field` — the label, hint and error around an Input, a lone filter excepted; its `error` marks the Input invalid.\n- `Button` — the same height, so a commit sits beside or under the Field; never inside the Input.\n- `KeyValue` — a label and a value on a page the user only reads.\n- `Toggle` — an on/off setting, never an Input.\n\n## Contract\n\n- **input/flat-fill** (error, lint) — No border, outline or shadow on `.ui-input`, `.ui-input__frame` or `.ui-input__mark` from app CSS: no red edge, inset glow, stripe, ring round the mark or replacement focus ring. Detect: app CSS selecting `.ui-input*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **input/hooks-not-selectors** (warning, lint) — Restyle through `--ui-input-*` hooks on an ancestor. Detect: any app selector containing `.ui-input`, `.ui-input__frame` and `.ui-input__mark` included.\n- **input/invalid-through-field** (error, lint) — An invalid Input gets its state from Field\'s `error`, which also shows the words that say why. Detect: an `Input` from @lsvt/ui with an `aria-invalid` attribute that is not the literal `false`.\n- **input/has-name** (error, lint) — Every Input has a name. Detect: an `Input` from @lsvt/ui with no `aria-label`, `aria-labelledby`, `id`, `title` or spread attribute, no `Field` from @lsvt/ui or `label` among its JSX ancestors, a JSX element or fragment as its parent, and JSX that is not a component\'s returned root.\n- **input/hooks-keep-contrast** (error, review) — A `--ui-input-fg` override keeps 4.5:1 on every Input fill. A placeholder override keeps 4.5:1 on its fill. A `--ui-input-border` override keeps 3:1 against the ground. A `--ui-input-invalid-mark` override keeps 3:1 on the invalid fill. All of this holds in every theme.\n- **input/neutral-edge** (error, review) — `--ui-input-border` and `--ui-input-border-hover` stay neutral line or text tokens, `--ui-input-invalid-bg` stays a soft bad-tone flat fill, and `--ui-input-invalid-mark` stays a bad-tone ink. No hook turns the edge a tone or adds a stripe or glow.\n- **input/read-only-to-show** (warning, review) — A value the user should reach, hear or copy but not change is `readOnly`, not `disabled`, and its hint says why.\n- **input/disabled-briefly** (warning, review) — `disabled` is for a short while only, with the reason visible beside the field. A keyboard user cannot reach a disabled Input; Input has no `focusableWhenDisabled`, so a value that must stay reachable is `readOnly` (`input/read-only-to-show`).\n- **input/leading-decorative** (error, review) — The `leading` slot holds a decorative glyph only: no button, link, or text that names or instructs. Input renders it `aria-hidden`, so anything in it is lost to a screen reader.\n- **input/style-sizes-the-field** (warning, review) — `style` sizes and places the field (width, flex, margin, grid placement) and carries `--ui-input-*` hooks: it lands on `.ui-input__frame`, not the input. A visual change to the input itself goes through a hook, because what the input sets itself or the browser sets on form controls (`color`, `font`, `text-align`) or what does not inherit (`padding`, `background`) never reaches it from the frame.\n- **input/placeholder-example** (warning, review) — The placeholder is an example value, never the name or the instruction. Outside a Field, `aria-label` names the Input even when a placeholder shows.\n- **input/type-fits-value** (note, review) — `type` matches the value (`url`, `search`, `password`), and `autoComplete` is set for the user\'s own details, or `off` for a code.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Field label="Seed packet">\n    <Input placeholder="grower/plant" />\n</Field>\n```\n\n<!-- story: Invalid -->\n\n```tsx\n<Field\n    label="Seed packet"\n    hint="grower/plant, as on the packet"\n    error="hillside/lavendr is not in the catalogue. Check the spelling of the plant."\n>\n    <Input defaultValue="hillside/lavendr" />\n</Field>\n```\n\n<!-- story: ReadOnly -->\n\n```tsx\n<Field label="Seed packet" hint="Set when the order was placed">\n    <Input readOnly defaultValue="hillside/lavender" />\n</Field>\n```\n\n<!-- story: Leading -->\n\n```tsx\n<Input\n    aria-label="Search plants"\n    placeholder="lavender"\n    type="search"\n    leading={\n        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">\n            <circle\n                cx="6"\n                cy="6"\n                r="4.25"\n                stroke="currentColor"\n                strokeWidth="1.5"\n            />\n            <path\n                d="M9.25 9.25 12.5 12.5"\n                stroke="currentColor"\n                strokeWidth="1.5"\n            />\n        </svg>\n    }\n/>\n```\n\n<!-- story: Password -->\n\n```tsx\n<Field label="Door code">\n    <Input type="password" autoComplete="off" />\n</Field>\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Field\n    label="Door code"\n    hint="Five digits for the back door. Leave empty to deliver at the counter"\n>\n    <Input\n        type="password"\n        autoComplete="off"\n        defaultValue="40718"\n    />\n</Field>\n```\n'})))()}var j;function M(){return(M=e((()=>{j=`/* Invalid is a flat fill, an aria-hidden mark and Field's error line, never a coloured border. */
@layer reset, ui;

@layer ui {
    /* The frame is the box an app lays out: Input's \`style\` lands here, so the input inside only fills it and the mark stays in its edge. */
    .ui-input__frame {
        position: relative;
        display: block;
        width: 100%;
        min-width: 0;
    }

    .ui-input {
        display: block;
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
        height: var(--ui-ctl-h);
        padding: 0 8px;
        border: 1px solid
            var(--_input-border, var(--ui-input-border, var(--ui-line-ctl)));
        border-radius: var(--ui-input-radius, var(--ui-radius-sm));
        background: var(--_input-bg, var(--ui-input-bg, var(--ui-bg)));
        color: var(--ui-input-fg, var(--ui-text));
        font: var(--ui-fs) var(--ui-font-ui);
    }

    /* WebKit's searchfield appearance overrides the padding and radius; Chrome paints a browser-blue clear button off every palette; Esc still clears a search. */
    .ui-input[type='search'],
    .ui-input[type='search']::-webkit-search-cancel-button,
    .ui-input[type='search']::-webkit-search-decoration {
        appearance: none;
    }

    .ui-input::placeholder {
        color: var(
            --_input-placeholder,
            var(--ui-input-placeholder, var(--ui-text-faint))
        );
    }

    .ui-input:hover:not([data-disabled], :disabled, [readonly]) {
        --_input-border: var(--ui-input-border-hover, var(--ui-text-3));
    }

    .ui-input:focus-visible {
        --_input-border: transparent;

        outline: 2px solid var(--ui-focus);
        outline-offset: -1px;
    }

    /* Read-only drops the edge and the hover lift so it does not invite typing; it keeps the focus ring because it stays focusable. */
    .ui-input[readonly] {
        --_input-border: transparent;
        --_input-bg: var(
            --ui-input-readonly-bg,
            color-mix(in srgb, var(--ui-text) 6%, transparent)
        );

        cursor: default;
    }

    .ui-input[data-disabled],
    .ui-input:disabled {
        opacity: var(--ui-disabled-opacity);
        cursor: not-allowed;
    }

    .ui-input[data-invalid],
    .ui-input[aria-invalid='true'] {
        --_input-bg: var(--ui-input-invalid-bg, var(--ui-bad-soft));
        --_input-placeholder: var(
            --ui-input-invalid-placeholder,
            var(--ui-text-2)
        );
    }

    /* 8px gap, the 14px mark and 8px to the edge, so a long value clips before the mark. A disabled input keeps data-invalid, so disabled shows no mark. */
    .ui-input:is([data-invalid], [aria-invalid='true']):not(
            :disabled,
            [data-disabled]
        ) {
        padding-inline-end: 30px;
    }

    /* The 8px inset, the 14px glyph and an 8px gap, so the value starts clear of the glyph. */
    .ui-input[data-leading] {
        padding-inline-start: 30px;
    }

    /* The input's 8px padding, so content with and without a glyph starts on one line. */
    .ui-input__leading {
        position: absolute;
        top: 50%;
        inset-inline-start: 8px;
        display: grid;
        place-items: center;
        width: 14px;
        height: 14px;
        translate: 0 -50%;
        color: var(--ui-input-leading-fg, var(--ui-text-3));
        pointer-events: none;
    }

    /* The frame never fades and the glyph comes before the input, so it reads the input's state through the frame. */
    .ui-input__frame:has(.ui-input:is(:disabled, [data-disabled]))
        .ui-input__leading {
        opacity: var(--ui-disabled-opacity);
    }

    .ui-input__mark {
        position: absolute;
        top: 50%;
        inset-inline-end: 8px;
        display: none;
        place-items: center;
        width: 14px;
        height: 14px;
        translate: 0 -50%;
        color: var(--ui-input-invalid-mark, var(--ui-bad-ink));
        font: 700 var(--ui-fs) / 1 var(--ui-font-ui);
        pointer-events: none;
    }

    .ui-input:is([data-invalid], [aria-invalid='true']):not(
            :disabled,
            [data-disabled]
        )
        + .ui-input__mark {
        display: grid;
    }
}
`})))()}function N(e){let t={code:`code`,h2:`h2`,p:`p`,...o(),...e.components};return F.jsxs(F.Fragment,{children:[F.jsx(r,{of:c}),`
`,F.jsx(x,{rules:k}),`
`,F.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,F.jsx(a,{of:l}),`
`,F.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,F.jsx(w,{of:m,rules:k}),`
`,F.jsx(t.h2,{id:`leading-glyph`,children:`Leading glyph`}),`
`,F.jsxs(t.p,{children:[`A lone filter carries a search glyph in `,F.jsx(t.code,{children:`leading`}),`. It is aria-hidden decoration; the `,F.jsx(t.code,{children:`aria-label`}),` names the field.`]}),`
`,F.jsx(a,{of:d}),`
`,F.jsx(t.h2,{id:`both-modes`,children:`Both modes`}),`
`,F.jsx(a,{of:u,sourceState:`none`}),`
`,F.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,F.jsx(h,{rules:k,heading:`Choosing a variant`}),`
`,F.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,F.jsx(h,{rules:k,heading:`When to use`}),`
`,F.jsx(t.h2,{id:`content`,children:`Content`}),`
`,F.jsx(h,{rules:k,heading:`Content`}),`
`,F.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,F.jsx(h,{rules:k,heading:`Accessibility`}),`
`,F.jsx(E,{of:u,selector:`.ui-input`}),`
`,F.jsx(t.h2,{id:`props`,children:`Props`}),`
`,F.jsx(a,{of:f}),`
`,F.jsx(`div`,{className:`crew-docs-scroll`,children:F.jsx(i,{of:f})}),`
`,F.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,F.jsx(O,{css:j}),`
`,F.jsx(h,{rules:k,heading:`Theming`}),`
`,F.jsx(t.h2,{id:`related`,children:`Related`}),`
`,F.jsx(h,{rules:k,heading:`Related`}),`
`,F.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,F.jsx(b,{rules:k}),`
`,F.jsx(S,{rules:k})]})}function P(e={}){let{wrapper:t}={...o(),...e.components};return t?F.jsx(t,{...e,children:F.jsx(N,{...e})}):N(e)}var F;function I(){return(I=e((()=>{F=t(),n(),s(),p(),A(),M(),g(),y(),C(),T(),D(),_(),v()})))()}I();export{P as default};