import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as ee}from"./iframe-ZhRs7Ns5.js";import{n as te,t as ne}from"./ModeSplit-MEwo-4ux.js";import{n as o,t as s}from"./Button-D4mNRSzA.js";import{a as c,i as l,n as u,r as d,t as f}from"./contrastRatio-BVbdXLEg.js";import{n as re,t as p}from"./Input-BL3Qok6e.js";import{n as m,t as h}from"./Card-CCCtTeO6.js";import{i as g,n as _,r as v,t as y}from"./Field-7Kh1C-MR.js";var b=t({AllParts:()=>J,BothModes:()=>Y,Default:()=>V,Disabled:()=>U,InContext:()=>Z,Invalid:()=>W,Leading:()=>q,LongContent:()=>K,Password:()=>H,ReadOnly:()=>G,__namedExportsOrder:()=>Q}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),u(),te(),r(),c(),o(),m(),_(),v(),re(),x=n(),i(),{expect:S,fn:C,userEvent:w,within:T}=__STORYBOOK_MODULE_TEST__,E=`https://plant-shop.example/growers/hillside-seeds/lavender/spring-price-list/seedlings-and-cuttings`,D=`grower/plant, as on the packet`,O=`hillside/lavendr is not in the catalogue. Check the spelling of the plant.`,k=`Set when the order was placed`,A=a.meta({title:`Core/Input`,component:p,args:{"aria-label":`Seed packet`,placeholder:`grower/plant`,onChange:C()},decorators:[e=>x.jsx(`div`,{style:{maxWidth:360},children:x.jsx(e,{})})]}),j={display:`flex`,flexDirection:`column`,gap:16},M={display:`flex`,flexWrap:`wrap`,gap:8},N={width:240},P=C(),F=C(),I={"--ui-input-bg":`rgb(1, 2, 3)`},L=x.jsx(y,{label:`Seed packet`,hint:D,error:O,children:x.jsx(p,{defaultValue:`hillside/lavendr`})}),R=x.jsxs(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,fill:`none`,children:[x.jsx(`circle`,{cx:`6`,cy:`6`,r:`4.25`,stroke:`currentColor`,strokeWidth:`1.5`}),x.jsx(`path`,{d:`M9.25 9.25 12.5 12.5`,stroke:`currentColor`,strokeWidth:`1.5`})]}),z=x.jsx(y,{label:`Seed packet`,hint:k,children:x.jsx(p,{readOnly:!0,defaultValue:`hillside/lavender`})}),B=x.jsx(y,{label:`Pot size`,hint:`Leave empty for the 9 cm pot`,children:x.jsx(p,{defaultValue:`9 cm`})}),(V=A.story({play:async({canvasElement:e})=>{await S(g(e).textbox(`Seed packet`)).toHaveValue(``)}})).test(`a width in style sizes the field, so a sibling sits right after it`,{render:e=>x.jsxs(`div`,{style:{display:`flex`,gap:8},children:[x.jsx(p,{...e,style:{width:80}}),x.jsx(s,{children:`Add`})]})},async({canvasElement:e})=>{let t=T(e),n=g(e).textbox(`Seed packet`);await S(n.getBoundingClientRect().width).toBe(80),await S(t.getByRole(`button`,{name:`Add`}).getBoundingClientRect().left).toBe(n.getBoundingClientRect().right+8)}),V.test(`a hook set in style reaches the input`,{args:{style:I}},async({canvasElement:e})=>{await S(getComputedStyle(g(e).textbox(`Seed packet`)).backgroundColor).toBe(`rgb(1, 2, 3)`)}),V.test(`a valid Input shows no mark`,async({canvasElement:e})=>{let t=g(e).mark();await S(t).not.toBeNull(),await S(t).not.toBeVisible()}),V.test(`typing calls onChange once per key`,async({args:e,canvasElement:t})=>{let n=g(t).textbox(`Seed packet`);await w.type(n,`storefront`),await S(n).toHaveValue(`storefront`),await S(e.onChange).toHaveBeenCalledTimes(10)}),V.test(`typing calls onValueChange with the value so far, after onChange`,{args:{onChange:P,onValueChange:F}},async({canvasElement:e})=>{await w.type(g(e).textbox(`Seed packet`),`fe`),await S(F).toHaveBeenLastCalledWith(`fe`,S.objectContaining({type:`change`})),await S(Math.max(...P.mock.invocationCallOrder)).toBeLessThan(Math.max(...F.mock.invocationCallOrder))}),H=A.story({args:{type:`password`,"aria-label":`Door code`,placeholder:void 0},play:async({canvasElement:e})=>{let t=g(e).input();await S(t).toHaveAttribute(`type`,`password`)}}),(U=A.story({args:{disabled:!0},play:async({canvasElement:e})=>{await S(g(e).textbox(`Seed packet`)).toBeDisabled()}})).test(`a disabled field with an error shows no mark`,{render:()=>x.jsx(y,{label:`Seed packet`,error:O,disabled:!0,children:x.jsx(p,{defaultValue:`hillside/lavendr`})})},async({canvasElement:e})=>{await S(g(e).mark()).not.toBeVisible()}),U.test(`Tab passes over it`,async({canvasElement:e})=>{await w.tab(),await S(document.activeElement).not.toBe(g(e).textbox(`Seed packet`))}),(W=A.story({render:()=>L,play:async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);await S(t).toBeInvalid(),await S(t).toHaveAccessibleName(`Seed packet`),await S(t).toHaveAccessibleDescription(S.stringContaining(`${D} ${O}`))}})).test(`a caller's description joins Field's`,{render:()=>x.jsxs(x.Fragment,{children:[x.jsx(`p`,{id:`packet-help`,children:`Printed on the front of the packet`}),x.jsx(y,{label:`Seed packet`,hint:D,error:O,children:x.jsx(p,{"aria-describedby":`packet-help`,defaultValue:`hillside/lavendr`})})]})},async({canvasElement:e})=>{await S(g(e).textbox(`Seed packet`)).toHaveAccessibleDescription(`Printed on the front of the packet ${D} ${O}`)}),W.test(`shows the mark, and the name, description and state stay as without it`,async({canvasElement:e})=>{let t=g(e).mark();await S(t).toBeVisible(),await S(t).toHaveAttribute(`aria-hidden`,`true`);let n=g(e).textbox(`Seed packet`);await S(n).toHaveAccessibleName(`Seed packet`),await S(n).toHaveAccessibleDescription(`${D} ${O}`),await S(n).toHaveAttribute(`aria-invalid`,`true`)}),W.test(`a width in style keeps the mark inside the field`,{render:()=>x.jsx(y,{label:`Seed packet`,hint:D,error:O,children:x.jsx(p,{defaultValue:`hillside/lavendr`,style:{width:120}})})},async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`),n=g(e).mark();await S(t.getBoundingClientRect().width).toBe(120),await S(n.getBoundingClientRect().right).toBeLessThan(t.getBoundingClientRect().right)}),(G=A.story({render:()=>z,play:async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);await w.tab(),await S(t).toHaveFocus(),await S(t).toHaveAccessibleDescription(k)}})).test(`typing leaves the value`,async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);await w.type(t,`x`),await S(t).toHaveValue(`hillside/lavender`)}),G.test(`drops the edge`,async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);t.blur(),await S(d(getComputedStyle(t).borderTopColor)).toBe(0)}),(K=A.story({args:{defaultValue:E},render:e=>x.jsx(`div`,{"data-testid":`frame`,style:{width:240},children:x.jsx(p,{...e})}),play:async({canvasElement:e})=>{let t=T(e),n=g(e).textbox(`Seed packet`);await S(n).toHaveValue(E),await S(n.getBoundingClientRect().width).toBeLessThanOrEqual(t.getByTestId(`frame`).getBoundingClientRect().width)}})).test(`with an error the value stops before the mark`,{render:e=>x.jsx(`div`,{"data-testid":`frame`,style:{width:240},children:x.jsx(y,{label:`Seed packet`,error:O,children:x.jsx(p,{...e,"aria-label":void 0})})})},async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`),n=g(e).mark(),r=t.getBoundingClientRect().right-Number.parseFloat(getComputedStyle(t).paddingRight)-Number.parseFloat(getComputedStyle(t).borderRightWidth);await S(n).toBeVisible(),await S(r).toBeLessThanOrEqual(n.getBoundingClientRect().left),await S(t.scrollWidth).toBeGreaterThan(t.clientWidth)}),(q=A.story({args:{type:`search`,"aria-label":`Search plants`,placeholder:`Search plants`,leading:R},play:async({canvasElement:e})=>{let t=T(e).getByRole(`searchbox`),n=e.querySelector(`.ui-input__leading`);await S(n).toHaveAttribute(`aria-hidden`,`true`),await S(t).toHaveAccessibleName(`Search plants`)}})).test(`the value starts after the glyph, and typing still calls onValueChange`,{args:{onValueChange:F}},async({canvasElement:e})=>{let t=T(e).getByRole(`searchbox`),n=e.querySelector(`.ui-input__leading`),r=t.getBoundingClientRect().left+Number.parseFloat(getComputedStyle(t).borderLeftWidth)+Number.parseFloat(getComputedStyle(t).paddingLeft);await S(r).toBeGreaterThan(n?.getBoundingClientRect().right??1/0),await w.type(t,`fer`),await S(F).toHaveBeenLastCalledWith(`fer`,S.objectContaining({type:`change`}))}),q.test(`a disabled Input fades its glyph with it`,{args:{disabled:!0}},async({canvasElement:e})=>{let t=e.querySelector(`.ui-input__leading`);await S(Number(getComputedStyle(t??e).opacity)).toBeLessThan(1)}),J=A.story({tags:[`!dev`],render:()=>x.jsx(y,{label:`Seed packet`,hint:D,error:O,children:x.jsx(p,{defaultValue:`hillside/lavendr`,leading:R})}),play:async({canvasElement:e})=>{let t=[`.ui-input__frame`,`.ui-input`,`.ui-input__mark`,`.ui-input__leading`].map(t=>e.querySelector(t));await S(t.filter(e=>e===null)).toEqual([]),await S(new Set(t).size).toBe(4),await S(t[2]).toBeVisible()}}),(Y=A.story({tags:[`!dev`],render:()=>x.jsx(ne,{children:x.jsxs(`div`,{style:j,children:[B,x.jsx(y,{label:`Seed packet`,hint:D,children:x.jsx(p,{placeholder:`grower/plant`})}),L,z]})}),play:async({canvasElement:e})=>{let[t,n]=T(e).getAllByRole(`group`);await S(t).toHaveAttribute(`data-mode`,`light`),await S(n).toHaveAttribute(`data-mode`,`dark`),await S(t?.querySelectorAll(`.ui-input`)??[]).toHaveLength(4),await S(n?.querySelectorAll(`.ui-input`)??[]).toHaveLength(4)}})).test(`values, placeholders, edges and invalid marks meet AA and 3:1 in both modes`,async({canvasElement:e})=>{let t=g(e).inputs(),n=t.map(f),r=t.filter(e=>e.placeholder!==``).map(e=>l(getComputedStyle(e,`::placeholder`).color,getComputedStyle(e).backgroundColor)),i=t.filter(e=>!e.readOnly).map(e=>l(getComputedStyle(e).borderTopColor,getComputedStyle(e.closest(`[data-mode]`)??e).backgroundColor)),a=t.filter(e=>e.getAttribute(`aria-invalid`)===`true`).map(e=>l(getComputedStyle(e.nextElementSibling??e).color,getComputedStyle(e).backgroundColor));await S([n.length,r.length,i.length,a.length]).toEqual([8,2,6,2]),await S(Math.min(...n)).toBeGreaterThanOrEqual(4.5),await S(Math.min(...r)).toBeGreaterThanOrEqual(4.5),await S(Math.min(...i)).toBeGreaterThanOrEqual(3),await S(Math.min(...a)).toBeGreaterThanOrEqual(3)}),X=x.jsx(`form`,{"aria-label":`Seed order`,noValidate:!0,onSubmit:e=>e.preventDefault(),style:{maxWidth:480},children:x.jsx(h,{title:`Seed order`,foot:x.jsxs(`div`,{style:M,children:[x.jsx(s,{type:`submit`,variant:`primary`,children:`Save order`}),x.jsx(s,{variant:`ghost`,children:`Cancel`})]}),children:x.jsxs(`div`,{style:j,children:[z,B,x.jsx(y,{label:`Shelf address`,hint:`Greenhouse, bench and tray, counted from the front door`,error:`No free tray at north-greenhouse/bench-4/seedlings-and-cuttings. Pick another bench in the same greenhouse.`,children:x.jsx(p,{defaultValue:`north-greenhouse/bench-4/seedlings-and-cuttings`})}),x.jsx(y,{label:`Door code`,hint:`Five digits for the back door. Leave empty to deliver at the counter`,children:x.jsx(p,{type:`password`,autoComplete:`off`,defaultValue:`40718`})})]})})}),(Z=A.story({tags:[`!dev`],render:()=>X,play:async({canvasElement:e})=>{let t=T(e).getByRole(`form`,{name:`Seed order`}),n=g(e);await S(g(t).inputs()).toHaveLength(4),await S(n.textbox(`Shelf address`)).toBeInvalid(),await S(n.textbox(`Seed packet`)).toHaveAttribute(`readonly`),await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`Tab reaches every field in reading order, the read-only one too`,async()=>{let e=await[1,2,3,4,5,6].reduce(async e=>{let t=await e;await w.tab();let n=document.activeElement;return[...t,n instanceof HTMLInputElement?n.labels?.[0]?.textContent??``:n?.textContent??``]},Promise.resolve([]));await S(e).toEqual([`Seed packet`,`Pot size`,`Shelf address`,`Door code`,`Save order`,`Cancel`])}),Z.test(`at a phone width nothing overflows`,{render:()=>x.jsx(`div`,{style:N,children:X})},async({canvasElement:e})=>{let t=T(e).getByRole(`form`,{name:`Seed order`}),n=t.getBoundingClientRect().right;await S([...t.querySelectorAll(`.ui-field`)].filter(e=>e.getBoundingClientRect().right>n)).toEqual([]),await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),Q=[`Default`,`Password`,`Disabled`,`Invalid`,`ReadOnly`,`LongContent`,`Leading`,`AllParts`,`BothModes`,`InContext`],V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(
            inputHarness(canvasElement).textbox('Seed packet'),
        ).toHaveValue('');
    },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        type: 'password',
        'aria-label': 'Door code',
        placeholder: undefined,
    },
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).input();
        await expect(input).toHaveAttribute('type', 'password');
    },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true },
    play: async ({ canvasElement }) => {
        await expect(
            inputHarness(canvasElement).textbox('Seed packet'),
        ).toBeDisabled();
    },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => invalid,
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Seed packet');
        await expect(input).toBeInvalid();
        await expect(input).toHaveAccessibleName('Seed packet');
        // Containing, so the joined-description test's override holds too.
        await expect(input).toHaveAccessibleDescription(
            expect.stringContaining(\`\${HINT} \${ERROR}\`),
        );
    },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => readOnly,
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).textbox('Seed packet');
        await userEvent.tab();
        await expect(input).toHaveFocus();
        await expect(input).toHaveAccessibleDescription(FIXED);
    },
})`,...G.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { defaultValue: LONG_URL },
    render: (properties) => (
        <div data-testid="frame" style={{ width: 240 }}>
            <Input {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = inputHarness(canvasElement).textbox('Seed packet');
        await expect(input).toHaveValue(LONG_URL);
        await expect(input.getBoundingClientRect().width).toBeLessThanOrEqual(
            canvas.getByTestId('frame').getBoundingClientRect().width,
        );
    },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        type: 'search',
        'aria-label': 'Search plants',
        placeholder: 'Search plants',
        leading: searchGlyph,
    },
    play: async ({ canvasElement }) => {
        const input = within(canvasElement).getByRole('searchbox');
        const glyph = canvasElement.querySelector('.ui-input__leading');
        await expect(glyph).toHaveAttribute('aria-hidden', 'true');
        await expect(input).toHaveAccessibleName('Search plants');
    },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <Field label="Seed packet" hint={HINT} error={ERROR}>
            <Input defaultValue="hillside/lavendr" leading={searchGlyph} />
        </Field>
    ),
    play: async ({ canvasElement }) => {
        const parts = [
            '.ui-input__frame',
            '.ui-input',
            '.ui-input__mark',
            '.ui-input__leading',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(parts.filter((part) => part === null)).toEqual([]);
        await expect(new Set(parts).size).toBe(4);
        await expect(parts[2]).toBeVisible();
    },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <div style={COLUMN}>
                {potSize}
                <Field label="Seed packet" hint={HINT}>
                    <Input placeholder="grower/plant" />
                </Field>
                {invalid}
                {readOnly}
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-input') ?? []).toHaveLength(
            4,
        );
        await expect(dark?.querySelectorAll('.ui-input') ?? []).toHaveLength(4);
    },
})`,...Y.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => seedOrder,
    play: async ({ canvasElement }) => {
        const form = within(canvasElement).getByRole('form', {
            name: 'Seed order',
        });
        const inputs = inputHarness(canvasElement);
        await expect(inputHarness(form).inputs()).toHaveLength(4);
        await expect(inputs.textbox('Shelf address')).toBeInvalid();
        await expect(inputs.textbox('Seed packet')).toHaveAttribute('readonly');
        await expect(form.scrollWidth).toBeLessThanOrEqual(form.clientWidth);
    },
})`,...Z.input.parameters?.docs?.source}}}})))()}export{b as a,Z as i,Y as n,q as o,V as r,$ as s,J as t};