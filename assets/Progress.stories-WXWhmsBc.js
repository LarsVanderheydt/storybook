import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-ZhRs7Ns5.js";import{n as c,t as l}from"./ModeSplit-MEwo-4ux.js";import{n as u,t as d}from"./contrastRatio-BVbdXLEg.js";var f,p;function m(){return(m=e((()=>{s(),a(),{within:f}=__STORYBOOK_MODULE_TEST__,p=e=>{let t=t=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n};return{progressbar:t=>f(e).getByRole(`progressbar`,t===void 0?{}:{name:t}),progressbars:()=>f(e).getAllByRole(`progressbar`),label:()=>t(`.ui-progress__label`),value:()=>t(`.ui-progress__value`),track:()=>t(`.ui-progress__track`),fill:()=>t(`.ui-progress__fill`)}}})))()}var h,g,_,v,y,b;function x(){return(x=e((()=>{h=r(),g=n(),_=new Intl.NumberFormat(void 0,{style:`percent`}),v={clipPath:`inset(50%)`,overflow:`hidden`,whiteSpace:`nowrap`,border:0,padding:0,width:1,height:1,margin:0,position:`fixed`,top:0,left:0},y=e=>({[`data-${e}`]:``}),b=({label:e,value:t=null,layout:n=`stacked`})=>{let r=h.useId(),i=t!==null&&Number.isFinite(t)?Math.min(Math.max(t,0),100):null,a=i===null?`indeterminate`:i===100?`complete`:`progressing`,o=i===null?null:_.format(i/100),s=y(a);return g.jsxs(`div`,{...s,"aria-labelledby":r,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":i??void 0,"aria-valuetext":o??`indeterminate progress`,role:`progressbar`,className:`ui-progress`,"data-layout":n===`inline`?n:void 0,children:[g.jsx(`span`,{...s,id:r,role:`presentation`,className:`ui-progress__label`,children:e}),n===`inline`?null:g.jsx(`span`,{...s,"aria-hidden":`true`,className:`ui-progress__value`,children:o}),g.jsx(`div`,{...s,className:`ui-progress__track`,children:g.jsx(`div`,{...s,style:i===null?void 0:{insetInlineStart:0,height:`inherit`,width:`${i}%`},className:`ui-progress__fill`})}),g.jsx(`span`,{role:`presentation`,style:v,children:`x`})]})}})))()}var S=t({AllParts:()=>L,BothModes:()=>z,Complete:()=>F,Default:()=>A,InContext:()=>U,Indeterminate:()=>N,Inline:()=>j,InlineLongLabel:()=>M,LongContent:()=>I,Zero:()=>P,__namedExportsOrder:()=>W}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{s(),u(),c(),i(),m(),x(),C=n(),a(),{expect:w,within:T}=__STORYBOOK_MODULE_TEST__,E=`Uploading plant-shop/photos/seedlings-and-cuttings-on-the-north-bench since spring`,D=o.meta({title:`Core/Progress`,component:b,args:{label:`Uploading plant-shop`,value:40}}),O={width:240},k={width:400},(A=D.story({render:e=>C.jsx(`div`,{style:k,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e),n=t.progressbar(`Uploading plant-shop`);await w(n).toHaveAttribute(`aria-valuenow`,`40`),await w(t.value().textContent).toBe(`40%`)}})).test(`the fill is 40% of the track`,async({canvasElement:e})=>{let t=p(e),n=t.track().getBoundingClientRect(),r=t.fill().getBoundingClientRect();await w(r.width).toBeCloseTo(n.width*.4,0),await w(r.left).toBe(n.left)}),A.test(`flat fills: no border, outline or shadow on the track or the fill`,async({canvasElement:e})=>{let t=p(e),n=[t.track(),t.fill()].map(e=>getComputedStyle(e));await w(n.flatMap(e=>[e.borderTopStyle,e.borderLeftStyle,e.outlineStyle,e.boxShadow])).toEqual(Array.from({length:8},()=>`none`))}),A.test(`the track takes the control radius and the fill a square edge`,{render:e=>C.jsxs(`div`,{style:k,children:[C.jsx(b,{...e}),C.jsx(`span`,{"data-reference":!0,style:{borderRadius:`var(--ui-radius-sm)`}})]})},async({canvasElement:e})=>{let t=p(e),n=getComputedStyle(e.querySelector(`[data-reference]`)).borderTopLeftRadius;await w(getComputedStyle(t.track()).borderTopLeftRadius).toBe(n),await w(getComputedStyle(t.fill()).borderTopRightRadius).toBe(`0px`)}),A.test(`a hook on an ancestor sets the fill`,{render:e=>C.jsxs(`div`,{style:{...k,"--ui-progress-fill":`var(--ui-s2)`},children:[C.jsx(b,{...e}),C.jsx(`span`,{"data-reference":!0,style:{color:`var(--ui-s2)`}})]})},async({canvasElement:e})=>{let t=getComputedStyle(e.querySelector(`[data-reference]`)).color;await w(getComputedStyle(p(e).fill()).backgroundColor).toBe(t)}),j=D.story({args:{label:`18 of 25`,value:72,layout:`inline`},render:e=>C.jsx(`div`,{style:k,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e);await w(t.progressbar(`18 of 25`)).toHaveAttribute(`aria-valuetext`,`72%`),await w(e.querySelector(`.ui-progress__value`)).toBeNull();let n=t.label().getBoundingClientRect(),r=t.track().getBoundingClientRect();await w(r.left).toBeGreaterThan(n.right),await w(r.top).toBeGreaterThan(n.top),await w(r.bottom).toBeLessThan(n.bottom),await w(r.right).toBe(t.progressbar().getBoundingClientRect().right)}}),M=D.story({args:{label:`${E}, 18 of 25`,value:72,layout:`inline`},render:e=>C.jsx(`div`,{style:O,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e),n=t.progressbar();await w(t.track().getBoundingClientRect().width).toBe(48),await w(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}}),(N=D.story({args:{label:`Building Storybook`,value:null},render:e=>C.jsx(`div`,{style:k,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e),n=t.progressbar(`Building Storybook`);await w(n).not.toHaveAttribute(`aria-valuenow`),await w(n).toHaveAttribute(`data-indeterminate`),await w(t.value().textContent).toBe(``)}})).test(`a 40% segment slides across the track`,async({canvasElement:e})=>{let t=p(e),n=t.track().getBoundingClientRect(),r=t.fill();await w(r.getBoundingClientRect().width).toBeCloseTo(n.width*.4,0),await w(getComputedStyle(r).animationName).toBe(`ui-progress-slide`)}),P=D.story({args:{label:`Queued: storefront`,value:0},render:e=>C.jsx(`div`,{style:k,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e);await w(t.progressbar()).toHaveAttribute(`aria-valuenow`,`0`),await w(t.value().textContent).toBe(`0%`),await w(t.fill().getBoundingClientRect().width).toBe(0)}}),(F=D.story({args:{label:`Upload finished`,value:100},render:e=>C.jsx(`div`,{style:k,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e);await w(t.progressbar()).toHaveAttribute(`data-complete`),await w(t.value().textContent).toBe(`100%`)}})).test(`the fill keeps the accent: no tone change on completion`,{render:e=>C.jsxs(`div`,{style:k,children:[C.jsx(b,{...e}),C.jsx(`span`,{"data-reference":!0,style:{color:`var(--ui-accent)`}})]})},async({canvasElement:e})=>{let t=getComputedStyle(e.querySelector(`[data-reference]`)).color;await w(getComputedStyle(p(e).fill()).backgroundColor).toBe(t)}),(I=D.story({args:{label:E,value:8},render:e=>C.jsx(`div`,{style:O,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=p(e),n=t.progressbar();await w(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await w(n.getBoundingClientRect().width).toBe(240),await w(t.track().getBoundingClientRect().width).toBe(240)}})).test(`the label wraps and the value stays at the right of its first line`,async({canvasElement:e})=>{let t=p(e),n=t.progressbar().getBoundingClientRect(),r=t.label().getBoundingClientRect(),i=t.value().getBoundingClientRect();await w(i.right).toBeCloseTo(n.right,0),await w(r.height).toBeGreaterThan(i.height*2),await w(i.top).toBeLessThan(r.top+i.height)}),L=D.story({tags:[`!dev`],render:e=>C.jsx(`div`,{style:k,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=[`.ui-progress`,`.ui-progress__label`,`.ui-progress__value`,`.ui-progress__track`,`.ui-progress__fill`].map(t=>e.querySelector(t));await w(t.filter(e=>e===null)).toEqual([]),await w(new Set(t).size).toBe(t.length)}}),R=C.jsxs(`div`,{style:{display:`grid`,gap:12},children:[C.jsx(b,{label:`Importing 940 photos`,value:57}),C.jsx(b,{label:`Waiting for the next van`})]}),(z=D.story({tags:[`!dev`],render:()=>C.jsx(l,{children:R}),play:async({canvasElement:e})=>{let[t,n]=T(e).getAllByRole(`group`);await w(t).toHaveAttribute(`data-mode`,`light`),await w(n).toHaveAttribute(`data-mode`,`dark`),await w(t?.querySelectorAll(`.ui-progress`)??[]).toHaveLength(2),await w(n?.querySelectorAll(`.ui-progress`)??[]).toHaveLength(2)}})).test(`the label and the value meet AA on the ground in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-progress__label, [data-progressing].ui-progress__value`)].map(d);await w(t).toHaveLength(6),await w(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),B={display:`flex`,flexDirection:`column`,maxWidth:1e3,padding:`16px 20px`,background:`var(--ui-surface)`,color:`var(--ui-text)`},V={padding:`12px 0`,borderBottom:`1px solid var(--ui-line)`},H=[{label:`Uploading plant-shop`,value:40},{label:`Importing 940 photos`,value:57},{label:`Waiting for the next van`,value:null},{label:`Queued: storefront`,value:0}],U=D.story({tags:[`!dev`],render:()=>C.jsx(`section`,{"aria-label":`Uploads`,style:B,children:H.map(e=>C.jsx(`div`,{style:V,children:C.jsx(b,{label:e.label,value:e.value})},e.label))}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`region`,{name:`Uploads`});await w(p(t).progressbars()).toHaveLength(4),await w(t.querySelectorAll(`[data-indeterminate].ui-progress`)).toHaveLength(1),await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),W=[`Default`,`Inline`,`InlineLongLabel`,`Indeterminate`,`Zero`,`Complete`,`LongContent`,`AllParts`,`BothModes`,`InContext`],A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...L.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...z.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...U.input.parameters?.docs?.source}}}})))()}export{S as a,U as i,z as n,G as o,A as r,L as t};