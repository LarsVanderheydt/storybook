import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";var t;function n(){return(n=e((()=>{t=`@layer reset, ui;

@layer ui {
    .ui-link {
        /* Holds the absolute hint, so it never scrolls an outer box. */
        position: relative;
        border-radius: var(--ui-radius-sm);
        /* --_link-fg is the ink of the component around it: Alert sets it. */
        color: var(--ui-link-fg, var(--_link-fg, var(--ui-accent-ink)));
        text-decoration: none;
        overflow-wrap: anywhere;
    }

    .ui-link--inline {
        --_link-line: underline;
    }

    .ui-link--standalone {
        --_link-line: none;
    }

    .ui-link:hover {
        --_link-line: underline;

        color: var(--ui-link-fg-hover, var(--ui-text));
    }

    .ui-link:focus-visible {
        outline: 2px solid var(--ui-focus);
        outline-offset: 2px;
    }

    /* The label carries the underline, so the arrow beside it has none. */
    .ui-link__label {
        text-decoration: var(--_link-line) 1px;
        text-underline-offset: 3px;
    }

    /* Some systems draw this arrow as a coloured emoji. */
    .ui-link__arrow {
        font-variant-emoji: text;
    }

    /* @deprecated use .ui-visually-hidden, the element around it. */
    .ui-link__hint {
        white-space: nowrap;
    }
}
`})))()}export{n,t};