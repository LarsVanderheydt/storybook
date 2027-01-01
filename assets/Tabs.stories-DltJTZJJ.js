import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{i as ee,n as te,t as ne}from"./contrastRatio-BVbdXLEg.js";import{n as c,t as l}from"./ModeSplit-G9fI_m38.js";import{n as u,t as d}from"./Button-DfRQVCBl.js";import{n as f,t as re}from"./Card-BrU5sr3b.js";import{n as p,t as ie}from"./Table-DJ5i0OTG.js";var m,h;function g(){return(g=e((()=>{s(),a(),{within:m}=__STORYBOOK_MODULE_TEST__,h=e=>{let t=m(e);return{tab:e=>t.getByRole(`tab`,{name:e}),tabs:()=>t.getAllByRole(`tab`),list:e=>t.getByRole(`tablist`,e===void 0?{}:{name:e}),lists:()=>t.getAllByRole(`tablist`),panel:()=>t.getByRole(`tabpanel`),selected:()=>t.getByRole(`tab`,{selected:!0})}}})))()}var _,v,y,b;function x(){return(x=e((()=>{_=1,v=({scrollLeft:e,clientWidth:t,scrollWidth:n})=>({start:e>_,end:e+t<n-_}),y=e=>Number.parseFloat(e)||0,b=({scrollLeft:e,portStart:t,portEnd:n,tabStart:r,tabEnd:i,padding:a})=>{let o=r-(t+a),s=i-(n-a);return o<0?e+o:s>0?e+Math.min(s,o):e}})))()}var S,C,ae;function w(){return(w=e((()=>{S=500,C=24,ae=(e,t)=>t!==void 0&&e.timeStamp-t.timeStamp<=S&&Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<=C})))()}var T,oe,se;function ce(){return(ce=e((()=>{T={ArrowLeft:`previous`,ArrowRight:`next`,Home:`first`,End:`last`},oe=(e,t,n)=>{let r=T[e];if(r!==void 0&&n!==0)return{previous:(t-1+n)%n,next:(t+1)%n,first:0,last:n-1}[r]},se=(e,t)=>e===-1||t===-1||e===t?`none`:t>e?`right`:`left`})))()}var E,le;function D(){return(D=e((()=>{E=r(),x(),le=(e,t)=>{let[n,r]=E.useState({start:!1,end:!1});return E.useLayoutEffect(()=>{let t=e.current;if(!t)return;let n=()=>{let e=v(t);r(t=>t.start===e.start&&t.end===e.end?t:e)};n(),t.addEventListener(`scroll`,n,{passive:!0});let i=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);return[t,...t.children].forEach(e=>i?.observe(e)),()=>{i?.disconnect(),t.removeEventListener(`scroll`,n)}},[e,t]),n}})))()}var O,ue,de,et,tt,nt,k,rt;function it(){return(it=e((()=>{O=`a[href],area[href],button,input,select,textarea,details > summary:first-of-type,iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable="false"])`,ue=`img:not([alt=""]),svg,canvas,video,progress,meter,[role="img"],[role="meter"],[role="progressbar"],[role="status"][aria-label]:not([aria-label=""])`,de=[`tablist`,`radiogroup`,`toolbar`,`listbox`,`menubar`,`tree`,`grid`,`treegrid`].map(e=>`[role="${e}"]`).join(`,`),et=e=>Number.parseInt(e.getAttribute(`tabindex`)??``,10),tt=e=>{if(e.matches(`:disabled`))return!1;let t=et(e);return Number.isNaN(t)?e.matches(O):t>=0},nt=e=>e.matches(`[inert], [aria-hidden="true"], input[type="hidden"]`)||getComputedStyle(e).display===`none`,k=e=>getComputedStyle(e).visibility===`visible`,rt=e=>{let t=k(e),n=e=>t&&!k(e),r=t=>{if(!e.contains(t)||!tt(t)||n(t))return!1;for(let n=t;n!==null&&n!==e;n=n.parentElement)if(nt(n))return!1;return!0},i=t=>{if(!(et(t)<0))return!1;let n=t.parentElement?.closest(de);return n!=null&&e.contains(n)&&[...n.querySelectorAll(`*`)].some(r)},a=e=>tt(e)||i(e)||e instanceof HTMLLabelElement&&e.control!==null&&r(e.control)?`control`:e.matches(O)||e.matches(ue)?`content`:void 0,o=(e,t)=>{if(!(e instanceof Element))return e.nodeType===Node.TEXT_NODE&&!n(t)&&e.nodeValue?.trim()?`content`:void 0;if(!nt(e))return(n(e)?void 0:a(e))??s(e)},s=e=>{for(let t of e.childNodes){let n=o(t,e);if(n!==void 0)return n}};return s(e)===`control`}})))()}var at,ot,st;function ct(){return(ct=e((()=>{at=r(),it(),ot=[`tabindex`,`disabled`,`hidden`,`inert`,`aria-hidden`,`aria-label`,`href`,`alt`,`contenteditable`,`controls`,`type`,`class`,`style`,`role`],st=(e,t)=>{let[n,r]=at.useState(!0);return at.useLayoutEffect(()=>{let t=e.current;if(!t)return;let n=()=>{r(!rt(t))};n();let i=new MutationObserver(n);return i.observe(t,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:ot}),()=>{i.disconnect()}},[e,t]),n}})))()}var A,j,lt,M,N;function ut(){return(ut=e((()=>{A=r(),x(),w(),ce(),D(),ct(),j=n(),lt=`horizontal`,M=(e,t)=>{let n=e.getBoundingClientRect().left+e.clientLeft,{left:r,right:i}=t.getBoundingClientRect();e.scrollLeft=b({scrollLeft:e.scrollLeft,portStart:n,portEnd:n+e.clientWidth,tabStart:r,tabEnd:i,padding:y(getComputedStyle(e).scrollPaddingInlineStart)})},N=({items:e,value:t,defaultValue:n,onValueChange:r,"aria-label":i,"aria-labelledby":a})=>{let o=A.useId(),s=A.useRef(null),ee=A.useRef(null),te=(e.find(e=>e.disabled!==!0)??e[0])?.value,[ne,c]=A.useState(()=>n??te),l=e.findIndex(e=>e.value===(t??ne)),[u,d]=A.useState(Math.max(l,0)),[f,re]=A.useState({index:l,direction:`none`}),[p,ie]=A.useState();f.index!==l&&(re({index:l,direction:se(f.index,l)}),l!==-1&&e[l]?.disabled!==!0&&d(l));let m=Math.max(l,0);u>=e.length&&u!==m&&d(m);let h=t===void 0&&l===-1?te:void 0;h!==void 0&&(c(h),ie({value:h}));let g=A.useEffectEvent(e=>{r?.(e)}),_=A.useRef(void 0);A.useLayoutEffect(()=>{p!==void 0&&p!==_.current&&(_.current=p,g(p.value))},[p]);let v=e=>{s.current&&M(s.current,e)},y=A.useRef(void 0),b=A.useRef(!1),x=e=>{b.current=e.detail>1||ae(e,y.current),b.current&&e.preventDefault()},S=(t,n)=>{let r=t.detail>0;if(r&&b.current||e[n]?.disabled===!0)return;ue(n);let i=s.current?.scrollLeft;if(v(t.currentTarget),r&&s.current?.scrollLeft!==i){let{clientX:e,clientY:n,timeStamp:r}=t;y.current={clientX:e,clientY:n,timeStamp:r}}},C=e[l],w=e.map(e=>e.value).join(`
`);A.useLayoutEffect(()=>{let e=s.current,t=e?.querySelector(`:focus-visible`)??e?.querySelector(`[aria-selected="true"]`);e!=null&&t!=null&&M(e,t)},[C?.value,w]);let T=le(s,w),ce=st(ee,C?.value),E=e=>`${o}-tab-${e}`,D=e=>`${o}-panel-${e}`,O={"data-orientation":lt,"data-activation-direction":f.direction},ue=n=>{let i=e[n];i===void 0||n===l||i.disabled||(r?.(i.value),t===void 0&&c(i.value))},de=t=>{if(t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let n=oe(t.key,u,e.length);n!==void 0&&n!==u&&(t.preventDefault(),d(n),t.currentTarget.ownerDocument.getElementById(E(n))?.focus())};return j.jsxs(`div`,{className:`ui-tabs`,...O,children:[j.jsx(`div`,{ref:s,className:`ui-tabs__list`,role:`tablist`,"aria-label":i,"aria-labelledby":a,"data-overflow-start":T.start||void 0,"data-overflow-end":T.end||void 0,onKeyDown:de,onMouseDown:x,...O,children:e.map((e,t)=>j.jsx(`button`,{type:`button`,className:`ui-tabs__tab`,role:`tab`,id:E(t),tabIndex:t===u?0:-1,"aria-selected":t===l,"aria-controls":t===l?D(t):void 0,"aria-disabled":e.disabled===!0,"data-active":t===l?``:void 0,"data-disabled":e.disabled===!0?``:void 0,...O,onPointerDown:t=>{e.disabled===!0&&t.preventDefault()},onFocus:e=>{d(t),e.currentTarget.matches(`:focus-visible`)&&v(e.currentTarget)},onClick:e=>{S(e,t)},children:e.label},e.value))}),C===void 0?null:j.jsx(`div`,{ref:ee,className:`ui-tabs__panel`,role:`tabpanel`,id:D(l),"aria-labelledby":E(l),tabIndex:ce?0:-1,"data-index":0,...O,children:C.panel},C.value)]})}})))()}var dt=t({AllParts:()=>Z,BothModes:()=>Q,ControlFirst:()=>q,Default:()=>K,InContext:()=>$,LongContent:()=>J,NarrowViewport:()=>Y,ReducedMotion:()=>X,__namedExportsOrder:()=>tr}),P,F,en,I,L,R,z,B,V,H,tn,U,W,nn,G,K,q,J,Y,rn,an,X,Z,Q,on,sn,cn,ln,un,$,dn,er,tr;function nr(){return(nr=e((()=>{s(),te(),c(),i(),u(),f(),p(),g(),ut(),P=n(),a(),{expect:F,fn:en,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z=`48 pages published in 3 languages. 9 are waiting for a photo, 2 are hidden until the spring.`,B=`26 components have no photo yet.`,V={value:`overview`,label:`Overview`,panel:z},H={value:`components`,label:`Components`,panel:B},tn=[V,{value:`components`,label:`Components with no photo in place`,panel:B},{value:`notes`,label:`Notes`,panel:`Team notes.`},{value:`versions`,label:`Versions`,panel:`Released versions.`},{value:`integrations`,label:`Integrations`,panel:`Connected services.`}],U=e=>({start:e.hasAttribute(`data-overflow-start`),end:e.hasAttribute(`data-overflow-end`),masked:getComputedStyle(e).maskImage!==`none`}),W=(e,t)=>{let n=e.getBoundingClientRect(),{left:r,right:i}=t.getBoundingClientRect();return{start:r-n.left,end:n.right-i}},nn=39,G=o.meta({title:`Core/Tabs`,component:N,args:{"aria-label":`Project sections`,onValueChange:en(),items:[V,{value:`integrations`,label:`Integrations`,panel:`Connected services.`,disabled:!0},H,{value:`notes`,label:`Notes`,panel:`Team notes.`},{value:`versions`,label:`Versions`,panel:`Released versions.`}]}}),(K=G.story({play:async({canvasElement:e})=>{let t=h(e);await F(t.tab(`Overview`)).toHaveAttribute(`aria-selected`,`true`),await F(t.panel()).toHaveTextContent(z)}})).test(`a disabled tab stays inert and another tab selects`,async({args:e,canvasElement:t})=>{let n=h(t),r=n.tab(`Integrations`);await I.click(r),await F(r).toHaveAttribute(`aria-selected`,`false`),await F(e.onValueChange).not.toHaveBeenCalled(),await I.click(n.tab(`Components`)),await F(e.onValueChange).toHaveBeenCalledWith(`components`),await L(()=>F(n.panel()).toHaveTextContent(B))}),K.test(`End and Home move focus, Enter selects`,async({canvasElement:e})=>{let t=h(e),n=t.tab(`Overview`);n.focus(),await I.keyboard(`{End}`);let r=t.tab(`Versions`);await F(r).toHaveFocus(),await I.keyboard(`{Enter}`),await F(r).toHaveAttribute(`aria-selected`,`true`),await L(()=>F(t.panel()).toHaveTextContent(`Released versions.`)),await I.keyboard(`{Home}`),await F(n).toHaveFocus()}),K.test(`Tab from the row goes to the panel, as it starts with text`,async({canvasElement:e})=>{let t=h(e);t.tab(`Overview`).focus(),await I.tab(),await F(t.panel()).toHaveFocus()}),K.test(`the active-ink hook colours the active tab`,{render:e=>P.jsxs(`div`,{style:{"--ui-tabs-fg-active":`var(--ui-bad-ink)`},children:[P.jsx(`span`,{"data-testid":`active-ink`,style:{color:`var(--ui-bad-ink)`}}),P.jsx(N,{...e})]})},async({canvasElement:e})=>{let t=R(e),n=h(e),r=n.tab(`Overview`),i=getComputedStyle(t.getByTestId(`active-ink`)).color;await F(getComputedStyle(r).color).toBe(i),await F(getComputedStyle(n.tab(`Notes`)).color).not.toBe(i)}),K.test(`a disabled first tab is not the default`,{args:{items:[{value:`integrations`,label:`Integrations`,panel:`Connected services.`,disabled:!0},V,H]}},async({canvasElement:e})=>{let t=h(e);await F(t.tab(`Integrations`)).toHaveAttribute(`aria-selected`,`false`),await F(t.tab(`Overview`)).toHaveAttribute(`aria-selected`,`true`),await F(t.panel()).toHaveTextContent(z)}),K.test(`a row that fits has no fade`,{render:e=>P.jsx(`div`,{style:{width:720},children:P.jsx(N,{...e})})},async({canvasElement:e})=>{let t=h(e).list();await F(t.scrollWidth).toBe(t.clientWidth),await F(U(t)).toEqual({start:!1,end:!1,masked:!1})}),q=G.story({args:{items:[{value:`components`,label:`Components`,panel:P.jsxs(P.Fragment,{children:[P.jsx(d,{children:`Add a photo`}),P.jsx(`p`,{children:B})]})},{value:`notes`,label:`Notes`,panel:`Team notes.`}]},play:async({canvasElement:e})=>{let t=h(e),n=t.tab(`Components`);n.focus(),await I.tab(),await F(R(t.panel()).getByRole(`button`,{name:`Add a photo`})).toHaveFocus(),await I.tab({shift:!0}),await F(n).toHaveFocus()}}),(J=G.story({args:{items:tn},render:e=>P.jsx(`div`,{"data-testid":`frame`,style:{width:320},children:P.jsx(N,{...e})}),play:async({canvasElement:e})=>{let t=R(e),n=h(e).list(),r=t.getByTestId(`frame`);await F(n.scrollWidth).toBeGreaterThan(n.clientWidth),await F(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}})).test(`the row never scrolls vertically`,async({canvasElement:e})=>{let t=h(e).list();await F(t.scrollHeight).toBe(t.clientHeight)}),J.test(`an off-screen default is scrolled into view`,{args:{defaultValue:`integrations`}},async({canvasElement:e})=>{let t=h(e),n=t.list().getBoundingClientRect(),r=t.tab(`Integrations`).getBoundingClientRect();await F([r.left>=n.left-1,r.right<=n.right+1]).toEqual([!0,!0])}),J.test(`a middle default opens clear of both fades`,{args:{defaultValue:`notes`}},async({canvasElement:e})=>{let t=h(e),n=t.list(),r=W(n,t.tab(`Notes`));await F(U(n)).toEqual({start:!0,end:!0,masked:!0}),await F(Math.min(r.start,r.end)).toBeGreaterThanOrEqual(nn)}),(Y=G.story({args:{items:tn},parameters:{viewport:{options:{phone:{name:`phone`,styles:{width:`390px`,height:`844px`}}}}},globals:{viewport:{value:`phone`}},play:async({canvasElement:e})=>{let t=h(e).list();await F(window.innerWidth).toBe(390),await F(t.scrollWidth).toBeGreaterThan(t.clientWidth),await F(document.documentElement.scrollWidth).toBe(390),await F(U(t)).toEqual({start:!1,end:!0,masked:!0})}})).test(`scrolled to the middle, both edges fade`,async({canvasElement:e})=>{let t=h(e).list();t.scrollLeft=(t.scrollWidth-t.clientWidth)/2,await L(()=>F(U(t)).toEqual({start:!0,end:!0,masked:!0}))}),Y.test(`scrolled to the end, only the start fades`,async({canvasElement:e})=>{let t=h(e).list();t.scrollLeft=t.scrollWidth,await L(()=>F(U(t)).toEqual({start:!0,end:!1,masked:!0}))}),Y.test(`keyboard focus brings a partly hidden tab clear of the fade`,async({canvasElement:e})=>{let t=h(e),n=t.list(),r=t.tab(`Notes`);t.tab(`Components with no photo in place`).focus(),n.scrollLeft-=r.offsetWidth/2+W(n,r).end,await F(W(n,r).end).toBeLessThan(0),await I.keyboard(`{ArrowRight}`),await F(r).toHaveFocus(),await L(()=>F(W(n,r).end).toBeGreaterThanOrEqual(nn))}),rn=`prefers-reduced-motion: reduce`,an=(e,t,n)=>e.flatMap(e=>e instanceof CSSStyleRule?n&&t.matches(e.selectorText)?[e.style.transition]:[]:e instanceof CSSGroupingRule?an([...e.cssRules],t,n||e instanceof CSSMediaRule&&e.conditionText.includes(rn)):[]),(X=G.story({play:async({canvasElement:e})=>{await F(getComputedStyle(h(e).tab(`Overview`)).transition).toContain(`0.15s`)}})).test(`reduced motion turns the colour change off`,async({canvasElement:e})=>{let t=[...document.styleSheets].flatMap(e=>[...e.cssRules]);await F(an(t,h(e).tab(`Overview`),!1)).toEqual([`none`])}),Z=G.story({tags:[`!dev`],args:{items:[V,H]},play:async({canvasElement:e})=>{let t=[`.ui-tabs`,`.ui-tabs__list`,`.ui-tabs__tab`,`.ui-tabs__panel`].map(t=>e.querySelector(t));await F(t.filter(e=>e===null)).toEqual([]),await F(new Set(t).size).toBe(t.length)}}),(Q=G.story({tags:[`!dev`],render:()=>P.jsx(l,{children:P.jsx(N,{"aria-label":`Project sections`,items:[V,H,{value:`notes`,label:`Notes`,panel:`Team notes.`},{value:`versions`,label:`Versions`,panel:`Released versions.`}]})}),play:async({canvasElement:e})=>{let[t,n]=R(e).getAllByRole(`group`);await F(t).toHaveAttribute(`data-mode`,`light`),await F(n).toHaveAttribute(`data-mode`,`dark`),await F(h(e).lists()).toHaveLength(2)}})).test(`labels and panel meet AA, and the mark meets 3:1, in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-tabs__tab, .ui-tabs__panel`)].map(ne),n=[...e.querySelectorAll(`.ui-tabs__tab[data-active]`)].map(e=>ee(getComputedStyle(e).borderBottomColor,getComputedStyle(e.closest(`[data-mode]`)??e).backgroundColor));await F(t).toHaveLength(10),await F(Math.min(...t)).toBeGreaterThanOrEqual(4.5),await F(n).toHaveLength(2),await F(Math.min(...n)).toBeGreaterThanOrEqual(3)}),on=e=>[{key:`name`,header:e},{key:`change`,header:`Change`,numeric:!0}],sn=on(`Greenhouse`),cn=on(`Market stall`),ln={maxWidth:720,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},un=()=>P.jsx(re,{title:`Spring harvest`,question:`How did the number of picked plants change in each greenhouse and at each market stall since the first week of spring?`,children:P.jsx(N,{"aria-label":`Harvest by place`,defaultValue:`greenhouses`,items:[{value:`greenhouses`,label:`Greenhouses`,panel:P.jsx(ie,{label:`Harvest per greenhouse`,columns:sn,rowHeader:`name`,rowKey:e=>e.name,rows:[{name:`NorthGreenhouseSeedlingsAndCuttings`,change:-640},{name:`Fern house`,change:87},{name:`Orchid house`,change:24},{name:`Herb house`,change:9}]})},{value:`stalls`,label:`Market stalls`,panel:P.jsx(ie,{label:`Harvest per market stall`,columns:cn,rowHeader:`name`,rowKey:e=>e.name,rows:[{name:`harbour-street-corner-by-the-fountain`,change:-640},{name:`hill-road-market`,change:158}]})},{value:`web`,label:`Web shop`,panel:`The web shop opens in the first week of April.`,disabled:!0}]})}),($=G.story({tags:[`!dev`],render:()=>P.jsx(`div`,{style:ln,children:P.jsx(un,{})}),play:async({canvasElement:e})=>{let t=h(e),n=t.list(`Harvest by place`),r=e.querySelector(`.ui-card`)??e;await F(h(n).tabs()).toHaveLength(3),await F(t.tab(`Greenhouses`)).toHaveAttribute(`aria-selected`,`true`),await F(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}})).test(`arrow keys move focus and skip nothing, Enter selects`,async({canvasElement:e})=>{let t=R(e),n=h(e),r=n.tab(`Greenhouses`),i=n.tab(`Market stalls`),a=n.tab(`Web shop`);r.focus(),await I.keyboard(`{ArrowRight}`),await F(i).toHaveFocus(),await F(r).toHaveAttribute(`aria-selected`,`true`),await I.keyboard(`{Enter}`),await F(i).toHaveAttribute(`aria-selected`,`true`),await L(()=>F(t.getByRole(`region`,{name:`Harvest per market stall`})).toBeVisible()),await I.keyboard(`{ArrowRight}`),await F(a).toHaveFocus(),await I.keyboard(`{Enter}`),await F(i).toHaveAttribute(`aria-selected`,`true`),await I.keyboard(`{End}{ArrowRight}`),await F(r).toHaveFocus()}),dn=e=>[...e.querySelectorAll(`[role="tabpanel"]`)].filter(e=>e.getBoundingClientRect().height>0).length,er=()=>new Promise(e=>requestAnimationFrame(e)),$.test(`a switch never lays out both panels`,async({canvasElement:e})=>{let t=[],n=new MutationObserver(()=>{t.push(dn(e))});n.observe(e,{subtree:!0,childList:!0,attributes:!0}),h(e).tab(`Market stalls`).click(),await er(),await er(),n.disconnect(),await F(t.length).toBeGreaterThan(0),await F(Math.max(...t)).toBe(1)}),$.test(`at a phone width nothing overflows`,{render:()=>P.jsx(`div`,{style:{width:358},children:P.jsx(un,{})})},async({canvasElement:e})=>{let t=h(e).list(),n=e.querySelector(`.ui-card`)??e;await F(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await F(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}),tr=[`Default`,`ControlFirst`,`LongContent`,`NarrowViewport`,`ReducedMotion`,`AllParts`,`BothModes`,`InContext`],K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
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
        items: [
            {
                value: 'components',
                label: 'Components',
                panel: (
                    <>
                        <Button>Add a photo</Button>
                        <p>{COMPONENTS}</p>
                    </>
                ),
            },
            { value: 'notes', label: 'Notes', panel: 'Team notes.' },
        ],
    },
    play: async ({ canvasElement }) => {
        const tabs = tabsHarness(canvasElement);
        const components = tabs.tab('Components');
        components.focus();
        await userEvent.tab();
        await expect(
            within(tabs.panel()).getByRole('button', { name: 'Add a photo' }),
        ).toHaveFocus();
        await userEvent.tab({ shift: true });
        await expect(components).toHaveFocus();
    },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Y.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(
            getComputedStyle(tabsHarness(canvasElement).tab('Overview'))
                .transition,
        ).toContain('0.15s');
    },
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Q.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...$.input.parameters?.docs?.source}}}})))()}export{dt as a,$ as i,Q as n,nr as o,K as r,Z as t};