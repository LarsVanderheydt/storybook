import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Badge-yPHH_h_l.js";import{n as d,t as f}from"./contrastRatio-BVbdXLEg.js";var p,m;function h(){return(h=e((()=>{o(),i(),{within:p}=__STORYBOOK_MODULE_TEST__,m=e=>({badge:t=>p(e).getByText(t,{selector:`.ui-badge`}),badges:()=>[...e.querySelectorAll(`.ui-badge`)]})})))()}var g=t({AllParts:()=>E,BothModes:()=>D,Default:()=>w,InContext:()=>P,LongContent:()=>T,Variants:()=>C,__namedExportsOrder:()=>F}),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{o(),d(),s(),r(),h(),l(),_=n(),i(),{expect:v,within:y}=__STORYBOOK_MODULE_TEST__,b=a.meta({title:`Core/Badge`,component:u,args:{variant:`ok`,children:`In stock`}}),x={display:`flex`,flexWrap:`wrap`,gap:8},S=_.jsx(`div`,{style:x,children:[[`neutral`,`Not labelled`],[`ok`,`In stock`],[`warn`,`Low supply`],[`bad`,`Out of stock`],[`info`,`New`]].map(([e,t])=>_.jsx(u,{variant:e,children:t},e))}),C=b.story({render:()=>S,play:async({canvasElement:e})=>{let t=m(e);await v(t.badges()).toHaveLength(5),await v(t.badge(`In stock`)).toHaveClass(`ui-badge--ok`),await v(t.badge(`Out of stock`)).toHaveClass(`ui-badge--bad`),await v(t.badge(`Not labelled`)).not.toHaveClass(`ui-badge--bad`)}}),(w=b.story({play:async({canvasElement:e})=>{await v(m(e).badge(`In stock`)).toHaveClass(`ui-badge--ok`)}})).test(`a hook on an ancestor sets the fill`,{render:e=>_.jsxs(`div`,{style:{...x,"--ui-badge-ok-bg":`var(--ui-bad-soft)`},children:[_.jsx(u,{...e}),_.jsx(u,{variant:`bad`,children:`Out of stock`})]})},async({canvasElement:e})=>{let t=m(e);await v(getComputedStyle(t.badge(`In stock`)).backgroundColor).toBe(getComputedStyle(t.badge(`Out of stock`)).backgroundColor)}),T=b.story({args:{variant:`neutral`,children:`Not labelled since the last delivery`},play:async({canvasElement:e})=>{let t=m(e).badge(/since the last delivery/);await v(t).toHaveClass(`ui-badge--neutral`),await v(t.getClientRects().length).toBeGreaterThan(0),await v(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth+1)}}),E=b.story({tags:[`!dev`],render:()=>_.jsxs(`div`,{style:x,children:[_.jsx(u,{variant:`ok`,children:`In stock`}),_.jsx(u,{variant:`neutral`,children:`Not labelled`})]}),play:async({canvasElement:e})=>{let t=[`.ui-badge`,`.ui-badge--neutral`].map(t=>e.querySelector(t));await v(t.filter(e=>e===null)).toEqual([]),await v(new Set(t).size).toBe(t.length)}}),(D=b.story({tags:[`!dev`],render:()=>_.jsx(c,{children:S}),play:async({canvasElement:e})=>{let[t,n]=y(e).getAllByRole(`group`);await v(t).toHaveAttribute(`data-mode`,`light`),await v(n).toHaveAttribute(`data-mode`,`dark`),await v(t?.querySelectorAll(`.ui-badge`)??[]).toHaveLength(5),await v(n?.querySelectorAll(`.ui-badge`)??[]).toHaveLength(5)}})).test(`every variant's text meets AA on its fill in both modes`,async({canvasElement:e})=>{let t=m(e).badges().map(f);await v(t).toHaveLength(10),await v(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),O={display:`flex`,flexDirection:`column`,maxWidth:1e3,padding:`16px 20px`,background:`var(--ui-surface)`,color:`var(--ui-text)`},k={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`4px 16px`,padding:`12px 0`,borderBottom:`1px solid var(--ui-line)`},A={width:240},j={flex:`1 1 12rem`,minWidth:0,fontFamily:`var(--ui-font-mono)`,overflowWrap:`anywhere`},M={flex:`0 0 7rem`,fontFamily:`var(--ui-font-num)`,fontVariantNumeric:`tabular-nums`,textAlign:`right`},N=_.jsx(`section`,{"aria-label":`Plants of the greenhouse`,style:O,children:[{name:`Fern`,variant:`ok`,status:`In stock`,sold:`640`},{name:`Moss`,variant:`ok`,status:`In stock`,sold:`415`},{name:`Ivy`,variant:`warn`,status:`Low supply`,sold:`96`},{name:`Orchid`,variant:`bad`,status:`Out of stock`,sold:`18`},{name:`Lavender`,variant:`info`,status:`New`,sold:`0`},{name:`SeedlingsAndCuttingsFromNorthBench`,variant:`neutral`,status:`Not labelled`}].map(e=>_.jsxs(`div`,{style:k,children:[_.jsx(`span`,{style:j,children:e.name}),_.jsx(u,{variant:e.variant,children:e.status}),_.jsx(`span`,{style:M,children:e.sold===void 0?``:`${e.sold} sold`})]},e.name))}),(P=b.story({tags:[`!dev`],render:()=>N,play:async({canvasElement:e})=>{let t=y(e).getByRole(`region`,{name:`Plants of the greenhouse`});await v(m(t).badges()).toHaveLength(6),await v(t.querySelectorAll(`.ui-badge--bad`)).toHaveLength(1),await v(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`at a phone width every row wraps inside the table`,{render:()=>_.jsx(`div`,{style:A,children:N})},async({canvasElement:e})=>{let t=y(e).getByRole(`region`,{name:`Plants of the greenhouse`}),n=t.getBoundingClientRect().right,r=[...t.querySelectorAll(`:scope > div > *`)];await v(r).toHaveLength(18),await v(r.filter(e=>e.getBoundingClientRect().right>n)).toEqual([]),await v(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),F=[`Variants`,`Default`,`LongContent`,`AllParts`,`BothModes`,`InContext`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => variants,
    play: async ({ canvasElement }) => {
        const badges = badgeHarness(canvasElement);
        await expect(badges.badges()).toHaveLength(5);
        await expect(badges.badge('In stock')).toHaveClass('ui-badge--ok');
        await expect(badges.badge('Out of stock')).toHaveClass('ui-badge--bad');
        await expect(badges.badge('Not labelled')).not.toHaveClass(
            'ui-badge--bad',
        );
    },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(badgeHarness(canvasElement).badge('In stock')).toHaveClass(
            'ui-badge--ok',
        );
    },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        variant: 'neutral',
        children: 'Not labelled since the last delivery',
    },
    play: async ({ canvasElement }) => {
        const badge = badgeHarness(canvasElement).badge(
            /since the last delivery/,
        );
        await expect(badge).toHaveClass('ui-badge--neutral');
        await expect(badge.getClientRects().length).toBeGreaterThan(0);
        await expect(badge.scrollWidth).toBeLessThanOrEqual(
            badge.clientWidth + 1,
        );
    },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={ROW}>
            <Badge variant="ok">In stock</Badge>
            <Badge variant="neutral">Not labelled</Badge>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = ['.ui-badge', '.ui-badge--neutral'].map((selector) =>
            canvasElement.querySelector(selector),
        );
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{variants}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-badge') ?? []).toHaveLength(
            5,
        );
        await expect(dark?.querySelectorAll('.ui-badge') ?? []).toHaveLength(5);
    },
})`,...D.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => plantsTable,
    play: async ({ canvasElement }) => {
        const panel = within(canvasElement).getByRole('region', {
            name: 'Plants of the greenhouse',
        });
        await expect(badgeHarness(panel).badges()).toHaveLength(6);
        await expect(panel.querySelectorAll('.ui-badge--bad')).toHaveLength(1);
        await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    },
})`,...P.input.parameters?.docs?.source}}}})))()}export{P as a,w as i,g as n,I as o,D as r,E as t};