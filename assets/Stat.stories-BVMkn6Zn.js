import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Badge-yPHH_h_l.js";import{n as d,t as f}from"./contrastRatio-BVbdXLEg.js";var p;function m(){return(m=e((()=>{p=e=>({stat:()=>{let t=e.querySelector(`.ui-stat`);if(t===null)throw Error(`No .ui-stat under the canvas`);return t},stats:()=>[...e.querySelectorAll(`.ui-stat`)]})})))()}var h,g,_;function v(){return(v=e((()=>{l(),h=n(),g=(e,t)=>`ui-stat__delta ui-stat__delta--${e}${t?` ui-stat__delta--${t}`:``}`,_=({label:e,value:t,unit:n,delta:r,tone:i,hint:a,badge:o,hero:s=!1,children:c})=>h.jsxs(`div`,{className:s?`ui-stat ui-stat--hero`:`ui-stat`,children:[h.jsx(`span`,{className:`ui-stat__label`,children:e}),h.jsxs(`div`,{className:`ui-stat__row`,children:[t===void 0?null:h.jsxs(`span`,{className:`ui-stat__value`,children:[t,n===void 0?null:h.jsx(`small`,{className:`ui-stat__unit`,children:n})]}),o?h.jsx(u,{variant:o.variant,children:o.text}):null]}),r||a?h.jsxs(`span`,{className:`ui-stat__hint`,children:[r?h.jsx(`span`,{className:g(r.direction,i),children:r.text}):null,r&&a?h.jsx(`span`,{className:`ui-stat__sep`,"aria-hidden":`true`,children:` · `}):null,a]}):null,c]})})))()}var y=t({AllParts:()=>L,BothModes:()=>z,Default:()=>k,DeltaTones:()=>M,Hero:()=>A,InContext:()=>V,LongContent:()=>I,NoData:()=>P,WithBadge:()=>N,WithChart:()=>F,__namedExportsOrder:()=>H}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{o(),d(),s(),r(),m(),v(),b=n(),i(),{expect:x,within:S}=__STORYBOOK_MODULE_TEST__,C=`Rain water used across every plant-shop greenhouse this year`,w=`1,350,726,480`,T=a.meta({title:`Core/Stat`,component:_,args:{label:`Rain water used`,value:`62.5`,unit:`%`,delta:{direction:`up`,text:`+2.4 pts on last week`},tone:`good`,hint:`750 of 1,200 litres`}}),E={width:240},D={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(12rem, 1fr))`,gap:`var(--ui-gap)`},O=(e,t)=>getComputedStyle(S(e).getByText(t)).color,(k=T.story({play:async({canvasElement:e})=>{let t=S(e);await x(t.getByText(`Rain water used`)).toHaveClass(`ui-stat__label`),await x(t.getByText(`%`)).toHaveClass(`ui-stat__unit`),await x(t.getByText(`+2.4 pts on last week`)).toHaveClass(`ui-stat__delta--good`)}})).test(`the separator between delta and hint is hidden from assistive tech`,async({canvasElement:e})=>{await x(e.querySelector(`.ui-stat__sep`)).toHaveAttribute(`aria-hidden`,`true`)}),k.test(`the edge is one even neutral hairline, with no stripe, outline or shadow`,{render:e=>b.jsxs(`div`,{children:[b.jsx(_,{...e}),b.jsx(`span`,{style:{color:`var(--ui-line)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(p(e).stat()),n=getComputedStyle(S(e).getByText(`Reference`)).color;await x([t.borderTopColor,t.borderRightColor,t.borderBottomColor,t.borderLeftColor]).toEqual([n,n,n,n]),await x([t.borderTopWidth,t.borderLeftWidth,t.boxShadow,t.outlineStyle]).toEqual([`1px`,`1px`,`none`,`none`])}),k.test(`a hook on an ancestor sets the edge`,{render:e=>b.jsxs(`div`,{style:{"--ui-stat-edge":`var(--ui-line-strong)`},children:[b.jsx(_,{...e}),b.jsx(`span`,{style:{color:`var(--ui-line-strong)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(S(e).getByText(`Reference`)).color;await x(getComputedStyle(p(e).stat()).borderTopColor).toBe(t)}),k.test(`without a hint there is no separator`,{args:{hint:void 0}},async({canvasElement:e})=>{await x(e.querySelector(`.ui-stat__sep`)).toBeNull(),await x(e.querySelector(`.ui-stat__hint`)?.textContent).toBe(`+2.4 pts on last week`)}),(A=T.story({args:{hero:!0},play:async({canvasElement:e})=>{await x(p(e).stat()).toHaveClass(`ui-stat--hero`)}})).test(`a fill change only: the edge matches a default tile and the fill is surface-2`,{render:e=>b.jsxs(`div`,{children:[b.jsx(_,{...e}),b.jsx(_,{...e,hero:!1}),b.jsx(`span`,{style:{color:`var(--ui-surface-2)`},children:`Fill`}),b.jsx(`span`,{style:{color:`var(--ui-text-2)`},children:`Muted`})]})},async({canvasElement:e})=>{let t=S(e),[n,r]=p(e).stats().map(e=>getComputedStyle(e));await x(n?.borderTopColor).toBe(r?.borderTopColor),await x(n?.borderTopWidth).toBe(r?.borderTopWidth),await x(n?.backgroundColor).toBe(getComputedStyle(t.getByText(`Fill`)).color),await x(getComputedStyle(e.querySelector(`.ui-stat--hero .ui-stat__hint`)).color).toBe(getComputedStyle(t.getByText(`Muted`)).color)}),j=b.jsxs(`div`,{style:D,children:[b.jsx(_,{label:`Rain water used`,value:`62.5`,unit:`%`,delta:{direction:`up`,text:`+2.4 pts on last week`}}),b.jsx(_,{label:`Frozen pots per shelf`,value:`5.0`,delta:{direction:`down`,text:`−0.6 on last week`},tone:`good`}),b.jsx(_,{label:`Oldest open order`,value:`12`,unit:`days`,delta:{direction:`up`,text:`+4 days`},tone:`bad`}),b.jsx(_,{label:`Warm greenhouses`,value:`16`,delta:{direction:`up`,text:`+1 on last week`},tone:`neutral`})]}),(M=T.story({render:()=>j,play:async({canvasElement:e})=>{await x(p(e).stats()).toHaveLength(4)}})).test(`a tone overrides the direction`,{render:()=>b.jsxs(`div`,{children:[j,b.jsx(`span`,{style:{color:`var(--ui-ok-ink)`},children:`Ok`}),b.jsx(`span`,{style:{color:`var(--ui-bad-ink)`},children:`Bad`}),b.jsx(`span`,{style:{color:`var(--ui-text-3)`},children:`Muted`})]})},async({canvasElement:e})=>{let t=[`+2.4 pts on last week`,`−0.6 on last week`,`+4 days`,`+1 on last week`,`Ok`,`Bad`,`Muted`].map(t=>O(e,t));await x(t.slice(0,4)).toEqual([t[4],t[4],t[5],t[6]])}),N=T.story({render:()=>b.jsxs(`div`,{style:D,children:[b.jsx(_,{label:`Frost-free nights`,value:`23`,badge:{variant:`ok`,text:`Safe to plant out`}}),b.jsx(_,{label:`Water tank`,badge:{variant:`warn`,text:`Refill in 2 days`}})]}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByText(`Safe to plant out`);await x(n).toHaveClass(`ui-badge--ok`),await x(n.parentElement).toHaveClass(`ui-stat__row`),await x(n.getBoundingClientRect().left).toBeGreaterThan(t.getByText(`23`).getBoundingClientRect().right),await x(t.getByText(`Refill in 2 days`)).toHaveClass(`ui-badge--warn`)}}),(P=T.story({args:{label:`Oldest open order`,value:void 0,unit:void 0,delta:void 0,tone:void 0,hint:`No orders open today`},play:async({canvasElement:e})=>{await x(p(e).stat().querySelector(`.ui-stat__value`)).toBeNull(),await x(S(e).getByText(`No orders open today`)).toHaveClass(`ui-stat__hint`)}})).test(`the empty row keeps the control height, so the tile matches its neighbours`,{render:e=>b.jsxs(`div`,{style:D,children:[b.jsx(_,{...e}),b.jsx(_,{label:`Oldest open order`,value:`12`,unit:`days`,hint:`3 of 4 orders packed`})]})},async({canvasElement:e})=>{let t=p(e).stats().map(e=>e.getBoundingClientRect().height);await x(t[0]).toBe(t[1])}),P.test(`a figure taller than a control leaves the hints level, value or not`,{render:e=>b.jsxs(`div`,{style:{...D,"--ui-fs-stat":`32px`},children:[b.jsx(_,{...e}),b.jsx(_,{label:`Oldest open order`,value:`12`,hint:`3 of 4 orders packed`})]})},async({canvasElement:e})=>{let t=S(e),[n,r]=[`No orders open today`,`3 of 4 orders packed`].map(e=>t.getByText(e).getBoundingClientRect().top);await x(n).toBe(r),await x(t.getByText(`12`).getBoundingClientRect().height).toBe(32)}),F=T.story({args:{label:`Water left`,value:b.jsx(`span`,{style:{color:`var(--ui-warn-ink)`},children:`66`}),delta:void 0,tone:void 0,hint:`32 of 48 litres`,children:b.jsx(`div`,{role:`img`,"aria-label":`Water used: 34%`,style:{height:6,background:`var(--ui-surface-2)`},children:b.jsx(`div`,{style:{width:`34%`,height:`100%`,background:`var(--ui-text-3)`}})})},play:async({canvasElement:e})=>{let t=S(e),n=t.getByRole(`img`,{name:`Water used: 34%`});await x(t.getByText(`66`).parentElement).toHaveClass(`ui-stat__value`),await x(n.parentElement).toBe(p(e).stat()),await x(n.getBoundingClientRect().top).toBeGreaterThan(t.getByText(`32 of 48 litres`).getBoundingClientRect().bottom)}}),(I=T.story({args:{label:C,value:w,unit:void 0,delta:{direction:`up`,text:`+9,350 since the spring opening`},tone:void 0,hint:`Read from 118 of 125 greenhouses with a working meter`},render:e=>b.jsx(`div`,{style:E,children:b.jsx(_,{...e})}),play:async({canvasElement:e})=>{let t=p(e).stat();await x(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await x(t.getBoundingClientRect().width).toBe(240)}})).test(`every line wraps inside the tile, the value included`,async({canvasElement:e})=>{let t=p(e).stat().getBoundingClientRect(),n=[...e.querySelectorAll(`.ui-stat__label, .ui-stat__value, .ui-stat__hint`)];await x(n.filter(e=>e.getBoundingClientRect().right>t.right)).toEqual([]),await x(getComputedStyle(S(e).getByText(w)).textOverflow).not.toBe(`ellipsis`)}),L=T.story({tags:[`!dev`],render:()=>b.jsxs(`div`,{style:D,children:[b.jsx(_,{label:`Rain water used`,value:`62.5`,unit:`%`,delta:{direction:`down`,text:`−0.3 pts on last week`},hint:`750 of 1,200 litres`}),b.jsx(_,{label:`Warm greenhouses`,value:`16`,delta:{direction:`up`,text:`+1 on last week`},hint:`3 heated since Monday`,hero:!0}),b.jsx(_,{label:`Frozen pots per shelf`,value:`5.0`,delta:{direction:`down`,text:`−0.6 on last week`},tone:`good`})]}),play:async({canvasElement:e})=>{let t=[`.ui-stat`,`.ui-stat--hero`,`.ui-stat__label`,`.ui-stat__row`,`.ui-stat__value`,`.ui-stat__unit`,`.ui-stat__hint`,`.ui-stat__sep`,`.ui-stat__delta`,`.ui-stat__delta--up`,`.ui-stat__delta--good`].map(t=>e.querySelector(t));await x(t.filter(e=>e===null)).toEqual([]),await x(new Set(t).size).toBe(t.length)}}),R=b.jsxs(`div`,{style:D,children:[b.jsx(_,{label:`Rain water used`,value:`62.5`,unit:`%`,delta:{direction:`up`,text:`+2.4 pts on last week`},tone:`good`,hint:`750 of 1,200 litres`}),b.jsx(_,{label:`Frozen pots per shelf`,value:`5.0`,delta:{direction:`down`,text:`−0.6 on last week`},tone:`good`,hint:`45 pots on 9 shelves`,hero:!0})]}),(z=T.story({tags:[`!dev`],render:()=>b.jsx(c,{children:R}),play:async({canvasElement:e})=>{let[t,n]=S(e).getAllByRole(`group`);await x(t).toHaveAttribute(`data-mode`,`light`),await x(n).toHaveAttribute(`data-mode`,`dark`),await x(t?.querySelectorAll(`.ui-stat`)??[]).toHaveLength(2),await x(n?.querySelectorAll(`.ui-stat`)??[]).toHaveLength(2)}})).test(`every text part meets AA on its tile in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-stat__label, .ui-stat__value, .ui-stat__unit, .ui-stat__delta, .ui-stat__hint`)].map(f);await x(t).toHaveLength(18),await x(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),B={display:`flex`,flexDirection:`column`,gap:16,maxWidth:1100,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},V=T.story({tags:[`!dev`],render:()=>b.jsx(`div`,{style:B,children:b.jsxs(`section`,{"aria-label":`This week`,style:D,children:[b.jsx(_,{label:`Rain water used`,value:`62.5`,unit:`%`,delta:{direction:`up`,text:`+2.4 pts on last week`},tone:`good`,hint:`750 of 1,200 litres`,hero:!0}),b.jsx(_,{label:`Frozen pots per shelf`,value:`5.0`,delta:{direction:`down`,text:`−0.6 on last week`},tone:`good`,hint:`45 pots on 9 shelves`}),b.jsx(_,{label:`Oldest open order`,value:`12`,unit:`days`,delta:{direction:`up`,text:`+4 days`},tone:`bad`,hint:`3 of 4 orders packed`}),b.jsx(_,{label:`Frost-free nights`,value:`23`,badge:{variant:`ok`,text:`Safe to plant out`},hint:`Measured at 9 of 12 shops`})]})}),play:async({canvasElement:e})=>{let t=S(e).getByRole(`region`,{name:`This week`});await x(p(t).stats()).toHaveLength(4),await x(t.querySelectorAll(`.ui-stat--hero`)).toHaveLength(1),await x(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),H=[`Default`,`Hero`,`DeltaTones`,`WithBadge`,`NoData`,`WithChart`,`LongContent`,`AllParts`,`BothModes`,`InContext`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText('Rain water used')).toHaveClass(
            'ui-stat__label',
        );
        await expect(canvas.getByText('%')).toHaveClass('ui-stat__unit');
        await expect(canvas.getByText('+2.4 pts on last week')).toHaveClass(
            'ui-stat__delta--good',
        );
    },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { hero: true },
    play: async ({ canvasElement }) => {
        await expect(statHarness(canvasElement).stat()).toHaveClass(
            'ui-stat--hero',
        );
    },
})`,...A.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => tones,
    play: async ({ canvasElement }) => {
        await expect(statHarness(canvasElement).stats()).toHaveLength(4);
    },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={ROW}>
            <Stat
                label="Frost-free nights"
                value="23"
                badge={{ variant: 'ok', text: 'Safe to plant out' }}
            />
            <Stat
                label="Water tank"
                badge={{ variant: 'warn', text: 'Refill in 2 days' }}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const badge = canvas.getByText('Safe to plant out');
        await expect(badge).toHaveClass('ui-badge--ok');
        await expect(badge.parentElement).toHaveClass('ui-stat__row');
        await expect(badge.getBoundingClientRect().left).toBeGreaterThan(
            canvas.getByText('23').getBoundingClientRect().right,
        );
        await expect(canvas.getByText('Refill in 2 days')).toHaveClass(
            'ui-badge--warn',
        );
    },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Oldest open order',
        value: undefined,
        unit: undefined,
        delta: undefined,
        tone: undefined,
        hint: 'No orders open today',
    },
    play: async ({ canvasElement }) => {
        await expect(
            statHarness(canvasElement).stat().querySelector('.ui-stat__value'),
        ).toBeNull();
        await expect(
            within(canvasElement).getByText('No orders open today'),
        ).toHaveClass('ui-stat__hint');
    },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Water left',
        value: <span style={{ color: 'var(--ui-warn-ink)' }}>66</span>,
        delta: undefined,
        tone: undefined,
        hint: '32 of 48 litres',
        children: (
            <div
                role="img"
                aria-label="Water used: 34%"
                style={{ height: 6, background: 'var(--ui-surface-2)' }}
            >
                <div
                    style={{
                        width: '34%',
                        height: '100%',
                        background: 'var(--ui-text-3)',
                    }}
                />
            </div>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const chart = canvas.getByRole('img', { name: 'Water used: 34%' });
        await expect(canvas.getByText('66').parentElement).toHaveClass(
            'ui-stat__value',
        );
        await expect(chart.parentElement).toBe(
            statHarness(canvasElement).stat(),
        );
        await expect(chart.getBoundingClientRect().top).toBeGreaterThan(
            canvas.getByText('32 of 48 litres').getBoundingClientRect().bottom,
        );
    },
})`,...F.input.parameters?.docs?.source},description:{story:`A node draws the figure and a small chart sits under the hint.`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: LONG_LABEL,
        value: LONG_VALUE,
        unit: undefined,
        delta: { direction: 'up', text: '+9,350 since the spring opening' },
        tone: undefined,
        hint: 'Read from 118 of 125 greenhouses with a working meter',
    },
    render: (properties) => (
        <div style={NARROW}>
            <Stat {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const tile = statHarness(canvasElement).stat();
        await expect(tile.scrollWidth).toBeLessThanOrEqual(tile.clientWidth);
        await expect(tile.getBoundingClientRect().width).toBe(240);
    },
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={ROW}>
            <Stat
                label="Rain water used"
                value="62.5"
                unit="%"
                delta={{ direction: 'down', text: '−0.3 pts on last week' }}
                hint="750 of 1,200 litres"
            />
            <Stat
                label="Warm greenhouses"
                value="16"
                delta={{ direction: 'up', text: '+1 on last week' }}
                hint="3 heated since Monday"
                hero
            />
            <Stat
                label="Frozen pots per shelf"
                value="5.0"
                delta={{ direction: 'down', text: '−0.6 on last week' }}
                tone="good"
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-stat',
            '.ui-stat--hero',
            '.ui-stat__label',
            '.ui-stat__row',
            '.ui-stat__value',
            '.ui-stat__unit',
            '.ui-stat__hint',
            '.ui-stat__sep',
            '.ui-stat__delta',
            '.ui-stat__delta--up',
            '.ui-stat__delta--good',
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
        await expect(light?.querySelectorAll('.ui-stat') ?? []).toHaveLength(2);
        await expect(dark?.querySelectorAll('.ui-stat') ?? []).toHaveLength(2);
    },
})`,...z.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <section aria-label="This week" style={ROW}>
                <Stat
                    label="Rain water used"
                    value="62.5"
                    unit="%"
                    delta={{ direction: 'up', text: '+2.4 pts on last week' }}
                    tone="good"
                    hint="750 of 1,200 litres"
                    hero
                />
                <Stat
                    label="Frozen pots per shelf"
                    value="5.0"
                    delta={{ direction: 'down', text: '−0.6 on last week' }}
                    tone="good"
                    hint="45 pots on 9 shelves"
                />
                <Stat
                    label="Oldest open order"
                    value="12"
                    unit="days"
                    delta={{ direction: 'up', text: '+4 days' }}
                    tone="bad"
                    hint="3 of 4 orders packed"
                />
                <Stat
                    label="Frost-free nights"
                    value="23"
                    badge={{ variant: 'ok', text: 'Safe to plant out' }}
                    hint="Measured at 9 of 12 shops"
                />
            </section>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const week = within(canvasElement).getByRole('region', {
            name: 'This week',
        });
        await expect(statHarness(week).stats()).toHaveLength(4);
        await expect(week.querySelectorAll('.ui-stat--hero')).toHaveLength(1);
        await expect(week.scrollWidth).toBeLessThanOrEqual(week.clientWidth);
    },
})`,...V.input.parameters?.docs?.source}}}})))()}export{y as a,v as c,V as i,z as n,U as o,k as r,_ as s,L as t};