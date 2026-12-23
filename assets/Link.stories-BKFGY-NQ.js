import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Link-B5PAgueA.js";import{n as d,t as f}from"./Alert-BIO09eUA.js";import{n as p,t as m}from"./contrastRatio-BVbdXLEg.js";import{n as h,t as g}from"./Card-CCCtTeO6.js";var _,v,y;function b(){return(b=e((()=>{o(),i(),{within:_}=__STORYBOOK_MODULE_TEST__,v=` (opens in a new tab)`,y=e=>({link:t=>_(e).getByRole(`link`,{name:(e,n)=>n.classList.contains(`ui-link`)&&(t===void 0||e===t||e===`${t}${v}`)}),links:()=>[...e.querySelectorAll(`.ui-link`)],label:(t=e)=>t.querySelector(`.ui-link__label`),arrow:(t=e)=>t.querySelector(`.ui-link__arrow`)})})))()}var x=t({BothModes:()=>P,Default:()=>k,External:()=>j,InContext:()=>I,LongContent:()=>M,Standalone:()=>A,__namedExportsOrder:()=>L}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{o(),p(),s(),r(),b(),d(),h(),l(),S=n(),i(),{expect:C,userEvent:w,within:T}=__STORYBOOK_MODULE_TEST__,E=`packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow.stories.tsx`,D=`https://github.com/acme/plant-shop/pull/83`,O=a.meta({title:`Core/Link`,component:u,args:{href:`#log`,children:`Open the log`}}),(k=O.story({render:e=>S.jsxs(`p`,{style:{margin:0},children:[`One file could not be parsed. `,S.jsx(u,{...e})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.link(`Open the log`);await C(n).toHaveAttribute(`href`,`#log`),await C(n).not.toHaveAttribute(`target`),await C(getComputedStyle(t.label()).textDecorationLine).toBe(`underline`),await C(t.arrow()).toBeNull()}})).test(`the ink is the theme accent ink, the size and weight the text around it`,{render:e=>S.jsxs(`p`,{style:{margin:0,fontSize:17,fontWeight:600},children:[S.jsx(u,{...e}),` `,S.jsx(`span`,{style:{color:`var(--ui-accent-ink)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(y(e).link()),n=getComputedStyle(T(e).getByText(`Reference`));await C([t.color,t.fontSize,t.fontWeight]).toEqual([n.color,`17px`,`600`])}),k.test(`Tab reaches it and draws the focus ring, the ink unchanged`,async({canvasElement:e})=>{let t=y(e).link(),n=getComputedStyle(t).color;await w.tab(),await C(t).toHaveFocus();let r=getComputedStyle(t);await C([r.outlineStyle,r.outlineWidth,r.outlineOffset,r.color]).toEqual([`solid`,`2px`,`2px`,n])}),k.test(`a hook on an ancestor sets the ink`,{render:e=>S.jsxs(`div`,{style:{"--ui-link-fg":`var(--ui-text-2)`},children:[S.jsx(u,{...e}),` `,S.jsx(`span`,{style:{color:`var(--ui-text-2)`},children:`Reference`})]})},async({canvasElement:e})=>{await C(getComputedStyle(y(e).link()).color).toBe(getComputedStyle(T(e).getByText(`Reference`)).color)}),k.test(`a plain anchor beside it keeps the browser style`,{render:e=>S.jsxs(`p`,{style:{margin:0},children:[S.jsx(u,{...e}),` `,S.jsx(`a`,{href:`#plain`,children:`Plain anchor`})]})},async({canvasElement:e})=>{let t=T(e).getByRole(`link`,{name:`Plain anchor`});await C(getComputedStyle(t).textDecorationLine).toBe(`underline`),await C(getComputedStyle(t).color).not.toBe(getComputedStyle(y(e).link(`Open the log`)).color)}),A=O.story({args:{href:`#history`,variant:`standalone`,children:`Open history`},play:async({canvasElement:e})=>{let t=y(e);await C(t.link(`Open history`)).toHaveClass(`ui-link--standalone`),await C(getComputedStyle(t.label()).textDecorationLine).toBe(`none`)}}),(j=O.story({args:{href:D,variant:`standalone`,external:!0,children:`PR #83`},play:async({canvasElement:e})=>{let t=T(e).getByRole(`link`,{name:`PR #83 (opens in a new tab)`});await C(t).toHaveAttribute(`target`,`_blank`),await C(t).toHaveAttribute(`rel`,`noreferrer`),await C(y(e).arrow()).toBeVisible()}})).test(`the arrow stays on the line of the last word and gets no underline`,{args:{variant:`inline`},render:e=>S.jsx(`div`,{style:{width:56},children:S.jsx(u,{...e})})},async({canvasElement:e})=>{let t=y(e),n=t.label(),r=t.arrow(),i=[...n.getClientRects()].at(-1);await C(n.getClientRects()).toHaveLength(2),await C(r.getBoundingClientRect().bottom).toBe(i?.bottom),await C(getComputedStyle(r).textDecorationLine).toBe(`none`)}),M=O.story({args:{href:D,external:!0,children:E},render:e=>S.jsxs(`div`,{style:{width:240},children:[`One file could not be parsed: `,S.jsx(u,{...e})]}),play:async({canvasElement:e})=>{let t=y(e).link(E),n=t.parentElement;await C(t.getClientRects().length).toBeGreaterThan(1),await C(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}}),N=S.jsxs(`div`,{style:{display:`grid`,gap:8},children:[[`--ui-bg`,`--ui-surface`,`--ui-surface-2`].map(e=>S.jsxs(`div`,{style:{padding:12,background:`var(${e})`},children:[`One file could not be parsed.`,` `,S.jsx(u,{href:`#log`,children:`Open the log`})]},e)),[`info`,`ok`,`warn`,`bad`].map(e=>S.jsxs(f,{variant:e,children:[`The build skipped 3 files. `,S.jsx(u,{href:`#log`,children:`Open the log`})]},e))]}),(P=O.story({tags:[`!dev`],render:()=>S.jsx(c,{children:N}),play:async({canvasElement:e})=>{let[t,n]=T(e).getAllByRole(`group`);await C(t).toHaveAttribute(`data-mode`,`light`),await C(n).toHaveAttribute(`data-mode`,`dark`);let r=y(e).links().map(m);await C(r).toHaveLength(14),await C(Math.min(...r)).toBeGreaterThanOrEqual(4.5)}})).test(`the hover ink meets AA on every ground and Alert fill too`,{render:()=>S.jsx(c,{children:S.jsx(`div`,{style:{"--ui-link-fg":`var(--ui-link-fg-hover, var(--ui-text))`},children:N})})},async({canvasElement:e})=>{let t=y(e).links();await C(t).toHaveLength(14),await C(Math.min(...t.map(m))).toBeGreaterThanOrEqual(4.5)}),F={display:`flex`,flexDirection:`column`,gap:16,maxWidth:720,padding:`16px 20px`,background:`var(--ui-bg)`,color:`var(--ui-text)`,fontSize:`var(--ui-fs)`},I=O.story({tags:[`!dev`],render:()=>S.jsxs(`div`,{style:F,children:[S.jsx(`h4`,{style:{margin:0,fontSize:16},children:`Import`}),S.jsxs(f,{variant:`warn`,children:[`Two greenhouses missed their last watering.`,` `,S.jsx(u,{href:`#behind`,children:`See which`})]}),S.jsxs(g,{title:`Last build`,foot:S.jsxs(S.Fragment,{children:[S.jsx(`span`,{children:`Counted 12 minutes ago`}),S.jsx(u,{href:`#history`,variant:`standalone`,children:`Open history`})]}),children:[`The build ran on the merge of`,` `,S.jsx(u,{href:D,external:!0,children:`Add opening hours`}),` `,`and made 12 pages.`]})]}),play:async({canvasElement:e})=>{let t=y(e);await C(t.links()).toHaveLength(3),await C(t.arrow(t.link(`Add opening hours`))).toBeVisible(),await C(t.arrow(t.link(`Open history`))).toBeNull()}}),L=[`Default`,`Standalone`,`External`,`LongContent`,`BothModes`,`InContext`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <p style={{ margin: 0 }}>
            One file could not be parsed. <Link {...properties} />
        </p>
    ),
    play: async ({ canvasElement }) => {
        const links = linkHarness(canvasElement);
        const link = links.link('Open the log');
        await expect(link).toHaveAttribute('href', '#log');
        await expect(link).not.toHaveAttribute('target');
        await expect(
            getComputedStyle(links.label() as HTMLElement).textDecorationLine,
        ).toBe('underline');
        await expect(links.arrow()).toBeNull();
    },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        href: '#history',
        variant: 'standalone',
        children: 'Open history',
    },
    play: async ({ canvasElement }) => {
        const links = linkHarness(canvasElement);
        await expect(links.link('Open history')).toHaveClass(
            'ui-link--standalone',
        );
        await expect(
            getComputedStyle(links.label() as HTMLElement).textDecorationLine,
        ).toBe('none');
    },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        href: PULL_REQUEST,
        variant: 'standalone',
        external: true,
        children: 'PR #83',
    },
    play: async ({ canvasElement }) => {
        const link = within(canvasElement).getByRole('link', {
            name: 'PR #83 (opens in a new tab)',
        });
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noreferrer');
        await expect(linkHarness(canvasElement).arrow()).toBeVisible();
    },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { href: PULL_REQUEST, external: true, children: LONG_PATH },
    render: (properties) => (
        <div style={{ width: 240 }}>
            One file could not be parsed: <Link {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const link = linkHarness(canvasElement).link(LONG_PATH);
        const box = link.parentElement as HTMLElement;
        await expect(link.getClientRects().length).toBeGreaterThan(1);
        await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
    },
})`,...M.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{everyFill}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        const ratios = linkHarness(canvasElement).links().map(contrastRatio);
        await expect(ratios).toHaveLength(14);
        await expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5);
    },
})`,...P.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <h4 style={{ margin: 0, fontSize: 16 }}>Import</h4>
            <Alert variant="warn">
                Two greenhouses missed their last watering.{' '}
                <Link href="#behind">See which</Link>
            </Alert>
            <Card
                title="Last build"
                foot={
                    <>
                        <span>Counted 12 minutes ago</span>
                        <Link href="#history" variant="standalone">
                            Open history
                        </Link>
                    </>
                }
            >
                The build ran on the merge of{' '}
                <Link href={PULL_REQUEST} external>
                    Add opening hours
                </Link>{' '}
                and made 12 pages.
            </Card>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const links = linkHarness(canvasElement);
        await expect(links.links()).toHaveLength(3);
        await expect(
            links.arrow(links.link('Add opening hours')),
        ).toBeVisible();
        await expect(links.arrow(links.link('Open history'))).toBeNull();
    },
})`,...I.input.parameters?.docs?.source}}}})))()}export{x as a,I as i,k as n,R as o,j as r,P as t};