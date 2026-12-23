import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./contrastRatio-BVbdXLEg.js";import{n as d,t as f}from"./Card-CCCtTeO6.js";var p,m;function h(){return(h=e((()=>{o(),i(),{within:p}=__STORYBOOK_MODULE_TEST__,m=e=>({list:()=>{let t=e.querySelector(`.ui-key-value`);if(t===null)throw Error(`No .ui-key-value under the canvas`);return t},pairs:()=>[...e.querySelectorAll(`.ui-key-value__pair`)],terms:()=>p(e).getAllByRole(`term`),definitions:()=>p(e).getAllByRole(`definition`)})})))()}var g,_;function v(){return(v=e((()=>{g=n(),_=({items:e,layout:t=`rows`,...n})=>e.length===0?null:g.jsx(`dl`,{...n,className:`ui-key-value`,"data-layout":t===`inline`?t:void 0,children:e.map(e=>g.jsxs(`div`,{className:`ui-key-value__pair`,children:[g.jsx(`dt`,{className:`ui-key-value__label`,children:e.label}),g.jsx(`dd`,{className:`ui-key-value__value`,children:e.value})]},e.key))})})))()}var y=t({BothModes:()=>F,Default:()=>A,Empty:()=>j,InContext:()=>L,Inline:()=>M,LongValue:()=>N,__namedExportsOrder:()=>R}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{o(),l(),s(),r(),d(),h(),v(),b=n(),i(),{expect:x,within:S}=__STORYBOOK_MODULE_TEST__,C=[{key:`Shelf label`,label:`Shelf label`,value:`north_bench`},{key:`Pots on the shelf`,label:`Pots on the shelf`,value:`17`},{key:`Pots on order`,label:`Pots on order`,value:`None`}],w=`north_bench_row_4_between_the_ferns_and_the_orchids`,T=`Pots of 9 cm, 11 cm, 12 cm, 14 cm, 17 cm, 19 cm; hanging baskets of 21 cm, 24 cm`,E=[...C,{key:`Safe for cats and dogs`,label:`Safe for cats and dogs`,value:`Yes`},{key:`Grows in a room with little light`,label:`Grows in a room with little light`,value:`Yes`},{key:`Sizes sold out`,label:`Sizes sold out`,value:T}],D=[{key:`Shelf label`,label:`Shelf label`,value:w},{key:`Sizes sold out`,label:`Sizes sold out`,value:T}],O=a.meta({title:`Core/KeyValue`,component:_,args:{items:C}}),k={width:240},(A=O.story({play:async({canvasElement:e})=>{let t=m(e);await x(t.terms().map(e=>e.textContent)).toEqual([`Shelf label`,`Pots on the shelf`,`Pots on order`]),await x(t.definitions().map(e=>e.textContent)).toEqual([`north_bench`,`17`,`None`])}})).test(`rows are split by one neutral hairline, with no outer edge or shadow`,{render:e=>b.jsxs(`div`,{children:[b.jsx(_,{...e}),b.jsx(`span`,{style:{color:`var(--ui-line)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=m(e),n=getComputedStyle(t.list()),r=t.pairs().map(e=>getComputedStyle(e)),i=getComputedStyle(S(e).getByText(`Reference`)).color;await x([n.borderTopWidth,n.borderBottomWidth,n.borderLeftWidth,n.boxShadow,n.outlineStyle]).toEqual([`0px`,`0px`,`0px`,`none`,`none`]),await x(r.map(e=>[e.borderBottomWidth,e.borderLeftWidth,e.boxShadow])).toEqual([[`1px`,`0px`,`none`],[`1px`,`0px`,`none`],[`0px`,`0px`,`none`]]),await x(r[0]?.borderBottomColor).toBe(i)}),A.test(`a hook on an ancestor sets the divider`,{render:e=>b.jsxs(`div`,{style:{"--ui-key-value-line":`var(--ui-line-strong)`},children:[b.jsx(_,{...e}),b.jsx(`span`,{style:{color:`var(--ui-line-strong)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(m(e).pairs()[0]),n=getComputedStyle(S(e).getByText(`Reference`));await x(t.borderBottomColor).toBe(n.color)}),j=O.story({args:{items:[]},play:async({canvasElement:e})=>{await x(e.querySelector(`dl`)).toBeNull();let t=e.querySelector(`[data-story-theme]`);await x(t.querySelectorAll(`:scope > :not(style)`)).toHaveLength(0),await x(t.textContent).toBe([...t.querySelectorAll(`:scope > style`)].map(e=>e.textContent).join(``))}}),M=O.story({args:{layout:`inline`,items:[{key:`Grower`,label:`Grower`,value:`Hill farm`},{key:`Ordered`,label:`Ordered`,value:`3 Mar, 09:20`},{key:`Travel time`,label:`Travel time`,value:`3 h 45 min`}]},play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-key-value__pair`)];await x(t).toHaveLength(3);let[n,r]=t.map(e=>e.getBoundingClientRect());await x(r.left).toBeGreaterThan(n.right),await x(r.top).toBe(n.top);let i=t[0].querySelector(`dt`).getBoundingClientRect(),a=t[0].querySelector(`dd`).getBoundingClientRect();await x(a.top).toBeGreaterThanOrEqual(i.bottom),await x(S(e).getByText(`Hill farm`)).toBeVisible()}}),(N=O.story({args:{items:D},render:e=>b.jsx(`div`,{style:k,children:b.jsx(_,{...e})}),play:async({canvasElement:e})=>{let t=m(e).list();await x(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);let n=S(e).getByText(w);await x(getComputedStyle(n).textOverflow).not.toBe(`ellipsis`),await x(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}})).test(`a long value wraps onto more lines inside the list, right-aligned`,async({canvasElement:e})=>{let t=m(e).list().getBoundingClientRect(),n=S(e).getByText(w),r=document.createRange();r.selectNodeContents(n),await x(r.getClientRects().length).toBeGreaterThan(1),await x(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.right),await x(getComputedStyle(n).textAlign).toBe(`right`)}),P=b.jsx(_,{items:C}),(F=O.story({tags:[`!dev`],render:()=>b.jsx(c,{children:P}),play:async({canvasElement:e})=>{let[t,n]=S(e).getAllByRole(`group`);await x(t).toHaveAttribute(`data-mode`,`light`),await x(n).toHaveAttribute(`data-mode`,`dark`),await x(t?.querySelectorAll(`.ui-key-value`)??[]).toHaveLength(1),await x(n?.querySelectorAll(`.ui-key-value`)??[]).toHaveLength(1)}})).test(`labels and values meet AA on the host fill in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-key-value__label, .ui-key-value__value`)].map(u);await x(t).toHaveLength(12),await x(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),I={display:`flex`,flexDirection:`column`,gap:16,maxWidth:480,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},L=O.story({tags:[`!dev`],render:()=>b.jsx(`div`,{style:I,children:b.jsx(f,{title:`Boston fern`,children:b.jsx(_,{items:E})})}),play:async({canvasElement:e})=>{let t=S(e);await x(t.getByRole(`heading`,{name:`Boston fern`})).toBeVisible(),await x(m(e).terms()).toHaveLength(6),await x(t.getByText(T)).toHaveClass(`ui-key-value__value`);let n=e.querySelector(`.ui-card`);await x(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}}),R=[`Default`,`Empty`,`Inline`,`LongValue`,`BothModes`,`InContext`],A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const keyValue = keyValueHarness(canvasElement);
        await expect(keyValue.terms().map((term) => term.textContent)).toEqual([
            'Shelf label',
            'Pots on the shelf',
            'Pots on order',
        ]);
        await expect(
            keyValue.definitions().map((definition) => definition.textContent),
        ).toEqual(['north_bench', '17', 'None']);
    },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { items: [] },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('dl')).toBeNull();
        // The preview decorator's <style> tags are the frame's only content;
        // the text check catches a bare text node, which no selector matches.
        const frame = canvasElement.querySelector(
            '[data-story-theme]',
        ) as Element;
        await expect(
            frame.querySelectorAll(':scope > :not(style)'),
        ).toHaveLength(0);
        await expect(frame.textContent).toBe(
            [...frame.querySelectorAll(':scope > style')]
                .map((style) => style.textContent)
                .join(''),
        );
    },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        layout: 'inline',
        items: [
            { key: 'Grower', label: 'Grower', value: 'Hill farm' },
            { key: 'Ordered', label: 'Ordered', value: '3 Mar, 09:20' },
            { key: 'Travel time', label: 'Travel time', value: '3 h 45 min' },
        ],
    },
    play: async ({ canvasElement }) => {
        const pairs = [
            ...canvasElement.querySelectorAll<HTMLElement>(
                '.ui-key-value__pair',
            ),
        ];
        await expect(pairs).toHaveLength(3);
        const [first, second] = pairs.map((pair) =>
            pair.getBoundingClientRect(),
        );
        await expect(second!.left).toBeGreaterThan(first!.right);
        await expect(second!.top).toBe(first!.top);
        const label = pairs[0]!.querySelector('dt')!.getBoundingClientRect();
        const value = pairs[0]!.querySelector('dd')!.getBoundingClientRect();
        await expect(value.top).toBeGreaterThanOrEqual(label.bottom);
        await expect(
            within(canvasElement).getByText('Hill farm'),
        ).toBeVisible();
    },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { items: LONG },
    render: (properties) => (
        <div style={NARROW}>
            <KeyValue {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const list = keyValueHarness(canvasElement).list();
        await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
        const value = within(canvasElement).getByText(LONG_SHELF_LABEL);
        await expect(getComputedStyle(value).textOverflow).not.toBe('ellipsis');
        await expect(value.scrollWidth).toBeLessThanOrEqual(value.clientWidth);
    },
})`,...N.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{fernList}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(
            light?.querySelectorAll('.ui-key-value') ?? [],
        ).toHaveLength(1);
        await expect(
            dark?.querySelectorAll('.ui-key-value') ?? [],
        ).toHaveLength(1);
    },
})`,...F.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <Card title="Boston fern">
                <KeyValue items={FERN_PANEL} />
            </Card>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas.getByRole('heading', { name: 'Boston fern' }),
        ).toBeVisible();
        await expect(keyValueHarness(canvasElement).terms()).toHaveLength(6);
        await expect(canvas.getByText(SOLD_OUT_SIZES)).toHaveClass(
            'ui-key-value__value',
        );
        const card = canvasElement.querySelector('.ui-card') as Element;
        await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
    },
})`,...L.input.parameters?.docs?.source}}}})))()}export{y as a,M as i,A as n,z as o,L as r,F as t};