import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{n as c,t as l}from"./contrastRatio-BVbdXLEg.js";import{n as u,t as d}from"./ModeSplit-G9fI_m38.js";import{i as f,n as p}from"./formatNumber-BWyhqZbS.js";var m,h;function g(){return(g=e((()=>{s(),a(),{within:m}=__STORYBOOK_MODULE_TEST__,h=e=>{let t=m(e),n=()=>t.getAllByRole(`radio`);return{group:e=>t.getByRole(`radiogroup`,e===void 0?{}:{name:e}),groups:()=>t.getAllByRole(`radiogroup`),root:()=>{let t=e.querySelector(`.ui-segmented`);if(t===null)throw Error(`No .ui-segmented under the canvas`);return t},option:e=>t.getByRole(`radio`,{name:e}),options:n,optionAt:e=>{let t=n()[e];if(t===void 0)throw Error(`No option at index ${e}`);return t},counts:()=>[...e.querySelectorAll(`.ui-segmented__count`)]}}})))()}var _;function v(){return(v=e((()=>{_=()=>!1})))()}var y,b;function x(){return(x=e((()=>{y={ArrowLeft:`ArrowRight`,ArrowRight:`ArrowLeft`},b=(e,t,n,r)=>{if(t===-1)return;let i=e.flatMap((e,t)=>e.disabled?[]:[t]),a=i.filter(e=>e<t).at(-1)??i.at(-1),o=i.find(e=>e>t)??i[0];return{ArrowLeft:a,ArrowUp:a,ArrowRight:o,ArrowDown:o,Home:i[0],End:i.at(-1)}[r?y[n]??n:n]}})))()}var S,C,w,T;function E(){return(E=e((()=>{S=r(),f(),v(),x(),C=n(),w=e=>[...new Set(e.map(e=>e.value).filter((e,t,n)=>n.indexOf(e)!==t))],T=({label:e,options:t,value:n,defaultValue:r,onValueChange:i})=>{let[a]=S.useState(n!==void 0),[o,s]=S.useState(r),c=a?n:o,l=t.findIndex(e=>e.value===c&&!e.disabled),u=l===-1?t.findIndex(e=>!e.disabled):l,d=S.useRef(!1);S.useEffect(()=>{if(!_()||d.current)return;let n=w(t);n.length!==0&&(d.current=!0,console.warn(`SegmentedControl "${e}": options share the value ${n.map(e=>`"${e}"`).join(`, `)}; values must be unique within a group.`))},[e,t]);let f=e=>{e!==c&&(a||s(e),i?.(e))};return C.jsx(`div`,{className:`ui-segmented`,role:`radiogroup`,"aria-label":e,onKeyDown:e=>{let n=[...e.currentTarget.querySelectorAll(`.ui-segmented__option`)],r=n.findIndex(t=>t===e.target),i=e.key===`ArrowLeft`||e.key===`ArrowRight`,a=b(t,r,e.key,i&&getComputedStyle(e.currentTarget).direction===`rtl`);if(a===void 0)return;e.preventDefault(),n[a]?.focus();let o=t[a];o&&f(o.value)},children:t.map((e,t)=>{let n=e.value===c;return C.jsxs(`button`,{type:`button`,role:`radio`,className:`ui-segmented__option`,"aria-checked":n,"aria-disabled":e.disabled?!0:void 0,"data-checked":n?``:void 0,"data-disabled":e.disabled?``:void 0,tabIndex:t===u?0:-1,onClick:()=>{e.disabled||f(e.value)},children:[C.jsxs(`span`,{className:`ui-segmented__label`,children:[e.label,C.jsx(`span`,{className:`ui-segmented__reserve`,"aria-hidden":`true`,"data-label":e.label})]}),e.count===void 0?null:C.jsxs(C.Fragment,{children:[` `,C.jsx(`span`,{className:`ui-segmented__count`,children:p(e.count)})]})]},e.value)})})}})))()}var ee=t({AllParts:()=>J,BothModes:()=>Y,Default:()=>z,Disabled:()=>W,InContext:()=>Z,NarrowBox:()=>q,NoneChecked:()=>H,Uncontrolled:()=>V,__namedExportsOrder:()=>Q}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),D=r(),c(),u(),i(),g(),E(),O=n(),a(),{expect:k,fn:A,userEvent:j,within:M}=__STORYBOOK_MODULE_TEST__,N=[{value:`all`,label:`All`,count:2571},{value:`ready`,label:`Ready to ship`,count:2183},{value:`water`,label:`Needs water`,count:388}],P=({value:e,onValueChange:t,...n})=>{let[r,i]=D.useState(e);return O.jsx(T,{...n,value:r,onValueChange:e=>{i(e),t?.(e)}})},F=o.meta({title:`Core/SegmentedControl`,component:T,args:{label:`Show plants`,options:N,value:`all`,onValueChange:A()}}),I=e=>h(e).options().map(e=>e.getAttribute(`aria-checked`)),L=(e,t)=>getComputedStyle(e.querySelector(`[data-reference="${t}"]`)).color,R=()=>O.jsxs(O.Fragment,{children:[O.jsx(`span`,{"data-reference":`surface-2`,style:{color:`var(--ui-surface-2)`}}),O.jsx(`span`,{"data-reference":`text`,style:{color:`var(--ui-text)`}}),O.jsx(`span`,{"data-reference":`text-2`,style:{color:`var(--ui-text-2)`}}),O.jsx(`span`,{"data-reference":`text-3`,style:{color:`var(--ui-text-3)`}}),O.jsx(`span`,{"data-reference":`line-ctl`,style:{color:`var(--ui-line-ctl)`}}),O.jsx(`span`,{"data-reference":`accent`,style:{color:`var(--ui-accent)`}}),O.jsx(`span`,{"data-reference":`bad-ink`,style:{color:`var(--ui-bad-ink)`}})]}),(z=F.story({render:e=>O.jsxs(`div`,{children:[O.jsx(P,{...e}),O.jsx(R,{})]}),play:async({canvasElement:e})=>{let t=h(e).group(`Show plants`);await k(h(t).options()).toHaveLength(3),await k(h(t).option(`All 2,571`)).toBeInTheDocument()}})).test(`ArrowRight moves focus and checks the next option, wrapping from the last to the first`,async({args:e,canvasElement:t})=>{h(t).optionAt(0).focus(),await j.keyboard(`{ArrowRight}`),await k(h(t).optionAt(1)).toHaveFocus(),await k(I(t)).toEqual([`false`,`true`,`false`]),await k(e.onValueChange).toHaveBeenLastCalledWith(`ready`),await j.keyboard(`{ArrowRight}{ArrowRight}`),await k(h(t).optionAt(0)).toHaveFocus(),await k(I(t)).toEqual([`true`,`false`,`false`])}),z.test(`ArrowLeft and ArrowUp go back, wrapping from the first to the last; ArrowDown goes on`,async({args:e,canvasElement:t})=>{h(t).optionAt(0).focus(),await j.keyboard(`{ArrowLeft}`),await k(h(t).optionAt(2)).toHaveFocus(),await k(e.onValueChange).toHaveBeenLastCalledWith(`water`),await j.keyboard(`{ArrowUp}`),await k(h(t).optionAt(1)).toHaveFocus(),await j.keyboard(`{ArrowDown}`),await k(h(t).optionAt(2)).toHaveFocus(),await k(I(t)).toEqual([`false`,`false`,`true`])}),z.test(`under dir=rtl ArrowRight moves to the previous option and ArrowLeft to the next`,{render:e=>O.jsx(`div`,{dir:`rtl`,children:O.jsx(P,{...e})})},async({args:e,canvasElement:t})=>{h(t).optionAt(0).focus(),await j.keyboard(`{ArrowRight}`),await k(h(t).optionAt(2)).toHaveFocus(),await k(e.onValueChange).toHaveBeenLastCalledWith(`water`),await j.keyboard(`{ArrowLeft}`),await k(h(t).optionAt(0)).toHaveFocus(),await j.keyboard(`{ArrowDown}`),await k(h(t).optionAt(1)).toHaveFocus(),await k(I(t)).toEqual([`false`,`true`,`false`])}),z.test(`End and Home check the last and the first option`,async({args:e,canvasElement:t})=>{h(t).optionAt(0).focus(),await j.keyboard(`{End}`),await k(h(t).optionAt(2)).toHaveFocus(),await k(e.onValueChange).toHaveBeenLastCalledWith(`water`),await j.keyboard(`{Home}`),await k(h(t).optionAt(0)).toHaveFocus(),await k(I(t)).toEqual([`true`,`false`,`false`])}),z.test(`Space checks the focused option; choosing the checked one again calls nothing`,async({args:e,canvasElement:t})=>{h(t).optionAt(2).focus(),await j.keyboard(` `),await k(I(t)).toEqual([`false`,`false`,`true`]),await k(e.onValueChange).toHaveBeenCalledWith(`water`),await j.keyboard(` `),await k(e.onValueChange).toHaveBeenCalledTimes(1)}),z.test(`Tab reaches the checked option alone and the next Tab leaves the group`,{args:{value:`ready`}},async({canvasElement:e})=>{await j.tab(),await k(h(e).optionAt(1)).toHaveFocus(),await j.tab(),await k(h(e).options()).not.toContain(document.activeElement)}),z.test(`the checked option is a flat surface-2 fill in --ui-text at 500, the others transparent in --ui-text-2`,async({canvasElement:e})=>{let[t,n]=h(e).options().map(e=>getComputedStyle(e));await k([t?.backgroundColor,t?.color,t?.fontWeight]).toEqual([L(e,`surface-2`),L(e,`text`),`500`]),await k([n?.backgroundColor,n?.color,n?.fontWeight]).toEqual([`rgba(0, 0, 0, 0)`,L(e,`text-2`),`400`])}),B=e=>h(e).options().map(e=>e.getBoundingClientRect().width),z.test(`checking an option changes no option's width`,async({canvasElement:e})=>{let t=B(e);await j.click(h(e).optionAt(1));let n=B(e);await j.click(h(e).optionAt(2)),await k([n,B(e)]).toEqual([t,t])}),z.test(`a count is --ui-text-3 at 400 unchecked and --ui-text at 400 checked`,async({canvasElement:e})=>{let[t,n]=h(e).counts().map(e=>getComputedStyle(e));await k([t?.color,t?.fontWeight]).toEqual([L(e,`text`),`400`]),await k([n?.color,n?.fontWeight]).toEqual([L(e,`text-3`),`400`])}),z.test(`one 1px neutral edge runs around the group; no option has an edge or a shadow`,async({canvasElement:e})=>{let t=getComputedStyle(h(e).root());await k([`Top`,`Right`,`Bottom`,`Left`].map(e=>[t.getPropertyValue(`border-${e.toLowerCase()}-width`),t.getPropertyValue(`border-${e.toLowerCase()}-color`)])).toEqual(Array.from({length:4},()=>[`1px`,L(e,`line-ctl`)])),await k(t.boxShadow).toBe(`none`),await k(h(e).options().flatMap(e=>{let t=getComputedStyle(e);return[t.borderTopStyle,t.borderLeftStyle,t.boxShadow]})).toEqual(Array.from({length:9},()=>`none`))}),z.test(`the focus ring is a 2px --ui-focus outline drawn inside the option`,async({canvasElement:e})=>{h(e).optionAt(0).focus(),await j.keyboard(`{ArrowRight}`);let t=getComputedStyle(h(e).optionAt(1));await k([t.outlineStyle,t.outlineWidth,t.outlineOffset]).toEqual([`solid`,`2px`,`-2px`])}),z.test(`hooks on an ancestor set the checked fill and ink and the edge`,{render:e=>O.jsxs(`div`,{style:{"--ui-segmented-selected-bg":`var(--ui-accent)`,"--ui-segmented-selected-fg":`var(--ui-bad-ink)`,"--ui-segmented-edge":`var(--ui-bad-ink)`},children:[O.jsx(P,{...e}),O.jsx(R,{})]})},async({canvasElement:e})=>{let t=getComputedStyle(h(e).optionAt(0));await k([t.backgroundColor,t.color]).toEqual([L(e,`accent`),L(e,`bad-ink`)]),await k(getComputedStyle(h(e).root()).borderTopColor).toBe(L(e,`bad-ink`))}),(V=F.story({args:{value:void 0,defaultValue:`ready`},play:async({canvasElement:e})=>{await k(I(e)).toEqual([`false`,`true`,`false`])}})).test(`a click checks the option with no host state`,async({args:e,canvasElement:t})=>{await j.click(h(t).optionAt(2)),await k(I(t)).toEqual([`false`,`false`,`true`]),await k(e.onValueChange).toHaveBeenCalledWith(`water`)}),(H=F.story({args:{value:void 0},play:async({canvasElement:e})=>{await k(I(e)).toEqual([`false`,`false`,`false`]),await k(h(e).options().map(e=>e.tabIndex)).toEqual([0,-1,-1])}})).test(`Tab lands on the first option and ArrowRight checks the second`,async({args:e,canvasElement:t})=>{await j.tab(),await k(h(t).optionAt(0)).toHaveFocus(),await j.keyboard(`{ArrowRight}`),await k(e.onValueChange).toHaveBeenCalledWith(`ready`)}),U=[{value:`day`,label:`Day`},{value:`week`,label:`Week`,disabled:!0},{value:`month`,label:`Month`},{value:`year`,label:`Year`}],(W=F.story({args:{label:`Time range`,options:U,value:`day`},render:e=>O.jsx(P,{...e}),play:async({canvasElement:e})=>{await k(h(e).optionAt(1)).toHaveAttribute(`aria-disabled`,`true`),await k(h(e).optionAt(1).tabIndex).toBe(-1)}})).test(`the arrow keys skip a disabled option and a click on it does nothing`,async({args:e,canvasElement:t})=>{await j.click(h(t).optionAt(1)),await k(e.onValueChange).not.toHaveBeenCalled(),h(t).optionAt(0).focus(),await j.keyboard(`{ArrowRight}`),await k(h(t).optionAt(2)).toHaveFocus(),await j.keyboard(`{ArrowLeft}`),await k(h(t).optionAt(0)).toHaveFocus(),await k(e.onValueChange).toHaveBeenLastCalledWith(`day`)}),G={width:320},K=[{value:`all`,label:`All plants of the greenhouse`,count:14031},{value:`ready`,label:`Ready to ship`,count:12874},{value:`water`,label:`Needs water before shipping`,count:1157}],(q=F.story({args:{options:K},render:e=>O.jsx(`div`,{style:G,children:O.jsx(P,{...e})}),play:async({canvasElement:e})=>{let t=h(e).root();await k(t.getBoundingClientRect().width).toBe(320),await k(t.scrollWidth).toBeGreaterThan(t.clientWidth)}})).test(`the root asks for a thin scrollbar and the options keep their height`,async({canvasElement:e})=>{let t=h(e).root(),n=getComputedStyle(t),r=Number.parseFloat(n.paddingTop)+Number.parseFloat(n.paddingBottom)+Number.parseFloat(n.borderTopWidth)+Number.parseFloat(n.borderBottomWidth);await k(n.scrollbarWidth).toBe(`thin`),await k(h(e).optionAt(0).offsetHeight).toBe(Number.parseFloat(n.minHeight)-r),await k(t.scrollHeight).toBeLessThanOrEqual(t.clientHeight)}),q.test(`the row scrolls sideways and never wraps`,async({canvasElement:e})=>{let t=new Set(h(e).options().map(e=>e.getBoundingClientRect().top));await k(t.size).toBe(1),await k([...e.querySelectorAll(`.ui-segmented__label`)].map(e=>e.getClientRects().length)).toEqual([1,1,1])}),q.test(`End scrolls the last option into view with its focus ring unclipped`,async({canvasElement:e})=>{h(e).optionAt(0).focus(),await j.keyboard(`{End}`);let t=h(e).root(),n=t.getBoundingClientRect(),r=h(e).optionAt(2),i=r.getBoundingClientRect(),a=getComputedStyle(r),o=Number.parseFloat(a.outlineWidth)+Number.parseFloat(a.outlineOffset);await k(r).toHaveFocus(),await k(t.scrollLeft).toBeGreaterThan(0),await k([i.left-o>=n.left+t.clientLeft,i.right+o<=n.left+t.clientLeft+t.clientWidth]).toEqual([!0,!0])}),J=F.story({tags:[`!dev`],play:async({canvasElement:e})=>{let t=[`.ui-segmented`,`.ui-segmented__option`,`.ui-segmented__label`,`.ui-segmented__reserve`,`.ui-segmented__count`].map(t=>e.querySelector(t));await k(t.filter(e=>e===null)).toEqual([]),await k(new Set(t).size).toBe(t.length)}}),(Y=F.story({tags:[`!dev`],render:()=>O.jsx(d,{children:O.jsx(T,{label:`Show plants`,options:N,value:`all`})}),play:async({canvasElement:e})=>{let[t,n]=M(e).getAllByRole(`group`);await k(t).toHaveAttribute(`data-mode`,`light`),await k(n).toHaveAttribute(`data-mode`,`dark`),await k(h(e).groups()).toHaveLength(2)}})).test(`every label and count meets AA on its fill in both modes, the checked one on surface-2`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-segmented__label, .ui-segmented__count`)].map(l);await k(t).toHaveLength(12),await k(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),X={display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--ui-gap)`,maxWidth:980,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},Z=F.story({tags:[`!dev`],render:()=>O.jsxs(`section`,{"aria-label":`Unsold plants`,style:X,children:[O.jsx(`h2`,{style:{margin:0,fontSize:`var(--ui-fs)`},children:`Unsold plants`}),O.jsx(P,{label:`Show plants`,options:N,value:`all`})]}),play:async({canvasElement:e})=>{let t=M(e).getByRole(`region`,{name:`Unsold plants`});await k(h(t).options()).toHaveLength(3),await k(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),Q=[`Default`,`Uncontrolled`,`NoneChecked`,`Disabled`,`NarrowBox`,`AllParts`,`BothModes`,`InContext`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <div>
            <Controlled {...properties} />
            <References />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const group = segmentedHarness(canvasElement).group('Show plants');
        await expect(segmentedHarness(group).options()).toHaveLength(3);
        await expect(
            segmentedHarness(group).option('All 2,571'),
        ).toBeInTheDocument();
    },
})`,...z.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { value: undefined, defaultValue: 'ready' },
    play: async ({ canvasElement }) => {
        await expect(checkedOf(canvasElement)).toEqual([
            'false',
            'true',
            'false',
        ]);
    },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { value: undefined },
    play: async ({ canvasElement }) => {
        await expect(checkedOf(canvasElement)).toEqual([
            'false',
            'false',
            'false',
        ]);
        await expect(
            segmentedHarness(canvasElement)
                .options()
                .map((radio) => radio.tabIndex),
        ).toEqual([0, -1, -1]);
    },
})`,...H.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: 'Time range', options: WITH_DISABLED, value: 'day' },
    render: (properties) => <Controlled {...properties} />,
    play: async ({ canvasElement }) => {
        await expect(
            segmentedHarness(canvasElement).optionAt(1),
        ).toHaveAttribute('aria-disabled', 'true');
        await expect(segmentedHarness(canvasElement).optionAt(1).tabIndex).toBe(
            -1,
        );
    },
})`,...W.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { options: LONG },
    render: (properties) => (
        <div style={NARROW_BOX}>
            <Controlled {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const root = segmentedHarness(canvasElement).root();
        await expect(root.getBoundingClientRect().width).toBe(320);
        await expect(root.scrollWidth).toBeGreaterThan(root.clientWidth);
    },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-segmented',
            '.ui-segmented__option',
            '.ui-segmented__label',
            '.ui-segmented__reserve',
            '.ui-segmented__count',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <SegmentedControl label="Show plants" options={SHOW} value="all" />
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(segmentedHarness(canvasElement).groups()).toHaveLength(2);
    },
})`,...Y.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <section aria-label="Unsold plants" style={SCREEN}>
            <h2 style={{ margin: 0, fontSize: 'var(--ui-fs)' }}>
                Unsold plants
            </h2>
            <Controlled label="Show plants" options={SHOW} value="all" />
        </section>
    ),
    play: async ({ canvasElement }) => {
        const section = within(canvasElement).getByRole('region', {
            name: 'Unsold plants',
        });
        await expect(segmentedHarness(section).options()).toHaveLength(3);
        await expect(section.scrollWidth).toBeLessThanOrEqual(
            section.clientWidth,
        );
    },
})`,...Z.input.parameters?.docs?.source}}}})))()}export{ee as a,Z as i,Y as n,$ as o,z as r,J as t};