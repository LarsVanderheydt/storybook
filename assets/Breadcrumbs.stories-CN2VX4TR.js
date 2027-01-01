import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{n as s,t as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Link-BR1OU8bC.js";import{n as p,t as m}from"./linkHarness-CzolhTv3.js";import{n as h,t as g}from"./Card-BrU5sr3b.js";import{n as _,t as v}from"./KeyValue-B2sJQDCx.js";var y,b;function x(){return(x=e((()=>{o(),i(),{within:y}=__STORYBOOK_MODULE_TEST__,b=e=>({trail:t=>y(e).getByRole(`navigation`,t===void 0?{}:{name:t}),steps:()=>[...e.querySelectorAll(`.ui-breadcrumbs__item`)],links:()=>[...e.querySelectorAll(`.ui-breadcrumbs__item a`)],current:()=>{let t=e.querySelector(`.ui-breadcrumbs__item [aria-current="page"]`);if(t===null)throw Error(`No current .ui-breadcrumbs__item under the canvas`);return t}})})))()}var S,C;function w(){return(w=e((()=>{d(),S=n(),C=({items:e,label:t=`Breadcrumb`})=>e.length===0?null:S.jsx(`nav`,{className:`ui-breadcrumbs`,"aria-label":t,children:S.jsx(`ol`,{className:`ui-breadcrumbs__list`,children:e.map((t,n)=>{let r=n===e.length-1;return S.jsx(`li`,{className:`ui-breadcrumbs__item`,children:r||t.href===void 0?S.jsx(`span`,{"aria-current":r?`page`:void 0,children:t.label}):S.jsx(f,{href:t.href,variant:`standalone`,external:t.external,children:t.label})},n)})})})})))()}var T=t({BothModes:()=>L,Deep:()=>P,Default:()=>N,InContext:()=>z,LongContent:()=>F,__namedExportsOrder:()=>B}),E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{o(),s(),l(),r(),x(),m(),h(),_(),w(),E=n(),i(),{expect:D,userEvent:O,within:k}=__STORYBOOK_MODULE_TEST__,A=`@acme/greenhouse-seedlings-and-cuttings-on-the-north-bench-summer-range`,j=[{label:`Overview`,href:`#overview`},{label:`Projects`,href:`#projects`},{label:`@acme/greenhouse-seedlings-and-cuttings-on-the-north-bench-summer-range`}],M=a.meta({title:`Core/Breadcrumbs`,component:C,args:{items:[{label:`Overview`,href:`#overview`},{label:`@acme/plant-shop`}]}}),(N=M.story({play:async({canvasElement:e})=>{let t=b(e);await D(t.trail(`Breadcrumb`)).toBeVisible(),await D(t.links()).toHaveLength(t.steps().length-1),await D(e.querySelectorAll(`[aria-current]`)).toHaveLength(1),await D(t.steps().at(-1)).toContainElement(t.current())}})).test(`a hook on an ancestor sets the ink of the steps that are not links`,{render:e=>E.jsxs(`div`,{style:{"--ui-breadcrumbs-fg":`var(--ui-text)`,"--ui-breadcrumbs-gap":`10px`},children:[E.jsx(C,{...e}),E.jsx(`span`,{style:{color:`var(--ui-text)`},children:`Reference`}),E.jsx(`span`,{style:{color:`var(--ui-accent-ink)`},children:`Accent`})]})},async({canvasElement:e})=>{let t=b(e),n=t=>getComputedStyle(k(e).getByText(t)).color;await D(getComputedStyle(t.current()).color).toBe(n(`Reference`)),await D(getComputedStyle(t.links()[0]).color).toBe(n(`Accent`)),await D(t.steps()[1].getBoundingClientRect().left-t.steps()[0].getBoundingClientRect().right).toBeCloseTo(10,1)}),N.test(`a step on another site opens in a new tab, unless external is false`,{args:{items:[{label:`Acme`,href:`https://acme.example/`},{label:`Overview`,href:`https://plant-shop.example/`,external:!1},{label:`@acme/plant-shop`}]}},async({canvasElement:e})=>{let t=p(e),n=t.link(`Acme`),r=t.link(`Overview`);await D(n).toHaveAttribute(`target`,`_blank`),await D(t.arrow(n)).toBeVisible(),await D(r).not.toHaveAttribute(`target`),await D(t.arrow(r)).toBeNull()}),(P=M.story({args:{items:[{label:`Overview`,href:`#overview`},{label:`Greenhouse`},{label:`Shelves`,href:`#shelves`},{label:`Ferns`}]},play:async({canvasElement:e})=>{let t=b(e);await D(t.steps().map(e=>e.textContent)).toEqual([`Overview`,`Greenhouse`,`Shelves`,`Ferns`]),await D(t.current()).toHaveTextContent(`Ferns`)}})).test(`Tab goes from link to link and past the steps that are text`,async({canvasElement:e})=>{let t=b(e),[n,r]=t.links();await O.tab(),await D(n).toHaveFocus(),await O.tab(),await D(r).toHaveFocus(),await O.tab(),await D(t.trail()).not.toContainElement(document.activeElement)}),(F=M.story({args:{items:j},render:e=>E.jsx(`div`,{"data-testid":`frame`,style:{width:320},children:E.jsx(C,{...e})}),play:async({canvasElement:e})=>{let t=k(e).getByTestId(`frame`),n=b(e);await D(t.scrollWidth).toBeLessThanOrEqual(320),await D(n.current().getBoundingClientRect().height).toBeGreaterThan(1.5*n.links()[0].getBoundingClientRect().height)}})).test(`every row of steps meets the 24px target size`,async({canvasElement:e})=>{let t=b(e).steps().map(e=>e.getBoundingClientRect().height);await D(t).toHaveLength(3),await D(Math.min(...t)).toBeGreaterThanOrEqual(24)}),I=[`--ui-bg`,`--ui-surface`,`--ui-surface-2`],L=M.story({tags:[`!dev`],render:e=>E.jsx(u,{children:E.jsx(`div`,{style:{display:`grid`,gap:8},children:I.map(t=>E.jsx(`div`,{style:{padding:12,background:`var(${t})`},children:E.jsx(C,{...e,label:t})},t))})}),play:async({canvasElement:e})=>{let[t,n]=k(e).getAllByRole(`group`);await D(t).toHaveAttribute(`data-mode`,`light`),await D(n).toHaveAttribute(`data-mode`,`dark`);let r=[...e.querySelectorAll(`.ui-breadcrumbs__item > *`)].map(c);await D(r).toHaveLength(12),await D(Math.min(...r)).toBeGreaterThanOrEqual(4.5)}}),R={display:`flex`,flexDirection:`column`,gap:12,maxWidth:720,padding:`16px 20px`,background:`var(--ui-bg)`,color:`var(--ui-text)`},z=M.story({tags:[`!dev`],args:{items:j},render:e=>E.jsxs(`div`,{style:R,children:[E.jsxs(`div`,{children:[E.jsx(C,{...e}),E.jsx(`h4`,{style:{margin:`4px 0 0`,fontSize:16,overflowWrap:`anywhere`},children:A})]}),E.jsx(g,{title:`Plant shop`,children:E.jsx(v,{items:[{key:`pots`,label:`Pots on the shelf`,value:`17`},{key:`order`,label:`Pots on order`,value:`None`}]})})]}),play:async({canvasElement:e})=>{let t=b(e);await D(t.links()).toHaveLength(2),await D(k(e).getByRole(`heading`,{level:4})).toHaveTextContent(t.current().textContent),await D(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth)}}),B=[`Default`,`Deep`,`LongContent`,`BothModes`,`InContext`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const trail = breadcrumbsHarness(canvasElement);
        await expect(trail.trail('Breadcrumb')).toBeVisible();
        await expect(trail.links()).toHaveLength(trail.steps().length - 1);
        await expect(
            canvasElement.querySelectorAll('[aria-current]'),
        ).toHaveLength(1);
        await expect(trail.steps().at(-1)).toContainElement(trail.current());
    },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: [
            { label: 'Overview', href: '#overview' },
            { label: 'Greenhouse' },
            { label: 'Shelves', href: '#shelves' },
            { label: 'Ferns' },
        ],
    },
    play: async ({ canvasElement }) => {
        const trail = breadcrumbsHarness(canvasElement);
        await expect(trail.steps().map((step) => step.textContent)).toEqual([
            'Overview',
            'Greenhouse',
            'Shelves',
            'Ferns',
        ]);
        await expect(trail.current()).toHaveTextContent('Ferns');
    },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { items: LONG_TRAIL },
    render: (properties) => (
        <div data-testid="frame" style={{ width: 320 }}>
            <Breadcrumbs {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const frame = within(canvasElement).getByTestId('frame');
        const trail = breadcrumbsHarness(canvasElement);
        await expect(frame.scrollWidth).toBeLessThanOrEqual(320);
        await expect(
            trail.current().getBoundingClientRect().height,
        ).toBeGreaterThan(
            1.5 * trail.links()[0].getBoundingClientRect().height,
        );
    },
})`,...F.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: (properties) => (
        <ModeSplit>
            <div style={{ display: 'grid', gap: 8 }}>
                {GROUNDS.map((ground) => (
                    <div
                        key={ground}
                        style={{ padding: 12, background: \`var(\${ground})\` }}
                    >
                        <Breadcrumbs {...properties} label={ground} />
                    </div>
                ))}
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        const texts = canvasElement.querySelectorAll(
            '.ui-breadcrumbs__item > *',
        );
        const ratios = [...texts].map(contrastRatio);
        await expect(ratios).toHaveLength(12);
        await expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5);
    },
})`,...L.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    args: { items: LONG_TRAIL },
    render: (properties) => (
        <div style={SCREEN}>
            <div>
                <Breadcrumbs {...properties} />
                <h4
                    style={{
                        margin: '4px 0 0',
                        fontSize: 16,
                        overflowWrap: 'anywhere',
                    }}
                >
                    {LONG_NAME}
                </h4>
            </div>
            <Card title="Plant shop">
                <KeyValue
                    items={[
                        {
                            key: 'pots',
                            label: 'Pots on the shelf',
                            value: '17',
                        },
                        {
                            key: 'order',
                            label: 'Pots on order',
                            value: 'None',
                        },
                    ]}
                />
            </Card>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const trail = breadcrumbsHarness(canvasElement);
        await expect(trail.links()).toHaveLength(2);
        await expect(
            within(canvasElement).getByRole('heading', { level: 4 }),
        ).toHaveTextContent(trail.current().textContent);
        await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(
            canvasElement.clientWidth,
        );
    },
})`,...z.input.parameters?.docs?.source}}}})))()}export{z as a,N as i,T as n,V as o,P as r,L as t};