import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,s as p,t as m}from"./Alert.stories-lObNh8JC.js";import{n as h,t as g}from"./Link-CuwHT_d0.js";import{a as _,c as v,i as y,n as b,o as x,r as S,s as C,t as w}from"./Snippets-CAxSx_RY.js";import{n as T,t as E}from"./Anatomy-lIYfV2c6.js";import{n as D,t as O}from"./ContrastTable-B0wFtyq5.js";import{n as k,t as A}from"./HooksTable-B-2sBZKj.js";var j;function M(){return(M=e((()=>{j='---\ncomponent: Alert\nimport: "import { Alert } from \'@lsvt/ui\';"\nstatus: beta\nsummary: An inline message about the surface it sits in, in one of four tones.\nstories: Core/Alert\nrelated: [Badge, Field, Button, Link]\n---\n\n## Anatomy\n\n1. `.ui-alert` — the container: a flat fill in the variant\'s soft tone, no border. It is the box an app lays out: it fills its container\'s width, and `style` lands on it, so a `maxWidth`, `width`, margin, `alignSelf` or grid placement caps and places the message without a wrapper. There is no `className`.\n2. `.ui-alert__title` — optional short heading, semibold, above the body.\n3. `.ui-alert__body` — the message; long paths and URLs wrap inside it. An inline `Link` in it has the ink of the message and keeps its underline.\n4. `.ui-alert--info`, `.ui-alert--ok`, `.ui-alert--warn`, `.ui-alert--bad` — the tone; set by `variant`, never by hand.\n\n## Choosing a variant\n\nFirst match wins.\n\n1. Something failed, and the work on this surface cannot finish until the user acts → `bad`.\n2. Something may go wrong or is degraded, and the user can carry on → `warn`.\n3. The user\'s own action just succeeded, and without a message they would doubt it → `ok`.\n4. Anything else the user should know about this surface → `info` (the default).\n\nNot this component:\n\n- A problem with one input → the error text of `Field`.\n- The state of one row, item or run → `Badge`.\n- A message about the whole app (outage, signed out) → no component yet; ask before using Alert.\n\n## When to use\n\n### Use for\n\n- A message about the section, panel or form it sits in, placed at the top of that surface.\n- A result the user is waiting for: a failed build, a finished import.\n\n### Don\'t use for\n\n- Decoration, tips or marketing copy.\n- A message that repeats what the surface already shows.\n- Two Alerts about the same subject: merge them.\n\n## Content\n\n- One message per Alert: one or two sentences.\n- The words carry the tone; the colour only repeats it. A reader who cannot see the fill must still know it went wrong.\n- Title: optional, at most four words, sentence case, no full stop. Use it when the body runs past one sentence.\n- Body: full sentences with a full stop. Say what happened, then what the user can do.\n- Name things by their label; an ID goes next to its name, never alone.\n- At most one follow-up, as an inline `Link` at the end of the body. A commit (Retry, Save, Delete) stays on the surface\'s own button. Alert has no close button and no action slot.\n\n| ✓ Do                                                                                                                                       | ✕ Don\'t                                                     |\n| ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |\n| Import stopped. One file in commit b81d06e ("Add opening hours to the footer") could not be parsed. Open the log to see which one, then retry. | Error: ParseException at import/run.ts:58                  |\n| Title "Import stopped", body says what happened and what to do.                                                                            | Title "Error!" with the same sentence repeated as the body. |\n| One Alert: "Two orders use an expired address."                                                                                         | Two Alerts, one per order, about the same address.    |\n\n## Accessibility\n\n- `bad` and `warn` render `role="alert"` (assertive); `info` and `ok` render `role="status"` (polite). The role follows the variant and cannot be overridden.\n- Mount the Alert when its cause appears; do not keep an empty one mounted. `role="alert"` is announced on insertion; one present at page load is read in normal order.\n- Never more than one `role="alert"` appearing at once on a surface.\n- The Alert is not focusable and has no keyboard behaviour; a `Link` in the body is reached in normal Tab order.\n- Text on fill meets WCAG AA in both modes (table below); a hook override must keep 4.5:1.\n- A `Link` in the body has the colour of the text around it, so its underline is what marks it: never use a `standalone` one here. A plain `<a>` keeps the browser\'s own colour, which nothing checks against the fills; use `Link`.\n- Measured contrast of a link on its fill, at rest and then under the pointer, plain dark / plain light / Dune:\n    - `info`: 8.50 and 11.72 / 5.75 and 15.11 / 5.15 and 12.39.\n    - `ok`: 8.57 and 11.70 / 6.01 and 15.35 / 7.92 and 8.68.\n    - `warn`: 8.27 and 12.06 / 6.63 and 15.14 / 7.41 and 9.12.\n    - `bad`: 7.02 and 12.29 / 6.91 and 14.62 / 5.98 and 12.82.\n\n## Theming\n\nSet a `--ui-alert-*` hook on any ancestor to change one variant or the spacing; never style `.ui-alert` from app CSS.\n\n`--ui-alert-link-fg` sets the ink of a `Link` in the message at rest (default: the ink of the tone). Link\'s own ink hooks still win over it. Under the pointer the link takes Link\'s hover ink.\n\n## Related\n\n- `Badge` — a status on one item; same tone names, minus `neutral` here.\n- `Field` — an error about one input sits under that input.\n- `Button` — the follow-up commit an Alert talks about lives here, on the surface.\n- `Link` — the one follow-up inside the body.\n\n## Contract\n\n- **alert/variant-only** (error, lint) — Tone comes from `variant`: `info` | `ok` | `warn` | `bad`. Detect: type, `className` is omitted from `AlertProperties`; lint, a `ui-alert--*` class token written by hand, in a string or a template, delimited by whitespace or a quote so `class="…"` markup counts; in prose only a `.ui-alert--*` selector is exempt, so a quoted name still counts.\n- **alert/role-by-variant** (error, lint) — No `role` prop and no wrapper with `role="alert"`. Detect: type, `role` is omitted from `AlertProperties`; lint, a `role="alert"` wrapper around `<Alert>`.\n- **alert/words-carry-tone** (error, review) — A `bad` or `warn` message says it failed or needs care in words. Detect: body text with no verb of outcome ("stopped", "failed", "will") under `bad`/`warn`.\n- **alert/flat-fill** (error, lint) — No border, outline, left or top stripe on `.ui-alert`. Detect: app CSS selecting `.ui-alert` with `border*` (not `border-radius`), `outline*` or an inset `box-shadow`, unless the value is only `none` and zero lengths (`0 none`, `0px`) or, on a `border`, `border-<side>` or `outline` shorthand, it holds a zero width or a `none` style (`0 solid`, `1px none`). A selected block includes its `--modifier` and `__element` classes, not an app class that only starts with its name, such as one with a `-row` suffix.\n- **alert/style-places-the-box** (warning, review) — `style` sizes and places the Alert (width, max-width, margin, align, grid placement) and carries `--ui-alert-*` hooks; no wrapper element just to cap or nudge it. A visual change goes through a hook. Detect: a `div` whose only child is `<Alert>` and whose CSS sets only a width, margin or alignment; `style` with `background`, `color`, `padding`, `border*` or `outline*`.\n- **alert/hooks-not-selectors** (warning, lint) — Restyle through `--ui-alert-*` hooks on an ancestor. Detect: any app selector containing `.ui-alert`.\n- **alert/one-message** (warning, lint) — One message per Alert. Detect: a list or more than two block elements in `children`.\n- **alert/no-commit-inside** (warning, lint) — No `Button`, close button or action slot inside an Alert; one link at most. Detect: `<Button`, `<button`, or a second link (`<Link` or `<a`) in `children`.\n- **alert/inline-link** (warning, lint) — A `Link` inside an Alert is `inline`: it has the ink of the message, so without the underline nothing marks it. Detect: a `<Link>` at any depth in `children` or `title` whose `variant` is `standalone`, written as a string, as a template without `${…}` or as a branch of a ternary. Any other `variant`, such as a variable, a call or a template with `${…}`, is not read.\n- **alert/title-short** (note, review) — Title ≤ 4 words, no full stop. Detect: word count, trailing `.`.\n- **alert/one-per-subject** (note, review) — Two Alerts about one subject on a surface are one Alert.\n\n## Snippets\n\n<!-- story: Info -->\n\n```tsx\n<Alert>The build ran against the last commit.</Alert>\n```\n\n<!-- story: WithTitle -->\n\n```tsx\n<Alert variant="warn" title="Please check">\n    Two orders use an expired address.\n</Alert>\n```\n\n<!-- story: InContext -->\n\n```tsx\n<Alert variant="bad" title="Import stopped">\n    One file in commit b81d06e ("Add opening hours to the footer") could not be\n    parsed: packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow/ButterflyTrailOverlayHorizonGlow.stories.tsx. <Link href="#log">Open the log</Link>\n</Alert>\n```\n'})))()}var N;function P(){return(P=e((()=>{N=`@layer reset, ui;

@layer ui {
    .ui-alert {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: var(--ui-alert-pad, var(--ui-pad));
        border-radius: var(--ui-alert-radius, var(--ui-radius));
        background: var(--_alert-bg);
        color: var(--_alert-fg);
        font-family: var(--ui-alert-font, var(--ui-font-ui));
        font-size: var(--ui-alert-size, var(--ui-fs));
    }

    .ui-alert__title {
        margin: 0;
        font-weight: 600;
    }

    /* A path or URL in the message wraps instead of widening the box. */
    .ui-alert__body {
        overflow-wrap: anywhere;
    }

    /* Each tone also sets the ink of a Link inside it. It is written out, not
       read from --_alert-fg, so the contrast test can check it word for word. */
    .ui-alert--info {
        --_alert-bg: var(--ui-alert-info-bg, var(--ui-accent-soft));
        --_alert-fg: var(--ui-alert-info-fg, var(--ui-accent-ink));
        --_link-fg: var(
            --ui-alert-link-fg,
            var(--ui-alert-info-fg, var(--ui-accent-ink))
        );
    }

    .ui-alert--ok {
        --_alert-bg: var(--ui-alert-ok-bg, var(--ui-ok-soft));
        --_alert-fg: var(--ui-alert-ok-fg, var(--ui-ok-ink));
        --_link-fg: var(
            --ui-alert-link-fg,
            var(--ui-alert-ok-fg, var(--ui-ok-ink))
        );
    }

    .ui-alert--warn {
        --_alert-bg: var(--ui-alert-warn-bg, var(--ui-warn-soft));
        --_alert-fg: var(--ui-alert-warn-fg, var(--ui-warn-ink));
        --_link-fg: var(
            --ui-alert-link-fg,
            var(--ui-alert-warn-fg, var(--ui-warn-ink))
        );
    }

    .ui-alert--bad {
        --_alert-bg: var(--ui-alert-bad-bg, var(--ui-bad-soft));
        --_alert-fg: var(--ui-alert-bad-fg, var(--ui-bad-ink));
        --_link-fg: var(
            --ui-alert-link-fg,
            var(--ui-alert-bad-fg, var(--ui-bad-ink))
        );
    }
}
`})))()}function F(e){let t={h2:`h2`,...o(),...e.components};return L.jsxs(L.Fragment,{children:[L.jsx(r,{of:m}),`
`,L.jsx(C,{rules:j}),`
`,L.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,L.jsx(a,{of:u}),`
`,L.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,L.jsx(E,{of:d,rules:j}),`
`,L.jsx(t.h2,{id:`variants`,children:`Variants`}),`
`,L.jsx(a,{of:c,sourceState:`none`}),`
`,L.jsx(t.h2,{id:`links`,children:`Links`}),`
`,L.jsx(a,{of:l,sourceState:`none`}),`
`,L.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,L.jsx(_,{rules:j,heading:`Choosing a variant`}),`
`,L.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,L.jsx(_,{rules:j,heading:`When to use`}),`
`,L.jsx(t.h2,{id:`content`,children:`Content`}),`
`,L.jsx(_,{rules:j,heading:`Content`}),`
`,L.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,L.jsx(_,{rules:j,heading:`Accessibility`}),`
`,L.jsx(O,{of:c,selector:`.ui-alert`}),`
`,L.jsx(t.h2,{id:`props`,children:`Props`}),`
`,L.jsx(a,{of:f}),`
`,L.jsx(`div`,{className:`crew-docs-scroll`,children:L.jsx(i,{of:f})}),`
`,L.jsx(t.h2,{id:`theming`,children:`Theming`}),`
`,L.jsx(A,{css:N,readBy:{Link:g}}),`
`,L.jsx(_,{rules:j,heading:`Theming`}),`
`,L.jsx(t.h2,{id:`related`,children:`Related`}),`
`,L.jsx(_,{rules:j,heading:`Related`}),`
`,L.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,L.jsx(S,{rules:j}),`
`,L.jsx(w,{rules:j})]})}function I(e={}){let{wrapper:t}={...o(),...e.components};return t?L.jsx(t,{...e,children:L.jsx(F,{...e})}):F(e)}var L;function R(){return(R=e((()=>{L=t(),n(),s(),p(),M(),P(),h(),v(),x(),T(),D(),k(),y(),b()})))()}R();export{I as default};