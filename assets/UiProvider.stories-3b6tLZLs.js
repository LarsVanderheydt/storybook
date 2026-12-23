import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{K as n,L as r,et as i,n as a,nt as o,r as s,tt as c}from"./iframe-ZhRs7Ns5.js";var l,u,d;function f(){return(f=e((()=>{l=i(),u=l.createContext({portalContainer:null,nonce:void 0}),d=()=>l.useContext(u).portalContainer})))()}var p,m,h;function g(){return(g=e((()=>{p=i(),f(),m=r(),h=({mode:e=`system`,density:t=`compact`,nonce:n,children:r,...i})=>{let[a,o]=p.useState(null),s=p.useMemo(()=>({portalContainer:a,nonce:n}),[a,n]);return m.jsx(u.Provider,{value:s,children:m.jsxs(`div`,{...i,className:`ui-provider`,"data-mode":e===`system`?void 0:e,"data-density":t===`compact`?void 0:t,children:[r,m.jsx(`div`,{className:`ui-provider__portal`,ref:o})]})})}})))()}var _,v,y,b;function x(){return(x=e((()=>{_=n(),f(),v=r(),y={display:`block`,padding:`var(--ui-pad)`,background:`var(--ui-surface)`,color:`var(--ui-text)`,fontSize:`var(--ui-fs)`,minHeight:`var(--ui-ctl-h)`},b=({children:e})=>{let t=d();return t?_.createPortal(v.jsx(`span`,{"data-testid":`portal-probe`,style:y,children:e}),t):null}})))()}var S=t({Default:()=>D,WithPortal:()=>O,__namedExportsOrder:()=>k}),C,w,T,E,D,O,k;function A(){return(A=e((()=>{c(),a(),g(),x(),C=r(),o(),{expect:w,within:T}=__STORYBOOK_MODULE_TEST__,E=s.meta({title:`Core/UiProvider`,component:h,args:{mode:`light`,density:`comfortable`,children:`The build ran against the last commit.`}}),D=E.story({tags:[`plain-only`],play:async({canvasElement:e})=>{let t=e.querySelector(`.ui-provider`);await w(t).toHaveAttribute(`data-mode`,`light`),await w(t).toHaveAttribute(`data-density`,`comfortable`),await w(t?.lastElementChild).toHaveClass(`ui-provider__portal`),await w(t?.lastElementChild?.childElementCount).toBe(0),await w(getComputedStyle(t??e).fontSize).toBe(`14px`)}}),(O=E.story({tags:[`plain-only`],render:e=>C.jsxs(C.Fragment,{children:[C.jsx(`span`,{"data-testid":`light-reference`,"data-mode":`light`,style:{background:`var(--ui-surface)`}}),C.jsx(h,{...e,children:C.jsx(b,{children:`Portalled into the provider`})})]}),play:async({canvasElement:e})=>{let t=T(e),n=await t.findByTestId(`portal-probe`),r=n.closest(`.ui-provider`);await w(n.parentElement).toHaveClass(`ui-provider__portal`),await w(r).toHaveAttribute(`data-mode`,`light`),await w(r).toHaveAttribute(`data-density`,`comfortable`);let i=getComputedStyle(n);await w(i.minHeight).toBe(`36px`),await w(i.fontSize).toBe(`14px`),await w(i.paddingTop).toBe(`22px`),await w(i.backgroundColor).toBe(getComputedStyle(t.getByTestId(`light-reference`)).backgroundColor)}})).test(`a portal inside a nested provider renders into the inner host`,{render:e=>C.jsxs(h,{mode:`dark`,"data-testid":`outer`,children:[C.jsx(`span`,{"data-testid":`light-reference`,"data-mode":`light`,style:{background:`var(--ui-surface)`}}),C.jsx(h,{...e,"data-testid":`inner`,children:C.jsx(b,{children:`Portalled into the inner provider`})})]})},async({canvasElement:e})=>{let t=T(e),n=await t.findByTestId(`portal-probe`);await w(n.closest(`.ui-provider`)).toBe(t.getByTestId(`inner`)),await w(t.getByTestId(`outer`).querySelector(`:scope > .ui-provider__portal`)?.childElementCount).toBe(0)}),k=[`Default`,`WithPortal`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['plain-only'],
    play: async ({ canvasElement }) => {
        const root = canvasElement.querySelector<HTMLElement>('.ui-provider');
        await expect(root).toHaveAttribute('data-mode', 'light');
        await expect(root).toHaveAttribute('data-density', 'comfortable');
        await expect(root?.lastElementChild).toHaveClass('ui-provider__portal');
        await expect(root?.lastElementChild?.childElementCount).toBe(0);
        await expect(getComputedStyle(root ?? canvasElement).fontSize).toBe(
            '14px',
        );
    },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['plain-only'],
    render: (properties) => (
        <>
            <span
                data-testid="light-reference"
                data-mode="light"
                style={{ background: 'var(--ui-surface)' }}
            />
            <UiProvider {...properties}>
                <PortalProbe>Portalled into the provider</PortalProbe>
            </UiProvider>
        </>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const probe = await canvas.findByTestId('portal-probe');
        const provider = probe.closest('.ui-provider');
        await expect(probe.parentElement).toHaveClass('ui-provider__portal');
        await expect(provider).toHaveAttribute('data-mode', 'light');
        await expect(provider).toHaveAttribute('data-density', 'comfortable');
        const style = getComputedStyle(probe);
        await expect(style.minHeight).toBe('36px');
        await expect(style.fontSize).toBe('14px');
        await expect(style.paddingTop).toBe('22px');
        await expect(style.backgroundColor).toBe(
            getComputedStyle(canvas.getByTestId('light-reference'))
                .backgroundColor,
        );
    },
})`,...O.input.parameters?.docs?.source}}}})))()}export{A as i,S as n,O as r,D as t};