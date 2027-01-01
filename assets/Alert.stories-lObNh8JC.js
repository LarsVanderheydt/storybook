import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{n as s,t as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Badge-kZV5rrnW.js";import{n as p,t as m}from"./Button-DfRQVCBl.js";import{n as h,t as g}from"./Link-BR1OU8bC.js";import{n as _,t as v}from"./linkHarness-CzolhTv3.js";import{n as y,t as b}from"./Alert-DlD5LUnH.js";var x,S;function C(){return(C=e((()=>{o(),i(),{within:x}=__STORYBOOK_MODULE_TEST__,S=e=>({alert:()=>x(e).getByRole(`alert`),alerts:()=>x(e).getAllByRole(`alert`),status:()=>x(e).getByRole(`status`),statuses:()=>x(e).getAllByRole(`status`),boxes:()=>[...e.querySelectorAll(`.ui-alert`)]})})))()}var w=t({InContext:()=>Z,Info:()=>M,Links:()=>R,LinksBothModes:()=>B,Ok:()=>N,Variants:()=>j,VariantsBothModes:()=>F,WithTitle:()=>P,__namedExportsOrder:()=>Q}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),s(),l(),r(),d(),p(),h(),C(),v(),y(),T=n(),i(),{expect:E,within:D}=__STORYBOOK_MODULE_TEST__,O=a.meta({title:`Core/Alert`,component:b,args:{variant:`info`,children:`The build ran against the last commit.`}}),k={display:`flex`,flexDirection:`column`,gap:8,maxWidth:480},A=T.jsx(`div`,{style:k,children:[[`info`,`The build ran against the last commit.`],[`ok`,`Every greenhouse has been watered.`,`All watered`],[`warn`,`Two orders use an expired address.`,`Please check`],[`bad`,`The import stopped at a broken commit.`]].map(([e,t,n])=>T.jsx(b,{variant:e,title:n,children:t},e))}),j=O.story({render:()=>A,play:async({canvasElement:e})=>{let t=D(e),n=S(e);await E(n.boxes()).toHaveLength(4),await E(n.alerts()).toHaveLength(2),await E(n.statuses()).toHaveLength(2),await E(t.getByText(`Every greenhouse has been watered.`).parentElement).toHaveClass(`ui-alert--ok`),await E(t.getByText(`The import stopped at a broken commit.`).parentElement).toHaveClass(`ui-alert--bad`)}}),M=O.story({play:async({canvasElement:e})=>{await E(S(e).status()).toHaveClass(`ui-alert--info`),await E(D(e).queryByRole(`alert`)).toBeNull()}}),(N=O.story({args:{variant:`ok`,children:`Every greenhouse has been watered.`},play:async({canvasElement:e})=>{await E(S(e).status()).toHaveClass(`ui-alert--ok`)}})).test(`a hook on an ancestor sets the fill`,{render:e=>T.jsxs(`div`,{style:{...k,"--ui-alert-ok-bg":`var(--ui-bad-soft)`,"--ui-alert-ok-fg":`var(--ui-bad-ink)`},children:[T.jsx(b,{...e}),T.jsx(b,{variant:`bad`,children:`Broken`})]})},async({canvasElement:e})=>{let t=S(e),n=getComputedStyle(t.status()),r=getComputedStyle(t.alert());await E(n.backgroundColor).toBe(r.backgroundColor),await E(n.color).toBe(r.color)}),M.test(`a long body wraps inside a narrow box`,{args:{children:`word `.repeat(200)},render:e=>T.jsxs(`div`,{style:{...k,width:240},children:[T.jsx(b,{...e}),T.jsx(b,{"aria-hidden":!0,children:`word`})]})},async({canvasElement:e})=>{let[t,n]=D(e).getAllByRole(`status`,{hidden:!0});await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await E(t.clientHeight).toBeGreaterThan(n.clientHeight)}),M.test(`an unbroken path wraps inside a narrow box`,{args:{children:`/repos/${`segment/`.repeat(30)}file.ts`},render:e=>T.jsx(`div`,{style:{width:240},children:T.jsx(b,{...e})})},async({canvasElement:e})=>{let t=S(e).status();await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),P=O.story({args:{variant:`warn`,title:`Please check`,children:`Two orders use an expired address.`},play:async({canvasElement:e})=>{let t=S(e).alert(),n=D(t).getByText(`Please check`),r=D(t).getByText(`Two orders use an expired address.`);await E(n).toHaveClass(`ui-alert__title`),await E(n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()}}),F=O.story({tags:[`!dev`],render:()=>T.jsx(u,{children:A}),play:async({canvasElement:e})=>{let[t,n]=D(e).getAllByRole(`group`);await E(t).toHaveAttribute(`data-mode`,`light`),await E(n).toHaveAttribute(`data-mode`,`dark`),await E(t?.querySelectorAll(`.ui-alert`)??[]).toHaveLength(4),await E(n?.querySelectorAll(`.ui-alert`)??[]).toHaveLength(4)}}),I=T.jsx(`div`,{style:k,children:[[`info`,`Import running`,`14 photos are still in the queue.`,`Open the queue`],[`ok`,`Import finished`,`1 750 photos were added.`,`Open the photos`],[`warn`,`Import paused`,`64 photos have no name.`,`Open the list`],[`bad`,`Import stopped`,`One file could not be read.`,`Open the log`]].map(([e,t,n,r])=>T.jsxs(b,{variant:e,title:t,children:[n,` `,T.jsx(g,{href:`#import`,children:r})]},e))}),L=e=>S(e).boxes().map(e=>[getComputedStyle(_(e).link()).color,getComputedStyle(e).color]),(R=O.story({render:()=>I,play:async({canvasElement:e})=>{let t=_(e).links().map(e=>_(e).label());await E(t).toHaveLength(4),await E(t.map(e=>getComputedStyle(e).textDecorationLine)).toEqual(Array.from({length:4},()=>`underline`))}})).test(`each link has the ink of its Alert's text`,async({canvasElement:e})=>{let t=L(e);await E(t).toHaveLength(4),await E(t.map(([e])=>e)).toEqual(t.map(([,e])=>e)),await E(new Set(t.map(([e])=>e)).size).toBe(4)}),z=e=>e,R.test(`a link hook on an ancestor wins over the tone`,{render:()=>T.jsxs(`div`,{style:z({"--ui-alert-link-fg":`var(--ui-text)`}),children:[I,T.jsx(`span`,{style:{color:`var(--ui-text)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(D(e).getByText(`Reference`)).color;await E(L(e).map(([e])=>e)).toEqual(Array.from({length:4},()=>t))}),R.test(`Link's own hook still reaches the links in an Alert`,{render:()=>T.jsxs(`div`,{style:z({"--ui-link-fg":`var(--ui-text)`}),children:[I,T.jsx(`span`,{style:{color:`var(--ui-text)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(D(e).getByText(`Reference`)).color;await E(L(e).map(([e])=>e)).toEqual(Array.from({length:4},()=>t))}),B=O.story({tags:[`!dev`],render:()=>T.jsx(u,{children:I}),play:async({canvasElement:e})=>{let t=_(e).links().map(c);await E(t).toHaveLength(8),await E(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}}),V={display:`flex`,flexWrap:`wrap`,minHeight:300,borderRadius:8,overflow:`hidden`,background:`var(--ui-bg)`,color:`var(--ui-text)`},H={flex:`1 1 168px`,display:`flex`,flexDirection:`column`,gap:2,padding:12,background:`var(--ui-surface-2)`,color:`var(--ui-text-2)`,fontSize:12},U={padding:`4px 8px`,borderRadius:2},W={...U,background:`var(--ui-surface)`,color:`var(--ui-text)`,fontWeight:600},G={flex:`999 1 280px`,display:`flex`,flexDirection:`column`,gap:12,minWidth:0,padding:`16px 20px`},K={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:8},q={display:`grid`,gridTemplateColumns:`max-content minmax(0, 1fr)`,gap:`4px 16px`,margin:0,color:`var(--ui-text-2)`},J={display:`flex`,justifyContent:`space-between`,gap:12,padding:`6px 0`,borderBottom:`1px solid var(--ui-line)`},Y={fontFamily:`var(--ui-font-mono)`,fontSize:12,color:`var(--ui-text-2)`},X=`packages/garden/src/scenes/springMeadow/ButterflyTrailOverlay/ButterflyTrailOverlayHorizonGlow/ButterflyTrailOverlayHorizonGlow.stories.tsx`,Z=O.story({tags:[`!dev`],render:()=>T.jsxs(`div`,{style:V,children:[T.jsxs(`nav`,{style:H,"aria-label":`Sections`,children:[T.jsx(`span`,{style:U,children:`Orders`}),T.jsx(`span`,{style:W,"aria-current":`page`,children:`Deliveries`}),T.jsx(`span`,{style:U,children:`Plants`}),T.jsx(`span`,{style:U,children:`Opening hours`})]}),T.jsxs(`section`,{style:G,children:[T.jsxs(`div`,{style:K,children:[T.jsx(`h4`,{style:{margin:0,fontSize:16},children:`plant-shop`}),T.jsx(`span`,{style:{color:`var(--ui-text-3)`},children:`Import`}),T.jsx(f,{variant:`warn`,children:`Paused`}),T.jsx(`span`,{style:{flex:1}}),T.jsx(m,{variant:`primary`,children:`Retry import`})]}),T.jsxs(b,{variant:`bad`,title:`Import stopped`,children:[`One file in commit b81d06e ("Add opening hours to the footer") could not be parsed: ${X}. `,T.jsx(g,{href:`#log`,children:`Open the log`})]}),T.jsxs(`dl`,{style:q,children:[T.jsx(`dt`,{style:{color:`var(--ui-text-3)`},children:`Last full import`}),T.jsx(`dd`,{style:{margin:0},children:`Spring bulbs, from the hill road greenhouse · 2 hours ago`}),T.jsx(`dt`,{style:{color:`var(--ui-text-3)`},children:`Photos in the queue`}),T.jsx(`dd`,{style:{margin:0},children:`14`})]}),T.jsxs(`div`,{style:{borderTop:`1px solid var(--ui-line)`},children:[T.jsxs(`div`,{style:J,children:[T.jsx(`span`,{children:`Photos imported`}),T.jsx(`span`,{style:Y,children:`1 750`})]}),T.jsxs(`div`,{style:J,children:[T.jsx(`span`,{children:`Photos without a name`}),T.jsx(`span`,{style:Y,children:`64`})]})]})]})]}),play:async({canvasElement:e})=>{let t=D(e),n=S(e).alert();await E(n).toHaveClass(`ui-alert--bad`),await E(D(n).getByText(`Import stopped`)).toHaveClass(`ui-alert__title`),await E(D(n).getAllByRole(`link`)).toHaveLength(1),await E(D(n).getByRole(`link`)).toHaveClass(`ui-link--inline`),await E(D(n).queryByRole(`button`)).toBeNull(),await E(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth),await E(t.getByRole(`button`,{name:`Retry import`})).toHaveClass(`ui-btn--primary`)}}),Q=[`Variants`,`Info`,`Ok`,`WithTitle`,`VariantsBothModes`,`Links`,`LinksBothModes`,`InContext`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(alertHarness(canvasElement).status()).toHaveClass(
            'ui-alert--info',
        );
        await expect(within(canvasElement).queryByRole('alert')).toBeNull();
    },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'ok', children: 'Every greenhouse has been watered.' },
    play: async ({ canvasElement }) => {
        await expect(alertHarness(canvasElement).status()).toHaveClass(
            'ui-alert--ok',
        );
    },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...F.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => linkStack,
    play: async ({ canvasElement }) => {
        const labels = linkHarness(canvasElement)
            .links()
            .map((link) => linkHarness(link).label() as HTMLElement);
        await expect(labels).toHaveLength(4);
        await expect(
            labels.map((label) => getComputedStyle(label).textDecorationLine),
        ).toEqual(Array.from({ length: 4 }, () => 'underline'));
    },
})`,...R.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{linkStack}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const ratios = linkHarness(canvasElement).links().map(contrastRatio);
        await expect(ratios).toHaveLength(8);
        await expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5);
    },
})`,...B.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Z.input.parameters?.docs?.source}}}})))()}export{F as a,B as i,Z as n,P as o,M as r,$ as s,w as t};