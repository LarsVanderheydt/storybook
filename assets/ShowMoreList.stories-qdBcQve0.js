import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{i as c,n as l,t as u}from"./contrastRatio-BVbdXLEg.js";import{n as d,t as f}from"./ModeSplit-G9fI_m38.js";import{n as p,t as m}from"./Button-DfRQVCBl.js";import{n as h,t as ee}from"./Link-BR1OU8bC.js";import{n as g,t as te}from"./Card-BrU5sr3b.js";import{n as _,t as ne}from"./KeyValue-B2sJQDCx.js";import{i as re,n as v}from"./formatNumber-BWyhqZbS.js";var y,b;function x(){return(x=e((()=>{s(),a(),{within:y}=__STORYBOOK_MODULE_TEST__,b=e=>({list:t=>y(e).getByRole(`list`,t===void 0?{}:{name:t}),items:()=>[...e.querySelectorAll(`.ui-show-more-list__item`)],button:()=>e.querySelector(`.ui-show-more-list__more button`)})})))()}var S,C,w,T;function E(){return(E=e((()=>{S=r(),re(),p(),C=n(),w=e=>`Show ${v(e)} more`,T=({items:e,itemKey:t,renderItem:n,cap:r,label:i,moreLabel:a=w,lessLabel:o=`Show fewer`})=>{let s=S.useId(),c=S.useRef(null),l=S.useRef(null),[u,d]=S.useState();S.useEffect(()=>{u!==void 0&&(u?c.current?.focus():l.current?.scrollIntoView({block:`nearest`}))},[u]);let f=Math.max(1,Math.floor(r)),p=e.length-f,h=u?e:e.slice(0,f);return C.jsxs(`div`,{className:`ui-show-more-list`,children:[C.jsx(`ul`,{id:s,className:`ui-show-more-list__list`,role:`list`,"aria-label":i,children:h.map((e,r)=>C.jsx(`li`,{className:`ui-show-more-list__item`,...r===f&&{ref:c,tabIndex:-1},children:n(e)},t(e)))}),p>0?C.jsx(`div`,{ref:l,className:`ui-show-more-list__more`,children:C.jsx(m,{variant:`ghost`,"aria-expanded":u===!0,"aria-controls":s,onClick:()=>d(u!==!0),children:u?o:a(p)})}):null]})}})))()}var ie=t({AllParts:()=>G,AtCap:()=>z,BothModes:()=>q,Columns:()=>V,Default:()=>L,Expanded:()=>R,InContext:()=>Z,Labelled:()=>B,LongContent:()=>W,__namedExportsOrder:()=>Q}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),l(),d(),i(),x(),g(),_(),h(),E(),D=n(),a(),{expect:O,userEvent:k,within:A}=__STORYBOOK_MODULE_TEST__,j=[`aloe`,`basil`,`begonia`,`fern`,`fuchsia`,`heather`,`ivy`,`jasmine`,`lavender`,`mint`,`moss`,`orchid`,`rosemary`,`sage`,`thyme`].flatMap(e=>[`small`,`medium`,`large`].map(t=>`pot_label_${e}_${t}`)),M=[`greenhouse_shelf_label_watering_schedule_for_seedlings_and_cuttings_on_the_north_bench`,`garden.beds.north.lavender_and_rosemary.label.shown_after_the_first_frost_of_the_year`,`pot_label_fern`],N=T,P=o.meta({title:`Core/ShowMoreList`,component:N,args:{items:j,itemKey:e=>e,renderItem:e=>e,cap:12,label:`Keys of the pot labels`}}),F={boxSizing:`border-box`,width:390},I=async e=>{let t=b(e).button();return await k.click(t),t},(L=P.story({play:async({canvasElement:e})=>{let t=b(e);await O(t.list(`Keys of the pot labels`)).toBeVisible(),await O(t.items()).toHaveLength(12),await O(t.button()).toHaveAccessibleName(`Show 33 more`),await O(t.button()).toHaveAttribute(`aria-expanded`,`false`),await O(t.button()).toHaveAttribute(`aria-controls`,t.list().id),await O(t.list().id).not.toBe(``),await O(e).not.toContainElement(document.activeElement)}})).test(`opening with the keyboard shows every item and focuses the first new one, and Tab goes on to the button`,async({canvasElement:e})=>{let t=b(e);await k.tab(),await O(t.button()).toHaveFocus(),await k.keyboard(`{Enter}`),await O(t.items()).toHaveLength(45),await O(t.items()[12]).toHaveFocus(),await O(t.items()[12]).toHaveTextContent(j[12]??``),await O(t.button()).toHaveAttribute(`aria-expanded`,`true`),await O(t.button()).toHaveAccessibleName(`Show fewer`),await k.tab(),await O(t.button()).toHaveFocus()}),L.test(`closing with Space hides them again and keeps focus on the button`,async({canvasElement:e})=>{let t=b(e),n=await I(e);n.focus(),await k.keyboard(` `),await O(t.items()).toHaveLength(12),await O(n).toHaveFocus(),await O(n).toHaveAttribute(`aria-expanded`,`false`),await O(n).toHaveAccessibleName(`Show 33 more`)}),L.test(`opening it a second time focuses the first new item again`,async({canvasElement:e})=>{let t=b(e);await I(e),await I(e),await O(t.items()).toHaveLength(12),await I(e),await O(t.items()[12]).toHaveFocus()}),L.test(`a link in the first new item is the next Tab stop`,{args:{renderItem:e=>D.jsx(ee,{href:`#${e}`,children:e})}},async({canvasElement:e})=>{await I(e),await k.tab(),await O(A(b(e).items()[12]).getByRole(`link`)).toHaveFocus()}),L.test(`every item is at least 24px high, and the text and the button label start at the same edge as the host`,async({canvasElement:e})=>{let t=b(e),n=t.items().map(e=>e.getBoundingClientRect().height);await O(Math.min(...n)).toBeGreaterThanOrEqual(24);let r=(e.querySelector(`.ui-show-more-list`)?.parentElement).getBoundingClientRect(),i=document.createRange();i.selectNodeContents(t.items()[0]);let a=t.button().querySelector(`.ui-btn__label`),o=getComputedStyle(e.querySelector(`.ui-show-more-list`)?.parentElement),s=r.left+Number.parseFloat(o.paddingLeft);await O(Math.abs(i.getBoundingClientRect().left-s)).toBeLessThanOrEqual(1),await O(Math.abs(a.getBoundingClientRect().left-s)).toBeLessThanOrEqual(1)}),R=P.story({play:async({canvasElement:e})=>{await I(e);let t=b(e);await O(t.items()).toHaveLength(j.length),await O(t.items()[12]).toHaveFocus()}}),z=P.story({args:{items:j.slice(0,12)},play:async({canvasElement:e})=>{let t=b(e);await O(t.items()).toHaveLength(12),await O(t.button()).toBeNull()}}),(B=P.story({args:{items:Array.from({length:45},(e,t)=>`pot_label_${t+1}`),moreLabel:e=>`Show ${e} more ${e===1?`key`:`keys`}`,lessLabel:`Show fewer keys`},play:async({canvasElement:e})=>{await O(b(e).button()).toHaveAccessibleName(/^Show \d+ more keys?$/)}})).test(`the button names many hidden items in the plural`,async({canvasElement:e})=>{await O(b(e).button()).toHaveAccessibleName(`Show 33 more keys`)}),B.test(`the button names one hidden item in the singular`,{args:{items:j.slice(0,13)}},async({canvasElement:e})=>{await O(b(e).button()).toHaveAccessibleName(`Show 1 more key`)}),B.test(`open, the button has the caller’s text too`,async({canvasElement:e})=>{await O(await I(e)).toHaveAccessibleName(`Show fewer keys`)}),V=P.story({render:e=>D.jsx(`div`,{style:{maxWidth:1100,"--ui-show-more-list-columns":`400px auto`},children:D.jsx(N,{...e})}),play:async({canvasElement:e})=>{await O(getComputedStyle(b(e).list()).columnWidth).toBe(`400px`)}}),H=e=>[...new Set(b(e).items().map(e=>Math.round(e.getBoundingClientRect().left)))],U=(e,t)=>D.jsx(`div`,{style:{width:e,"--ui-show-more-list-columns":`400px auto`,"--ui-show-more-list-column-gap":t},children:D.jsx(N,{items:j,itemKey:e=>e,renderItem:e=>e,cap:12,label:`Keys of the pot labels`})}),V.test(`a wide host gets two columns, with the gap of the hook between them`,{render:()=>U(888,`20px`)},async({canvasElement:e})=>{let[t,n]=H(e);await O(H(e)).toHaveLength(2),await O((n??0)-(t??0)).toBe(460)}),V.test(`at 390 the same list is one column`,{render:()=>U(390)},async({canvasElement:e})=>{await O(H(e)).toHaveLength(1)}),W=P.story({args:{items:M,cap:2,moreLabel:e=>`Show ${e} more key of the labels printed for the greenhouse and the garden`},render:e=>D.jsx(`div`,{"data-testid":`frame`,style:{...F,padding:`0 16px`},children:D.jsx(N,{...e})}),play:async({canvasElement:e})=>{let t=A(e).getByTestId(`frame`),n=b(e);await O(t.scrollWidth).toBeLessThanOrEqual(390),await O(n.items()[0]?.getBoundingClientRect().height).toBeGreaterThan(30);let r=n.button().getBoundingClientRect();await O(r.right).toBeLessThanOrEqual(t.getBoundingClientRect().right),await O(r.height).toBeLessThan(40)}}),G=P.story({tags:[`!dev`],args:{cap:3},play:async({canvasElement:e})=>{let t=[`.ui-show-more-list`,`.ui-show-more-list__list`,`.ui-show-more-list__item`,`.ui-show-more-list__more`].map(t=>e.querySelector(t));await O(t.filter(e=>e===null)).toEqual([]),await O(new Set(t).size).toBe(t.length)}}),K=[`--ui-bg`,`--ui-surface`],(q=P.story({tags:[`!dev`],render:e=>D.jsx(f,{children:D.jsx(`div`,{style:{display:`grid`,gap:8},children:K.map(t=>D.jsx(`div`,{style:{padding:12,background:`var(${t})`},children:D.jsx(N,{...e,label:t,cap:3})},t))})}),play:async({canvasElement:e})=>{let[t,n]=A(e).getAllByRole(`group`);await O(t).toHaveAttribute(`data-mode`,`light`),await O(n).toHaveAttribute(`data-mode`,`dark`),await O(A(e).getAllByRole(`list`)).toHaveLength(4)}})).test(`items and the button meet AA on both grounds in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-show-more-list__item, .ui-btn__label`)].map(u);await O(t).toHaveLength(16),await O(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),q.test(`the focus ring of the first new item meets 3:1 on both grounds in both modes`,async({canvasElement:e})=>{let t=await A(e).getAllByRole(`button`).reduce(async(e,t)=>{let n=await e;await k.click(t);let r=document.activeElement;await O(r).toHaveClass(`ui-show-more-list__item`);let i=getComputedStyle(r);await O([i.outlineStyle,i.outlineWidth]).toEqual([`solid`,`2px`]);let a=r.closest(`[style*="background"]`);return[...n,c(i.outlineColor,getComputedStyle(a).backgroundColor)]},Promise.resolve([]));await O(t).toHaveLength(4),await O(Math.min(...t)).toBeGreaterThanOrEqual(3)}),J={maxWidth:1100,padding:`16px 20px`,background:`var(--ui-bg)`,color:`var(--ui-text)`,"--ui-show-more-list-columns":`400px auto`},Y={fontFamily:`var(--ui-font-num)`},X=()=>D.jsxs(te,{title:`garden/labels/potLabel.ts`,children:[D.jsx(ne,{items:[{key:`pattern`,label:`Pattern`,value:`pot_label_*`},{key:`count`,label:`Builds`,value:`45 keys`}]}),D.jsx(`div`,{style:{marginTop:12},children:D.jsx(T,{items:j,itemKey:e=>e,renderItem:e=>D.jsx(`code`,{style:Y,children:e}),cap:12,label:`Keys this file builds`,moreLabel:e=>`Show ${e} more ${e===1?`key`:`keys`}`,lessLabel:`Show fewer keys`})})]}),(Z=P.story({tags:[`!dev`],render:()=>D.jsx(`div`,{style:J,children:D.jsx(X,{})}),play:async({canvasElement:e})=>{let t=b(e);await O(t.list(`Keys this file builds`)).toBeVisible(),await O(t.button()).toHaveAccessibleName(`Show 33 more keys`)}})).test(`at a phone width nothing overflows, open or closed`,{render:()=>D.jsx(`div`,{"data-testid":`phone`,style:F,children:D.jsx(X,{})})},async({canvasElement:e})=>{let t=A(e).getByTestId(`phone`);await O(t.scrollWidth).toBeLessThanOrEqual(390),await I(e),await O(t.scrollWidth).toBeLessThanOrEqual(390)}),Q=[`Default`,`Expanded`,`AtCap`,`Labelled`,`Columns`,`LongContent`,`AllParts`,`BothModes`,`InContext`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const list = showMoreListHarness(canvasElement);
        await expect(list.list('Keys of the pot labels')).toBeVisible();
        await expect(list.items()).toHaveLength(12);
        await expect(list.button()).toHaveAccessibleName('Show 33 more');
        await expect(list.button()).toHaveAttribute('aria-expanded', 'false');
        await expect(list.button()).toHaveAttribute(
            'aria-controls',
            list.list().id,
        );
        await expect(list.list().id).not.toBe('');
        await expect(canvasElement).not.toContainElement(
            document.activeElement as HTMLElement,
        );
    },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await pressed(canvasElement);
        const list = showMoreListHarness(canvasElement);
        await expect(list.items()).toHaveLength(LABEL_KEYS.length);
        await expect(list.items()[12]).toHaveFocus();
    },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { items: LABEL_KEYS.slice(0, 12) },
    play: async ({ canvasElement }) => {
        const list = showMoreListHarness(canvasElement);
        await expect(list.items()).toHaveLength(12);
        await expect(list.button()).toBeNull();
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: Array.from(
            { length: 45 },
            (_, index) => \`pot_label_\${index + 1}\`,
        ),
        moreLabel: (hidden: number) =>
            \`Show \${hidden} more \${hidden === 1 ? 'key' : 'keys'}\`,
        lessLabel: 'Show fewer keys',
    },
    play: async ({ canvasElement }) => {
        await expect(
            showMoreListHarness(canvasElement).button(),
        ).toHaveAccessibleName(/^Show \\d+ more keys?$/);
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <div
            style={
                {
                    maxWidth: 1100,
                    '--ui-show-more-list-columns': '400px auto',
                } as CSSProperties
            }
        >
            <KeyList {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            getComputedStyle(showMoreListHarness(canvasElement).list())
                .columnWidth,
        ).toBe('400px');
    },
})`,...V.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: LONG_KEYS,
        cap: 2,
        moreLabel: (hidden: number) =>
            \`Show \${hidden} more key of the labels printed for the greenhouse and the garden\`,
    },
    render: (properties) => (
        <div data-testid="frame" style={{ ...NARROW, padding: '0 16px' }}>
            <KeyList {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const frame = within(canvasElement).getByTestId('frame');
        const list = showMoreListHarness(canvasElement);
        await expect(frame.scrollWidth).toBeLessThanOrEqual(390);
        await expect(
            list.items()[0]?.getBoundingClientRect().height,
        ).toBeGreaterThan(30);
        const button = (list.button() as HTMLElement).getBoundingClientRect();
        await expect(button.right).toBeLessThanOrEqual(
            frame.getBoundingClientRect().right,
        );
        await expect(button.height).toBeLessThan(40);
    },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    args: { cap: 3 },
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-show-more-list',
            '.ui-show-more-list__list',
            '.ui-show-more-list__item',
            '.ui-show-more-list__more',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...G.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: (properties) => (
        <ModeSplit>
            <div style={{ display: 'grid', gap: 8 }}>
                {GROUNDS.map((ground) => (
                    <div
                        key={ground}
                        style={{ padding: 12, background: \`var(\${ground})\` }}
                    >
                        <KeyList {...properties} label={ground} cap={3} />
                    </div>
                ))}
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(within(canvasElement).getAllByRole('list')).toHaveLength(
            4,
        );
    },
})`,...q.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <Template />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const list = showMoreListHarness(canvasElement);
        await expect(list.list('Keys this file builds')).toBeVisible();
        await expect(list.button()).toHaveAccessibleName('Show 33 more keys');
    },
})`,...Z.input.parameters?.docs?.source}}}})))()}export{ie as a,Z as i,q as n,$ as o,L as r,G as t};