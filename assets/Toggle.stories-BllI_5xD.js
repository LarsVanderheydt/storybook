import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{i as c,n as l,t as u}from"./contrastRatio-BVbdXLEg.js";import{n as d,t as f}from"./ModeSplit-G9fI_m38.js";import{n as p,t as m}from"./Card-BrU5sr3b.js";import{n as h,t as g}from"./cardHarness-B2WXz2Xl.js";import{n as _,t as v}from"./Table-DJ5i0OTG.js";var y,b,x;function S(){return(S=e((()=>{s(),a(),{within:y}=__STORYBOOK_MODULE_TEST__,b=(e,t)=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n},x=e=>({toggle:t=>y(e).getByRole(`switch`,t===void 0?{}:{name:t}),toggles:()=>y(e).getAllByRole(`switch`),row:()=>b(e,`.ui-toggle`),thumb:t=>b(t??e,`.ui-toggle__thumb`),label:()=>b(e,`.ui-toggle__label`),labels:()=>[...e.querySelectorAll(`.ui-toggle__label`)]})})))()}var C,w,T,E;function D(){return(D=e((()=>{C=r(),w=n(),T=(e,t)=>({...t&&{"data-disabled":``},[e?`data-checked`:`data-unchecked`]:``}),E=({label:e,name:t,checked:n,defaultChecked:r=!1,disabled:i=!1,describedBy:a,onCheckedChange:o})=>{let[s,c]=C.useState(r),l=n??s,u=T(l,i),d=C.useRef(null),f=C.useRef(void 0);C.useEffect(()=>{let e=d.current?.form,t=e=>{if(!e.isTrusted)return;clearTimeout(f.current?.timer);let t=window.setTimeout(()=>{f.current=void 0,e.defaultPrevented||c(r)});f.current={event:e,timer:t}};return e?.addEventListener(`reset`,t),()=>e?.removeEventListener(`reset`,t)},[r]);let p=()=>{if(i)return;let e=f.current;clearTimeout(e?.timer),f.current=void 0;let t=n===void 0&&e!==void 0&&!e.event.defaultPrevented;n===void 0&&c(e=>!(t?r:e)),o?.(!(t?r:l))};return w.jsxs(`label`,{className:`ui-toggle`,children:[w.jsx(`button`,{...u,ref:d,type:`button`,role:`switch`,tabIndex:i&&a===void 0?-1:0,"aria-disabled":i||void 0,"aria-checked":l,"aria-describedby":a,className:`ui-toggle__switch`,onClick:p,children:w.jsx(`span`,{...u,className:`ui-toggle__thumb`})}),t!==void 0&&w.jsx(`input`,{type:`hidden`,name:t,value:`on`,disabled:!l||i}),w.jsx(`span`,{className:`ui-toggle__label`,children:e})]})}})))()}var O=t({AllParts:()=>V,BothModes:()=>U,Default:()=>L,Disabled:()=>R,DisabledWithReason:()=>z,InContext:()=>Z,LongContent:()=>B,ReducedMotion:()=>K,__namedExportsOrder:()=>Q}),k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),l(),d(),i(),p(),_(),h(),S(),D(),k=n(),a(),{expect:A,fn:j,userEvent:M,within:N}=__STORYBOOK_MODULE_TEST__,P=o.meta({title:`Core/Toggle`,component:E,args:{label:`Water at night`,onCheckedChange:j()}}),F=`toggle-reason`,I=`The pump rests until the tank is full.`,(L=P.story({play:async({canvasElement:e})=>{await A(x(e).toggle(`Water at night`)).toHaveAttribute(`aria-checked`,`false`)}})).test(`a click turns it on and Space turns it off`,async({args:e,canvasElement:t})=>{let n=x(t).toggle(`Water at night`);await M.click(n),await A(n).toHaveAttribute(`aria-checked`,`true`),await A(e.onCheckedChange).toHaveBeenLastCalledWith(!0),await M.keyboard(` `),await A(n).toHaveAttribute(`aria-checked`,`false`)}),L.test(`the row meets the 24px target size`,async({canvasElement:e})=>{let t=x(e).row();await A(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(24)}),L.test(`Enter flips it too`,async({canvasElement:e})=>{let t=x(e).toggle(`Water at night`);t.focus(),await M.keyboard(`{Enter}`),await A(t).toHaveAttribute(`aria-checked`,`true`)}),L.test(`a click on the label text flips it once`,async({args:e,canvasElement:t})=>{await M.click(x(t).label()),await A(x(t).toggle(`Water at night`)).toHaveAttribute(`aria-checked`,`true`),await A(e.onCheckedChange).toHaveBeenCalledTimes(1)}),(R=P.story({args:{disabled:!0},play:async({canvasElement:e})=>{await A(x(e).toggle(`Water at night`)).toHaveAttribute(`aria-disabled`,`true`)}})).test(`a click flips nothing`,async({args:e,canvasElement:t})=>{let n=x(t).toggle(`Water at night`);await M.click(n),await A(n).toHaveAttribute(`aria-checked`,`false`),await A(e.onCheckedChange).not.toHaveBeenCalled()}),(z=P.story({args:{disabled:!0,describedBy:F},render:e=>k.jsxs(k.Fragment,{children:[k.jsx(`p`,{id:F,children:I}),k.jsx(E,{...e})]}),play:async({canvasElement:e})=>{await A(x(e).toggle(`Water at night`)).toHaveAccessibleDescription(I)}})).test(`Tab reaches it, and Space and a click flip nothing`,async({args:e,canvasElement:t})=>{let n=x(t).toggle(`Water at night`);await M.tab(),await A(n).toHaveFocus(),await M.keyboard(` `),await M.click(n),await A(n).toHaveAttribute(`aria-checked`,`false`),await A(e.onCheckedChange).not.toHaveBeenCalled()}),(B=P.story({args:{label:`Order every seedling again when the greenhouse shelf for the summer range runs empty`},render:e=>k.jsx(`div`,{"data-testid":`frame`,style:{width:320},children:k.jsx(E,{...e})}),play:async({canvasElement:e})=>{let t=x(e).toggle(/summer range runs empty/).getBoundingClientRect();await A([t.width,t.height]).toEqual([28,14])}})).test(`the label wraps inside 320px`,async({canvasElement:e})=>{let t=N(e).getByTestId(`frame`),n=x(e).label();await A(t.scrollWidth).toBeLessThanOrEqual(320),await A(n.getBoundingClientRect().height).toBeGreaterThan(1.5*Number.parseFloat(getComputedStyle(n).lineHeight))}),V=P.story({tags:[`!dev`],render:()=>k.jsx(E,{label:`Water at night`,defaultChecked:!0}),play:async({canvasElement:e})=>{let t=[`.ui-toggle`,`.ui-toggle__switch`,`.ui-toggle__thumb`,`.ui-toggle__label`].map(t=>e.querySelector(t));await A(t.filter(e=>e===null)).toEqual([]),await A(new Set(t).size).toBe(t.length)}}),H={display:`flex`,flexDirection:`column`,alignItems:`flex-start`},(U=P.story({tags:[`!dev`],render:()=>k.jsx(f,{children:k.jsxs(`div`,{style:H,children:[k.jsx(E,{label:`Water at night`}),k.jsx(E,{label:`Open the roof vents`,defaultChecked:!0})]})}),play:async({canvasElement:e})=>{let[t,n]=N(e).getAllByRole(`group`);await A(t).toHaveAttribute(`data-mode`,`light`),await A(n).toHaveAttribute(`data-mode`,`dark`),await A(x(e).toggles()).toHaveLength(4)}})).test(`labels meet AA, and the thumb and track meet 3:1, in both modes`,async({canvasElement:e})=>{let t=x(e),n=t.labels().map(u),r=t.toggles().flatMap(e=>{let n=getComputedStyle(e).backgroundColor;return[c(getComputedStyle(t.thumb(e)).backgroundColor,n),c(n,getComputedStyle(e.closest(`[data-mode]`)??e).backgroundColor)]});await A(n).toHaveLength(4),await A(Math.min(...n)).toBeGreaterThanOrEqual(4.5),await A(r).toHaveLength(8),await A(Math.min(...r)).toBeGreaterThanOrEqual(3)}),W=`prefers-reduced-motion: reduce`,G=(e,t,n)=>e.flatMap(e=>e instanceof CSSStyleRule?n&&t.matches(e.selectorText)?[e.style.transition]:[]:e instanceof CSSGroupingRule?G([...e.cssRules],t,n||e instanceof CSSMediaRule&&e.conditionText.includes(W)):[]),(K=P.story({play:async({canvasElement:e})=>{let t=x(e).toggle(`Water at night`);await A(getComputedStyle(t).transition).toContain(`0.15s`)}})).test(`reduced motion turns the slide and fade off`,async({canvasElement:e})=>{let t=[...document.styleSheets].flatMap(e=>[...e.cssRules]),n=x(e),r=[n.toggle(),n.thumb()];await A(r.map(e=>G(t,e,!1))).toEqual([[`none`],[`none`]])}),q=`A second figure shows the ferns handed back at the counter. They stay in the sales until the pots are checked for damage.`,J=[{key:`name`,header:`Place and shelf`},{key:`sales`,header:`Sales`,numeric:!0},{key:`returns`,header:`Include returns`,numeric:!0,cell:e=>e.returns?.toLocaleString(`en-US`)??`—`}],Y={maxWidth:720,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},X=()=>k.jsxs(m,{title:`Ferns by shelf`,question:q,questionId:`returns-hint`,children:[k.jsx(E,{label:`Include returns`,defaultChecked:!0,describedBy:`returns-hint`}),k.jsx(v,{label:`Sales per shelf`,columns:J,rowHeader:`name`,rowKey:e=>e.name,rows:[{name:`Greenhouse / shelves/seedlings-and-cuttings-on-the-north-bench`,sales:9400,returns:1130},{name:`Greenhouse / shelves/ferns`,sales:172,returns:44},{name:`Market stall / table`,sales:21}]})]}),(Z=P.story({tags:[`!dev`],render:()=>k.jsx(`div`,{style:Y,children:k.jsx(X,{})}),play:async({canvasElement:e})=>{let t=x(e).toggle(`Include returns`),n=g(e).card();await A(t).toHaveAttribute(`aria-checked`,`true`),await A(t).toHaveAccessibleDescription(q),await A(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}})).test(`Tab reaches it and Space turns it off`,async({canvasElement:e})=>{let t=x(e).toggle(`Include returns`);await M.tab(),await A(t).toHaveFocus(),await M.keyboard(` `),await A(t).toHaveAttribute(`aria-checked`,`false`)}),Z.test(`at a phone width nothing overflows`,{render:()=>k.jsx(`div`,{style:{width:358},children:k.jsx(X,{})})},async({canvasElement:e})=>{let t=g(e).card();await A(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),Q=[`Default`,`Disabled`,`DisabledWithReason`,`LongContent`,`AllParts`,`BothModes`,`ReducedMotion`,`InContext`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(
            toggleHarness(canvasElement).toggle('Water at night'),
        ).toHaveAttribute('aria-checked', 'false');
    },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true },
    play: async ({ canvasElement }) => {
        await expect(
            toggleHarness(canvasElement).toggle('Water at night'),
        ).toHaveAttribute('aria-disabled', 'true');
    },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true, describedBy: REASON_ID },
    render: (toggleProperties) => (
        <>
            <p id={REASON_ID}>{REASON}</p>
            <Toggle {...toggleProperties} />
        </>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            toggleHarness(canvasElement).toggle('Water at night'),
        ).toHaveAccessibleDescription(REASON);
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Order every seedling again when the greenhouse shelf for the summer range runs empty',
    },
    render: (properties) => (
        <div data-testid="frame" style={{ width: 320 }}>
            <Toggle {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const toggle = toggleHarness(canvasElement).toggle(
            /summer range runs empty/,
        );
        const box = toggle.getBoundingClientRect();
        await expect([box.width, box.height]).toEqual([28, 14]);
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <Toggle label="Water at night" defaultChecked />,
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-toggle',
            '.ui-toggle__switch',
            '.ui-toggle__thumb',
            '.ui-toggle__label',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...V.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <div style={COLUMN}>
                <Toggle label="Water at night" />
                <Toggle label="Open the roof vents" defaultChecked />
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(toggleHarness(canvasElement).toggles()).toHaveLength(4);
    },
})`,...U.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const toggle = toggleHarness(canvasElement).toggle('Water at night');
        await expect(getComputedStyle(toggle).transition).toContain('0.15s');
    },
})`,...K.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <Shelves />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const toggle = toggleHarness(canvasElement).toggle('Include returns');
        const card = cardHarness(canvasElement).card();
        await expect(toggle).toHaveAttribute('aria-checked', 'true');
        await expect(toggle).toHaveAccessibleDescription(HINT);
        await expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
    },
})`,...Z.input.parameters?.docs?.source}}}})))()}export{O as a,Z as i,U as n,$ as o,L as r,V as t};