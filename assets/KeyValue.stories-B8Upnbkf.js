import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{n as s,t as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Card-BrU5sr3b.js";import{n as p,t as m}from"./KeyValue-B2sJQDCx.js";var h,g;function _(){return(_=e((()=>{o(),i(),{within:h}=__STORYBOOK_MODULE_TEST__,g=e=>({list:()=>{let t=e.querySelector(`.ui-key-value`);if(t===null)throw Error(`No .ui-key-value under the canvas`);return t},pairs:()=>[...e.querySelectorAll(`.ui-key-value__pair`)],terms:()=>h(e).getAllByRole(`term`),definitions:()=>h(e).getAllByRole(`definition`)})})))()}var v=t({BothModes:()=>P,Default:()=>k,Empty:()=>A,InContext:()=>I,Inline:()=>j,LongValue:()=>M,__namedExportsOrder:()=>L}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{o(),s(),l(),r(),d(),_(),p(),y=n(),i(),{expect:b,within:x}=__STORYBOOK_MODULE_TEST__,S=[{key:`Shelf label`,label:`Shelf label`,value:`north_bench`},{key:`Pots on the shelf`,label:`Pots on the shelf`,value:`17`},{key:`Pots on order`,label:`Pots on order`,value:`None`}],C=`north_bench_row_4_between_the_ferns_and_the_orchids`,w=`Pots of 9 cm, 11 cm, 12 cm, 14 cm, 17 cm, 19 cm; hanging baskets of 21 cm, 24 cm`,T=[...S,{key:`Safe for cats and dogs`,label:`Safe for cats and dogs`,value:`Yes`},{key:`Grows in a room with little light`,label:`Grows in a room with little light`,value:`Yes`},{key:`Sizes sold out`,label:`Sizes sold out`,value:w}],E=[{key:`Shelf label`,label:`Shelf label`,value:C},{key:`Sizes sold out`,label:`Sizes sold out`,value:w}],D=a.meta({title:`Core/KeyValue`,component:m,args:{items:S}}),O={width:240},(k=D.story({play:async({canvasElement:e})=>{let t=g(e);await b(t.terms().map(e=>e.textContent)).toEqual([`Shelf label`,`Pots on the shelf`,`Pots on order`]),await b(t.definitions().map(e=>e.textContent)).toEqual([`north_bench`,`17`,`None`])}})).test(`rows are split by one neutral hairline, with no outer edge or shadow`,{render:e=>y.jsxs(`div`,{children:[y.jsx(m,{...e}),y.jsx(`span`,{style:{color:`var(--ui-line)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=g(e),n=getComputedStyle(t.list()),r=t.pairs().map(e=>getComputedStyle(e)),i=getComputedStyle(x(e).getByText(`Reference`)).color;await b([n.borderTopWidth,n.borderBottomWidth,n.borderLeftWidth,n.boxShadow,n.outlineStyle]).toEqual([`0px`,`0px`,`0px`,`none`,`none`]),await b(r.map(e=>[e.borderBottomWidth,e.borderLeftWidth,e.boxShadow])).toEqual([[`1px`,`0px`,`none`],[`1px`,`0px`,`none`],[`0px`,`0px`,`none`]]),await b(r[0]?.borderBottomColor).toBe(i)}),k.test(`a hook on an ancestor sets the divider`,{render:e=>y.jsxs(`div`,{style:{"--ui-key-value-line":`var(--ui-line-strong)`},children:[y.jsx(m,{...e}),y.jsx(`span`,{style:{color:`var(--ui-line-strong)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(g(e).pairs()[0]),n=getComputedStyle(x(e).getByText(`Reference`));await b(t.borderBottomColor).toBe(n.color)}),A=D.story({args:{items:[]},play:async({canvasElement:e})=>{await b(e.querySelector(`dl`)).toBeNull();let t=e.querySelector(`[data-story-theme]`);await b(t.querySelectorAll(`:scope > :not(style)`)).toHaveLength(0),await b(t.textContent).toBe([...t.querySelectorAll(`:scope > style`)].map(e=>e.textContent).join(``))}}),j=D.story({args:{layout:`inline`,items:[{key:`Grower`,label:`Grower`,value:`Hill farm`},{key:`Ordered`,label:`Ordered`,value:`3 Mar, 09:20`},{key:`Travel time`,label:`Travel time`,value:`3 h 45 min`}]},play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-key-value__pair`)];await b(t).toHaveLength(3);let[n,r]=t.map(e=>e.getBoundingClientRect());await b(r.left).toBeGreaterThan(n.right),await b(r.top).toBe(n.top);let i=t[0].querySelector(`dt`).getBoundingClientRect(),a=t[0].querySelector(`dd`).getBoundingClientRect();await b(a.top).toBeGreaterThanOrEqual(i.bottom),await b(x(e).getByText(`Hill farm`)).toBeVisible()}}),(M=D.story({args:{items:E},render:e=>y.jsx(`div`,{style:O,children:y.jsx(m,{...e})}),play:async({canvasElement:e})=>{let t=g(e).list();await b(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);let n=x(e).getByText(C);await b(getComputedStyle(n).textOverflow).not.toBe(`ellipsis`),await b(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}})).test(`a long value wraps onto more lines inside the list, right-aligned`,async({canvasElement:e})=>{let t=g(e).list().getBoundingClientRect(),n=x(e).getByText(C),r=document.createRange();r.selectNodeContents(n),await b(r.getClientRects().length).toBeGreaterThan(1),await b(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.right),await b(getComputedStyle(n).textAlign).toBe(`right`)}),N=y.jsx(m,{items:S}),(P=D.story({tags:[`!dev`],render:()=>y.jsx(u,{children:N}),play:async({canvasElement:e})=>{let[t,n]=x(e).getAllByRole(`group`);await b(t).toHaveAttribute(`data-mode`,`light`),await b(n).toHaveAttribute(`data-mode`,`dark`),await b(t?.querySelectorAll(`.ui-key-value`)??[]).toHaveLength(1),await b(n?.querySelectorAll(`.ui-key-value`)??[]).toHaveLength(1)}})).test(`labels and values meet AA on the host fill in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-key-value__label, .ui-key-value__value`)].map(c);await b(t).toHaveLength(12),await b(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),F={display:`flex`,flexDirection:`column`,gap:16,maxWidth:480,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},I=D.story({tags:[`!dev`],render:()=>y.jsx(`div`,{style:F,children:y.jsx(f,{title:`Boston fern`,children:y.jsx(m,{items:T})})}),play:async({canvasElement:e})=>{let t=x(e);await b(t.getByRole(`heading`,{name:`Boston fern`})).toBeVisible(),await b(g(e).terms()).toHaveLength(6),await b(t.getByText(w)).toHaveClass(`ui-key-value__value`);let n=e.querySelector(`.ui-card`);await b(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}}),L=[`Default`,`Empty`,`Inline`,`LongValue`,`BothModes`,`InContext`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...M.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...P.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...I.input.parameters?.docs?.source}}}})))()}export{v as a,j as i,k as n,R as o,I as r,P as t};