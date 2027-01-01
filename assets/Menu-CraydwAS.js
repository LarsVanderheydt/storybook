import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,m as i,p as a,x as o,y as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./Menu.stories-B-9tibQO.js";import{a as m,c as h,i as g,n as _,o as v,r as y,s as b,t as x}from"./Snippets-CAxSx_RY.js";import{n as S,t as C}from"./Anatomy-lIYfV2c6.js";import{n as w,t as T}from"./ContrastTable-B0wFtyq5.js";import{n as E,t as D}from"./HooksTable-B-2sBZKj.js";var O;function k(){return(k=e((()=>{O=`---
component: Menu
import: "import { Menu } from '@lsvt/ui';"
status: beta
summary: A ⋯ button that opens a short list of further actions for one thing.
stories: Core/Menu
related: [Button, Collapsible, Tabs]
---

## Anatomy

1. \`.ui-menu\` — the root, a \`span\` as big as its button, a secondary \`Button\` with a ⋯, as high as the Buttons beside it. There is no \`className\`.
2. \`.ui-menu__list\` — the panel with the actions, on \`--ui-surface\` with a neutral \`--ui-line-strong\` edge and a soft neutral shadow. It is in the page only while the menu is open.
3. \`.ui-menu__item\` — one action, a native button at least 24px high. The focused one and the one under the pointer have a \`--ui-line\` fill.
4. \`.ui-menu__label\` — what the action does. It fades to \`--ui-text-faint\` when the action is off.
5. \`.ui-menu__note\` — a second line in \`--ui-text-2\`: the \`note\`, or the \`disabledReason\` of an action that is off.

## Choosing a variant

Menu has one look and no variant. First match wins.

1. One or two actions on the thing → a \`Button\` each, in the open.
2. One frequent action and a few rare ones → a \`Button\` for the frequent one, a Menu beside it for the rest.
3. A choice that stays visible, such as a filter → \`SegmentedControl\` or \`Tabs\`.

## When to use

A row or a card has more actions than fit beside it, and most of them are rare.

### Use for

- Move, repot and archive on a plant's row, beside its Water button.
- The further actions of a Card, at the end of its title row.

### Don't use for

- The main action of a page or a row: show it as a \`Button\`.
- Links to other pages: use \`Link\`.
- Picking a value for a form.
- Hiding content: use a \`Collapsible\`.

## Content

- \`label\` names the button and the menu, and says what the actions are for: "More actions for Fern". It is not shown.
- An item's \`label\` starts with a verb, in one to three words: "Move", "Archive". Add an ellipsis when another step follows.
- \`note\` says what the action costs or changes, in a few words. Leave it out when the label says enough.
- \`disabledReason\` says why an action is off, as a sentence: "No pots left." It takes the place of \`note\`. Keep an action that is off for now in the list, and leave out one that never applies.
- Give \`onPick\` a destructive action only when a confirmation follows.
- \`hint\` becomes the native tooltip of an item. Keyboard and touch users do not get it, so nothing they need goes there.
- Seven items or fewer. A longer menu scrolls inside the panel once it is taller than the window.

| ✓ Do                             | ✕ Don't                    |
| -------------------------------- | -------------------------- |
| \`label="More actions for Fern"\`  | \`label="More"\` on each row |
| "Archive"                        | "Click here to archive"    |
| \`disabledReason="No pots left."\` | An off item with no reason |

## Accessibility

- The button has \`aria-haspopup="menu"\` and \`aria-expanded\`; the panel is a \`menu\` with \`menuitem\` buttons.
- Enter, Space, Down and a click open it on the first item that is on.
- With every item off, the panel itself takes focus, and shows the focus ring once a key is used: at once when a key opened it, at the next key press after a click.
- Down and Up move between the items that are on, and wrap at both ends. An item that is off is skipped, so its reason reaches a screen reader only when it reads through the menu.
- Enter and Space pick the item. Escape and a pick close the menu and return focus to the button.
- Tab closes it and goes to the next control after the button; Shift+Tab goes to the one before it.
- A press outside closes it.
- The panel is a native popover in the top layer: nothing on the page covers it and a host that clips its content does not clip it. It opens under the button with their right edges in line, and above it or to the other side where there is no room.
- A browser without CSS anchor positioning (Safari before 26, Firefox before 147) shows the panel in the middle of the window. Everything else works the same.
- Measured contrast, plain light / plain dark / Dune:
    - An item's label: 17.19 / 15.94 / 14.39, and 13.05 / 12.59 / 11.33 when focused or hovered.
    - Its note or reason: 8.04 / 9.40 / 8.79, and 6.11 / 7.42 / 6.92 when focused or hovered.
    - The focus ring in \`--ui-focus\` on the focused fill: 3.59 / 6.54 / 4.71, and on the panel: 4.73 / 8.28 / 5.98. 3:1 is needed.
    - That fill on the panel: 1.32 / 1.27 / 1.27. It marks the item for the pointer; the ring is the keyboard cue.

## Theming

Set a \`--ui-menu-*\` hook on any ancestor; never style \`.ui-menu\` from app CSS.

- \`--ui-menu-min-width\` sets how narrow the panel may get (default 240px). It is never wider than 320px or the window.
- \`--ui-menu-radius\` sets the corners of the panel (default \`--ui-radius-sm\`).
- \`--ui-menu-shadow\` sets its shadow (default a soft neutral one, stronger on a dark surface; \`none\` removes it). Keep it neutral.
- The button takes the hooks of \`Button\`. Its side padding is 6px here, which makes it close to square; a padding hook you set for \`Button\` wins.

## Related

- \`Button\` — the action in the open beside the menu.
- \`Collapsible\` — shows and hides content, not actions.
- \`Tabs\` — switches between views.

## Contract

- **menu/hooks-not-selectors** (warning, lint) — Restyle through \`--ui-menu-*\` hooks on an ancestor. Detect: any app selector containing \`.ui-menu\`.
- **menu/label-names-target** (error, review) — \`label\` says what the actions are for and is unique on the page, since a ⋯ names nothing. Detect: "More" or "Menu" alone, or the same \`label\` on two rows.
- **menu/main-action-in-the-open** (warning, review) — The frequent action of a row stays a visible \`Button\`. Detect: a Menu as the only control of a row with one action people use every time.
- **menu/reason-when-off** (warning, review) — \`disabledReason\` says why in words. Detect: an empty string, or "Disabled".
- **menu/no-hand-built** (warning, review) — A button that opens a list of actions is a Menu. Detect: hand-written \`aria-haspopup="menu"\` or \`role="menuitem"\` in app code.

## Snippets

<!-- story: Default -->

\`\`\`tsx
<Menu
    label="More actions for Fern"
    items={[
        { id: 'move', label: 'Move', note: 'To another shelf' },
        {
            id: 'repot',
            label: 'Repot',
            note: 'Uses one pot',
            disabledReason: 'No pots left.',
        },
        { id: 'archive', label: 'Archive', note: 'Off the shelf list' },
    ]}
    onPick={(id) => run(id)}
/>
\`\`\`
`})))()}var A;function j(){return(j=e((()=>{A=`@layer reset, ui;

@layer ui {
    /* The scope keeps each list on its own button when a page has many. */
    .ui-menu {
        --_btn-pad-x: 6px;

        anchor-name: --_menu;
        anchor-scope: --_menu;
        display: inline-flex;
        flex-shrink: 0;
    }

    /* Its margin stays auto, which centres the popover in the window, where
       the browser cannot place it at the button. */
    .ui-menu__list {
        position-anchor: --_menu;
        position-area: block-end span-inline-start;
        position-try-fallbacks:
            flip-block,
            flip-inline,
            flip-block flip-inline;
        box-sizing: border-box;
        width: max-content;
        min-width: min(var(--ui-menu-min-width, 240px), calc(100vw - 16px));
        max-width: min(320px, calc(100vw - 16px));
        max-height: calc(100dvh - 16px);
        margin: auto;
        padding: 4px;
        overflow-y: auto;
        border: 1px solid var(--ui-line-strong);
        border-radius: var(--ui-menu-radius, var(--ui-radius-sm));
        background: var(--ui-surface);
        /* Stronger the darker the panel: black hardly shows on a dark page. */
        box-shadow: var(
            --ui-menu-shadow,
            0 8px 24px
                oklch(from var(--ui-surface) 0% 0 0 / calc(0.72 - 0.56 * l))
        );
        color: var(--ui-text);
        font-family: var(--ui-font-ui);
        font-size: var(--ui-fs);
        line-height: var(--ui-line-height);
        text-align: start;
        white-space: normal;
    }

    /* A press on it only holds the keys: the ring belongs to an item, and to
       the panel only when no item can take it. */
    .ui-menu__list:focus {
        outline: none;
    }

    .ui-menu__list:not(:has(.ui-menu__item:enabled)):focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: -2px;
    }

    @supports (position-area: block-end) {
        .ui-menu__list {
            margin: 4px 0;
        }
    }

    .ui-menu__item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        min-height: 24px;
        padding: 6px 8px;
        border: 0;
        border-radius: var(--ui-radius-sm);
        background: none;
        color: inherit;
        font: inherit;
        text-align: inherit;
        cursor: pointer;
    }

    /* Focus shows after a mouse press too: it marks where the arrows start.
       The fill is then the only cue, so it is a step above --ui-surface-2; much
       stronger and the ring drops under 3:1 on it in plain light. */
    .ui-menu__item:focus,
    .ui-menu__item:hover:not(:disabled) {
        background: var(--ui-line);
    }

    .ui-menu__item:focus {
        outline: none;
    }

    .ui-menu__item:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: -2px;
    }

    .ui-menu__note {
        color: var(--ui-text-2);
        font-size: var(--ui-fs-sm);
    }

    /* The reason stays readable; only the name of the action fades. */
    .ui-menu__item:disabled {
        cursor: not-allowed;
    }

    .ui-menu__item:disabled .ui-menu__label {
        color: var(--ui-text-faint);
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
`,P.jsx(T,{of:u,selector:`.ui-menu__note`}),`
`,P.jsx(T,{of:u,selector:`.ui-btn`}),`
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