import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Button-D4mNRSzA.js";import{n as d,t as f}from"./contrastRatio-BVbdXLEg.js";import{n as p,t as m}from"./Input-BL3Qok6e.js";import{n as h,t as g}from"./Card-CCCtTeO6.js";import{i as _,n as v,r as y,t as b}from"./Field-7Kh1C-MR.js";var x,S,C;function w(){return(w=e((()=>{x=(e,t)=>{let n=e.querySelector(t);if(n===null)throw Error(`No ${t} under the canvas`);return n},S=(e,t)=>[...e.querySelectorAll(t)],C=e=>({field:()=>x(e,`.ui-field`),fields:()=>S(e,`.ui-field`),label:()=>x(e,`.ui-label`),labels:()=>S(e,`.ui-label`),hint:()=>x(e,`.ui-hint:not(.ui-hint--error)`),hints:()=>S(e,`.ui-hint`),error:()=>x(e,`.ui-hint--error`),errors:()=>S(e,`.ui-hint--error`)})})))()}var T=t({AllParts:()=>G,BothModes:()=>K,Default:()=>z,Disabled:()=>H,InContext:()=>J,Invalid:()=>V,LongContent:()=>W,WithHint:()=>B,__namedExportsOrder:()=>Y}),E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{o(),d(),s(),r(),l(),h(),p(),w(),y(),v(),E=n(),i(),{expect:D,userEvent:O,within:k}=__STORYBOOK_MODULE_TEST__,A=`grower/plant, as on the packet`,j=`hillside/lavendr is not in the catalogue. Check the spelling of the plant.`,M=`hillside-seeds/greenhousetemperatureanddaylightmixture`,N=`Closed while the greenhouse counts its stock`,P=a.meta({title:`Core/Field`,component:b,args:{label:`Seed packet`,children:E.jsx(m,{placeholder:`grower/plant`})},decorators:[e=>E.jsx(`div`,{style:{maxWidth:360},children:E.jsx(e,{})})]}),F={display:`flex`,flexDirection:`column`,gap:16},I={width:240},L=E.jsx(b,{label:`Seed packet`,hint:A,error:j,children:E.jsx(m,{defaultValue:`hillside/lavendr`})}),R=E.jsx(b,{label:`Pot size`,hint:`Leave empty for the 9 cm pot`,children:E.jsx(m,{placeholder:`9 cm`})}),(z=P.story({play:async({canvasElement:e})=>{let t=_(e).textbox(`Seed packet`);await D(t).not.toHaveAttribute(`aria-describedby`),await D(t).not.toHaveAttribute(`aria-invalid`)}})).test(`a double click on the label selects none of its text`,async({canvasElement:e})=>{let t=C(e).label(),n=new MouseEvent(`mousedown`,{bubbles:!0,cancelable:!0,detail:2});t.dispatchEvent(n),await D(n.defaultPrevented).toBe(!0)}),B=P.story({args:{hint:A},play:async({canvasElement:e})=>{let t=_(e).textbox(`Seed packet`);await D(t).toHaveAccessibleDescription(A),await D(t).not.toHaveAttribute(`aria-invalid`,`true`)}}),V=P.story({args:{hint:A,error:j,children:E.jsx(m,{defaultValue:`hillside/lavendr`})},play:async({canvasElement:e})=>{let t=_(e).textbox(`Seed packet`);await D(t).toBeInvalid(),await D(t).toHaveAccessibleDescription(`${A} ${j}`)}}),H=P.story({args:{label:`Pot size`,hint:N,disabled:!0,children:E.jsx(m,{defaultValue:`9 cm`})},play:async({canvasElement:e})=>{let t=_(e).textbox(`Pot size`);await D(t).toBeDisabled(),await D(t).toHaveAccessibleDescription(N)}}),U=`${M} is not in the catalogue. Check the spelling of the plant.`,(W=P.story({args:{hint:A,error:U,children:E.jsx(m,{defaultValue:M})},play:async({canvasElement:e})=>{let t=_(e).textbox(`Seed packet`),n=C(e).error();await D(t).toHaveAccessibleDescription(`${A} ${U}`),await D(getComputedStyle(n).maxWidth).not.toBe(`none`),await D(n.getBoundingClientRect().height).toBeGreaterThan(Number.parseFloat(getComputedStyle(n).lineHeight)*1.5)}})).test(`a long unbroken value wraps inside a phone-width column`,{render:e=>E.jsx(`div`,{style:I,children:E.jsx(b,{...e})})},async({canvasElement:e})=>{let t=C(e).error();await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),G=P.story({tags:[`!dev`],render:()=>L,play:async({canvasElement:e})=>{let t=[`.ui-field`,`.ui-label`,`.ui-hint`,`.ui-hint--error`].map(t=>e.querySelector(t));await D(t.filter(e=>e===null)).toEqual([]),await D(new Set(t).size).toBe(4)}}),(K=P.story({tags:[`!dev`],render:()=>E.jsx(c,{children:E.jsxs(`div`,{style:F,children:[L,R]})}),play:async({canvasElement:e})=>{let[t,n]=k(e).getAllByRole(`group`);await D(t).toHaveAttribute(`data-mode`,`light`),await D(n).toHaveAttribute(`data-mode`,`dark`),await D(t?.querySelectorAll(`.ui-field`)??[]).toHaveLength(2),await D(n?.querySelectorAll(`.ui-field`)??[]).toHaveLength(2)}})).test(`labels, hints and errors meet AA on the page in both modes`,async({canvasElement:e})=>{let t=C(e),n=[...t.labels(),...t.hints()].map(f);await D(n).toHaveLength(10),await D(Math.min(...n)).toBeGreaterThanOrEqual(4.5)}),q=E.jsx(`form`,{"aria-label":`Order seeds`,noValidate:!0,onSubmit:e=>e.preventDefault(),style:{maxWidth:480},children:E.jsx(g,{title:`Order seeds`,foot:E.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[E.jsx(u,{type:`submit`,variant:`primary`,children:`Order seeds`}),E.jsx(u,{variant:`ghost`,children:`Cancel`})]}),children:E.jsxs(`div`,{style:F,children:[L,R,E.jsx(b,{label:`Shelf address`,hint:N,disabled:!0,children:E.jsx(m,{defaultValue:`north-greenhouse/bench-4/seedlings-and-cuttings`})})]})})}),(J=P.story({tags:[`!dev`],render:()=>q,play:async({canvasElement:e})=>{let t=k(e).getByRole(`form`,{name:`Order seeds`}),n=C(t),r=_(t);await D(n.fields()).toHaveLength(3),await D(n.errors()).toHaveLength(1);let i=r.textbox(`Seed packet`);await D(i).toBeInvalid(),await D(i).toHaveAccessibleDescription(`${A} ${j}`),await D(r.textbox(`Shelf address`)).toBeDisabled(),await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`Tab reaches the controls in reading order`,async()=>{let e=await[1,2,3,4].reduce(async e=>{let t=await e;await O.tab();let n=document.activeElement;return[...t,n instanceof HTMLInputElement?n.labels?.[0]?.textContent??``:n?.textContent??``]},Promise.resolve([]));await D(e).toEqual([`Seed packet`,`Pot size`,`Order seeds`,`Cancel`])}),J.test(`at a phone width nothing overflows`,{render:()=>E.jsx(`div`,{style:I,children:q})},async({canvasElement:e})=>{let t=k(e).getByRole(`form`,{name:`Order seeds`}),n=t.getBoundingClientRect().right;await D(C(t).fields().filter(e=>e.getBoundingClientRect().right>n)).toEqual([]),await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),Y=[`Default`,`WithHint`,`Invalid`,`Disabled`,`LongContent`,`AllParts`,`BothModes`,`InContext`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Seed packet');
        await expect(input).not.toHaveAttribute('aria-describedby');
        await expect(input).not.toHaveAttribute('aria-invalid');
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { hint: HINT },
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Seed packet');
        await expect(input).toHaveAccessibleDescription(HINT);
        await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        hint: HINT,
        error: ERROR,
        children: <Input defaultValue="hillside/lavendr" />,
    },
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Seed packet');
        await expect(input).toBeInvalid();
        await expect(input).toHaveAccessibleDescription(\`\${HINT} \${ERROR}\`);
    },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        label: 'Pot size',
        hint: LOCKED,
        disabled: true,
        children: <Input defaultValue="9 cm" />,
    },
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Pot size');
        await expect(input).toBeDisabled();
        await expect(input).toHaveAccessibleDescription(LOCKED);
    },
})`,...H.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        hint: HINT,
        error: LONG_ERROR,
        children: <Input defaultValue={LONG} />,
    },
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Seed packet');
        const error = fieldHarness(canvasElement).error();
        await expect(input).toHaveAccessibleDescription(
            \`\${HINT} \${LONG_ERROR}\`,
        );
        await expect(getComputedStyle(error).maxWidth).not.toBe('none');
        await expect(error.getBoundingClientRect().height).toBeGreaterThan(
            Number.parseFloat(getComputedStyle(error).lineHeight) * 1.5,
        );
    },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => invalid,
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-field',
            '.ui-label',
            '.ui-hint',
            '.ui-hint--error',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(4);
    },
})`,...G.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <div style={COLUMN}>
                {invalid}
                {potSize}
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-field') ?? []).toHaveLength(
            2,
        );
        await expect(dark?.querySelectorAll('.ui-field') ?? []).toHaveLength(2);
    },
})`,...K.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => orderSeeds,
    play: async ({ canvasElement }) => {
        const form = within(canvasElement).getByRole('form', {
            name: 'Order seeds',
        });
        const fields = fieldHarness(form);
        const inputs = inputHarness(form);
        await expect(fields.fields()).toHaveLength(3);
        await expect(fields.errors()).toHaveLength(1);
        const packet = inputs.textbox('Seed packet');
        await expect(packet).toBeInvalid();
        await expect(packet).toHaveAccessibleDescription(\`\${HINT} \${ERROR}\`);
        await expect(inputs.textbox('Shelf address')).toBeDisabled();
        await expect(form.scrollWidth).toBeLessThanOrEqual(form.clientWidth);
    },
})`,...J.input.parameters?.docs?.source}}}})))()}export{J as a,T as i,K as n,X as o,z as r,G as t};