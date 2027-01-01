import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{i as s,n as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Button-DfRQVCBl.js";import{n as p,t as m}from"./Link-BR1OU8bC.js";import{n as h,t as g}from"./Alert-DlD5LUnH.js";import{n as _,t as v}from"./Card-BrU5sr3b.js";import{n as y,t as b}from"./cardHarness-B2WXz2Xl.js";var x=t({BodyOnly:()=>j,BothModes:()=>F,Default:()=>k,Empty:()=>M,InContext:()=>K,LongContent:()=>N,WithAction:()=>A,__namedExportsOrder:()=>q}),S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{o(),c(),l(),r(),h(),d(),y(),p(),_(),S=n(),i(),{expect:C,within:w}=__STORYBOOK_MODULE_TEST__,T=`Watering of north-greenhouse/bench-4/seedlings-and-cuttings`,E=`packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow/ButterflyTrailOverlayHorizonGlow.stories.tsx`,D=a.meta({title:`Core/Card`,component:v,args:{title:`Best sellers`,question:`Which plants left the shelves first in the shops of this town?`,children:`Fern, Moss and Ivy make up 54 % of all sales.`,foot:`Counted 12 minutes ago`}}),O={width:240},(k=D.story({play:async({canvasElement:e})=>{let t=w(e);await C(b(e).title(`Best sellers`)).toHaveClass(`ui-card__title`),await C(t.getByText(`Which plants left the shelves first in the shops of this town?`)).toHaveClass(`ui-card__question`),await C(t.getByText(`Counted 12 minutes ago`)).toHaveClass(`ui-card__foot`),await C(t.queryByRole(`region`)).toBeNull()}})).test(`the edge is one even hairline, with no stripe or shadow`,async({canvasElement:e})=>{let t=getComputedStyle(b(e).card()),n=[t.borderTopColor,t.borderRightColor,t.borderBottomColor,t.borderLeftColor];await C(new Set(n).size).toBe(1),await C(t.borderLeftWidth).toBe(`1px`),await C(t.borderTopWidth).toBe(`1px`),await C(t.boxShadow).toBe(`none`),await C(t.outlineStyle).toBe(`none`)}),k.test(`a hook on an ancestor sets the fill and the edge`,{render:e=>S.jsxs(`div`,{style:{"--ui-card-bg":`var(--ui-surface-2)`,"--ui-card-edge":`transparent`},children:[S.jsx(v,{...e}),S.jsx(`span`,{style:{background:`var(--ui-surface-2)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(b(e).card()),n=getComputedStyle(w(e).getByText(`Reference`));await C(t.backgroundColor).toBe(n.backgroundColor),await C(t.borderTopColor).toBe(`rgba(0, 0, 0, 0)`)}),k.test(`a flush card has no edge and no foot line`,{render:e=>S.jsx(`div`,{style:{"--ui-card-edge":`transparent`},children:S.jsx(v,{...e})})},async({canvasElement:e})=>{let t=getComputedStyle(b(e).card()),n=getComputedStyle(e.querySelector(`.ui-card__foot`));await C(t.borderLeftColor).toBe(`rgba(0, 0, 0, 0)`),await C(n.borderTopColor).toBe(`rgba(0, 0, 0, 0)`)}),A=D.story({args:{action:S.jsx(f,{variant:`ghost`,children:`Export`})},play:async({canvasElement:e})=>{let t=w(e).getByRole(`button`,{name:`Export`});await C(t.parentElement).toHaveClass(`ui-card__action`),await C(t).toHaveClass(`ui-btn--ghost`),await C(b(e).title(`Best sellers`)).toBeVisible()}}),j=D.story({args:{title:void 0,question:void 0,foot:void 0,children:`Occupied 74 %`},play:async({canvasElement:e})=>{let t=w(e);await C(t.getByText(`Occupied 74 %`)).toHaveClass(`ui-card__body`),await C(t.queryByRole(`heading`)).toBeNull(),await C(e.querySelector(`.ui-card__head`)).toBeNull()}}),M=D.story({args:{title:`Deliveries`,question:void 0,foot:void 0,children:S.jsx(`span`,{style:{color:`var(--ui-text-3)`},children:`No deliveries this week.`})},play:async({canvasElement:e})=>{await C(b(e).title(`Deliveries`)).toBeVisible(),await C(w(e).getByText(`No deliveries this week.`)).toBeVisible()}}),(N=D.story({args:{title:T,question:`Which file draws the butterflies over this bench?`,action:S.jsx(f,{variant:`ghost`,children:`Reload`}),children:E,foot:void 0},render:e=>S.jsx(`div`,{style:O,children:S.jsx(v,{...e})}),play:async({canvasElement:e})=>{let t=b(e).card();await C(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await C(b(t).title(T)).toBeVisible()}})).test(`the action keeps its width and drops under a long title`,async({canvasElement:e})=>{let t=w(e),n=b(e).title().getBoundingClientRect(),r=t.getByRole(`button`,{name:`Reload`}).getBoundingClientRect();await C(r.top).toBeGreaterThanOrEqual(n.bottom),await C(t.getByRole(`button`,{name:`Reload`}).scrollWidth).toBeLessThanOrEqual(Math.ceil(r.width))}),P=S.jsx(v,{title:`Best sellers`,question:`Which plants left the shelves first in the shops of this town?`,action:S.jsx(f,{variant:`ghost`,children:`Export`}),foot:`Counted 12 minutes ago`,children:`Fern, Moss and Ivy make up 54 % of all sales.`}),(F=D.story({tags:[`!dev`],render:()=>S.jsx(u,{children:P}),play:async({canvasElement:e})=>{let[t,n]=w(e).getAllByRole(`group`);await C(t).toHaveAttribute(`data-mode`,`light`),await C(n).toHaveAttribute(`data-mode`,`dark`),await C(t?.querySelectorAll(`.ui-card`)??[]).toHaveLength(1),await C(n?.querySelectorAll(`.ui-card`)??[]).toHaveLength(1)}})).test(`the question and foot text meet AA on the fill in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-card__question, .ui-card__foot`)].map(e=>s(getComputedStyle(e).color,getComputedStyle(e.closest(`.ui-card`)).backgroundColor));await C(t).toHaveLength(4),await C(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),I={display:`flex`,flexDirection:`column`,gap:16,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},L={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(140px, 1fr))`,gap:16},R={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(300px, 1fr))`,gap:16},z={display:`block`,color:`var(--ui-text-3)`,fontSize:`var(--ui-label-size)`,letterSpacing:`0.07em`,textTransform:`uppercase`},B={display:`block`,fontFamily:`var(--ui-font-num)`,fontSize:`var(--ui-fs-stat)`},V={margin:0,padding:0,listStyle:`none`},H={display:`flex`,justifyContent:`space-between`,gap:8,padding:`var(--ui-row-pad) 0`},U={fontFamily:`var(--ui-font-num)`,color:`var(--ui-text-2)`},W=[[`Shelf space used`,`74 %`],[`Greenhouses`,`5`],[`Late deliveries`,`26`],[`Open orders`,`9`]],G=[[`Fern`,`1 460`],[`Moss`,`1 125`],[`Ivy`,`980`]],K=D.story({tags:[`!dev`],render:()=>S.jsxs(`div`,{style:I,children:[S.jsx(`h4`,{style:{margin:0,fontSize:16},children:`Overview`}),S.jsx(`div`,{style:L,children:W.map(([e,t])=>S.jsxs(v,{children:[S.jsx(`span`,{style:z,children:e}),S.jsx(`span`,{style:B,children:t})]},e))}),S.jsxs(`div`,{style:R,children:[S.jsx(v,{title:`Best sellers`,question:`Which plants left the shelves first in the shops of this town?`,action:S.jsx(f,{variant:`ghost`,children:`Export`}),foot:S.jsxs(S.Fragment,{children:[S.jsx(`span`,{children:`Counted 12 minutes ago`}),S.jsx(m,{href:`#history`,variant:`standalone`,children:`Open history`})]}),children:S.jsx(`ul`,{style:V,children:G.map(([e,t],n)=>S.jsxs(`li`,{style:{...H,borderTop:n===0?void 0:`1px solid var(--ui-line)`},children:[e,S.jsx(`span`,{style:U,children:t})]},e))})}),S.jsx(v,{title:T,question:`Which file draws the butterflies over this bench?`,children:E}),S.jsx(v,{title:`Deliveries`,children:S.jsx(`span`,{style:{color:`var(--ui-text-3)`},children:`No deliveries this week.`})}),S.jsx(v,{title:`Import`,children:S.jsx(g,{variant:`bad`,title:`Import stopped`,children:`One file in commit b81d06e could not be parsed. Open the log, then retry.`})})]})]}),play:async({canvasElement:e})=>{let t=w(e),n=b(e);await C(n.cards()).toHaveLength(8),await C(n.titles()).toHaveLength(4),await C(t.queryByRole(`region`)).toBeNull(),await C(t.getByRole(`link`,{name:`Open history`})).toHaveClass(`ui-link--standalone`),await C(t.getByRole(`alert`)).toHaveClass(`ui-alert--bad`);let r=n.title(T).closest(`.ui-card`);await C(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}}),q=[`Default`,`WithAction`,`BodyOnly`,`Empty`,`LongContent`,`BothModes`,`InContext`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            cardHarness(canvasElement).title('Best sellers'),
        ).toHaveClass('ui-card__title');
        await expect(
            canvas.getByText(
                'Which plants left the shelves first in the shops of this town?',
            ),
        ).toHaveClass('ui-card__question');
        await expect(canvas.getByText('Counted 12 minutes ago')).toHaveClass(
            'ui-card__foot',
        );
        // No accessible name, so a page of cards is not a page of regions.
        await expect(canvas.queryByRole('region')).toBeNull();
    },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { action: <Button variant="ghost">Export</Button> },
    play: async ({ canvasElement }) => {
        const action = within(canvasElement).getByRole('button', {
            name: 'Export',
        });
        await expect(action.parentElement).toHaveClass('ui-card__action');
        await expect(action).toHaveClass('ui-btn--ghost');
        await expect(
            cardHarness(canvasElement).title('Best sellers'),
        ).toBeVisible();
    },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        title: undefined,
        question: undefined,
        foot: undefined,
        children: 'Occupied 74 %',
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText('Occupied 74 %')).toHaveClass(
            'ui-card__body',
        );
        await expect(canvas.queryByRole('heading')).toBeNull();
        await expect(canvasElement.querySelector('.ui-card__head')).toBeNull();
    },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        title: 'Deliveries',
        question: undefined,
        foot: undefined,
        children: (
            <span style={{ color: 'var(--ui-text-3)' }}>
                No deliveries this week.
            </span>
        ),
    },
    play: async ({ canvasElement }) => {
        await expect(
            cardHarness(canvasElement).title('Deliveries'),
        ).toBeVisible();
        await expect(
            within(canvasElement).getByText('No deliveries this week.'),
        ).toBeVisible();
    },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        title: LONG_TITLE,
        question: 'Which file draws the butterflies over this bench?',
        action: <Button variant="ghost">Reload</Button>,
        children: LONG_PATH,
        foot: undefined,
    },
    render: (properties) => (
        <div style={NARROW}>
            <Card {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const card = cardHarness(canvasElement).card();
        await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
        await expect(cardHarness(card).title(LONG_TITLE)).toBeVisible();
    },
})`,...N.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{defaultCard}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-card') ?? []).toHaveLength(1);
        await expect(dark?.querySelectorAll('.ui-card') ?? []).toHaveLength(1);
    },
})`,...F.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <h4 style={{ margin: 0, fontSize: 16 }}>Overview</h4>
            <div style={KPIS}>
                {KPI_VALUES.map(([label, value]) => (
                    <Card key={label}>
                        <span style={KPI_LABEL}>{label}</span>
                        <span style={KPI_VALUE}>{value}</span>
                    </Card>
                ))}
            </div>
            <div style={GRID}>
                <Card
                    title="Best sellers"
                    question="Which plants left the shelves first in the shops of this town?"
                    action={<Button variant="ghost">Export</Button>}
                    foot={
                        <>
                            <span>Counted 12 minutes ago</span>
                            <Link href="#history" variant="standalone">
                                Open history
                            </Link>
                        </>
                    }
                >
                    <ul style={LIST}>
                        {TOP.map(([name, count], index) => (
                            <li
                                key={name}
                                style={{
                                    ...ROW,
                                    borderTop:
                                        index === 0
                                            ? undefined
                                            : '1px solid var(--ui-line)',
                                }}
                            >
                                {name}
                                <span style={NUMBER}>{count}</span>
                            </li>
                        ))}
                    </ul>
                </Card>
                <Card
                    title={LONG_TITLE}
                    question="Which file draws the butterflies over this bench?"
                >
                    {LONG_PATH}
                </Card>
                <Card title="Deliveries">
                    <span style={{ color: 'var(--ui-text-3)' }}>
                        No deliveries this week.
                    </span>
                </Card>
                <Card title="Import">
                    <Alert variant="bad" title="Import stopped">
                        One file in commit b81d06e could not be parsed. Open the
                        log, then retry.
                    </Alert>
                </Card>
            </div>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const cards = cardHarness(canvasElement);
        await expect(cards.cards()).toHaveLength(8);
        await expect(cards.titles()).toHaveLength(4);
        await expect(canvas.queryByRole('region')).toBeNull();
        await expect(
            canvas.getByRole('link', { name: 'Open history' }),
        ).toHaveClass('ui-link--standalone');
        await expect(canvas.getByRole('alert')).toHaveClass('ui-alert--bad');
        const long = cards.title(LONG_TITLE).closest('.ui-card') as HTMLElement;
        await expect(long.scrollWidth).toBeLessThanOrEqual(long.clientWidth);
    },
})`,...K.input.parameters?.docs?.source}}}})))()}export{A as a,K as i,x as n,J as o,k as r,F as t};