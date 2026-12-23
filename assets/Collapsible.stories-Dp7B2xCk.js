import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-ZhRs7Ns5.js";import{n as c,t as l}from"./ModeSplit-MEwo-4ux.js";import{n as u,t as d}from"./contrastRatio-BVbdXLEg.js";import{n as f,t as p}from"./Card-CCCtTeO6.js";var m,h,g;function _(){return(_=e((()=>{s(),a(),{within:m}=__STORYBOOK_MODULE_TEST__,h=(e,t)=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n},g=e=>({root:()=>h(e,`.ui-collapsible`),summary:()=>h(e,`.ui-collapsible__summary`),marker:()=>h(e,`.ui-collapsible__marker`),body:()=>e.querySelector(`.ui-collapsible__body`),text:t=>m(e).getByText(t)})})))()}var v,y,b;function x(){return(x=e((()=>{v=r(),y=n(),b=({summary:e,meta:t,defaultOpen:n=!1,lazy:r=!1,children:i})=>{let[a,o]=v.useState(n);return y.jsxs(`details`,{className:`ui-collapsible`,open:a,onToggle:e=>{o(e.currentTarget.open)},children:[y.jsxs(`summary`,{className:`ui-collapsible__summary`,children:[y.jsx(`span`,{className:`ui-collapsible__marker`,"aria-hidden":`true`}),y.jsx(`span`,{className:`ui-collapsible__label`,children:e}),t===void 0?null:y.jsx(`span`,{className:`ui-collapsible__meta`,children:t})]}),r&&!a?null:y.jsx(`div`,{className:`ui-collapsible__body`,children:i})]})}})))()}var S=t({AllParts:()=>G,BothModes:()=>q,Default:()=>R,InContext:()=>X,Lazy:()=>V,LongContent:()=>U,LongMeta:()=>W,Open:()=>z,Stack:()=>H,WithMeta:()=>B,__namedExportsOrder:()=>Z}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{s(),u(),c(),i(),f(),_(),x(),C=n(),a(),{expect:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O=`Why the fern on bench 4 (north-greenhouse-under-the-second-roof-window) was repotted twice`,k=`1 yellow leaf low on the stem, first seen 2026-03-02 on the north bench`,A=`north-greenhouse-bench-4-beside-the-ferns-under-the-roof-window`,j=`Water the fern when the soil feels dry. Stand the pot in a bowl for ten minutes, then let it drip dry.`,M=`Keep it out of the midday sun. When the tips turn brown, move it to a room with more damp in the air.`,N=o.meta({title:`Core/Collapsible`,component:b,args:{summary:`Soil mix`,children:`Peat 6 · Sand 5 · Bark 3`}}),P={width:390},F={"--ui-collapsible-rule":`var(--ui-line)`},I={display:`grid`,placeItems:`center`,height:120,background:`var(--ui-surface-2)`,color:`var(--ui-text-2)`},L=e=>getComputedStyle(g(e).marker(),`::before`).transform,(R=N.story({play:async({canvasElement:e})=>{let t=g(e),n=t.summary();await w(n.tagName).toBe(`SUMMARY`),await w(n.parentElement).toBe(t.root()),await w(t.root().open).toBe(!1)}})).test(`a click on the summary opens and closes it`,async({canvasElement:e})=>{let t=g(e);await T.click(t.summary()),await w(t.root().open).toBe(!0),await T.click(t.summary()),await w(t.root().open).toBe(!1)}),R.test(`Tab reaches the summary with no tabindex`,async({canvasElement:e})=>{await T.tab(),await w(g(e).summary()).toHaveFocus()}),R.test(`the summary is native: no tabindex, no role, no aria-expanded`,async({canvasElement:e})=>{let t=g(e).summary();await w([`tabindex`,`role`,`aria-expanded`].filter(e=>t.hasAttribute(e))).toEqual([]),await w(g(e).marker()).toHaveAttribute(`aria-hidden`,`true`)}),R.test(`the closed body is mounted but not visible`,async({canvasElement:e})=>{let t=g(e).text(`Peat 6 · Sand 5 · Bark 3`);await w(t).toHaveClass(`ui-collapsible__body`),await w(t).not.toBeVisible()}),R.test(`the chevron turns when the fold opens`,async({canvasElement:e})=>{let t=L(e);await T.click(g(e).summary()),await E(()=>w(L(e)).not.toBe(t))}),R.test(`the root has no edge: a transparent top rule, no outline and no shadow`,async({canvasElement:e})=>{let t=getComputedStyle(g(e).root());await w([t.borderTopColor,t.borderLeftStyle,t.outlineStyle,t.boxShadow,t.backgroundColor]).toEqual([`rgba(0, 0, 0, 0)`,`none`,`none`,`none`,`rgba(0, 0, 0, 0)`])}),R.test(`a hook on an ancestor sets the marker ink`,{render:e=>C.jsxs(`div`,{style:{"--ui-collapsible-marker":`var(--ui-accent-ink)`},children:[C.jsx(b,{...e}),C.jsx(`span`,{style:{color:`var(--ui-accent-ink)`},children:`Reference`})]})},async({canvasElement:e})=>{await w(getComputedStyle(g(e).marker()).color).toBe(getComputedStyle(g(e).text(`Reference`)).color)}),(z=N.story({args:{summary:`Care notes`,defaultOpen:!0,children:C.jsxs(C.Fragment,{children:[C.jsx(`p`,{style:{margin:0},children:j}),C.jsx(`p`,{style:{margin:`8px 0 0`},children:M})]})},play:async({canvasElement:e})=>{let t=g(e);await w(t.root().open).toBe(!0),await w(t.text(j)).toBeVisible()}})).test(`a click on the summary closes it and hides the body`,async({canvasElement:e})=>{let t=g(e);await T.click(t.summary()),await w(t.root().open).toBe(!1),await w(t.text(j)).not.toBeVisible()}),(B=N.story({args:{meta:`14 parts`},play:async({canvasElement:e})=>{await w(g(e).text(`14 parts`)).toHaveClass(`ui-collapsible__meta`),await w(g(e).summary().textContent).toBe(`Soil mix14 parts`)}})).test(`the meta sits right after the label, not at the far end`,async({canvasElement:e})=>{let t=g(e),n=t.text(`Soil mix`).getBoundingClientRect(),r=t.text(`14 parts`).getBoundingClientRect();await w(r.left-n.right).toBe(6)}),(V=N.story({args:{summary:`Water by day`,lazy:!0,children:C.jsx(`div`,{style:I,children:`Chart`})},play:async({canvasElement:e})=>{await w(D(e).queryByText(`Chart`)).toBeNull(),await w(g(e).body()).toBeNull()}})).test(`opening mounts the body and closing unmounts it`,async({canvasElement:e})=>{let t=D(e),n=g(e);await T.click(n.summary()),await w(await t.findByText(`Chart`)).toBeVisible(),await T.click(n.summary()),await E(()=>w(t.queryByText(`Chart`)).toBeNull())}),(H=N.story({render:()=>C.jsxs(`div`,{style:F,children:[C.jsx(b,{summary:`Soil mix`,meta:`14 parts`,children:`Peat 6 · Sand 5 · Bark 3`}),C.jsx(b,{summary:`Care notes`,children:j}),C.jsx(b,{summary:`Spring diary`,children:`Repotted twice; the second pot was large enough.`})]}),play:async({canvasElement:e})=>{await w(e.querySelectorAll(`.ui-collapsible`)).toHaveLength(3)}})).test(`the rule hook draws a neutral line hairline between folds`,{render:()=>C.jsxs(`div`,{style:F,children:[C.jsx(b,{summary:`Soil mix`,children:`a`}),C.jsx(b,{summary:`Care notes`,children:`b`}),C.jsx(b,{summary:`Spring diary`,children:`c`}),C.jsx(`span`,{style:{color:`var(--ui-line)`},children:`Reference`})]})},async({canvasElement:e})=>{let t=getComputedStyle(g(e).text(`Reference`)).color,n=[...e.querySelectorAll(`.ui-collapsible`)].map(e=>getComputedStyle(e)).map(({borderTopColor:e,borderTopWidth:t})=>[e,t]);await w(n).toEqual([[t,`1px`],[t,`1px`],[t,`1px`]])}),(U=N.story({args:{summary:O,meta:`3 entries`},render:e=>C.jsx(`div`,{style:P,children:C.jsx(b,{...e})}),play:async({canvasElement:e})=>{let t=g(e).summary();await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await w(getComputedStyle(g(e).text(O)).textOverflow).not.toBe(`ellipsis`)}})).test(`the summary wraps with the marker on its first line and the meta beside the marker column`,async({canvasElement:e})=>{let t=g(e),n=t.text(O).getBoundingClientRect(),r=t.marker().getBoundingClientRect(),i=t.text(`3 entries`).getBoundingClientRect();await w(n.height).toBeGreaterThan(r.height),await w(r.top).toBeLessThan(n.top+r.height),await w(i.left).toBeGreaterThan(r.right)}),(W=N.story({args:{summary:`Leaf health`,meta:k},render:e=>C.jsx(`div`,{style:P,children:C.jsx(p,{children:C.jsx(b,{...e})})}),play:async({canvasElement:e})=>{let t=g(e).summary();await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`the meta drops under the label and wraps, starting at the label`,async({canvasElement:e})=>{let t=g(e),n=t.text(`Leaf health`).getBoundingClientRect(),r=t.text(k).getBoundingClientRect();await w(r.top).toBeGreaterThanOrEqual(n.bottom),await w(r.left).toBe(n.left),await w(r.height).toBeGreaterThan(n.height)}),W.test(`a meta with no break opportunity still wraps`,{args:{meta:A}},async({canvasElement:e})=>{let t=g(e);await w(t.text(A).getBoundingClientRect().height).toBeGreaterThan(t.text(`Leaf health`).getBoundingClientRect().height)}),G=N.story({tags:[`!dev`],render:()=>C.jsx(b,{summary:`Soil mix`,meta:`14 parts`,defaultOpen:!0,children:`Peat 6 · Sand 5 · Bark 3`}),play:async({canvasElement:e})=>{let t=[`.ui-collapsible`,`.ui-collapsible__summary`,`.ui-collapsible__marker`,`.ui-collapsible__label`,`.ui-collapsible__meta`,`.ui-collapsible__body`].map(t=>e.querySelector(t));await w(t.filter(e=>e===null)).toEqual([]),await w(new Set(t).size).toBe(t.length)}}),K=C.jsxs(p,{children:[C.jsx(b,{summary:`Care notes`,defaultOpen:!0,children:j}),C.jsx(b,{summary:`Soil mix`,meta:`14 parts`,children:`Peat 6 · Sand 5 · Bark 3`})]}),(q=N.story({tags:[`!dev`],render:()=>C.jsx(l,{children:K}),play:async({canvasElement:e})=>{let[t,n]=D(e).getAllByRole(`group`).filter(e=>e.hasAttribute(`data-mode`));await w(t).toHaveAttribute(`data-mode`,`light`),await w(n).toHaveAttribute(`data-mode`,`dark`),await w(t?.querySelectorAll(`.ui-collapsible`)??[]).toHaveLength(2),await w(n?.querySelectorAll(`.ui-collapsible`)??[]).toHaveLength(2)}})).test(`the label, meta and open body meet AA on the card in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-collapsible__label, .ui-collapsible__meta, [open] > .ui-collapsible__body`)].map(d);await w(t).toHaveLength(8),await w(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),J={display:`flex`,flexDirection:`column`,gap:16,maxWidth:760,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},Y={display:`flex`,flexDirection:`column`,gap:`var(--ui-gap)`},X=N.story({tags:[`!dev`],render:()=>C.jsx(`div`,{style:J,children:C.jsx(p,{title:`Plant 27 · Boston fern, north bench`,children:C.jsxs(`div`,{style:Y,children:[C.jsx(b,{summary:`Soil mix`,meta:`14 parts`,children:`Peat 6 · Sand 3 · Bark 2 · Clay 2 · Grit 1`}),C.jsxs(b,{summary:`Care notes`,defaultOpen:!0,children:[C.jsx(`p`,{style:{margin:0},children:j}),C.jsx(`p`,{style:{margin:`8px 0 0`},children:M})]}),C.jsx(b,{summary:`Spring diary`,meta:`3 entries`,children:`Repotted twice; the second pot was large enough.`})]})})}),play:async({canvasElement:e})=>{await w(e.querySelectorAll(`.ui-collapsible__summary`)).toHaveLength(3),await w(g(e).text(j)).toBeVisible();let t=e.querySelector(`.ui-card`);await w(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),Z=[`Default`,`Open`,`WithMeta`,`Lazy`,`Stack`,`LongContent`,`LongMeta`,`AllParts`,`BothModes`,`InContext`],R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const fold = collapsibleHarness(canvasElement);
        const summary = fold.summary();
        await expect(summary.tagName).toBe('SUMMARY');
        await expect(summary.parentElement).toBe(fold.root());
        await expect(fold.root().open).toBe(false);
    },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        summary: 'Care notes',
        defaultOpen: true,
        children: (
            <>
                <p style={{ margin: 0 }}>{CARE_1}</p>
                <p style={{ margin: '8px 0 0' }}>{CARE_2}</p>
            </>
        ),
    },
    play: async ({ canvasElement }) => {
        const fold = collapsibleHarness(canvasElement);
        await expect(fold.root().open).toBe(true);
        await expect(fold.text(CARE_1)).toBeVisible();
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { meta: '14 parts' },
    play: async ({ canvasElement }) => {
        await expect(
            collapsibleHarness(canvasElement).text('14 parts'),
        ).toHaveClass('ui-collapsible__meta');
        await expect(
            collapsibleHarness(canvasElement).summary().textContent,
        ).toBe('Soil mix14 parts');
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        summary: 'Water by day',
        lazy: true,
        children: <div style={CHART}>Chart</div>,
    },
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).queryByText('Chart')).toBeNull();
        await expect(collapsibleHarness(canvasElement).body()).toBeNull();
    },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={STACK}>
            <Collapsible summary="Soil mix" meta="14 parts">
                Peat 6 · Sand 5 · Bark 3
            </Collapsible>
            <Collapsible summary="Care notes">{CARE_1}</Collapsible>
            <Collapsible summary="Spring diary">
                Repotted twice; the second pot was large enough.
            </Collapsible>
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            canvasElement.querySelectorAll('.ui-collapsible'),
        ).toHaveLength(3);
    },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { summary: LONG_SUMMARY, meta: '3 entries' },
    render: (properties) => (
        <div style={NARROW}>
            <Collapsible {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const summary = collapsibleHarness(canvasElement).summary();
        await expect(summary.scrollWidth).toBeLessThanOrEqual(
            summary.clientWidth,
        );
        await expect(
            getComputedStyle(
                collapsibleHarness(canvasElement).text(LONG_SUMMARY),
            ).textOverflow,
        ).not.toBe('ellipsis');
    },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { summary: 'Leaf health', meta: LONG_META },
    render: (properties) => (
        <div style={NARROW}>
            <Card>
                <Collapsible {...properties} />
            </Card>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const summary = collapsibleHarness(canvasElement).summary();
        await expect(summary.scrollWidth).toBeLessThanOrEqual(
            summary.clientWidth,
        );
    },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <Collapsible summary="Soil mix" meta="14 parts" defaultOpen>
            Peat 6 · Sand 5 · Bark 3
        </Collapsible>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-collapsible',
            '.ui-collapsible__summary',
            '.ui-collapsible__marker',
            '.ui-collapsible__label',
            '.ui-collapsible__meta',
            '.ui-collapsible__body',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...G.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{pair}</ModeSplit>,
    play: async ({ canvasElement }) => {
        // A details is a group too, so only the split's own halves are kept.
        const [light, dark] = within(canvasElement)
            .getAllByRole('group')
            .filter((group) => group.hasAttribute('data-mode'));
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(
            light?.querySelectorAll('.ui-collapsible') ?? [],
        ).toHaveLength(2);
        await expect(
            dark?.querySelectorAll('.ui-collapsible') ?? [],
        ).toHaveLength(2);
    },
})`,...q.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <Card title="Plant 27 · Boston fern, north bench">
                <div style={FOLDS}>
                    <Collapsible summary="Soil mix" meta="14 parts">
                        Peat 6 · Sand 3 · Bark 2 · Clay 2 · Grit 1
                    </Collapsible>
                    <Collapsible summary="Care notes" defaultOpen>
                        <p style={{ margin: 0 }}>{CARE_1}</p>
                        <p style={{ margin: '8px 0 0' }}>{CARE_2}</p>
                    </Collapsible>
                    <Collapsible summary="Spring diary" meta="3 entries">
                        Repotted twice; the second pot was large enough.
                    </Collapsible>
                </div>
            </Card>
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            canvasElement.querySelectorAll('.ui-collapsible__summary'),
        ).toHaveLength(3);
        await expect(
            collapsibleHarness(canvasElement).text(CARE_1),
        ).toBeVisible();
        const card = canvasElement.querySelector('.ui-card') as Element;
        await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
    },
})`,...X.input.parameters?.docs?.source}}}})))()}export{X as a,R as i,q as n,Q as o,S as r,G as t};