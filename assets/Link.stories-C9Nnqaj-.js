import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{n as s,t as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Link-BR1OU8bC.js";import{n as p,t as m}from"./linkHarness-CzolhTv3.js";import{n as h,t as g}from"./Alert-DlD5LUnH.js";import{n as _,t as v}from"./Card-BrU5sr3b.js";var y=t({BothModes:()=>M,Default:()=>D,External:()=>k,InContext:()=>P,LongContent:()=>A,Standalone:()=>O,__namedExportsOrder:()=>F}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{o(),s(),l(),r(),m(),h(),_(),d(),b=n(),i(),{expect:x,userEvent:S,within:C}=__STORYBOOK_MODULE_TEST__,w=`packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow.stories.tsx`,T=`https://github.com/acme/plant-shop/pull/83`,E=a.meta({title:`Core/Link`,component:f,args:{href:`#log`,children:`Open the log`}}),(D=E.story({render:e=>b.jsxs(`p`,{style:{margin:0},children:[`One file could not be parsed. `,b.jsx(f,{...e})]}),play:async({args:e,canvasElement:t})=>{let n=p(t),r=n.link(`Open the log`);await x(r).toHaveAttribute(`href`,e.href),await x(r).not.toHaveAttribute(`target`),await x(r).not.toHaveAttribute(`rel`),await x(getComputedStyle(n.label()).textDecorationLine).toBe(`underline`),await x(n.arrow()).toBeNull()}})).test(`the ink is the theme accent ink, the size and weight the text around it`,{render:e=>b.jsxs(`p`,{style:{margin:0,fontSize:17,fontWeight:600},children:[b.jsx(f,{...e}),` `,b.jsx(`span`,{style:{color:`var(--ui-accent-ink)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(p(e).link()),n=getComputedStyle(C(e).getByText(`Reference`));await x([t.color,t.fontSize,t.fontWeight]).toEqual([n.color,`17px`,`600`])}),D.test(`Tab reaches it and draws the focus ring, the ink unchanged`,async({canvasElement:e})=>{let t=p(e).link(),n=getComputedStyle(t).color;await S.tab(),await x(t).toHaveFocus();let r=getComputedStyle(t);await x([r.outlineStyle,r.outlineWidth,r.outlineOffset,r.color]).toEqual([`solid`,`2px`,`2px`,n])}),D.test(`a hook on an ancestor sets the ink`,{render:e=>b.jsxs(`div`,{style:{"--ui-link-fg":`var(--ui-text-2)`},children:[b.jsx(f,{...e}),` `,b.jsx(`span`,{style:{color:`var(--ui-text-2)`},children:`Reference`})]})},async({canvasElement:e})=>{await x(getComputedStyle(p(e).link()).color).toBe(getComputedStyle(C(e).getByText(`Reference`)).color)}),D.test(`a plain anchor beside it keeps the browser style`,{render:e=>b.jsxs(`p`,{style:{margin:0},children:[b.jsx(f,{...e}),` `,b.jsx(`a`,{href:`#plain`,children:`Plain anchor`})]})},async({canvasElement:e})=>{let t=C(e).getByRole(`link`,{name:`Plain anchor`});await x(getComputedStyle(t).textDecorationLine).toBe(`underline`),await x(getComputedStyle(t).color).not.toBe(getComputedStyle(p(e).link(`Open the log`)).color)}),D.test(`a mail address stays in the same tab`,{args:{href:`mailto:shop@example.com`}},async({canvasElement:e})=>{await x(C(e).getByRole(`link`,{name:`Open the log`})).toHaveAttribute(`href`,`mailto:shop@example.com`)}),D.test(`external={false} keeps an absolute address in the same tab, with no arrow or hidden text`,{args:{href:`https://plant-shop.example/log`,external:!1}},async({canvasElement:e})=>{let t=C(e).getByRole(`link`,{name:`Open the log`});await x(t).not.toHaveAttribute(`target`),await x(p(e).arrow()).toBeNull()}),O=E.story({args:{href:`#history`,variant:`standalone`,children:`Open history`},play:async({canvasElement:e})=>{let t=p(e);await x(t.link(`Open history`)).toHaveClass(`ui-link--standalone`),await x(getComputedStyle(t.label()).textDecorationLine).toBe(`none`)}}),(k=E.story({args:{href:T,variant:`standalone`,children:`PR #83`},play:async({canvasElement:e})=>{let t=C(e).getByRole(`link`,{name:`PR #83 (opens in a new tab)`});await x(t).toHaveAttribute(`target`,`_blank`),await x(t).toHaveAttribute(`rel`,`noreferrer`),await x(p(e).arrow()).toBeVisible()}})).test(`external opens a new tab for a path on the same site too`,{args:{href:`/storybook/`,external:!0}},async({canvasElement:e})=>{let t=p(e).link(`PR #83`);await x(t).toHaveAttribute(`href`,`/storybook/`),await x(t).toHaveAttribute(`target`,`_blank`)}),k.test(`the arrow stays on the line of the last word and gets no underline`,{args:{variant:`inline`},render:e=>b.jsx(`div`,{style:{width:56},children:b.jsx(f,{...e})})},async({canvasElement:e})=>{let t=p(e),n=t.label(),r=t.arrow(),i=[...n.getClientRects()].at(-1);await x(n.getClientRects()).toHaveLength(2),await x(r.getBoundingClientRect().bottom).toBe(i?.bottom),await x(getComputedStyle(r).textDecorationLine).toBe(`none`)}),A=E.story({args:{href:T,children:w},render:e=>b.jsxs(`div`,{style:{width:240},children:[`One file could not be parsed: `,b.jsx(f,{...e})]}),play:async({canvasElement:e})=>{let t=p(e).link(w),n=t.parentElement;await x(t.getClientRects().length).toBeGreaterThan(1),await x(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}}),j=b.jsxs(`div`,{style:{display:`grid`,gap:8},children:[[`--ui-bg`,`--ui-surface`,`--ui-surface-2`].map(e=>b.jsxs(`div`,{style:{padding:12,background:`var(${e})`},children:[`One file could not be parsed.`,` `,b.jsx(f,{href:`#log`,children:`Open the log`})]},e)),[`info`,`ok`,`warn`,`bad`].map(e=>b.jsxs(g,{variant:e,children:[`The build skipped 3 files. `,b.jsx(f,{href:`#log`,children:`Open the log`})]},e))]}),(M=E.story({tags:[`!dev`],render:()=>b.jsx(u,{children:j}),play:async({canvasElement:e})=>{let[t,n]=C(e).getAllByRole(`group`);await x(t).toHaveAttribute(`data-mode`,`light`),await x(n).toHaveAttribute(`data-mode`,`dark`);let r=p(e).links().map(c);await x(r).toHaveLength(14),await x(Math.min(...r)).toBeGreaterThanOrEqual(4.5)}})).test(`the hover ink meets AA on every ground and Alert fill too`,{render:()=>b.jsx(u,{children:b.jsx(`div`,{style:{"--ui-link-fg":`var(--ui-link-fg-hover, var(--ui-text))`},children:j})})},async({canvasElement:e})=>{let t=p(e).links();await x(t).toHaveLength(14),await x(Math.min(...t.map(c))).toBeGreaterThanOrEqual(4.5)}),N={display:`flex`,flexDirection:`column`,gap:16,maxWidth:720,padding:`16px 20px`,background:`var(--ui-bg)`,color:`var(--ui-text)`,fontSize:`var(--ui-fs)`},P=E.story({tags:[`!dev`],render:()=>b.jsxs(`div`,{style:N,children:[b.jsx(`h4`,{style:{margin:0,fontSize:16},children:`Import`}),b.jsxs(g,{variant:`warn`,children:[`Two greenhouses missed their last watering.`,` `,b.jsx(f,{href:`#behind`,children:`See which`})]}),b.jsxs(v,{title:`Last build`,foot:b.jsxs(b.Fragment,{children:[b.jsx(`span`,{children:`Counted 12 minutes ago`}),b.jsx(f,{href:`#history`,variant:`standalone`,children:`Open history`})]}),children:[`The build ran on the merge of`,` `,b.jsx(f,{href:T,children:`Add opening hours`}),` and made 12 pages.`]})]}),play:async({canvasElement:e})=>{let t=p(e);await x(t.links()).toHaveLength(3),await x(t.arrow(t.link(`Add opening hours`))).toBeVisible(),await x(t.arrow(t.link(`Open history`))).toBeNull()}}),F=[`Default`,`Standalone`,`External`,`LongContent`,`BothModes`,`InContext`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <p style={{ margin: 0 }}>
            One file could not be parsed. <Link {...properties} />
        </p>
    ),
    play: async ({ args, canvasElement }) => {
        const links = linkHarness(canvasElement);
        const link = links.link('Open the log');
        await expect(link).toHaveAttribute('href', args.href);
        await expect(link).not.toHaveAttribute('target');
        await expect(link).not.toHaveAttribute('rel');
        await expect(
            getComputedStyle(links.label() as HTMLElement).textDecorationLine,
        ).toBe('underline');
        await expect(links.arrow()).toBeNull();
    },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        href: PULL_REQUEST,
        variant: 'standalone',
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
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { href: PULL_REQUEST, children: LONG_PATH },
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
})`,...A.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...M.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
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
                <Link href={PULL_REQUEST}>Add opening hours</Link> and made 12
                pages.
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
})`,...P.input.parameters?.docs?.source}}}})))()}export{y as a,P as i,D as n,I as o,k as r,M as t};