import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-ZhRs7Ns5.js";import{n as ee,t as te}from"./ModeSplit-MEwo-4ux.js";import{i as ne,n as c,t as l}from"./contrastRatio-BVbdXLEg.js";import{n as u,t as d}from"./Card-CCCtTeO6.js";import{n as re,t as f}from"./Table-KZy3YoPf.js";var p,m;function h(){return(h=e((()=>{s(),a(),{within:p}=__STORYBOOK_MODULE_TEST__,m=e=>{let t=p(e);return{tab:e=>t.getByRole(`tab`,{name:e}),tabs:()=>t.getAllByRole(`tab`),list:e=>t.getByRole(`tablist`,e===void 0?{}:{name:e}),lists:()=>t.getAllByRole(`tablist`),panel:()=>t.getByRole(`tabpanel`),selected:()=>t.getByRole(`tab`,{selected:!0})}}})))()}var g,_,v,y;function b(){return(b=e((()=>{g=1,_=({scrollLeft:e,clientWidth:t,scrollWidth:n})=>({start:e>g,end:e+t<n-g}),v=e=>Number.parseFloat(e)||0,y=({scrollLeft:e,portStart:t,portEnd:n,tabStart:r,tabEnd:i,padding:a})=>{let o=r-(t+a),s=i-(n-a);return o<0?e+o:s>0?e+Math.min(s,o):e}})))()}var ie,x,ae;function S(){return(S=e((()=>{ie=500,x=24,ae=(e,t)=>t!==void 0&&e.timeStamp-t.timeStamp<=ie&&Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<=x})))()}var C,oe,se;function w(){return(w=e((()=>{C={ArrowLeft:`previous`,ArrowRight:`next`,Home:`first`,End:`last`},oe=(e,t,n)=>{let r=C[e];if(r!==void 0&&n!==0)return{previous:(t-1+n)%n,next:(t+1)%n,first:0,last:n-1}[r]},se=(e,t)=>e===-1||t===-1||e===t?`none`:t>e?`right`:`left`})))()}var T,ce;function E(){return(E=e((()=>{T=r(),b(),ce=(e,t)=>{let[n,r]=T.useState({start:!1,end:!1});return T.useLayoutEffect(()=>{let t=e.current;if(!t)return;let n=()=>{let e=_(t);r(t=>t.start===e.start&&t.end===e.end?t:e)};n(),t.addEventListener(`scroll`,n,{passive:!0});let i=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);return[t,...t.children].forEach(e=>i?.observe(e)),()=>{i?.disconnect(),t.removeEventListener(`scroll`,n)}},[e,t]),n}})))()}var D,O,le,k,A;function j(){return(j=e((()=>{D=r(),b(),S(),w(),E(),O=n(),le=`horizontal`,k=(e,t)=>{let n=e.getBoundingClientRect().left+e.clientLeft,{left:r,right:i}=t.getBoundingClientRect();e.scrollLeft=y({scrollLeft:e.scrollLeft,portStart:n,portEnd:n+e.clientWidth,tabStart:r,tabEnd:i,padding:v(getComputedStyle(e).scrollPaddingInlineStart)})},A=({items:e,value:t,defaultValue:n,onValueChange:r,"aria-label":i,"aria-labelledby":a})=>{let o=D.useId(),s=D.useRef(null),ee=(e.find(e=>e.disabled!==!0)??e[0])?.value,[te,ne]=D.useState(()=>n??ee),c=e.findIndex(e=>e.value===(t??te)),[l,u]=D.useState(Math.max(c,0)),[d,re]=D.useState({index:c,direction:`none`}),[f,p]=D.useState();d.index!==c&&(re({index:c,direction:se(d.index,c)}),c!==-1&&e[c]?.disabled!==!0&&u(c));let m=Math.max(c,0);l>=e.length&&l!==m&&u(m);let h=t===void 0&&c===-1?ee:void 0;h!==void 0&&(ne(h),p({value:h}));let g=D.useEffectEvent(e=>{r?.(e)}),_=D.useRef(void 0);D.useLayoutEffect(()=>{f!==void 0&&f!==_.current&&(_.current=f,g(f.value))},[f]);let v=e=>{s.current&&k(s.current,e)},y=D.useRef(void 0),b=D.useRef(!1),ie=e=>{b.current=e.detail>1||ae(e,y.current),b.current&&e.preventDefault()},x=(t,n)=>{let r=t.detail>0;if(r&&b.current||e[n]?.disabled===!0)return;j(n);let i=s.current?.scrollLeft;if(v(t.currentTarget),r&&s.current?.scrollLeft!==i){let{clientX:e,clientY:n,timeStamp:r}=t;y.current={clientX:e,clientY:n,timeStamp:r}}},S=e[c],C=e.map(e=>e.value).join(`
`);D.useLayoutEffect(()=>{let e=s.current,t=e?.querySelector(`:focus-visible`)??e?.querySelector(`[aria-selected="true"]`);e!=null&&t!=null&&k(e,t)},[S?.value,C]);let w=ce(s,C),T=e=>`${o}-tab-${e}`,E=e=>`${o}-panel-${e}`,A={"data-orientation":le,"data-activation-direction":d.direction},j=n=>{let i=e[n];i===void 0||n===c||i.disabled||(r?.(i.value),t===void 0&&ne(i.value))},ue=t=>{if(t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let n=oe(t.key,l,e.length);n!==void 0&&n!==l&&(t.preventDefault(),u(n),t.currentTarget.ownerDocument.getElementById(T(n))?.focus())};return O.jsxs(`div`,{className:`ui-tabs`,...A,children:[O.jsx(`div`,{ref:s,className:`ui-tabs__list`,role:`tablist`,"aria-label":i,"aria-labelledby":a,"data-overflow-start":w.start||void 0,"data-overflow-end":w.end||void 0,onKeyDown:ue,onMouseDown:ie,...A,children:e.map((e,t)=>O.jsx(`button`,{type:`button`,className:`ui-tabs__tab`,role:`tab`,id:T(t),tabIndex:t===l?0:-1,"aria-selected":t===c,"aria-controls":t===c?E(t):void 0,"aria-disabled":e.disabled===!0,"data-active":t===c?``:void 0,"data-disabled":e.disabled===!0?``:void 0,...A,onPointerDown:t=>{e.disabled===!0&&t.preventDefault()},onFocus:e=>{u(t),e.currentTarget.matches(`:focus-visible`)&&v(e.currentTarget)},onClick:e=>{x(e,t)},children:e.label},e.value))}),S===void 0?null:O.jsx(`div`,{className:`ui-tabs__panel`,role:`tabpanel`,id:E(c),"aria-labelledby":T(c),tabIndex:0,"data-index":0,...A,children:S.panel},S.value)]})}})))()}var ue=t({AllParts:()=>X,BothModes:()=>Z,Default:()=>K,InContext:()=>$,LongContent:()=>q,NarrowViewport:()=>J,ReducedMotion:()=>Y,__namedExportsOrder:()=>ct}),M,N,de,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,et,tt,Y,X,Z,nt,rt,it,at,Q,$,ot,st,ct;function lt(){return(lt=e((()=>{s(),c(),ee(),i(),u(),re(),h(),j(),M=n(),a(),{expect:N,fn:de,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,L=`48 pages published in 3 languages. 9 are waiting for a photo, 2 are hidden until the spring.`,R=`26 components have no photo yet.`,z={value:`overview`,label:`Overview`,panel:L},B={value:`components`,label:`Components`,panel:R},V=[z,{value:`components`,label:`Components with no photo in place`,panel:R},{value:`notes`,label:`Notes`,panel:`Team notes.`},{value:`versions`,label:`Versions`,panel:`Released versions.`},{value:`integrations`,label:`Integrations`,panel:`Connected services.`}],H=e=>({start:e.hasAttribute(`data-overflow-start`),end:e.hasAttribute(`data-overflow-end`),masked:getComputedStyle(e).maskImage!==`none`}),U=(e,t)=>{let n=e.getBoundingClientRect(),{left:r,right:i}=t.getBoundingClientRect();return{start:r-n.left,end:n.right-i}},W=39,G=o.meta({title:`Core/Tabs`,component:A,args:{"aria-label":`Project sections`,onValueChange:de(),items:[z,{value:`integrations`,label:`Integrations`,panel:`Connected services.`,disabled:!0},B,{value:`notes`,label:`Notes`,panel:`Team notes.`},{value:`versions`,label:`Versions`,panel:`Released versions.`}]}}),(K=G.story({play:async({canvasElement:e})=>{let t=m(e);await N(t.tab(`Overview`)).toHaveAttribute(`aria-selected`,`true`),await N(t.panel()).toHaveTextContent(L)}})).test(`a disabled tab stays inert and another tab selects`,async({args:e,canvasElement:t})=>{let n=m(t),r=n.tab(`Integrations`);await P.click(r),await N(r).toHaveAttribute(`aria-selected`,`false`),await N(e.onValueChange).not.toHaveBeenCalled(),await P.click(n.tab(`Components`)),await N(e.onValueChange).toHaveBeenCalledWith(`components`),await F(()=>N(n.panel()).toHaveTextContent(R))}),K.test(`End and Home move focus, Enter selects`,async({canvasElement:e})=>{let t=m(e),n=t.tab(`Overview`);n.focus(),await P.keyboard(`{End}`);let r=t.tab(`Versions`);await N(r).toHaveFocus(),await P.keyboard(`{Enter}`),await N(r).toHaveAttribute(`aria-selected`,`true`),await F(()=>N(t.panel()).toHaveTextContent(`Released versions.`)),await P.keyboard(`{Home}`),await N(n).toHaveFocus()}),K.test(`the active-ink hook colours the active tab`,{render:e=>M.jsxs(`div`,{style:{"--ui-tabs-fg-active":`var(--ui-bad-ink)`},children:[M.jsx(`span`,{"data-testid":`active-ink`,style:{color:`var(--ui-bad-ink)`}}),M.jsx(A,{...e})]})},async({canvasElement:e})=>{let t=I(e),n=m(e),r=n.tab(`Overview`),i=getComputedStyle(t.getByTestId(`active-ink`)).color;await N(getComputedStyle(r).color).toBe(i),await N(getComputedStyle(n.tab(`Notes`)).color).not.toBe(i)}),K.test(`a disabled first tab is not the default`,{args:{items:[{value:`integrations`,label:`Integrations`,panel:`Connected services.`,disabled:!0},z,B]}},async({canvasElement:e})=>{let t=m(e);await N(t.tab(`Integrations`)).toHaveAttribute(`aria-selected`,`false`),await N(t.tab(`Overview`)).toHaveAttribute(`aria-selected`,`true`),await N(t.panel()).toHaveTextContent(L)}),K.test(`a row that fits has no fade`,{render:e=>M.jsx(`div`,{style:{width:720},children:M.jsx(A,{...e})})},async({canvasElement:e})=>{let t=m(e).list();await N(t.scrollWidth).toBe(t.clientWidth),await N(H(t)).toEqual({start:!1,end:!1,masked:!1})}),(q=G.story({args:{items:V},render:e=>M.jsx(`div`,{"data-testid":`frame`,style:{width:320},children:M.jsx(A,{...e})}),play:async({canvasElement:e})=>{let t=I(e),n=m(e).list(),r=t.getByTestId(`frame`);await N(n.scrollWidth).toBeGreaterThan(n.clientWidth),await N(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}})).test(`the row never scrolls vertically`,async({canvasElement:e})=>{let t=m(e).list();await N(t.scrollHeight).toBe(t.clientHeight)}),q.test(`an off-screen default is scrolled into view`,{args:{defaultValue:`integrations`}},async({canvasElement:e})=>{let t=m(e),n=t.list().getBoundingClientRect(),r=t.tab(`Integrations`).getBoundingClientRect();await N([r.left>=n.left-1,r.right<=n.right+1]).toEqual([!0,!0])}),q.test(`a middle default opens clear of both fades`,{args:{defaultValue:`notes`}},async({canvasElement:e})=>{let t=m(e),n=t.list(),r=U(n,t.tab(`Notes`));await N(H(n)).toEqual({start:!0,end:!0,masked:!0}),await N(Math.min(r.start,r.end)).toBeGreaterThanOrEqual(W)}),(J=G.story({args:{items:V},parameters:{viewport:{options:{phone:{name:`phone`,styles:{width:`390px`,height:`844px`}}}}},globals:{viewport:{value:`phone`}},play:async({canvasElement:e})=>{let t=m(e).list();await N(window.innerWidth).toBe(390),await N(t.scrollWidth).toBeGreaterThan(t.clientWidth),await N(document.documentElement.scrollWidth).toBe(390),await N(H(t)).toEqual({start:!1,end:!0,masked:!0})}})).test(`scrolled to the middle, both edges fade`,async({canvasElement:e})=>{let t=m(e).list();t.scrollLeft=(t.scrollWidth-t.clientWidth)/2,await F(()=>N(H(t)).toEqual({start:!0,end:!0,masked:!0}))}),J.test(`scrolled to the end, only the start fades`,async({canvasElement:e})=>{let t=m(e).list();t.scrollLeft=t.scrollWidth,await F(()=>N(H(t)).toEqual({start:!0,end:!1,masked:!0}))}),J.test(`keyboard focus brings a partly hidden tab clear of the fade`,async({canvasElement:e})=>{let t=m(e),n=t.list(),r=t.tab(`Notes`);t.tab(`Components with no photo in place`).focus(),n.scrollLeft-=r.offsetWidth/2+U(n,r).end,await N(U(n,r).end).toBeLessThan(0),await P.keyboard(`{ArrowRight}`),await N(r).toHaveFocus(),await F(()=>N(U(n,r).end).toBeGreaterThanOrEqual(W))}),et=`prefers-reduced-motion: reduce`,tt=(e,t,n)=>e.flatMap(e=>e instanceof CSSStyleRule?n&&t.matches(e.selectorText)?[e.style.transition]:[]:e instanceof CSSGroupingRule?tt([...e.cssRules],t,n||e instanceof CSSMediaRule&&e.conditionText.includes(et)):[]),(Y=G.story({play:async({canvasElement:e})=>{await N(getComputedStyle(m(e).tab(`Overview`)).transition).toContain(`0.15s`)}})).test(`reduced motion turns the colour change off`,async({canvasElement:e})=>{let t=[...document.styleSheets].flatMap(e=>[...e.cssRules]);await N(tt(t,m(e).tab(`Overview`),!1)).toEqual([`none`])}),X=G.story({tags:[`!dev`],args:{items:[z,B]},play:async({canvasElement:e})=>{let t=[`.ui-tabs`,`.ui-tabs__list`,`.ui-tabs__tab`,`.ui-tabs__panel`].map(t=>e.querySelector(t));await N(t.filter(e=>e===null)).toEqual([]),await N(new Set(t).size).toBe(t.length)}}),(Z=G.story({tags:[`!dev`],render:()=>M.jsx(te,{children:M.jsx(A,{"aria-label":`Project sections`,items:[z,B,{value:`notes`,label:`Notes`,panel:`Team notes.`},{value:`versions`,label:`Versions`,panel:`Released versions.`}]})}),play:async({canvasElement:e})=>{let[t,n]=I(e).getAllByRole(`group`);await N(t).toHaveAttribute(`data-mode`,`light`),await N(n).toHaveAttribute(`data-mode`,`dark`),await N(m(e).lists()).toHaveLength(2)}})).test(`labels and panel meet AA, and the mark meets 3:1, in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-tabs__tab, .ui-tabs__panel`)].map(l),n=[...e.querySelectorAll(`.ui-tabs__tab[data-active]`)].map(e=>ne(getComputedStyle(e).borderBottomColor,getComputedStyle(e.closest(`[data-mode]`)??e).backgroundColor));await N(t).toHaveLength(10),await N(Math.min(...t)).toBeGreaterThanOrEqual(4.5),await N(n).toHaveLength(2),await N(Math.min(...n)).toBeGreaterThanOrEqual(3)}),nt=e=>[{key:`name`,header:e},{key:`change`,header:`Change`,numeric:!0}],rt=nt(`Greenhouse`),it=nt(`Market stall`),at={maxWidth:720,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},Q=()=>M.jsx(d,{title:`Spring harvest`,question:`How did the number of picked plants change in each greenhouse and at each market stall since the first week of spring?`,children:M.jsx(A,{"aria-label":`Harvest by place`,defaultValue:`greenhouses`,items:[{value:`greenhouses`,label:`Greenhouses`,panel:M.jsx(f,{label:`Harvest per greenhouse`,columns:rt,rowHeader:`name`,rowKey:e=>e.name,rows:[{name:`NorthGreenhouseSeedlingsAndCuttings`,change:-640},{name:`Fern house`,change:87},{name:`Orchid house`,change:24},{name:`Herb house`,change:9}]})},{value:`stalls`,label:`Market stalls`,panel:M.jsx(f,{label:`Harvest per market stall`,columns:it,rowHeader:`name`,rowKey:e=>e.name,rows:[{name:`harbour-street-corner-by-the-fountain`,change:-640},{name:`hill-road-market`,change:158}]})},{value:`web`,label:`Web shop`,panel:`The web shop opens in the first week of April.`,disabled:!0}]})}),($=G.story({tags:[`!dev`],render:()=>M.jsx(`div`,{style:at,children:M.jsx(Q,{})}),play:async({canvasElement:e})=>{let t=m(e),n=t.list(`Harvest by place`),r=e.querySelector(`.ui-card`)??e;await N(m(n).tabs()).toHaveLength(3),await N(t.tab(`Greenhouses`)).toHaveAttribute(`aria-selected`,`true`),await N(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}})).test(`arrow keys move focus and skip nothing, Enter selects`,async({canvasElement:e})=>{let t=I(e),n=m(e),r=n.tab(`Greenhouses`),i=n.tab(`Market stalls`),a=n.tab(`Web shop`);r.focus(),await P.keyboard(`{ArrowRight}`),await N(i).toHaveFocus(),await N(r).toHaveAttribute(`aria-selected`,`true`),await P.keyboard(`{Enter}`),await N(i).toHaveAttribute(`aria-selected`,`true`),await F(()=>N(t.getByRole(`region`,{name:`Harvest per market stall`})).toBeVisible()),await P.keyboard(`{ArrowRight}`),await N(a).toHaveFocus(),await P.keyboard(`{Enter}`),await N(i).toHaveAttribute(`aria-selected`,`true`),await P.keyboard(`{End}{ArrowRight}`),await N(r).toHaveFocus()}),ot=e=>[...e.querySelectorAll(`[role="tabpanel"]`)].filter(e=>e.getBoundingClientRect().height>0).length,st=()=>new Promise(e=>requestAnimationFrame(e)),$.test(`a switch never lays out both panels`,async({canvasElement:e})=>{let t=[],n=new MutationObserver(()=>{t.push(ot(e))});n.observe(e,{subtree:!0,childList:!0,attributes:!0}),m(e).tab(`Market stalls`).click(),await st(),await st(),n.disconnect(),await N(t.length).toBeGreaterThan(0),await N(Math.max(...t)).toBe(1)}),$.test(`at a phone width nothing overflows`,{render:()=>M.jsx(`div`,{style:{width:358},children:M.jsx(Q,{})})},async({canvasElement:e})=>{let t=m(e).list(),n=e.querySelector(`.ui-card`)??e;await N(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await N(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}),ct=[`Default`,`LongContent`,`NarrowViewport`,`ReducedMotion`,`AllParts`,`BothModes`,`InContext`],K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const tabs = tabsHarness(canvasElement);
        await expect(tabs.tab('Overview')).toHaveAttribute(
            'aria-selected',
            'true',
        );
        await expect(tabs.panel()).toHaveTextContent(OVERVIEW);
    },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: LONG_ITEMS,
    },
    render: (properties) => (
        <div data-testid="frame" style={{ width: 320 }}>
            <Tabs {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const tabs = tabsHarness(canvasElement);
        const list = tabs.list();
        const frame = canvas.getByTestId('frame');
        await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
        await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { items: LONG_ITEMS },
    parameters: {
        viewport: {
            options: {
                phone: {
                    name: 'phone',
                    styles: { width: '390px', height: '844px' },
                },
            },
        },
    },
    globals: { viewport: { value: 'phone' } },
    play: async ({ canvasElement }) => {
        const list = tabsHarness(canvasElement).list();
        await expect(window.innerWidth).toBe(390);
        await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
        await expect(document.documentElement.scrollWidth).toBe(390);
        await expect(fadesOf(list)).toEqual({
            start: false,
            end: true,
            masked: true,
        });
    },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(
            getComputedStyle(tabsHarness(canvasElement).tab('Overview'))
                .transition,
        ).toContain('0.15s');
    },
})`,...Y.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    args: { items: [OVERVIEW_ITEM, COMPONENTS_ITEM] },
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-tabs',
            '.ui-tabs__list',
            '.ui-tabs__tab',
            '.ui-tabs__panel',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <Tabs
                aria-label="Project sections"
                items={[
                    OVERVIEW_ITEM,
                    COMPONENTS_ITEM,
                    { value: 'notes', label: 'Notes', panel: 'Team notes.' },
                    {
                        value: 'versions',
                        label: 'Versions',
                        panel: 'Released versions.',
                    },
                ]}
            />
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(tabsHarness(canvasElement).lists()).toHaveLength(2);
    },
})`,...Z.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <SpringHarvest />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const tabs = tabsHarness(canvasElement);
        const list = tabs.list('Harvest by place');
        const card = canvasElement.querySelector('.ui-card') ?? canvasElement;
        await expect(tabsHarness(list).tabs()).toHaveLength(3);
        await expect(tabs.tab('Greenhouses')).toHaveAttribute(
            'aria-selected',
            'true',
        );
        await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
    },
})`,...$.input.parameters?.docs?.source}}}})))()}export{ue as a,$ as i,Z as n,lt as o,K as r,X as t};