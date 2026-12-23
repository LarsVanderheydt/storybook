import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Card-CCCtTeO6.js";var d,f;function p(){return(p=e((()=>{o(),i(),{within:d}=__STORYBOOK_MODULE_TEST__,f=e=>{let t=()=>{let t=e.querySelector(`.ui-skeleton`);if(t===null)throw Error(`No .ui-skeleton under the canvas`);return t};return{skeleton:t,status:t=>d(e).getByRole(`status`,t===void 0?{}:{name:t}),lines:(e=t())=>[...e.querySelectorAll(`.ui-skeleton__line`)]}}})))()}var m,h,g;function _(){return(_=e((()=>{m=n(),h=e=>Array.from({length:Number.isFinite(e)?Math.max(1,Math.floor(e)):1},(e,t)=>t),g=({variant:e=`block`,lines:t=3,width:n,height:r,label:i})=>{let a={width:n,height:r},o=i===void 0||i===``?{"aria-hidden":!0}:{role:`status`,"aria-label":i};return e===`text`?m.jsx(`div`,{className:`ui-skeleton ui-skeleton--text`,style:a,...o,children:h(t).map(e=>m.jsx(`span`,{className:`ui-skeleton__line`},e))}):m.jsx(`div`,{className:`ui-skeleton ui-skeleton--block`,style:a,...o})}})))()}var v=t({AllParts:()=>j,BothModes:()=>N,Default:()=>T,InContext:()=>F,Labelled:()=>E,LongText:()=>k,OneLine:()=>O,Siblings:()=>A,Text:()=>D,__namedExportsOrder:()=>I}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{o(),s(),r(),p(),l(),_(),y=n(),i(),{expect:b,within:x}=__STORYBOOK_MODULE_TEST__,S=`Loading the watering times for the ferns and the orchids across every greenhouse`,C=a.meta({title:`Core/Skeleton`,component:g}),w={width:240},(T=C.story({play:async({canvasElement:e})=>{let t=f(e).skeleton();await b(t).toHaveClass(`ui-skeleton--block`),await b(t).toHaveAttribute(`aria-hidden`,`true`),await b(x(e).queryByRole(`status`)).toBeNull()}})).test(`a flat fill: no border, outline or shadow`,async({canvasElement:e})=>{let t=getComputedStyle(f(e).skeleton());await b([t.borderTopStyle,t.borderLeftStyle,t.outlineStyle,t.boxShadow]).toEqual([`none`,`none`,`none`,`none`]),await b(t.backgroundImage).toMatch(/^linear-gradient\(/)}),T.test(`a hook on an ancestor sets the fill`,{render:e=>y.jsxs(`div`,{style:{"--ui-skeleton-fill":`var(--ui-bad-ink)`},children:[y.jsx(g,{...e}),y.jsx(`span`,{style:{color:`var(--ui-bad-ink)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(f(e).skeleton()),n=getComputedStyle(x(e).getByText(`Reference`)).color;await b(t.backgroundImage).toContain(n)}),T.test(`a width past the host is capped by the host`,{args:{width:`2000px`},render:e=>y.jsx(`div`,{style:w,children:y.jsx(g,{...e})})},async({canvasElement:e})=>{let t=f(e).skeleton(),n=t.parentElement;await b(t.getBoundingClientRect().width).toBeLessThanOrEqual(n.getBoundingClientRect().width)}),E=C.story({args:{label:`Loading deliveries`},play:async({canvasElement:e})=>{let t=f(e).status(`Loading deliveries`);await b(t).toHaveClass(`ui-skeleton--block`),await b(t).not.toHaveAttribute(`aria-hidden`)}}),D=C.story({args:{variant:`text`,lines:3,label:`Loading plant care`},play:async({canvasElement:e})=>{let t=f(e),n=t.status(`Loading plant care`);await b(n).toHaveClass(`ui-skeleton--text`);let r=t.lines(n).map(e=>e.getBoundingClientRect().width);await b(r).toHaveLength(3),await b(r[2]).toBeCloseTo((r[0]??0)*.6,0),await b(r[1]).toBe(r[0])}}),O=C.story({args:{variant:`text`,lines:1},play:async({canvasElement:e})=>{let t=f(e),n=t.skeleton(),r=t.lines(n);await b(r).toHaveLength(1),await b(r[0]?.getBoundingClientRect().width).toBe(n.getBoundingClientRect().width)}}),k=C.story({args:{variant:`text`,lines:6,label:S},render:e=>y.jsx(`div`,{style:w,children:y.jsx(g,{...e})}),play:async({canvasElement:e})=>{let t=f(e),n=t.status(S);await b(t.lines(n)).toHaveLength(6),await b(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await b(n.getBoundingClientRect().width).toBe(240)}}),A=C.story({render:()=>y.jsxs(`div`,{style:{display:`grid`,gap:8},children:[y.jsx(g,{height:`3rem`,label:`Loading more customers`}),y.jsx(g,{height:`3rem`}),y.jsx(g,{height:`3rem`})]}),play:async({canvasElement:e})=>{let t=x(e);await b(t.getAllByRole(`status`)).toHaveLength(1),await b(f(e).status(`Loading more customers`)).toBeVisible(),await b(e.querySelectorAll(`.ui-skeleton[aria-hidden="true"]`)).toHaveLength(2)}}),j=C.story({tags:[`!dev`],render:()=>y.jsxs(`div`,{style:{display:`grid`,gap:12,maxWidth:480},children:[y.jsx(g,{height:`3rem`,label:`Loading deliveries`}),y.jsx(g,{variant:`text`,lines:3})]}),play:async({canvasElement:e})=>{let t=[`.ui-skeleton`,`.ui-skeleton--block`,`.ui-skeleton--text`,`.ui-skeleton__line`].map(t=>e.querySelector(t));await b(t.filter(e=>e===null)).toEqual([]),await b(t[1]).toBe(t[0]),await b(new Set(t).size).toBe(3)}}),M=y.jsxs(`div`,{style:{display:`grid`,gap:8},children:[y.jsx(g,{height:`3rem`,label:`Loading deliveries`}),y.jsx(g,{variant:`text`,lines:3})]}),(N=C.story({tags:[`!dev`],render:()=>y.jsx(c,{children:M}),play:async({canvasElement:e})=>{let[t,n]=x(e).getAllByRole(`group`);await b(t).toHaveAttribute(`data-mode`,`light`),await b(n).toHaveAttribute(`data-mode`,`dark`),await b(t?.querySelectorAll(`.ui-skeleton`)??[]).toHaveLength(2),await b(n?.querySelectorAll(`.ui-skeleton`)??[]).toHaveLength(2)}})).test(`every part is a flat fill in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-skeleton--block, .ui-skeleton__line`)].map(e=>getComputedStyle(e));await b(t).toHaveLength(8),await b(t.filter(e=>e.borderTopStyle!==`none`||e.outlineStyle!==`none`||e.boxShadow!==`none`)).toEqual([])}),P={display:`flex`,flexDirection:`column`,gap:16,maxWidth:480,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},F=C.story({tags:[`!dev`],render:()=>y.jsx(`div`,{style:P,children:y.jsx(u,{title:`Deliveries`,question:`Which vans reach the greenhouse this week?`,children:y.jsx(g,{height:`6rem`,label:`Loading deliveries`})})}),play:async({canvasElement:e})=>{let t=x(e);await b(t.getByRole(`heading`,{name:`Deliveries`})).toBeVisible();let n=f(e).status(`Loading deliveries`);await b(n.getBoundingClientRect().height).toBe(96);let r=e.querySelector(`.ui-card`);await b(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}}),I=[`Default`,`Labelled`,`Text`,`OneLine`,`LongText`,`Siblings`,`AllParts`,`BothModes`,`InContext`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const block = skeletonHarness(canvasElement).skeleton();
        await expect(block).toHaveClass('ui-skeleton--block');
        await expect(block).toHaveAttribute('aria-hidden', 'true');
        await expect(within(canvasElement).queryByRole('status')).toBeNull();
    },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'Loading deliveries' },
    play: async ({ canvasElement }) => {
        const status =
            skeletonHarness(canvasElement).status('Loading deliveries');
        await expect(status).toHaveClass('ui-skeleton--block');
        await expect(status).not.toHaveAttribute('aria-hidden');
    },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'text', lines: 3, label: 'Loading plant care' },
    play: async ({ canvasElement }) => {
        const skeletons = skeletonHarness(canvasElement);
        const status = skeletons.status('Loading plant care');
        await expect(status).toHaveClass('ui-skeleton--text');
        const widths = skeletons
            .lines(status)
            .map((line) => line.getBoundingClientRect().width);
        await expect(widths).toHaveLength(3);
        await expect(widths[2]).toBeCloseTo((widths[0] ?? 0) * 0.6, 0);
        await expect(widths[1]).toBe(widths[0]);
    },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'text', lines: 1 },
    play: async ({ canvasElement }) => {
        const skeletons = skeletonHarness(canvasElement);
        const text = skeletons.skeleton();
        const lines = skeletons.lines(text);
        await expect(lines).toHaveLength(1);
        await expect(lines[0]?.getBoundingClientRect().width).toBe(
            text.getBoundingClientRect().width,
        );
    },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'text', lines: 6, label: LONG_LABEL },
    render: (properties) => (
        <div style={NARROW}>
            <Skeleton {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const skeletons = skeletonHarness(canvasElement);
        const status = skeletons.status(LONG_LABEL);
        await expect(skeletons.lines(status)).toHaveLength(6);
        await expect(status.scrollWidth).toBeLessThanOrEqual(
            status.clientWidth,
        );
        await expect(status.getBoundingClientRect().width).toBe(240);
    },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={{ display: 'grid', gap: 8 }}>
            <Skeleton height="3rem" label="Loading more customers" />
            <Skeleton height="3rem" />
            <Skeleton height="3rem" />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getAllByRole('status')).toHaveLength(1);
        await expect(
            skeletonHarness(canvasElement).status('Loading more customers'),
        ).toBeVisible();
        await expect(
            canvasElement.querySelectorAll('.ui-skeleton[aria-hidden="true"]'),
        ).toHaveLength(2);
    },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={{ display: 'grid', gap: 12, maxWidth: 480 }}>
            <Skeleton height="3rem" label="Loading deliveries" />
            <Skeleton variant="text" lines={3} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-skeleton',
            '.ui-skeleton--block',
            '.ui-skeleton--text',
            '.ui-skeleton__line',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(first[1]).toBe(first[0]);
        await expect(new Set(first).size).toBe(3);
    },
})`,...j.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{pair}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(
            light?.querySelectorAll('.ui-skeleton') ?? [],
        ).toHaveLength(2);
        await expect(dark?.querySelectorAll('.ui-skeleton') ?? []).toHaveLength(
            2,
        );
    },
})`,...N.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <Card
                title="Deliveries"
                question="Which vans reach the greenhouse this week?"
            >
                <Skeleton height="6rem" label="Loading deliveries" />
            </Card>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole('heading', { name: 'Deliveries' }),
        ).toBeVisible();
        const status =
            skeletonHarness(canvasElement).status('Loading deliveries');
        await expect(status.getBoundingClientRect().height).toBe(96);
        const card = canvasElement.querySelector('.ui-card') as Element;
        await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
    },
})`,...F.input.parameters?.docs?.source}}}})))()}export{v as a,F as i,N as n,L as o,T as r,j as t};