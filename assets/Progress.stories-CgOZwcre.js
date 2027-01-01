import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{n as c,t as l}from"./contrastRatio-BVbdXLEg.js";import{n as u,t as d}from"./ModeSplit-G9fI_m38.js";import{i as f,r as p}from"./formatNumber-BWyhqZbS.js";var m,h;function g(){return(g=e((()=>{s(),a(),{within:m}=__STORYBOOK_MODULE_TEST__,h=e=>{let t=t=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n};return{progressbar:t=>m(e).getByRole(`progressbar`,t===void 0?{}:{name:t}),progressbars:()=>m(e).getAllByRole(`progressbar`),label:()=>t(`.ui-progress__label`),value:()=>t(`.ui-progress__value`),track:()=>t(`.ui-progress__track`),fill:()=>t(`.ui-progress__fill`)}}})))()}var _,v,y,b,x;function S(){return(S=e((()=>{_=r(),f(),v=n(),y={clipPath:`inset(50%)`,overflow:`hidden`,whiteSpace:`nowrap`,border:0,padding:0,width:1,height:1,margin:0,position:`fixed`,top:0,left:0},b=e=>({[`data-${e}`]:``}),x=({label:e,value:t=null,layout:n=`stacked`})=>{let r=_.useId(),i=t!==null&&Number.isFinite(t)?Math.min(Math.max(t,0),100):null,a=i===null?`indeterminate`:i===100?`complete`:`progressing`,o=i===null?null:p(i/100),s=b(a);return v.jsxs(`div`,{...s,"aria-labelledby":r,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":i??void 0,"aria-valuetext":o??`indeterminate progress`,role:`progressbar`,className:`ui-progress`,"data-layout":n===`inline`?n:void 0,children:[v.jsx(`span`,{...s,id:r,role:`presentation`,className:`ui-progress__label`,children:e}),n===`inline`?null:v.jsx(`span`,{...s,"aria-hidden":`true`,className:`ui-progress__value`,children:o}),v.jsx(`div`,{...s,className:`ui-progress__track`,children:v.jsx(`div`,{...s,style:i===null?void 0:{insetInlineStart:0,height:`inherit`,width:`${i}%`},className:`ui-progress__fill`})}),v.jsx(`span`,{role:`presentation`,style:y,children:`x`})]})}})))()}var C=t({AllParts:()=>R,BothModes:()=>B,Complete:()=>I,Default:()=>j,InContext:()=>W,Indeterminate:()=>P,Inline:()=>M,InlineLongLabel:()=>N,LongContent:()=>L,Zero:()=>F,__namedExportsOrder:()=>G}),w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{s(),c(),u(),i(),g(),S(),w=n(),a(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D=`Uploading plant-shop/photos/seedlings-and-cuttings-on-the-north-bench since spring`,O=o.meta({title:`Core/Progress`,component:x,args:{label:`Uploading plant-shop`,value:40}}),k={width:240},A={width:400,maxWidth:`100%`},(j=O.story({render:e=>w.jsx(`div`,{style:A,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e),n=t.progressbar(`Uploading plant-shop`);await T(n).toHaveAttribute(`aria-valuenow`,`40`),await T(t.value().textContent).toBe(`40%`)}})).test(`the fill is 40% of the track`,async({canvasElement:e})=>{let t=h(e),n=t.track().getBoundingClientRect(),r=t.fill().getBoundingClientRect();await T(r.width).toBeCloseTo(n.width*.4,0),await T(r.left).toBe(n.left)}),j.test(`flat fills: no border, outline or shadow on the track or the fill`,async({canvasElement:e})=>{let t=h(e),n=[t.track(),t.fill()].map(e=>getComputedStyle(e));await T(n.flatMap(e=>[e.borderTopStyle,e.borderLeftStyle,e.outlineStyle,e.boxShadow])).toEqual(Array.from({length:8},()=>`none`))}),j.test(`the track takes the control radius and the fill a square edge`,{render:e=>w.jsxs(`div`,{style:A,children:[w.jsx(x,{...e}),w.jsx(`span`,{"data-reference":!0,style:{borderRadius:`var(--ui-radius-sm)`}})]})},async({canvasElement:e})=>{let t=h(e),n=getComputedStyle(e.querySelector(`[data-reference]`)).borderTopLeftRadius;await T(getComputedStyle(t.track()).borderTopLeftRadius).toBe(n),await T(getComputedStyle(t.fill()).borderTopRightRadius).toBe(`0px`)}),j.test(`a hook on an ancestor sets the fill`,{render:e=>w.jsxs(`div`,{style:{...A,"--ui-progress-fill":`var(--ui-s2)`},children:[w.jsx(x,{...e}),w.jsx(`span`,{"data-reference":!0,style:{color:`var(--ui-s2)`}})]})},async({canvasElement:e})=>{let t=getComputedStyle(e.querySelector(`[data-reference]`)).color;await T(getComputedStyle(h(e).fill()).backgroundColor).toBe(t)}),M=O.story({args:{label:`18 of 25`,value:72,layout:`inline`},render:e=>w.jsx(`div`,{style:A,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e);await T(t.progressbar(`18 of 25`)).toHaveAttribute(`aria-valuetext`,`72%`),await T(e.querySelector(`.ui-progress__value`)).toBeNull();let n=t.label().getBoundingClientRect(),r=t.track().getBoundingClientRect();await T(r.left).toBeGreaterThan(n.right),await T(r.top).toBeGreaterThan(n.top),await T(r.bottom).toBeLessThan(n.bottom),await T(r.right).toBe(t.progressbar().getBoundingClientRect().right)}}),N=O.story({args:{label:`${D}, 18 of 25`,value:72,layout:`inline`},render:e=>w.jsx(`div`,{style:k,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e),n=t.progressbar();await T(t.track().getBoundingClientRect().width).toBe(48),await T(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}}),(P=O.story({args:{label:`Building Storybook`,value:null},render:e=>w.jsx(`div`,{style:A,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e),n=t.progressbar(`Building Storybook`);await T(n).not.toHaveAttribute(`aria-valuenow`),await T(n).toHaveAttribute(`data-indeterminate`),await T(t.value().textContent).toBe(``)}})).test(`a 40% segment slides across the track`,async({canvasElement:e})=>{let t=h(e),n=t.track().getBoundingClientRect(),r=t.fill();await T(r.getBoundingClientRect().width).toBeCloseTo(n.width*.4,0),await T(getComputedStyle(r).animationName).toBe(`ui-progress-slide`)}),F=O.story({args:{label:`Queued: storefront`,value:0},render:e=>w.jsx(`div`,{style:A,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e);await T(t.progressbar()).toHaveAttribute(`aria-valuenow`,`0`),await T(t.value().textContent).toBe(`0%`),await T(t.fill().getBoundingClientRect().width).toBe(0)}}),(I=O.story({args:{label:`Upload finished`,value:100},render:e=>w.jsx(`div`,{style:A,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e);await T(t.progressbar()).toHaveAttribute(`data-complete`),await T(t.value().textContent).toBe(`100%`)}})).test(`the fill keeps the accent: no tone change on completion`,{render:e=>w.jsxs(`div`,{style:A,children:[w.jsx(x,{...e}),w.jsx(`span`,{"data-reference":!0,style:{color:`var(--ui-accent)`}})]})},async({canvasElement:e})=>{let t=getComputedStyle(e.querySelector(`[data-reference]`)).color;await T(getComputedStyle(h(e).fill()).backgroundColor).toBe(t)}),(L=O.story({args:{label:D,value:8},render:e=>w.jsx(`div`,{style:k,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=h(e),n=t.progressbar();await T(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await T(n.getBoundingClientRect().width).toBe(240),await T(t.track().getBoundingClientRect().width).toBe(240)}})).test(`the label wraps and the value stays at the right of its first line`,async({canvasElement:e})=>{let t=h(e),n=t.progressbar().getBoundingClientRect(),r=t.label().getBoundingClientRect(),i=t.value().getBoundingClientRect();await T(i.right).toBeCloseTo(n.right,0),await T(r.height).toBeGreaterThan(i.height*2),await T(i.top).toBeLessThan(r.top+i.height)}),(R=O.story({tags:[`!dev`],render:e=>w.jsx(`div`,{style:A,children:w.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=[`.ui-progress`,`.ui-progress__label`,`.ui-progress__value`,`.ui-progress__track`,`.ui-progress__fill`].map(t=>e.querySelector(t));await T(t.filter(e=>e===null)).toEqual([]),await T(new Set(t).size).toBe(t.length)}})).test(`the bar fits a narrower frame, so no part runs past its edge`,{decorators:[e=>w.jsx(`div`,{"data-testid":`frame`,style:k,children:w.jsx(e,{})})]},async({canvasElement:e})=>{let t=E(e).getByTestId(`frame`);await T(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),z=w.jsxs(`div`,{style:{display:`grid`,gap:12},children:[w.jsx(x,{label:`Importing 940 photos`,value:57}),w.jsx(x,{label:`Waiting for the next van`})]}),(B=O.story({tags:[`!dev`],render:()=>w.jsx(d,{children:z}),play:async({canvasElement:e})=>{let[t,n]=E(e).getAllByRole(`group`);await T(t).toHaveAttribute(`data-mode`,`light`),await T(n).toHaveAttribute(`data-mode`,`dark`),await T(t?.querySelectorAll(`.ui-progress`)??[]).toHaveLength(2),await T(n?.querySelectorAll(`.ui-progress`)??[]).toHaveLength(2)}})).test(`the label and the value meet AA on the ground in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-progress__label, [data-progressing].ui-progress__value`)].map(l);await T(t).toHaveLength(6),await T(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),V={display:`flex`,flexDirection:`column`,maxWidth:1e3,padding:`16px 20px`,background:`var(--ui-surface)`,color:`var(--ui-text)`},H={padding:`12px 0`,borderBottom:`1px solid var(--ui-line)`},U=[{label:`Uploading plant-shop`,value:40},{label:`Importing 940 photos`,value:57},{label:`Waiting for the next van`,value:null},{label:`Queued: storefront`,value:0}],W=O.story({tags:[`!dev`],render:()=>w.jsx(`section`,{"aria-label":`Uploads`,style:V,children:U.map(e=>w.jsx(`div`,{style:H,children:w.jsx(x,{label:e.label,value:e.value})},e.label))}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`region`,{name:`Uploads`});await T(h(t).progressbars()).toHaveLength(4),await T(t.querySelectorAll(`[data-indeterminate].ui-progress`)).toHaveLength(1),await T(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),G=[`Default`,`Inline`,`InlineLongLabel`,`Indeterminate`,`Zero`,`Complete`,`LongContent`,`AllParts`,`BothModes`,`InContext`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <div style={WIDE}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        const bar = progress.progressbar('Uploading plant-shop');
        await expect(bar).toHaveAttribute('aria-valuenow', '40');
        await expect(progress.value().textContent).toBe('40%');
    },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: '18 of 25', value: 72, layout: 'inline' },
    render: (properties) => (
        <div style={WIDE}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        await expect(progress.progressbar('18 of 25')).toHaveAttribute(
            'aria-valuetext',
            '72%',
        );
        await expect(
            canvasElement.querySelector('.ui-progress__value'),
        ).toBeNull();
        const label = progress.label().getBoundingClientRect();
        const track = progress.track().getBoundingClientRect();
        await expect(track.left).toBeGreaterThan(label.right);
        await expect(track.top).toBeGreaterThan(label.top);
        await expect(track.bottom).toBeLessThan(label.bottom);
        await expect(track.right).toBe(
            progress.progressbar().getBoundingClientRect().right,
        );
    },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: \`\${LONG_LABEL}, 18 of 25\`, value: 72, layout: 'inline' },
    render: (properties) => (
        <div style={NARROW}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        const root = progress.progressbar();
        await expect(progress.track().getBoundingClientRect().width).toBe(48);
        await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'Building Storybook', value: null },
    render: (properties) => (
        <div style={WIDE}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        const bar = progress.progressbar('Building Storybook');
        await expect(bar).not.toHaveAttribute('aria-valuenow');
        await expect(bar).toHaveAttribute('data-indeterminate');
        await expect(progress.value().textContent).toBe('');
    },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'Queued: storefront', value: 0 },
    render: (properties) => (
        <div style={WIDE}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        await expect(progress.progressbar()).toHaveAttribute(
            'aria-valuenow',
            '0',
        );
        await expect(progress.value().textContent).toBe('0%');
        await expect(progress.fill().getBoundingClientRect().width).toBe(0);
    },
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'Upload finished', value: 100 },
    render: (properties) => (
        <div style={WIDE}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        await expect(progress.progressbar()).toHaveAttribute('data-complete');
        await expect(progress.value().textContent).toBe('100%');
    },
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: LONG_LABEL, value: 8 },
    render: (properties) => (
        <div style={NARROW}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const progress = progressHarness(canvasElement);
        const root = progress.progressbar();
        await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
        await expect(root.getBoundingClientRect().width).toBe(240);
        await expect(progress.track().getBoundingClientRect().width).toBe(240);
    },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: (properties) => (
        <div style={WIDE}>
            <Progress {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-progress',
            '.ui-progress__label',
            '.ui-progress__value',
            '.ui-progress__track',
            '.ui-progress__fill',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...R.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{pair}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(
            light?.querySelectorAll('.ui-progress') ?? [],
        ).toHaveLength(2);
        await expect(dark?.querySelectorAll('.ui-progress') ?? []).toHaveLength(
            2,
        );
    },
})`,...B.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <section aria-label="Uploads" style={SCREEN}>
            {ROWS.map((row) => (
                <div key={row.label} style={ROW}>
                    <Progress label={row.label} value={row.value} />
                </div>
            ))}
        </section>
    ),
    play: async ({ canvasElement }) => {
        const panel = within(canvasElement).getByRole('region', {
            name: 'Uploads',
        });
        await expect(progressHarness(panel).progressbars()).toHaveLength(4);
        await expect(
            panel.querySelectorAll('[data-indeterminate].ui-progress'),
        ).toHaveLength(1);
        await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    },
})`,...W.input.parameters?.docs?.source}}}})))()}export{C as a,W as i,B as n,K as o,j as r,R as t};