import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{i as c,n as l,t as u}from"./contrastRatio-BVbdXLEg.js";import{n as d,t as f}from"./ModeSplit-G9fI_m38.js";import{n as p,t as m}from"./Button-DfRQVCBl.js";var h,g,_;function v(){return(v=e((()=>{s(),a(),{within:h}=__STORYBOOK_MODULE_TEST__,g=(e,t)=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n},_=e=>{let t=t=>t?.closest(`.ui-checkbox`)??g(e,`.ui-checkbox`);return{checkbox:t=>h(e).getByRole(`checkbox`,t===void 0?{}:{name:t}),checkboxes:()=>h(e).getAllByRole(`checkbox`),row:t,mark:e=>g(t(e),`.ui-checkbox__mark`),label:()=>g(e,`.ui-checkbox__label`),labels:()=>[...e.querySelectorAll(`.ui-checkbox__label`)]}}})))()}var y,b,x,S;function C(){return(C=e((()=>{y=r(),b=n(),x=e=>{e.preventDefault(),e.stopPropagation()},S=({label:e,name:t,checked:n,defaultChecked:r,disabled:i=!1,describedBy:a,onCheckedChange:o})=>{let s=y.useRef(null),c=i&&a!==void 0;return y.useEffect(()=>{n!==void 0&&s.current&&(s.current.defaultChecked=n)},[n]),b.jsxs(`label`,{className:`ui-checkbox`,children:[b.jsx(`input`,{ref:s,type:`checkbox`,className:`ui-checkbox__box`,name:c?void 0:t,...n===void 0?{defaultChecked:r}:{checked:n},disabled:i&&!c,"aria-disabled":c||void 0,"aria-describedby":a,onClickCapture:c?x:void 0,onClick:e=>o?.(e.currentTarget.checked),onChange:()=>{}}),b.jsx(`span`,{className:`ui-checkbox__mark`,"aria-hidden":`true`}),b.jsx(`span`,{className:`ui-checkbox__label`,children:e})]})}})))()}var w=t({AllParts:()=>V,BothModes:()=>U,Checked:()=>I,Default:()=>F,Disabled:()=>L,DisabledChecked:()=>R,DisabledWithReason:()=>z,InContext:()=>q,LongContent:()=>B,__namedExportsOrder:()=>J}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{s(),l(),d(),i(),v(),p(),C(),T=n(),a(),{expect:E,fn:D,userEvent:O,within:k}=__STORYBOOK_MODULE_TEST__,A=`Email me the order list`,j=`Order every seedling again when the greenhouse shelf for the summer range runs empty`,M=`checkbox-reason`,N=`The returns desk opens in June.`,P=o.meta({title:`Core/Checkbox`,component:S,args:{label:A,onCheckedChange:D()}}),(F=P.story({play:async({canvasElement:e})=>{await E(_(e).checkbox(A)).not.toBeChecked()}})).test(`a click ticks it and Space clears it, each reported once`,async({args:e,canvasElement:t})=>{let n=_(t).checkbox(A);await O.click(n),await E(n).toBeChecked(),await E(e.onCheckedChange).toHaveBeenLastCalledWith(!0),await O.keyboard(` `),await E(n).not.toBeChecked(),await E(e.onCheckedChange).toHaveBeenCalledTimes(2)}),F.test(`a click on the label text flips it once`,async({args:e,canvasElement:t})=>{await O.click(_(t).label()),await E(_(t).checkbox(A)).toBeChecked(),await E(e.onCheckedChange).toHaveBeenCalledTimes(1)}),F.test(`the row meets the 24px target size`,async({canvasElement:e})=>{await E(_(e).row().getBoundingClientRect().height).toBeGreaterThanOrEqual(24)}),F.test(`Tab draws the focus ring round the box, not the row`,async({canvasElement:e})=>{let t=_(e);await O.tab();let n=getComputedStyle(t.checkbox(A));await E(t.checkbox(A)).toHaveFocus(),await E([n.outlineStyle,n.outlineWidth,n.outlineOffset]).toEqual([`solid`,`2px`,`2px`]),await E(getComputedStyle(t.row()).outlineStyle).toBe(`none`)}),(I=P.story({args:{defaultChecked:!0},play:async({canvasElement:e})=>{let t=_(e);await E(t.checkbox(A)).toBeChecked(),await E(t.mark()).toBeVisible()}})).test(`clearing it takes the tick away`,async({canvasElement:e})=>{let t=_(e);await O.click(t.checkbox(A)),await E(t.mark()).not.toBeVisible()}),I.test(`a hook on an ancestor sets the ticked fill`,{render:e=>T.jsxs(`div`,{style:{"--ui-checkbox-on":`var(--ui-text)`},children:[T.jsx(S,{...e}),T.jsx(`span`,{"data-testid":`reference`,style:{background:`color-mix(in srgb, var(--ui-text) 100%, var(--ui-bg))`}})]})},async({canvasElement:e})=>{let t=e=>getComputedStyle(e).backgroundColor;await E(t(_(e).checkbox(A))).toBe(t(k(e).getByTestId(`reference`)))}),(L=P.story({args:{disabled:!0},play:async({canvasElement:e})=>{await E(_(e).checkbox(A)).toBeDisabled()}})).test(`a click on the label ticks nothing`,async({args:e,canvasElement:t})=>{let n=_(t);await O.click(n.label()),await E(n.checkbox(A)).not.toBeChecked(),await E(e.onCheckedChange).not.toHaveBeenCalled()}),R=P.story({args:{disabled:!0,defaultChecked:!0},play:async({canvasElement:e})=>{let t=_(e);await E(t.checkbox(A)).toBeDisabled(),await E(t.checkbox(A)).toBeChecked(),await E(t.mark()).toBeVisible()}}),(z=P.story({args:{label:`Include returns`,disabled:!0,describedBy:M},render:e=>T.jsxs(T.Fragment,{children:[T.jsx(S,{...e}),T.jsx(`p`,{id:M,style:{margin:0},children:N})]}),play:async({canvasElement:e})=>{await E(_(e).checkbox(`Include returns`)).toHaveAccessibleDescription(N)}})).test(`Tab reaches it, and Space and a click on the label tick nothing`,async({args:e,canvasElement:t})=>{let n=_(t),r=n.checkbox(`Include returns`);await O.tab(),await E(r).toHaveFocus(),await O.keyboard(` `),await O.click(n.label()),await E(r).not.toBeChecked(),await E(e.onCheckedChange).not.toHaveBeenCalled()}),(B=P.story({args:{label:j},render:e=>T.jsx(`div`,{"data-testid":`frame`,style:{width:320},children:T.jsx(S,{...e})}),play:async({canvasElement:e})=>{let t=_(e).checkbox(j).getBoundingClientRect();await E([t.width,t.height]).toEqual([16,16])}})).test(`the label wraps inside 320px, beside the box and never under it`,async({canvasElement:e})=>{let t=k(e).getByTestId(`frame`),n=_(e),r=n.label();await E(t.scrollWidth).toBeLessThanOrEqual(320),await E(r.getBoundingClientRect().height).toBeGreaterThan(1.5*Number.parseFloat(getComputedStyle(r).lineHeight)),await E(r.getBoundingClientRect().left-n.checkbox(j).getBoundingClientRect().right).toBe(8)}),V=P.story({tags:[`!dev`],render:()=>T.jsx(S,{label:A,defaultChecked:!0}),play:async({canvasElement:e})=>{let t=[`.ui-checkbox`,`.ui-checkbox__box`,`.ui-checkbox__mark`,`.ui-checkbox__label`].map(t=>e.querySelector(t));await E(t.filter(e=>e===null)).toEqual([]),await E(new Set(t).size).toBe(t.length)}}),H={display:`flex`,flexDirection:`column`,alignItems:`flex-start`},(U=P.story({tags:[`!dev`],render:()=>T.jsx(f,{children:T.jsxs(`div`,{style:H,children:[T.jsx(S,{label:A}),T.jsx(S,{label:`Show my shop on the map`,defaultChecked:!0})]})}),play:async({canvasElement:e})=>{let[t,n]=k(e).getAllByRole(`group`);await E(t).toHaveAttribute(`data-mode`,`light`),await E(n).toHaveAttribute(`data-mode`,`dark`),await E(_(e).checkboxes()).toHaveLength(4)}})).test(`labels meet AA, and the edge and the tick meet 3:1, in both modes`,async({canvasElement:e})=>{let t=_(e),n=t.labels().map(u),r=t.checkboxes().map(e=>c(getComputedStyle(e).borderTopColor,getComputedStyle(e.closest(`[data-mode]`)??e).backgroundColor)),i=t.checkboxes().filter(e=>e.checked).map(e=>c(getComputedStyle(t.mark(e),`::before`).borderRightColor,getComputedStyle(e).backgroundColor));await E(n).toHaveLength(4),await E(Math.min(...n)).toBeGreaterThanOrEqual(4.5),await E([r.length,i.length]).toEqual([4,2]),await E(Math.min(...r,...i)).toBeGreaterThanOrEqual(3)}),W={maxWidth:720,padding:`16px 20px`,background:`var(--ui-bg)`,color:`var(--ui-text)`},G={margin:`0 0 6px 24px`,color:`var(--ui-text-2)`,fontSize:`var(--ui-fs-sm)`},K=()=>T.jsxs(`form`,{onSubmit:e=>e.preventDefault(),children:[T.jsx(`h4`,{style:{margin:`0 0 8px`,fontSize:16},children:`Orders`}),T.jsxs(`div`,{style:H,children:[T.jsx(S,{label:A,name:`email`,defaultChecked:!0}),T.jsx(S,{label:`Show my shop on the map`,name:`map`}),T.jsx(S,{label:`Include returns`,name:`returns`,disabled:!0,describedBy:`returns-reason`}),T.jsx(`p`,{id:`returns-reason`,style:G,children:N}),T.jsx(S,{label:j,name:`reorder`})]}),T.jsx(`div`,{style:{marginTop:12},children:T.jsx(m,{type:`submit`,variant:`primary`,children:`Save settings`})})]}),(q=P.story({tags:[`!dev`],render:()=>T.jsx(`div`,{style:W,children:T.jsx(K,{})}),play:async({canvasElement:e})=>{let t=e.querySelector(`form`);await E([...new FormData(t).entries()]).toEqual([[`email`,`on`]])}})).test(`the form sends what is ticked and enabled when it is saved`,async({canvasElement:e})=>{let t=_(e),n=e.querySelector(`form`);await O.click(t.checkbox(A)),await O.click(t.checkbox(j)),await O.click(t.checkbox(`Include returns`)),await E([...new FormData(n).entries()]).toEqual([[`reorder`,`on`]])}),q.test(`at a phone width nothing overflows`,{render:()=>T.jsx(`div`,{"data-testid":`phone`,style:{width:350},children:T.jsx(K,{})})},async({canvasElement:e})=>{let t=k(e).getByTestId(`phone`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),J=[`Default`,`Checked`,`Disabled`,`DisabledChecked`,`DisabledWithReason`,`LongContent`,`AllParts`,`BothModes`,`InContext`],F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(
            checkboxHarness(canvasElement).checkbox(LABEL),
        ).not.toBeChecked();
    },
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { defaultChecked: true },
    play: async ({ canvasElement }) => {
        const boxes = checkboxHarness(canvasElement);
        await expect(boxes.checkbox(LABEL)).toBeChecked();
        await expect(boxes.mark()).toBeVisible();
    },
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true },
    play: async ({ canvasElement }) => {
        await expect(
            checkboxHarness(canvasElement).checkbox(LABEL),
        ).toBeDisabled();
    },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true, defaultChecked: true },
    play: async ({ canvasElement }) => {
        const boxes = checkboxHarness(canvasElement);
        await expect(boxes.checkbox(LABEL)).toBeDisabled();
        await expect(boxes.checkbox(LABEL)).toBeChecked();
        await expect(boxes.mark()).toBeVisible();
    },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Include returns',
        disabled: true,
        describedBy: REASON_ID,
    },
    render: (properties) => (
        <>
            <Checkbox {...properties} />
            <p id={REASON_ID} style={{ margin: 0 }}>
                {REASON}
            </p>
        </>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            checkboxHarness(canvasElement).checkbox('Include returns'),
        ).toHaveAccessibleDescription(REASON);
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { label: LONG_LABEL },
    render: (properties) => (
        <div data-testid="frame" style={{ width: 320 }}>
            <Checkbox {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const box = checkboxHarness(canvasElement)
            .checkbox(LONG_LABEL)
            .getBoundingClientRect();
        await expect([box.width, box.height]).toEqual([16, 16]);
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <Checkbox label={LABEL} defaultChecked />,
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-checkbox',
            '.ui-checkbox__box',
            '.ui-checkbox__mark',
            '.ui-checkbox__label',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...V.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <div style={COLUMN}>
                <Checkbox label={LABEL} />
                <Checkbox label="Show my shop on the map" defaultChecked />
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(checkboxHarness(canvasElement).checkboxes()).toHaveLength(
            4,
        );
    },
})`,...U.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <Settings />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const form = canvasElement.querySelector('form') as HTMLFormElement;
        await expect([...new FormData(form).entries()]).toEqual([
            ['email', 'on'],
        ]);
    },
})`,...q.input.parameters?.docs?.source}}}})))()}export{q as a,F as i,U as n,Y as o,w as r,V as t};