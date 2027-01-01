import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./VisuallyHidden.stories-DNVsTEPi.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";var S;function C(){return(C=e((()=>{S=`---
component: VisuallyHidden
import: "import { VisuallyHidden } from '@lsvt/ui';"
status: beta
summary: Text for screen readers only, as a span, a caption, a heading or a line that is read out when it changes.
stories: Core/VisuallyHidden
related: [Link, Table, Skeleton, Progress]
---

## Anatomy

1. \`.ui-visually-hidden\` — the only element: a \`span\`, or the element \`as\` names. It is 1px by 1px, clipped to nothing and out of the layout, so it takes no space. There is no \`className\` and no \`style\`.

## Choosing a variant

VisuallyHidden has one look, which is none. \`as\` picks the element; first match wins.

1. It names a native \`table\` → \`as="caption"\`, as the first child of the table.
2. It heads a section that shows no title → \`as="h2"\`, or the level that fits the page (\`h1\` to \`h6\`).
3. It is a status line between blocks → \`as="p"\` with \`role="status"\`.
4. It is a few words inside a line of text, a button or a label → \`span\`, the default.

Keep \`as\` the same between renders. Another element is a new DOM node, and a live region that is replaced is not read out.

## When to use

A sighted user gets something from the layout, an icon or a colour, and a screen reader needs it in words.

### Use for

- Words that complete a value: "for " before "4 min".
- The word behind an icon that stands alone: "Failed".
- A table's caption or a section's heading, when the page already shows what it is.
- A status line that says what changed on the page.

### Don't use for

- Text that would help everyone: show it.
- A link, a button or an input: it would take focus where nobody can see it.
- The name of a control: use its visible label, or \`aria-label\` when it has none.
- Decoration to keep from a screen reader: that is \`aria-hidden="true"\`, the opposite.
- Text that hides only on a narrow screen: a media query decides that, so it stays CSS.

## Content

- Write what the eye gets from the layout, no more. A screen reader user cannot skip it.
- Mind the spaces: "for " needs its space at the end, or a screen reader says "for4 min".
- Say it once. Text that is hidden here and visible beside it is read twice.

| ✓ Do                                       | ✕ Don't                                      |
| ------------------------------------------ | -------------------------------------------- |
| "for " before a visible "4 min"            | "Duration: for 4 minutes" beside "4 min"     |
| "Watered 3 plants" after the press         | "Click the button to water the plants"       |
| A visible label on an input                | A hidden label under a placeholder           |

## Accessibility

- It has the role of its element. \`role\`, \`id\` and \`aria-*\` pass through, so an \`aria-labelledby\` can point at it.
- **When to add \`role="status"\`:** the text changes while the user is somewhere else on the page, and focus does not move to the change. The screen reader then reads the new text when it is done with its sentence.
- **When to leave it out:** the text never changes, as in a caption, a heading or a word beside a value, or focus moves to the new content, which is then read anyway.
- Mount the status line empty and change its text later. Some screen readers skip a region that arrives together with its text.
- The same text twice in a row is one change, so the second one is not read.
- Inside a scroll box, give a near ancestor \`position: relative\`. Without it the hidden box belongs to a block outside, and can make the page scroll past its end.
- Its CSS is in the \`ui\` layer, so an app rule outside every layer wins from it. A rule such as \`caption { position: static }\` makes the text visible.

## Related

- \`Link\` — says "(opens in a new tab)" with it, so do not add that by hand.
- \`Table\` — takes its name from \`label\` and needs no caption.
- \`Skeleton\` — says that something is loading with its own \`label\`.
- \`Progress\` — reads its amount out by itself.

## Contract

- **visually-hidden/no-focusable-content** (error, review) — Nothing in it takes focus. \`VisuallyHiddenProperties\` has no \`tabIndex\`, so the type refuses that. Detect: a link, a button, an input or a \`tabIndex\` inside VisuallyHidden.
- **visually-hidden/live-stays-mounted** (error, review) — A VisuallyHidden that is a live region is always rendered, and only its text changes. Detect: a condition around the element instead of around its children, or a \`key\` or \`as\` that changes.
- **visually-hidden/live-only-for-changes** (warning, review) — A live region only on text that changes while the page is open. Detect: a live region role on a caption, a heading or fixed text.
- **visually-hidden/no-hand-built** (warning, review) — Text for screen readers only is a VisuallyHidden. Detect: \`clip-path: inset(50%)\` or \`clip: rect(…)\` in a 1px box in app CSS, outside a media query.
- **visually-hidden/no-restyle** (warning, review) — App CSS never selects \`.ui-visually-hidden\`. Detect: that class in an app selector.

## Snippets

<!-- story: Default -->

\`\`\`tsx
<span>
    <VisuallyHidden>for </VisuallyHidden>4 min
</span>
\`\`\`

<!-- story: Heading -->

\`\`\`tsx
<VisuallyHidden as="h2">Plants to water</VisuallyHidden>
\`\`\`

<!-- story: StatusLine -->

\`\`\`tsx
<VisuallyHidden as="p" role="status" />
\`\`\`
`})))()}function w(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...o(),...e.components};return E.jsxs(E.Fragment,{children:[E.jsx(r,{of:c}),`
`,E.jsx(b,{rules:S}),`
`,E.jsx(t.h2,{id:`in-context`,children:`In context`}),`
`,E.jsx(t.p,{children:`The button shows nothing new when you press it. A screen reader says how many
plants are watered.`}),`
`,E.jsx(a,{of:l}),`
`,E.jsx(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,E.jsx(m,{rules:S,heading:`Anatomy`}),`
`,E.jsx(t.h2,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,E.jsx(m,{rules:S,heading:`Choosing a variant`}),`
`,E.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,E.jsx(m,{rules:S,heading:`When to use`}),`
`,E.jsx(t.h2,{id:`content`,children:`Content`}),`
`,E.jsx(m,{rules:S,heading:`Content`}),`
`,E.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,E.jsx(m,{rules:S,heading:`Accessibility`}),`
`,E.jsx(t.p,{children:`A status line that stays mounted, with only its text behind a condition:`}),`
`,E.jsx(t.pre,{children:E.jsx(t.code,{className:`language-tsx`,children:`import { VisuallyHidden } from '@lsvt/ui';

const WateredLine = ({ watered }: { watered: number }) => (
    <VisuallyHidden as="p" role="status">
        {watered > 0 && \`Plants watered: \${watered}\`}
    </VisuallyHidden>
);
`})}),`
`,E.jsx(t.h2,{id:`props`,children:`Props`}),`
`,E.jsx(a,{of:u}),`
`,E.jsx(a,{of:p}),`
`,E.jsx(a,{of:f}),`
`,E.jsx(`div`,{className:`crew-docs-scroll`,children:E.jsx(i,{of:u})}),`
`,E.jsx(t.h2,{id:`related`,children:`Related`}),`
`,E.jsx(m,{rules:S,heading:`Related`}),`
`,E.jsx(t.h2,{id:`for-agents`,children:`For agents`}),`
`,E.jsx(y,{rules:S}),`
`,E.jsx(x,{rules:S})]})}function T(e={}){let{wrapper:t}={...o(),...e.components};return t?E.jsx(t,{...e,children:E.jsx(w,{...e})}):w(e)}var E;function D(){return(D=e((()=>{E=t(),n(),s(),d(),C(),h(),v(),g(),_()})))()}D();export{T as default};