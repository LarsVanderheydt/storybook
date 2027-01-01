import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Progress.stories-CgOZwcre.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O='---\ncomponent: Progress\nimport: "import { Progress } from \'@lsvt/ui\';"\nstatus: beta\nsummary: How far a running task has got, as a flat bar with its percent beside the task\'s name.\nstories: Core/Progress\nrelated: [Skeleton, Stat, Alert]\n---\n\n## Anatomy\n\n1. `.ui-progress` — the root `div` with `role="progressbar"`: a two-column grid, the label and the value on top, the track under both. It and every part carry `data-progressing`, `data-complete` or `data-indeterminate`.\n2. `.ui-progress__label` — the task name on the left in `--ui-text`; wraps, never truncates.\n3. `.ui-progress__value` — the percent on the right in tabular figures and `--ui-text-2`, on the label\'s first baseline; empty when the total is unknown, absent in `layout="inline"`, and `aria-hidden` because the bar already says it.\n4. `.ui-progress__track` — the full-width flat track on `--ui-line`, 6px high with the control radius; no edge.\n5. `.ui-progress__fill` — the accent fill with a square leading edge, as wide as `value`. With no `value` it is a 40% segment that slides across the track; under reduced motion it stops in the middle, at 30% to 70%.\n\n## Choosing a variant\n\nProgress has one look and no variant. `layout="inline"` puts the label and the track on one line for a dense list row; it shows no percent, so the label says the amount ("18 of 25"), and a long label wraps to leave the track at least 48px. First match wins for `value`.\n\n1. The total is known → pass `value`, 0 to 100.\n2. The total is unknown → leave `value` out, and the segment slides.\n\nA different fill, track or height is a hook override on an ancestor (`--ui-progress-*`), never a new class. Completion is the label\'s job ("Upload finished"), never a new colour.\n\n## When to use\n\nProgress shows how far a task the user is waiting on has got. Use it for a job with a measurable total, and for a wait with no total that lasts longer than about a second. When the content itself is on its way, hold its place with a `Skeleton`. When the figure is a level against a limit (a share, a quota), it is a `Stat`. When the task failed, the bar goes and an `Alert` takes its place.\n\n### Use for\n\n- A photo upload, as photos sent out of the total.\n- An order\'s steps while it is packed.\n- A Storybook build or an upload with no known total.\n\n### Don\'t use for\n\n- A share or a quota: use a `Stat`.\n- Content still loading: use a `Skeleton`.\n- A failed job: use an `Alert`.\n- A wait of under a second: show nothing.\n\n## Content\n\n- The label names the task and its object, in sentence case: "Uploading plant-shop", "Importing 940 photos".\n- A queued job with a known total shows `value={0}` and says so: "Queued: storefront".\n- When it finishes, the label says so ("Upload finished") at `value={100}`, and the host removes the bar once it is no longer useful.\n- The percent is the component\'s; never pass "40%" in the label. In `layout="inline"` the label carries the amount as a count. A count ("536 of 940 photos sent") is a hint line the host puts under the bar.\n- With no job there is no bar, not a 0% one. A failed job is an `Alert` in its place: "Upload failed: plant-shop. Try again."\n\n| ✓ Do                                  | ✕ Don\'t                                   |\n| ------------------------------------- | ----------------------------------------- |\n| "Uploading plant-shop"         | "Loading…" / "Please wait"                |\n| No `value` when the total is unknown  | A fake 0, a looping value or an estimate  |\n| "Upload finished" at 100                | A green fill as the only sign it finished |\n| An `Alert` when the upload fails        | A red fill on the bar                     |\n\n## Accessibility\n\n- The root is `role="progressbar"` with `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` when the total is known, and `aria-valuetext` ("40%", or "indeterminate progress"). Its name is the label, through `aria-labelledby` on an id set at render, so server markup is named too.\n- No tab stop and none added. A progressbar is not a live region: the host says completion in a `role="status"` region or a changed label.\n- The value span is `aria-hidden`, so a screen reader does not hear the percent twice.\n- Colour is never the only signal: the amount is the value text (the label\'s count in `layout="inline"`) and the state is in the label. The track measures 1.26 to 1.37:1 on the ground, which is allowed because the bar\'s extent is not the only way to read the amount (WCAG 1.4.11).\n- Measured contrast, plain dark / plain light / Dune: the fill on the track 6.54 / 3.59 / 6.59 (3:1 needed); the label on the ground 16.90 / 16.42 / 15.51 and on the surface 15.94 / 17.19 / 14.39; the value on the ground 9.97 / 7.68 / 9.47 and on the surface 9.40 / 8.04 / 8.79.\n- The slide is one pass per 1.2 s with no flashing. Under `prefers-reduced-motion: reduce` core stops it and holds the segment in the middle at full colour, and turns off the fill\'s width transition, whatever `--ui-progress-animation` and `--ui-progress-transition` say (WCAG 2.3.3).\n\n## Theming\n\nSet a `--ui-progress-*` hook on any ancestor; never style `.ui-progress` from app CSS. `--ui-progress-fill` sets the fill (default `--ui-accent`), `--ui-progress-track` the track (default `--ui-line`), `--ui-progress-height` the track\'s height (default 6px), `--ui-progress-radius` its corners (default `--ui-radius-sm`), `--ui-progress-gap` the space between the label, the value and the track (default `--ui-gap`, half of it under the label; all of it before the track in `layout="inline"`), `--ui-progress-label-fg` the label\'s ink (default `--ui-text`), `--ui-progress-value-fg` the value\'s ink (default `--ui-text-2`), `--ui-progress-animation` the indeterminate motion (default the core slide; `none` makes it static) and `--ui-progress-transition` the fill\'s move to a new value (default `width 0.2s`).\n\n## Related\n\n- `Skeleton` — content on its way, with no total to show.\n- `Stat` — a level against a limit, not a task\'s progress.\n- `Alert` — what replaces the bar when the task fails.\n\n## Contract\n\n- **progress/flat-fill** (error, lint) — No border, outline or shadow on `.ui-progress*` from app CSS. Detect: app CSS selecting `.ui-progress*` with `border*` (not `border-radius`), `outline*` or `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **progress/hooks-not-selectors** (warning, lint) — Restyle through `--ui-progress-*` hooks on an ancestor. Detect: any app selector containing `.ui-progress`.\n- **progress/accent-fill** (error, review) — `--ui-progress-fill` stays the accent or a series token, keeps 3:1 on the track in every theme, and never switches to a tone by value or on completion.\n- **progress/neutral-track** (error, review) — `--ui-progress-track` stays a neutral line or surface token, never a tint of the fill.\n- **progress/reduced-motion** (error, review) — App or theme CSS never re-enables motion under `prefers-reduced-motion`; a theme\'s `--ui-progress-animation` stays under 1 Hz with no flashing.\n- **progress/unknown-is-null** (warning, review) — With no known total, leave out `value`; never pass a fake 0, a looping value or a creeping estimate.\n- **progress/label-names-task** (warning, review) — The label names the task and its object ("Uploading plant-shop"), never "Loading…", "Please wait" or the percent.\n- **progress/inline-says-amount** (warning, review) — A `layout="inline"` label holds the amount ("18 of 25"), because that layout shows no percent.\n- **progress/announce-finish** (note, review) — The host says completion in a `role="status"` region or a changed label ("Upload finished"), and removes the bar once it is no longer useful.\n- **progress/not-a-meter** (note, review) — Progress is how far a task has got; a share or a quota is a `Stat`, never a Progress.\n\n## Snippets\n\n<!-- story: Default -->\n\n```tsx\n<Progress label="Uploading plant-shop" value={40} />\n```\n\n<!-- story: Inline -->\n\n```tsx\n<Progress label="18 of 25" value={72} layout="inline" />\n```\n\n<!-- story: Indeterminate -->\n\n```tsx\n<Progress label="Building Storybook" />\n```\n\n<!-- story: Complete -->\n\n```tsx\n<Progress label="Upload finished" value={100} />\n```\n\n<!-- story: LongContent -->\n\n```tsx\n<Progress\n    label="Uploading plant-shop/photos/seedlings-and-cuttings-on-the-north-bench since spring"\n    value={8}\n/>\n```\n'})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* Label and value share the first row; the track spans both columns. */
    .ui-progress {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: baseline;
        column-gap: var(--ui-progress-gap, var(--ui-gap));
        row-gap: calc(var(--ui-progress-gap, var(--ui-gap)) / 2);
        min-width: 0;
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
    }

    /* One line: a long label wraps before the track gets too short. */
    .ui-progress[data-layout='inline'] {
        grid-template-columns: auto minmax(48px, 1fr);
    }

    /* Centred on the line, so the label alone sets the baseline. */
    .ui-progress[data-layout='inline'] > .ui-progress__track {
        grid-column: auto;
        align-self: center;
    }

    .ui-progress__label {
        color: var(--ui-progress-label-fg, var(--ui-text));
        overflow-wrap: anywhere;
    }

    /* Tabular figures, so 9% to 10% does not shift the label. */
    .ui-progress__value {
        color: var(--ui-progress-value-fg, var(--ui-text-2));
        font-family: var(--ui-font-num);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
    }

    /* A flat track with no edge: the value text carries the amount, so the
       track's low contrast on the ground does not hide it. */
    .ui-progress__track {
        position: relative;
        grid-column: 1 / -1;
        height: var(--ui-progress-height, 6px);
        overflow: hidden;
        border-radius: var(--ui-progress-radius, var(--ui-radius-sm));
        background: var(--ui-progress-track, var(--ui-line));
    }

    /* Square leading edge: a rounded tip blurs where the value ends. The
       track's overflow gives it the left corners. */
    .ui-progress__fill {
        height: 100%;
        background: var(--ui-progress-fill, var(--ui-accent));
        transition: var(--ui-progress-transition, width 0.2s);
    }

    .ui-progress[data-indeterminate] .ui-progress__fill {
        width: 40%;
        animation: var(
            --ui-progress-animation,
            ui-progress-slide 1.2s ease-in-out infinite
        );
    }

    @keyframes ui-progress-slide {
        from {
            transform: translateX(-100%);
        }

        to {
            transform: translateX(250%);
        }
    }

    /* Wins over the hooks on purpose: no hook turns motion back on here. The
       still segment sits mid-track, so it cannot read as 40% done. */
    @media (prefers-reduced-motion: reduce) {
        .ui-progress__fill {
            transition: none;
        }

        .ui-progress[data-indeterminate] .ui-progress__fill {
            animation: none;
            transform: translateX(75%);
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
`,P.jsx(T,{of:u,selector:`.ui-progress__label`}),`
`,P.jsx(T,{of:u,selector:`.ui-progress__value`}),`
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