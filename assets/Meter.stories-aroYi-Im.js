import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{i as s,n as c,t as l}from"./contrastRatio-BVbdXLEg.js";import{n as ee,t as u}from"./ModeSplit-G9fI_m38.js";import{i as d,n as te}from"./formatNumber-BWyhqZbS.js";import{n as ne,t as re}from"./Table-DJ5i0OTG.js";var f,p;function m(){return(m=e((()=>{o(),i(),{within:f}=__STORYBOOK_MODULE_TEST__,p=e=>{let t=t=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n},n=t=>[...e.querySelectorAll(t)];return{meter:()=>t(`.ui-meter`),figure:t=>f(e).getByRole(`figure`,t===void 0?{}:{name:t}),bar:()=>t(`.ui-meter__bar`),segments:()=>n(`.ui-meter__seg`),zeros:()=>n(`.ui-meter__seg[data-zero]`),rest:()=>e.querySelector(`.ui-meter__rest`),items:()=>n(`.ui-meter__item`),swatches:()=>n(`.ui-meter__swatch`),labels:()=>n(`.ui-meter__label`),counts:()=>n(`.ui-meter__count`),shares:()=>n(`.ui-meter__share`)}}})))()}var h,g,_,ie;function v(){return(v=e((()=>{h=e=>Number.isFinite(e)&&e>0?e:0,g=(e,t)=>{if(e===0||t===0)return;let n=e/t*100;return n<.1?`<0.1%`:n>99.9&&e<t?`>99.9%`:`${n.toFixed(1)}%`},_=(e,t)=>{let n=h(t??e),r=h(n-e);return r>n*1e-12?r:0},ie=e=>e.map(({label:t},n)=>JSON.stringify([t,e.slice(0,n).filter(e=>e.label===t).length]))})))()}var y,b,x;function S(){return(S=e((()=>{d(),v(),y=n(),b=(e,t)=>e.tone??t%6+1,x=({layout:e=`stacked`,segments:t,label:n,formatValue:r=te,total:i})=>{let a=t.map(({value:e})=>h(e)),o=ie(t),s=a.reduce((e,t)=>e+t,0),c=e===`compact`?_(s,i):0,l=e=>e*100/(s+c),ee=e===`compact`?`span`:`div`,u={"--_meter-n":t.length+ +(c>0)},d=y.jsxs(ee,{className:`ui-meter__bar`,"aria-hidden":`true`,style:u,children:[t.map((e,t)=>y.jsx(`span`,{className:`ui-meter__seg ui-meter__seg--tone-${b(e,t)}`,"data-zero":a[t]===0?``:void 0,style:a[t]===0?void 0:{flexGrow:l(a[t]??0)}},o[t])),c>0?y.jsx(`span`,{className:`ui-meter__rest`,style:{flexGrow:l(c)}}):null]});return e===`compact`?y.jsx(`span`,{className:`ui-meter`,"data-layout":`compact`,"aria-hidden":`true`,children:d}):y.jsxs(`figure`,{className:`ui-meter`,"aria-label":n,children:[d,y.jsx(`ul`,{className:`ui-meter__legend`,children:t.map((e,t)=>{let n=a[t]??0,i=g(n,s);return y.jsxs(`li`,{className:`ui-meter__item`,children:[y.jsx(`span`,{className:`ui-meter__swatch ui-meter__swatch--tone-${b(e,t)}`,"aria-hidden":`true`}),y.jsx(`span`,{className:`ui-meter__label`,children:e.label}),` `,y.jsx(`span`,{className:`ui-meter__count`,children:r(n)}),i===void 0?null:y.jsxs(y.Fragment,{children:[` `,y.jsx(`span`,{className:`ui-meter__share`,children:i})]})]},o[t])})})]})}})))()}var ae=t({AllParts:()=>Y,AllZero:()=>F,BadValues:()=>I,BothModes:()=>Z,Compact:()=>q,CompactBothModes:()=>Q,CompactFractions:()=>J,CustomFormat:()=>B,Default:()=>N,HalvesAndTinies:()=>z,InContext:()=>$,LongContent:()=>V,ManySegments:()=>R,ZeroSegment:()=>P,__namedExportsOrder:()=>le}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,oe,H,U,W,G,K,q,J,Y,X,Z,Q,se,ce,$,le;function ue(){return(ue=e((()=>{o(),c(),ee(),r(),m(),ne(),S(),v(),C=n(),i(),{expect:w,within:T}=__STORYBOOK_MODULE_TEST__,E=[{label:`Sold`,value:5244},{label:`Lost`,value:0},{label:`Held`,value:132},{label:`Unsold`,value:624}],D=a.meta({title:`Core/Meter`,component:x,args:{label:`Greenhouse stock`,segments:E}}),O={width:480,maxWidth:`100%`},k={width:320},A=e=>e.getBoundingClientRect().width,j=e=>(e[1]?.getBoundingClientRect().left??0)-(e[0]?.getBoundingClientRect().right??0),M=e=>e.scrollWidth<=e.clientWidth,(N=D.story({render:e=>C.jsx(`div`,{style:O,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=p(e).figure(`Greenhouse stock`);await w(T(t).getAllByRole(`listitem`)).toHaveLength(4)}})).test(`the legend is one list and the bar is hidden, so the figure reads as its name and its list`,async({canvasElement:e})=>{let t=p(e),n=t.figure(`Greenhouse stock`);await w(T(n).getAllByRole(`list`)).toHaveLength(1),await w(t.bar()).toHaveAttribute(`aria-hidden`,`true`),await w(T(n).getAllByRole(`listitem`).map(e=>e.textContent)).toEqual([`Sold 5,244 87.4%`,`Lost 0`,`Held 132 2.2%`,`Unsold 624 10.4%`])}),N.test(`each segment is as wide as its share of the space the gaps and the sliver leave`,async({canvasElement:e})=>{let t=p(e),n=t.bar(),r=t.segments(),i=j(r),a=A(n)-i*(r.length-1)-1,o=E.reduce((e,{value:t})=>e+t,0),s=r.map((e,t)=>Math.abs(A(e)-a*(E[t]?.value??0)/o));await w(r).toHaveLength(4),await w(i).toBe(2),await w(Math.max(...s.filter((e,t)=>t!==1))).toBeLessThan(.5)}),N.test(`flat fills: no border, outline or shadow on the bar, segments or swatches`,async({canvasElement:e})=>{let t=p(e),n=[t.bar(),...t.segments(),...t.swatches()].map(e=>getComputedStyle(e));await w(n).toHaveLength(9),await w(n.flatMap(e=>[e.borderTopStyle,e.borderLeftStyle,e.outlineStyle,e.boxShadow])).toEqual(Array.from({length:36},()=>`none`))}),N.test(`a tone hook on an ancestor fills the segment and its swatch`,{render:e=>C.jsxs(`div`,{style:{...O,"--ui-meter-tone-1":`var(--ui-accent)`},children:[C.jsx(x,{...e}),C.jsx(`span`,{style:{color:`var(--ui-accent)`},"data-reference":!0})]})},async({canvasElement:e})=>{let t=p(e),n=getComputedStyle(e.querySelector(`[data-reference]`)).color;await w([t.segments()[0],t.swatches()[0]].map(e=>getComputedStyle(e).backgroundColor)).toEqual([n,n])}),(P=D.story({args:{label:`Cactus stock`,segments:[{label:`Sold`,value:86},{label:`Lost`,value:0},{label:`Held`,value:0},{label:`Unsold`,value:0}]},render:e=>C.jsx(`div`,{style:O,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{await w(p(e).zeros().map(A)).toEqual([1,1,1])}})).test(`a zero keeps its legend item, with no share`,async({canvasElement:e})=>{await w(p(e).items().map(e=>e.textContent)).toEqual([`Sold 86 100.0%`,`Lost 0`,`Held 0`,`Unsold 0`])}),F=D.story({args:{label:`Market stock`,segments:[{label:`Sold`,value:0},{label:`Unsold`,value:0}]},render:e=>C.jsx(`div`,{style:O,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=p(e);await w(t.segments().map(A)).toEqual([1,1]),await w(t.shares()).toEqual([])}}),(I=D.story({args:{label:`Feed stock`,segments:[{label:`Sold`,value:1e5},{label:`Tiny`,value:10},{label:`Negative`,value:-5},{label:`Missing`,value:NaN},{label:`Overflow`,value:1/0}]},render:e=>C.jsx(`div`,{style:O,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=p(e);await w(t.items().map(e=>e.textContent)).toEqual([`Sold 100,000 >99.9%`,`Tiny 10 <0.1%`,`Negative 0`,`Missing 0`,`Overflow 0`]),await w(t.segments().slice(1).map(A)).toEqual([3,1,1,1])}})).test(`the segments and their gaps fill the bar exactly`,async({canvasElement:e})=>{let t=p(e),n=t.bar(),r=t.segments(),i=j(r),a=r.map(A).reduce((e,t)=>e+t,0)+i*(r.length-1);await w(Math.abs(a-A(n))).toBeLessThan(.5)}),L=e=>Array.from({length:e},(e,t)=>({label:`Part ${t+1}`,value:t===0?1e3:1})),(R=D.story({args:{label:`A hundred parts`,segments:L(100)},render:e=>C.jsx(`div`,{style:k,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=p(e),n=t.bar(),r=t.segments().map(A);await w(Math.min(...r)).toBeGreaterThan(0),await w(M(n)).toBe(!0)}})).test(`the 91% part takes more than half the bar`,async({canvasElement:e})=>{let t=p(e),n=t.bar(),[r]=t.segments();await w(A(r)).toBeGreaterThan(A(n)/2)}),R.test(`a thousand parts still fit the bar`,{args:{label:`A thousand parts`,segments:L(1e3)}},async({canvasElement:e})=>{await w(p(e).segments()).toHaveLength(1e3)}),z=D.story({args:{label:`Halves and tiny parts`,segments:[{label:`Left`,value:1e6},{label:`Right`,value:1e6},...L(61).slice(1)]},render:e=>C.jsx(`div`,{style:k,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=p(e),n=t.bar(),[r=0,i=0,...a]=t.segments().map(A);await w(r).toBeCloseTo(i,1),await w(r).toBeGreaterThan(A(n)/4),await w(Math.max(...a)).toBeLessThan(3),await w(Math.min(...a)).toBeGreaterThan(0),await w(M(n)).toBe(!0)}}),B=D.story({args:{label:`Spend by category`,segments:[{label:`Rent`,value:940.5},{label:`Seeds`,value:215.75},{label:`Post`,value:12}],formatValue:e=>`$${e.toFixed(2)}`},render:e=>C.jsx(`div`,{style:O,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{await w(p(e).counts().map(e=>e.textContent)).toEqual([`$940.50`,`$215.75`,`$12.00`])}}),(V=D.story({args:{label:`Stock of seedlings-and-cuttings-on-the-north-bench`,segments:[{label:`Sold in the garden shop`,value:11342},{label:`Returned within one month`,value:0},{label:`Held for a customer`,value:118},{label:`Unsold at the end of the season`,value:2571}]},render:e=>C.jsx(`div`,{style:k,children:C.jsx(x,{...e})}),play:async({canvasElement:e})=>{let t=p(e).meter();await w(A(t)).toBe(320),await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`the legend wraps onto more lines and the bar keeps its full width`,async({canvasElement:e})=>{let t=p(e),n=new Set(t.items().map(e=>e.getBoundingClientRect().top));await w(n.size).toBeGreaterThanOrEqual(2),await w(A(t.bar())).toBe(320)}),oe=[{name:`Fern`,grown:15200,unsold:7},{name:`Moss`,grown:3600,unsold:1620},{name:`Tulip bulbs`,grown:4e3,unsold:3999},{name:`Pumpkin`,grown:150,unsold:150},{name:`Ivy`,grown:48,unsold:0}],H={display:`inline-grid`,gridTemplateColumns:`6ch var(--ui-meter-width, 56px) 6ch`,alignItems:`center`,gap:8},U=({grown:e,unsold:t})=>C.jsxs(`span`,{style:H,children:[C.jsx(`span`,{children:t.toLocaleString(`en-US`)}),t===0?null:C.jsxs(C.Fragment,{children:[C.jsx(x,{layout:`compact`,segments:[{label:`Unsold`,value:t,tone:4}],total:e}),` `,C.jsx(`span`,{children:g(t,e)})]})]}),W=C.jsx(re,{label:`Table of the plants`,columns:[{key:`name`,header:`Plant`},{key:`grown`,header:`Grown`,numeric:!0},{key:`unsold`,header:`Unsold`,numeric:!0,cell:U}],rows:oe,rowKey:({name:e})=>e,rowHeader:`name`}),G=e=>T(e).getAllByRole(`row`).slice(1).map(e=>T(e).getAllByRole(`cell`).at(-1)),K=(e,t)=>p(G(e)[t]),(q=D.story({render:()=>C.jsx(`div`,{style:O,children:W}),play:async({canvasElement:e})=>{await w(G(e).map(e=>e.querySelectorAll(`.ui-meter`).length)).toEqual([1,1,1,1,0])}})).test(`the cell reads as its count and share, and the bar adds nothing`,async({canvasElement:e})=>{await w(G(e).map(e=>e.textContent)).toEqual([`7 <0.1%`,`1,620 45.0%`,`3,999 >99.9%`,`150 100.0%`,`0`]),await w(T(e).queryByRole(`figure`)).toBeNull(),await w(e.querySelectorAll(`.ui-meter:not([aria-hidden])`)).toHaveLength(0)}),q.test(`the bar is 56px and its fill is the share of the total`,async({canvasElement:e})=>{let t=K(e,1),[n]=t.segments();await w(A(t.meter())).toBe(56),await w(A(t.bar())).toBe(56),await w(Math.abs(A(n)-24.3)).toBeLessThan(.5)}),q.test(`a tiny share stays visible and a near-full one never looks full`,async({canvasElement:e})=>{let[t]=K(e,0).segments();await w(A(t)).toBe(3),await w(A(K(e,2).rest())).toBe(3),await w(K(e,3).rest()).toBeNull()}),q.test(`a width hook on an ancestor resizes the bar`,{render:()=>C.jsx(`div`,{style:{...O,"--ui-meter-width":`80px`},children:W})},async({canvasElement:e})=>{await w(A(K(e,1).bar())).toBe(80)}),J=D.story({tags:[`!dev`],render:()=>C.jsxs(`div`,{style:O,children:[C.jsx(x,{layout:`compact`,segments:[{label:`Unsold`,value:.1}],total:.4}),` `,C.jsx(x,{layout:`compact`,segments:[{label:`Unsold`,value:.25}]}),` `,C.jsx(x,{layout:`compact`,segments:[{label:`Unsold`,value:.7},{label:`Held`,value:.1}],total:.8})]}),play:async({canvasElement:e})=>{let t=p(e),[n=0,r=0,i=0,a=0]=t.segments().map(A);await w(n).toBeCloseTo(13.5,1),await w(A(t.rest())).toBeCloseTo(40.5,1),await w(r).toBe(56),await w(i+a).toBeCloseTo(54,1),await w(e.querySelectorAll(`.ui-meter__rest`)).toHaveLength(1)}}),(Y=D.story({tags:[`!dev`],render:()=>C.jsxs(`div`,{style:O,children:[C.jsx(x,{label:`Tones`,segments:[{label:`One`,value:40},{label:`Two`,value:0},{label:`Three`,value:20},{label:`Four`,value:15},{label:`Five`,value:15},{label:`Six`,value:10}]}),C.jsx(x,{layout:`compact`,segments:[{label:`One`,value:40}],total:100})]}),play:async({canvasElement:e})=>{let t=[`.ui-meter`,`.ui-meter__bar`,`.ui-meter__seg`,`.ui-meter__rest`,`.ui-meter__legend`,`.ui-meter__item`,`.ui-meter__swatch`,`.ui-meter__label`,`.ui-meter__count`,`.ui-meter__share`].map(t=>e.querySelector(t));await w(t.filter(e=>e===null)).toEqual([]),await w(new Set(t).size).toBe(t.length),await w(e.querySelectorAll(`[class*="ui-meter__seg--tone-"]`)).toHaveLength(7)}})).test(`the bar fits a narrower frame, so no part runs past its edge`,{decorators:[e=>C.jsx(`div`,{"data-testid":`frame`,style:k,children:C.jsx(e,{})})]},async({canvasElement:e})=>{let t=T(e).getByTestId(`frame`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),X=C.jsx(x,{label:`Market stock`,segments:[{label:`Sold`,value:11342},{label:`Lost`,value:0},{label:`Held`,value:118},{label:`Unsold`,value:2571},{label:`Five`,value:900},{label:`Six`,value:400}]}),(Z=D.story({tags:[`!dev`],render:()=>C.jsx(u,{children:X}),play:async({canvasElement:e})=>{let[t,n]=T(e).getAllByRole(`group`);await w(t).toHaveAttribute(`data-mode`,`light`),await w(n).toHaveAttribute(`data-mode`,`dark`),await w(t?.querySelectorAll(`.ui-meter`)??[]).toHaveLength(1)}})).test(`every text part meets AA on the ground in both modes`,async({canvasElement:e})=>{let t=p(e),n=[...t.labels(),...t.counts(),...t.shares()].map(l);await w(n).toHaveLength(34),await w(Math.min(...n)).toBeGreaterThanOrEqual(4.5)}),Z.test(`every swatch is 3:1 on the ground in both modes`,async({canvasElement:e})=>{let t=T(e).getAllByRole(`group`).flatMap(e=>[...e.querySelectorAll(`.ui-meter__swatch`)].map(t=>s(getComputedStyle(t).backgroundColor,getComputedStyle(e).backgroundColor)));await w(t).toHaveLength(12),await w(Math.min(...t)).toBeGreaterThanOrEqual(3)}),(Q=D.story({tags:[`!dev`],render:()=>C.jsx(u,{children:W}),play:async({canvasElement:e})=>{await w(e.querySelectorAll(`.ui-meter`)).toHaveLength(8)}})).test(`the fill is 3:1 on the ground in both modes`,async({canvasElement:e})=>{let t=T(e).getAllByRole(`group`).flatMap(e=>p(e).segments().map(t=>s(getComputedStyle(t).backgroundColor,getComputedStyle(e).backgroundColor)));await w(t).toHaveLength(8),await w(Math.min(...t)).toBeGreaterThanOrEqual(3)}),se={display:`flex`,flexDirection:`column`,gap:16,maxWidth:1100,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},ce={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(18rem, 1fr))`,gap:`var(--ui-section-gap)`},$=D.story({tags:[`!dev`],render:()=>C.jsx(`div`,{style:se,children:C.jsxs(`section`,{"aria-label":`Places`,style:ce,children:[C.jsx(x,{label:`Greenhouse stock`,segments:E}),C.jsx(x,{label:`Market stock`,segments:[{label:`Sold`,value:11342},{label:`Lost`,value:0},{label:`Held`,value:118},{label:`Unsold`,value:2571}]})]})}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`region`,{name:`Places`});await w(T(t).getAllByRole(`figure`)).toHaveLength(2),await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),le=[`Default`,`ZeroSegment`,`AllZero`,`BadValues`,`ManySegments`,`HalvesAndTinies`,`CustomFormat`,`LongContent`,`Compact`,`CompactFractions`,`AllParts`,`BothModes`,`CompactBothModes`,`InContext`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <div style={WIDE}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const figure = meterHarness(canvasElement).figure('Greenhouse stock');
        await expect(within(figure).getAllByRole('listitem')).toHaveLength(4);
    },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Cactus stock',
        segments: [
            { label: 'Sold', value: 86 },
            { label: 'Lost', value: 0 },
            { label: 'Held', value: 0 },
            { label: 'Unsold', value: 0 },
        ],
    },
    render: (properties) => (
        <div style={WIDE}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(meterHarness(canvasElement).zeros().map(widthOf)).toEqual([
            1, 1, 1,
        ]);
    },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Market stock',
        segments: [
            { label: 'Sold', value: 0 },
            { label: 'Unsold', value: 0 },
        ],
    },
    render: (properties) => (
        <div style={WIDE}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const meter = meterHarness(canvasElement);
        await expect(meter.segments().map(widthOf)).toEqual([1, 1]);
        await expect(meter.shares()).toEqual([]);
    },
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Feed stock',
        segments: [
            { label: 'Sold', value: 100_000 },
            { label: 'Tiny', value: 10 },
            { label: 'Negative', value: -5 },
            { label: 'Missing', value: Number.NaN },
            { label: 'Overflow', value: Infinity },
        ],
    },
    render: (properties) => (
        <div style={WIDE}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const meter = meterHarness(canvasElement);
        await expect(meter.items().map((item) => item.textContent)).toEqual([
            'Sold 100,000 >99.9%',
            'Tiny 10 <0.1%',
            'Negative 0',
            'Missing 0',
            'Overflow 0',
        ]);
        await expect(meter.segments().slice(1).map(widthOf)).toEqual([
            3, 1, 1, 1,
        ]);
    },
})`,...I.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'A hundred parts', segments: manyParts(100) },
    render: (properties) => (
        <div style={NARROW}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const meter = meterHarness(canvasElement);
        const bar = meter.bar();
        const widths = meter.segments().map(widthOf);
        await expect(Math.min(...widths)).toBeGreaterThan(0);
        await expect(fitsIn(bar)).toBe(true);
    },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Halves and tiny parts',
        segments: [
            { label: 'Left', value: 1_000_000 },
            { label: 'Right', value: 1_000_000 },
            ...manyParts(61).slice(1),
        ],
    },
    render: (properties) => (
        <div style={NARROW}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const meter = meterHarness(canvasElement);
        const bar = meter.bar();
        const [left = 0, right = 0, ...tiny] = meter.segments().map(widthOf);
        await expect(left).toBeCloseTo(right, 1);
        await expect(left).toBeGreaterThan(widthOf(bar) / 4);
        await expect(Math.max(...tiny)).toBeLessThan(3);
        await expect(Math.min(...tiny)).toBeGreaterThan(0);
        await expect(fitsIn(bar)).toBe(true);
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Spend by category',
        segments: [
            { label: 'Rent', value: 940.5 },
            { label: 'Seeds', value: 215.75 },
            { label: 'Post', value: 12 },
        ],
        formatValue: (value: number) => \`$\${value.toFixed(2)}\`,
    },
    render: (properties) => (
        <div style={WIDE}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            meterHarness(canvasElement)
                .counts()
                .map((count) => count.textContent),
        ).toEqual(['$940.50', '$215.75', '$12.00']);
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Stock of seedlings-and-cuttings-on-the-north-bench',
        segments: [
            { label: 'Sold in the garden shop', value: 11342 },
            { label: 'Returned within one month', value: 0 },
            { label: 'Held for a customer', value: 118 },
            { label: 'Unsold at the end of the season', value: 2571 },
        ],
    },
    render: (properties) => (
        <div style={NARROW}>
            <Meter {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const root = meterHarness(canvasElement).meter();
        await expect(widthOf(root)).toBe(320);
        await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    },
})`,...V.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => <div style={WIDE}>{plantsTable}</div>,
    play: async ({ canvasElement }) => {
        await expect(
            unsoldCells(canvasElement).map(
                (cell) => cell.querySelectorAll('.ui-meter').length,
            ),
        ).toEqual([1, 1, 1, 1, 0]);
    },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={WIDE}>
            <Meter
                layout="compact"
                segments={[{ label: 'Unsold', value: 0.1 }]}
                total={0.4}
            />{' '}
            <Meter
                layout="compact"
                segments={[{ label: 'Unsold', value: 0.25 }]}
            />{' '}
            <Meter
                layout="compact"
                segments={[
                    { label: 'Unsold', value: 0.7 },
                    { label: 'Held', value: 0.1 },
                ]}
                total={0.8}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const meter = meterHarness(canvasElement);
        const [quarter = 0, whole = 0, first = 0, second = 0] = meter
            .segments()
            .map(widthOf);
        await expect(quarter).toBeCloseTo(13.5, 1);
        await expect(widthOf(meter.rest() as HTMLElement)).toBeCloseTo(40.5, 1);
        await expect(whole).toBe(56);
        await expect(first + second).toBeCloseTo(54, 1);
        await expect(
            canvasElement.querySelectorAll('.ui-meter__rest'),
        ).toHaveLength(1);
    },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={WIDE}>
            <Meter
                label="Tones"
                segments={[
                    { label: 'One', value: 40 },
                    { label: 'Two', value: 0 },
                    { label: 'Three', value: 20 },
                    { label: 'Four', value: 15 },
                    { label: 'Five', value: 15 },
                    { label: 'Six', value: 10 },
                ]}
            />
            <Meter
                layout="compact"
                segments={[{ label: 'One', value: 40 }]}
                total={100}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-meter',
            '.ui-meter__bar',
            '.ui-meter__seg',
            '.ui-meter__rest',
            '.ui-meter__legend',
            '.ui-meter__item',
            '.ui-meter__swatch',
            '.ui-meter__label',
            '.ui-meter__count',
            '.ui-meter__share',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
        await expect(
            canvasElement.querySelectorAll('[class*="ui-meter__seg--tone-"]'),
        ).toHaveLength(7);
    },
})`,...Y.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{pair}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-meter') ?? []).toHaveLength(
            1,
        );
    },
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{plantsTable}</ModeSplit>,
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelectorAll('.ui-meter')).toHaveLength(
            8,
        );
    },
})`,...Q.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <section aria-label="Places" style={PANELS}>
                <Meter label="Greenhouse stock" segments={STOCK} />
                <Meter
                    label="Market stock"
                    segments={[
                        { label: 'Sold', value: 11342 },
                        { label: 'Lost', value: 0 },
                        { label: 'Held', value: 118 },
                        { label: 'Unsold', value: 2571 },
                    ]}
                />
            </section>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const panels = within(canvasElement).getByRole('region', {
            name: 'Places',
        });
        await expect(within(panels).getAllByRole('figure')).toHaveLength(2);
        await expect(panels.scrollWidth).toBeLessThanOrEqual(
            panels.clientWidth,
        );
    },
})`,...$.input.parameters?.docs?.source}}}})))()}export{N as a,ue as c,Q as i,Z as n,$ as o,q as r,ae as s,Y as t};