import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Badge-yPHH_h_l.js";import{n as d,t as f}from"./Button-D4mNRSzA.js";import{n as p,t as m}from"./Link-B5PAgueA.js";import{n as h,t as g}from"./Alert-BIO09eUA.js";var _,v;function y(){return(y=e((()=>{o(),i(),{within:_}=__STORYBOOK_MODULE_TEST__,v=e=>({alert:()=>_(e).getByRole(`alert`),alerts:()=>_(e).getAllByRole(`alert`),status:()=>_(e).getByRole(`status`),statuses:()=>_(e).getAllByRole(`status`),boxes:()=>[...e.querySelectorAll(`.ui-alert`)]})})))()}var b=t({InContext:()=>H,Info:()=>O,Ok:()=>k,Variants:()=>D,VariantsBothModes:()=>j,WithTitle:()=>A,__namedExportsOrder:()=>U}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{o(),s(),r(),l(),d(),p(),y(),h(),x=n(),i(),{expect:S,within:C}=__STORYBOOK_MODULE_TEST__,w=a.meta({title:`Core/Alert`,component:g,args:{variant:`info`,children:`The build ran against the last commit.`}}),T={display:`flex`,flexDirection:`column`,gap:8,maxWidth:480},E=x.jsx(`div`,{style:T,children:[[`info`,`The build ran against the last commit.`],[`ok`,`Every greenhouse has been watered.`,`All watered`],[`warn`,`Two orders use an expired address.`,`Please check`],[`bad`,`The import stopped at a broken commit.`]].map(([e,t,n])=>x.jsx(g,{variant:e,title:n,children:t},e))}),D=w.story({render:()=>E,play:async({canvasElement:e})=>{let t=C(e),n=v(e);await S(n.boxes()).toHaveLength(4),await S(n.alerts()).toHaveLength(2),await S(n.statuses()).toHaveLength(2),await S(t.getByText(`Every greenhouse has been watered.`).parentElement).toHaveClass(`ui-alert--ok`),await S(t.getByText(`The import stopped at a broken commit.`).parentElement).toHaveClass(`ui-alert--bad`)}}),O=w.story({play:async({canvasElement:e})=>{await S(v(e).status()).toHaveClass(`ui-alert--info`),await S(C(e).queryByRole(`alert`)).toBeNull()}}),(k=w.story({args:{variant:`ok`,children:`Every greenhouse has been watered.`},play:async({canvasElement:e})=>{await S(v(e).status()).toHaveClass(`ui-alert--ok`)}})).test(`a hook on an ancestor sets the fill`,{render:e=>x.jsxs(`div`,{style:{...T,"--ui-alert-ok-bg":`var(--ui-bad-soft)`,"--ui-alert-ok-fg":`var(--ui-bad-ink)`},children:[x.jsx(g,{...e}),x.jsx(g,{variant:`bad`,children:`Broken`})]})},async({canvasElement:e})=>{let t=v(e),n=getComputedStyle(t.status()),r=getComputedStyle(t.alert());await S(n.backgroundColor).toBe(r.backgroundColor),await S(n.color).toBe(r.color)}),O.test(`a long body wraps inside a narrow box`,{args:{children:`word `.repeat(200)},render:e=>x.jsxs(`div`,{style:{...T,width:240},children:[x.jsx(g,{...e}),x.jsx(g,{"aria-hidden":!0,children:`word`})]})},async({canvasElement:e})=>{let[t,n]=C(e).getAllByRole(`status`,{hidden:!0});await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await S(t.clientHeight).toBeGreaterThan(n.clientHeight)}),O.test(`an unbroken path wraps inside a narrow box`,{args:{children:`/repos/${`segment/`.repeat(30)}file.ts`},render:e=>x.jsx(`div`,{style:{width:240},children:x.jsx(g,{...e})})},async({canvasElement:e})=>{let t=v(e).status();await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),A=w.story({args:{variant:`warn`,title:`Please check`,children:`Two orders use an expired address.`},play:async({canvasElement:e})=>{let t=v(e).alert(),n=C(t).getByText(`Please check`),r=C(t).getByText(`Two orders use an expired address.`);await S(n).toHaveClass(`ui-alert__title`),await S(n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()}}),j=w.story({tags:[`!dev`],render:()=>x.jsx(c,{children:E}),play:async({canvasElement:e})=>{let[t,n]=C(e).getAllByRole(`group`);await S(t).toHaveAttribute(`data-mode`,`light`),await S(n).toHaveAttribute(`data-mode`,`dark`),await S(t?.querySelectorAll(`.ui-alert`)??[]).toHaveLength(4),await S(n?.querySelectorAll(`.ui-alert`)??[]).toHaveLength(4)}}),M={display:`flex`,flexWrap:`wrap`,minHeight:300,borderRadius:8,overflow:`hidden`,background:`var(--ui-bg)`,color:`var(--ui-text)`},N={flex:`1 1 168px`,display:`flex`,flexDirection:`column`,gap:2,padding:12,background:`var(--ui-surface-2)`,color:`var(--ui-text-2)`,fontSize:12},P={padding:`4px 8px`,borderRadius:2},F={...P,background:`var(--ui-surface)`,color:`var(--ui-text)`,fontWeight:600},I={flex:`999 1 280px`,display:`flex`,flexDirection:`column`,gap:12,minWidth:0,padding:`16px 20px`},L={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:8},R={display:`grid`,gridTemplateColumns:`max-content minmax(0, 1fr)`,gap:`4px 16px`,margin:0,color:`var(--ui-text-2)`},z={display:`flex`,justifyContent:`space-between`,gap:12,padding:`6px 0`,borderBottom:`1px solid var(--ui-line)`},B={fontFamily:`var(--ui-font-mono)`,fontSize:12,color:`var(--ui-text-2)`},V=`packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow/ButterflyTrailOverlayHorizonGlow.stories.tsx`,H=w.story({tags:[`!dev`],render:()=>x.jsxs(`div`,{style:M,children:[x.jsxs(`nav`,{style:N,"aria-label":`Sections`,children:[x.jsx(`span`,{style:P,children:`Orders`}),x.jsx(`span`,{style:F,"aria-current":`page`,children:`Deliveries`}),x.jsx(`span`,{style:P,children:`Plants`}),x.jsx(`span`,{style:P,children:`Opening hours`})]}),x.jsxs(`section`,{style:I,children:[x.jsxs(`div`,{style:L,children:[x.jsx(`h4`,{style:{margin:0,fontSize:16},children:`plant-shop`}),x.jsx(`span`,{style:{color:`var(--ui-text-3)`},children:`Import`}),x.jsx(u,{variant:`warn`,children:`Paused`}),x.jsx(`span`,{style:{flex:1}}),x.jsx(f,{variant:`primary`,children:`Retry import`})]}),x.jsxs(g,{variant:`bad`,title:`Import stopped`,children:[`One file in commit b81d06e ("Add opening hours to the footer") could not be parsed: ${V}. `,x.jsx(m,{href:`#log`,children:`Open the log`})]}),x.jsxs(`dl`,{style:R,children:[x.jsx(`dt`,{style:{color:`var(--ui-text-3)`},children:`Last full import`}),x.jsx(`dd`,{style:{margin:0},children:`Spring bulbs, from the hill road greenhouse · 2 hours ago`}),x.jsx(`dt`,{style:{color:`var(--ui-text-3)`},children:`Photos in the queue`}),x.jsx(`dd`,{style:{margin:0},children:`14`})]}),x.jsxs(`div`,{style:{borderTop:`1px solid var(--ui-line)`},children:[x.jsxs(`div`,{style:z,children:[x.jsx(`span`,{children:`Photos imported`}),x.jsx(`span`,{style:B,children:`1 750`})]}),x.jsxs(`div`,{style:z,children:[x.jsx(`span`,{children:`Photos without a name`}),x.jsx(`span`,{style:B,children:`64`})]})]})]})]}),play:async({canvasElement:e})=>{let t=C(e),n=v(e).alert();await S(n).toHaveClass(`ui-alert--bad`),await S(C(n).getByText(`Import stopped`)).toHaveClass(`ui-alert__title`),await S(C(n).getAllByRole(`link`)).toHaveLength(1),await S(C(n).getByRole(`link`)).toHaveClass(`ui-link--inline`),await S(C(n).queryByRole(`button`)).toBeNull(),await S(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await S(t.getByRole(`button`,{name:`Retry import`})).toHaveClass(`ui-btn--primary`)}}),U=[`Variants`,`Info`,`Ok`,`WithTitle`,`VariantsBothModes`,`InContext`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => variantStack,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const alerts = alertHarness(canvasElement);
        await expect(alerts.boxes()).toHaveLength(4);
        await expect(alerts.alerts()).toHaveLength(2);
        await expect(alerts.statuses()).toHaveLength(2);
        await expect(
            canvas.getByText('Every greenhouse has been watered.')
                .parentElement,
        ).toHaveClass('ui-alert--ok');
        await expect(
            canvas.getByText('The import stopped at a broken commit.')
                .parentElement,
        ).toHaveClass('ui-alert--bad');
    },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(alertHarness(canvasElement).status()).toHaveClass(
            'ui-alert--info',
        );
        await expect(within(canvasElement).queryByRole('alert')).toBeNull();
    },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'ok', children: 'Every greenhouse has been watered.' },
    play: async ({ canvasElement }) => {
        await expect(alertHarness(canvasElement).status()).toHaveClass(
            'ui-alert--ok',
        );
    },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        variant: 'warn',
        title: 'Please check',
        children: 'Two orders use an expired address.',
    },
    play: async ({ canvasElement }) => {
        const alert = alertHarness(canvasElement).alert();
        const title = within(alert).getByText('Please check');
        const body = within(alert).getByText(
            'Two orders use an expired address.',
        );
        await expect(title).toHaveClass('ui-alert__title');
        await expect(
            title.compareDocumentPosition(body) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
    },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{variantStack}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-alert') ?? []).toHaveLength(
            4,
        );
        await expect(dark?.querySelectorAll('.ui-alert') ?? []).toHaveLength(4);
    },
})`,...j.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <nav style={NAV} aria-label="Sections">
                <span style={NAV_ITEM}>Orders</span>
                <span style={NAV_CURRENT} aria-current="page">
                    Deliveries
                </span>
                <span style={NAV_ITEM}>Plants</span>
                <span style={NAV_ITEM}>Opening hours</span>
            </nav>
            <section style={SCREEN_BODY}>
                <div style={HEAD}>
                    <h4 style={{ margin: 0, fontSize: 16 }}>plant-shop</h4>
                    <span style={{ color: 'var(--ui-text-3)' }}>Import</span>
                    <Badge variant="warn">Paused</Badge>
                    <span style={{ flex: 1 }} />
                    <Button variant="primary">Retry import</Button>
                </div>
                <Alert variant="bad" title="Import stopped">
                    {\`One file in commit b81d06e ("Add opening hours to the footer") could not be parsed: \${LONG_PATH}. \`}
                    <Link href="#log">Open the log</Link>
                </Alert>
                <dl style={FACTS}>
                    <dt style={{ color: 'var(--ui-text-3)' }}>
                        Last full import
                    </dt>
                    <dd style={{ margin: 0 }}>
                        Spring bulbs, from the hill road greenhouse · 2 hours
                        ago
                    </dd>
                    <dt style={{ color: 'var(--ui-text-3)' }}>
                        Photos in the queue
                    </dt>
                    <dd style={{ margin: 0 }}>14</dd>
                </dl>
                <div style={{ borderTop: '1px solid var(--ui-line)' }}>
                    <div style={ROW}>
                        <span>Photos imported</span>
                        <span style={NUMBER}>1 750</span>
                    </div>
                    <div style={ROW}>
                        <span>Photos without a name</span>
                        <span style={NUMBER}>64</span>
                    </div>
                </div>
            </section>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const alert = alertHarness(canvasElement).alert();
        await expect(alert).toHaveClass('ui-alert--bad');
        await expect(within(alert).getByText('Import stopped')).toHaveClass(
            'ui-alert__title',
        );
        await expect(within(alert).getAllByRole('link')).toHaveLength(1);
        await expect(within(alert).getByRole('link')).toHaveClass(
            'ui-link--inline',
        );
        await expect(within(alert).queryByRole('button')).toBeNull();
        await expect(alert.scrollWidth).toBeLessThanOrEqual(alert.clientWidth);
        await expect(
            canvas.getByRole('button', { name: 'Retry import' }),
        ).toHaveClass('ui-btn--primary');
    },
})`,...H.input.parameters?.docs?.source}}}})))()}export{A as a,j as i,H as n,W as o,O as r,b as t};