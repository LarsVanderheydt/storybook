import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Badge-yPHH_h_l.js";import{i as d,n as f}from"./contrastRatio-BVbdXLEg.js";var p,m;function h(){return(h=e((()=>{o(),i(),{within:p}=__STORYBOOK_MODULE_TEST__,m=e=>({chip:()=>{let t=e.querySelector(`.ui-chip`);if(t===null)throw Error(`No .ui-chip under the canvas`);return t},chips:()=>[...e.querySelectorAll(`.ui-chip`)],remove:t=>p(e).getByRole(`button`,t===void 0?{}:{name:`Remove ${t}`})})})))()}var g,_;function v(){return(v=e((()=>{g=n(),_=({label:e,variant:t=`neutral`,onRemove:n,...r})=>g.jsxs(`span`,{...r,className:`ui-chip ui-chip--${t}`,children:[g.jsx(`span`,{className:`ui-chip__label`,title:e,children:e}),n?g.jsx(`button`,{type:`button`,className:`ui-chip__remove`,"aria-label":`Remove ${e}`,onClick:n,children:g.jsx(`span`,{"aria-hidden":`true`,children:`×`})}):null]})})))()}var y=t({BothModes:()=>F,Default:()=>A,InContext:()=>B,LongLabel:()=>N,Removable:()=>j,Variants:()=>M,__namedExportsOrder:()=>V}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{o(),f(),s(),r(),h(),l(),v(),b=n(),i(),{expect:x,fn:S,userEvent:C,within:w}=__STORYBOOK_MODULE_TEST__,T=`Path: packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow.tsx`,E=a.meta({title:`Core/Chip`,component:_,args:{label:`Fern`}}),D={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--ui-gap)`},O=[[`neutral`,`Handmade`],[`ok`,`Imported`],[`warn`,`Low supply`],[`bad`,`Out of stock`],[`info`,`Seasonal`]],k=[`Place: Greenhouse`,`Grower: hillside-seeds`,`Price: under 20`],(A=E.story({play:async({canvasElement:e})=>{let t=w(e),n=t.getByText(`Fern`);await x(n).toHaveClass(`ui-chip__label`),await x(n).toHaveAttribute(`title`,`Fern`),await x(n.parentElement).toHaveClass(`ui-chip`,`ui-chip--neutral`),await x(t.queryByRole(`button`)).toBeNull()}})).test(`a hook on an ancestor sets the fill`,{render:e=>b.jsxs(`div`,{style:{"--ui-chip-neutral-bg":`var(--ui-accent-soft)`},children:[b.jsx(_,{...e}),b.jsx(`span`,{style:{background:`var(--ui-accent-soft)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(m(e).chip()),n=getComputedStyle(w(e).getByText(`Reference`));await x(t.backgroundColor).toBe(n.backgroundColor)}),(j=E.story({args:{label:`Place: Greenhouse`,onRemove:S()},play:async({args:e,canvasElement:t})=>{let n=m(t).remove(`Place: Greenhouse`);await x(n).toHaveAttribute(`type`,`button`),await C.click(n),await x(e.onRemove).toHaveBeenCalledOnce()}})).test(`Tab reaches the remove button and Enter calls onRemove`,async({args:e,canvasElement:t})=>{let n=m(t).remove(`Place: Greenhouse`);n.blur(),await C.tab(),await x(n).toHaveFocus(),await C.keyboard(`{Enter}`),await x(e.onRemove).toHaveBeenCalledTimes(2)}),j.test(`the hit area is at least 24 × 24`,async({canvasElement:e})=>{let t=getComputedStyle(m(e).remove(),`::before`);await x(t.position).toBe(`absolute`),await x([t.top,t.right,t.bottom,t.left]).toEqual([`-4px`,`-4px`,`-4px`,`-4px`]),await x([t.width,t.height]).toEqual([`24px`,`24px`])}),(M=E.story({render:()=>b.jsx(`div`,{style:D,children:O.map(([e,t])=>b.jsx(_,{label:t,variant:e},e))}),play:async({canvasElement:e})=>{let t=m(e).chips();await x(t.map(e=>e.classList[1])).toEqual(O.map(([e])=>`ui-chip--${e}`))}})).test(`neutral has one even hairline, toned chips are fill-only, none has a shadow`,async({canvasElement:e})=>{let t=m(e).chips().map(e=>getComputedStyle(e)),[n,...r]=t;await x(new Set([n?.borderTopColor,n?.borderRightColor,n?.borderBottomColor,n?.borderLeftColor]).size).toBe(1),await x(n?.borderTopColor).not.toBe(`rgba(0, 0, 0, 0)`),await x(r.map(e=>e.borderLeftColor)).toEqual(r.map(()=>`rgba(0, 0, 0, 0)`)),await x(t.map(e=>[e.borderTopWidth,e.boxShadow])).toEqual(t.map(()=>[`1px`,`none`]))}),M.test(`an ancestor edge hook sets neutral’s hairline and leaves toned chips without an edge`,{render:()=>b.jsxs(`div`,{style:{...D,"--ui-chip-neutral-edge":`var(--ui-accent)`},children:[O.map(([e,t])=>b.jsx(_,{label:t,variant:e},e)),b.jsx(`span`,{style:{color:`var(--ui-accent)`},children:`Reference`})]})},async({canvasElement:e})=>{let[t,...n]=m(e).chips().map(e=>getComputedStyle(e).borderLeftColor),r=getComputedStyle(w(e).getByText(`Reference`)).color;await x(t).toBe(r),await x(n).toEqual(n.map(()=>`rgba(0, 0, 0, 0)`))}),M.test(`every variant has the same height`,async({canvasElement:e})=>{let t=m(e).chips().map(e=>e.getBoundingClientRect().height);await x(new Set(t).size).toBe(1)}),M.test(`the label box holds the descenders of “Low supply” in a 19px chip`,async({canvasElement:e})=>{let t=w(e).getByText(`Low supply`);await x(t.scrollHeight).toBeLessThanOrEqual(t.clientHeight),await x(t.parentElement?.getBoundingClientRect().height).toBe(19)}),(N=E.story({args:{label:T,onRemove:S()},render:e=>b.jsx(`div`,{style:{width:220},children:b.jsx(_,{...e})}),play:async({canvasElement:e})=>{let t=m(e).chip(),n=w(t).getByText(T);await x(t.getBoundingClientRect().width).toBeLessThanOrEqual(220),await x(getComputedStyle(n).textOverflow).toBe(`ellipsis`),await x(n.scrollWidth).toBeGreaterThan(n.clientWidth),await x(n).toHaveAttribute(`title`,T)}})).test(`the remove button keeps its size inside the chip`,async({canvasElement:e})=>{let t=m(e),n=t.chip().getBoundingClientRect(),r=t.remove().getBoundingClientRect();await x(r.width).toBe(16),await x(r.right).toBeLessThanOrEqual(n.right)}),P=b.jsx(`div`,{style:D,children:O.map(([e,t])=>b.jsx(_,{label:t,variant:e},e))}),(F=E.story({tags:[`!dev`],render:()=>b.jsx(c,{children:P}),play:async({canvasElement:e})=>{let[t,n]=w(e).getAllByRole(`group`);await x(t).toHaveAttribute(`data-mode`,`light`),await x(n).toHaveAttribute(`data-mode`,`dark`),await x(t?.querySelectorAll(`.ui-chip`)??[]).toHaveLength(5),await x(n?.querySelectorAll(`.ui-chip`)??[]).toHaveLength(5)}})).test(`every variant meets AA in both modes`,async({canvasElement:e})=>{let t=m(e).chips().map(e=>{let t=getComputedStyle(e);return d(t.color,t.backgroundColor)});await x(t).toHaveLength(10),await x(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),I={display:`flex`,flexDirection:`column`,gap:12,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`,fontSize:`var(--ui-fs)`},L={width:`100%`,borderCollapse:`collapse`},R={padding:`var(--ui-row-pad) 8px`,borderTop:`1px solid var(--ui-line)`,textAlign:`left`},z=[[`Fern`,`ok`,`Imported`,`info`,`On its way`],[`Cactus`,`warn`,`Low supply`,`bad`,`Failed`],[`Orchid`,`bad`,`Out of stock`,`ok`,`Arrived`]],B=E.story({tags:[`!dev`],render:()=>b.jsxs(`div`,{style:I,children:[b.jsx(`h4`,{style:{margin:0,fontSize:16},children:`Plants`}),b.jsx(`div`,{style:D,children:k.map(e=>b.jsx(_,{label:e,onRemove:S()},e))}),b.jsxs(`table`,{style:L,children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{style:R,children:`Plant`}),b.jsx(`th`,{style:R,children:`Kind`}),b.jsx(`th`,{style:R,children:`Last order`})]})}),b.jsx(`tbody`,{children:z.map(([e,t,n,r,i])=>b.jsxs(`tr`,{children:[b.jsx(`td`,{style:R,children:e}),b.jsx(`td`,{style:R,children:b.jsx(_,{label:n,variant:t})}),b.jsx(`td`,{style:R,children:b.jsx(u,{variant:r,children:i})})]},e))})]})]}),play:async({canvasElement:e})=>{let t=w(e);await x(m(e).chips()).toHaveLength(6),await x(t.getAllByRole(`button`)).toHaveLength(3),await x(m(e).remove(`Grower: hillside-seeds`)).toBeVisible(),await x(t.getByText(`Failed`)).toHaveClass(`ui-badge--bad`)}}),V=[`Default`,`Removable`,`Variants`,`LongLabel`,`BothModes`,`InContext`],A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const label = canvas.getByText('Fern');
        await expect(label).toHaveClass('ui-chip__label');
        await expect(label).toHaveAttribute('title', 'Fern');
        await expect(label.parentElement).toHaveClass(
            'ui-chip',
            'ui-chip--neutral',
        );
        // Display-only: nothing to click, nothing to tab to.
        await expect(canvas.queryByRole('button')).toBeNull();
    },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'Place: Greenhouse', onRemove: fn() },
    play: async ({ args, canvasElement }) => {
        const button = chipHarness(canvasElement).remove('Place: Greenhouse');
        await expect(button).toHaveAttribute('type', 'button');
        await userEvent.click(button);
        await expect(args.onRemove).toHaveBeenCalledOnce();
    },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={ROW}>
            {KINDS.map(([variant, label]) => (
                <Chip key={variant} label={label} variant={variant} />
            ))}
        </div>
    ),
    play: async ({ canvasElement }) => {
        const chips = chipHarness(canvasElement).chips();
        await expect(chips.map((chip) => chip.classList[1])).toEqual(
            KINDS.map(([variant]) => \`ui-chip--\${variant}\`),
        );
    },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: LONG_LABEL, onRemove: fn() },
    render: (properties) => (
        <div style={{ width: 220 }}>
            <Chip {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const chip = chipHarness(canvasElement).chip();
        const label = within(chip).getByText(LONG_LABEL);
        await expect(chip.getBoundingClientRect().width).toBeLessThanOrEqual(
            220,
        );
        await expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
        await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
        await expect(label).toHaveAttribute('title', LONG_LABEL);
    },
})`,...N.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{variantStack}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-chip') ?? []).toHaveLength(5);
        await expect(dark?.querySelectorAll('.ui-chip') ?? []).toHaveLength(5);
    },
})`,...F.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <h4 style={{ margin: 0, fontSize: 16 }}>Plants</h4>
            <div style={ROW}>
                {FILTERS.map((label) => (
                    <Chip key={label} label={label} onRemove={fn()} />
                ))}
            </div>
            <table style={TABLE}>
                <thead>
                    <tr>
                        <th style={CELL}>Plant</th>
                        <th style={CELL}>Kind</th>
                        <th style={CELL}>Last order</th>
                    </tr>
                </thead>
                <tbody>
                    {PLANTS.map(([plant, variant, kind, tone, status]) => (
                        <tr key={plant}>
                            <td style={CELL}>{plant}</td>
                            <td style={CELL}>
                                <Chip label={kind} variant={variant} />
                            </td>
                            <td style={CELL}>
                                <Badge variant={tone}>{status}</Badge>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(chipHarness(canvasElement).chips()).toHaveLength(6);
        await expect(canvas.getAllByRole('button')).toHaveLength(3);
        await expect(
            chipHarness(canvasElement).remove('Grower: hillside-seeds'),
        ).toBeVisible();
        await expect(canvas.getByText('Failed')).toHaveClass('ui-badge--bad');
    },
})`,...B.input.parameters?.docs?.source}}}})))()}export{j as a,B as i,y as n,H as o,A as r,F as t};