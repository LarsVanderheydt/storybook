import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,p as i,x as a,y as o}from"./iframe-BjeRMX_h.js";import{n as s,r as c,t as l}from"./CopyToClipboard.stories-bHsadqXP.js";function u(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(r,{of:l}),`
`,f.jsx(t.h1,{id:`copy-to-clipboard`,children:`Copy to clipboard`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`useCopyToClipboard`}),` puts text on the clipboard and tells the component how that
went. It draws nothing and announces nothing: the component decides what the
user sees and hears.`]}),`
`,f.jsx(i,{of:s,sourceState:`none`}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-tsx`,children:`import { Button, useCopyToClipboard } from '@lsvt/ui';

const CopyOrderLink = ({ url }: { url: string }) => {
    const { status, copy } = useCopyToClipboard();
    return (
        <>
            <Button onClick={() => void copy(url)}>Copy order link</Button>
            <span role="status">
                {status === 'copied' && 'Copied'}
                {status === 'failed' && 'Copy failed'}
            </span>
        </>
    );
};
`})}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`status`}),` is `,f.jsx(t.code,{children:`idle`}),`, `,f.jsx(t.code,{children:`copied`}),` or `,f.jsx(t.code,{children:`failed`}),`. Call `,f.jsx(t.code,{children:`copy`}),` from a click or a key
press, because a browser can refuse a copy that no user action started.`]}),`
`,f.jsx(t.h2,{id:`what-it-handles`,children:`What it handles`}),`
`,f.jsxs(t.ul,{children:[`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Refused or missing clipboard:`}),` browsers leave out `,f.jsx(t.code,{children:`navigator.clipboard`}),` on
plain http, and refuse it without permission. The hook then selects the text in
a hidden textarea, copies that and gives focus and the text selection back. This
also works inside an open modal `,f.jsx(t.code,{children:`<dialog>`}),`. `,f.jsx(t.code,{children:`status`}),` is `,f.jsx(t.code,{children:`failed`}),` only when that
copy is refused too, or when the textarea cannot take focus.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Reset:`}),` `,f.jsx(t.code,{children:`copied`}),` and `,f.jsx(t.code,{children:`failed`}),` go back to `,f.jsx(t.code,{children:`idle`}),` after 1.5 seconds.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`A second copy:`}),` it starts the 1.5 seconds again. When two copies overlap,
only the newest one sets `,f.jsx(t.code,{children:`status`}),`.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Unmount:`}),` no timer is left behind, also when the copy was still running.`]}),`
`]}),`
`,f.jsx(t.h2,{id:`screen-readers`,children:`Screen readers`}),`
`,f.jsxs(t.p,{children:[`Keep the `,f.jsx(t.code,{children:`role="status"`}),` element on the page from the start, empty while `,f.jsx(t.code,{children:`status`}),`
is `,f.jsx(t.code,{children:`idle`}),`. Some screen readers skip a region that arrives together with its text.
To show the result only on the button, as an icon for example, hide the region
visually but not with `,f.jsx(t.code,{children:`display: none`}),`, which hides it from screen readers too.`]}),`
`,f.jsx(t.p,{children:`A second copy within 1.5 seconds leaves the text as it was, so a screen reader may
not say it again.`})]})}function d(e={}){let{wrapper:t}={...a(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),o(),c()})))()}p();export{d as default};