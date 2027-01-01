import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as ee}from"./iframe-BjeRMX_h.js";import{a as o,i as s,n as te,r as ne,t as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Button-DfRQVCBl.js";import{n as p,t as m}from"./Card-BrU5sr3b.js";import{n as re,t as h}from"./Input-DlNTiFv3.js";import{i as g,n as _,r as v,t as y}from"./Field-BgGoBaGV.js";var ie=t({AllParts:()=>J,BothModes:()=>Y,Default:()=>V,Disabled:()=>U,InContext:()=>Z,Invalid:()=>W,Leading:()=>q,LongContent:()=>K,Password:()=>H,ReadOnly:()=>G,__namedExportsOrder:()=>Q}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),te(),l(),r(),o(),d(),p(),_(),v(),re(),b=n(),i(),{expect:x,fn:S,userEvent:C,within:w}=__STORYBOOK_MODULE_TEST__,T=`https://plant-shop.example/growers/hillside-seeds/lavender/spring-price-list/seedlings-and-cuttings`,E=`grower/plant, as on the packet`,D=`hillside/lavendr is not in the catalogue. Check the spelling of the plant.`,O=`Set when the order was placed`,k=`Closed while the greenhouse counts its stock`,A=a.meta({title:`Core/Input`,component:h,args:{"aria-label":`Seed packet`,placeholder:`grower/plant`,onChange:S()},decorators:[e=>b.jsx(`div`,{style:{maxWidth:360},children:b.jsx(e,{})})]}),j={display:`flex`,flexDirection:`column`,gap:16},M={display:`flex`,flexWrap:`wrap`,gap:8},N={width:240},P=S(),F=S(),I={"--ui-input-bg":`rgb(1, 2, 3)`},L=b.jsx(y,{label:`Seed packet`,hint:E,error:D,children:b.jsx(h,{defaultValue:`hillside/lavendr`})}),R=b.jsxs(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,fill:`none`,children:[b.jsx(`circle`,{cx:`6`,cy:`6`,r:`4.25`,stroke:`currentColor`,strokeWidth:`1.5`}),b.jsx(`path`,{d:`M9.25 9.25 12.5 12.5`,stroke:`currentColor`,strokeWidth:`1.5`})]}),z=b.jsx(y,{label:`Seed packet`,hint:O,children:b.jsx(h,{readOnly:!0,defaultValue:`hillside/lavender`})}),B=b.jsx(y,{label:`Pot size`,hint:`Leave empty for the 9 cm pot`,children:b.jsx(h,{defaultValue:`9 cm`})}),(V=A.story({args:{"aria-label":void 0},render:e=>b.jsx(y,{label:`Seed packet`,children:b.jsx(h,{...e})}),play:async({canvasElement:e})=>{await x(g(e).textbox(`Seed packet`)).toHaveValue(``)}})).test(`a width in style sizes the field, so a sibling sits right after it`,{args:{"aria-label":`Seed packet`},render:e=>b.jsxs(`div`,{style:{display:`flex`,gap:8},children:[b.jsx(h,{...e,style:{width:80}}),b.jsx(f,{children:`Add`})]})},async({canvasElement:e})=>{let t=w(e),n=g(e).textbox(`Seed packet`);await x(n.getBoundingClientRect().width).toBe(80),await x(t.getByRole(`button`,{name:`Add`}).getBoundingClientRect().left).toBe(n.getBoundingClientRect().right+8)}),V.test(`a hook set in style reaches the input`,{args:{style:I}},async({canvasElement:e})=>{await x(getComputedStyle(g(e).textbox(`Seed packet`)).backgroundColor).toBe(`rgb(1, 2, 3)`)}),V.test(`a valid Input shows no mark`,async({canvasElement:e})=>{let t=g(e).mark();await x(t).not.toBeNull(),await x(t).not.toBeVisible()}),V.test(`typing calls onChange once per key`,async({args:e,canvasElement:t})=>{let n=g(t).textbox(`Seed packet`);await C.type(n,`storefront`),await x(n).toHaveValue(`storefront`),await x(e.onChange).toHaveBeenCalledTimes(10)}),V.test(`typing calls onValueChange with the value so far, after onChange`,{args:{onChange:P,onValueChange:F}},async({canvasElement:e})=>{await C.type(g(e).textbox(`Seed packet`),`fe`),await x(F).toHaveBeenLastCalledWith(`fe`,x.objectContaining({type:`change`})),await x(Math.max(...P.mock.invocationCallOrder)).toBeLessThan(Math.max(...F.mock.invocationCallOrder))}),H=A.story({args:{type:`password`,autoComplete:`off`,"aria-label":void 0,placeholder:void 0},render:e=>b.jsx(y,{label:`Door code`,children:b.jsx(h,{...e})}),play:async({canvasElement:e})=>{let t=g(e).input();await x(t).toHaveAttribute(`type`,`password`),await x(t).toHaveAccessibleName(`Door code`)}}),(U=A.story({args:{"aria-label":void 0},render:e=>b.jsx(y,{label:`Seed packet`,hint:k,disabled:!0,children:b.jsx(h,{...e})}),play:async({canvasElement:e})=>{await x(g(e).textbox(`Seed packet`)).toBeDisabled()}})).test(`a disabled field with an error shows no mark`,{render:()=>b.jsx(y,{label:`Seed packet`,error:D,disabled:!0,children:b.jsx(h,{defaultValue:`hillside/lavendr`})})},async({canvasElement:e})=>{await x(g(e).mark()).not.toBeVisible()}),U.test(`Input's own disabled turns it off without the Field's`,{render:()=>b.jsx(y,{label:`Seed packet`,hint:k,children:b.jsx(h,{disabled:!0})})},async({canvasElement:e})=>{await x(g(e).textbox(`Seed packet`)).toBeDisabled()}),U.test(`its hint says why it is off`,async({canvasElement:e})=>{await x(g(e).textbox(`Seed packet`)).toHaveAccessibleDescription(k)}),U.test(`Tab passes over it`,async({canvasElement:e})=>{await C.tab(),await x(document.activeElement).not.toBe(g(e).textbox(`Seed packet`))}),(W=A.story({render:()=>L,play:async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);await x(t).toBeInvalid(),await x(t).toHaveAccessibleName(`Seed packet`),await x(t).toHaveAccessibleDescription(x.stringContaining(`${E} ${D}`))}})).test(`a caller's description joins Field's`,{render:()=>b.jsxs(b.Fragment,{children:[b.jsx(`p`,{id:`packet-help`,children:`Printed on the front of the packet`}),b.jsx(y,{label:`Seed packet`,hint:E,error:D,children:b.jsx(h,{"aria-describedby":`packet-help`,defaultValue:`hillside/lavendr`})})]})},async({canvasElement:e})=>{await x(g(e).textbox(`Seed packet`)).toHaveAccessibleDescription(`Printed on the front of the packet ${E} ${D}`)}),W.test(`shows the mark, and the name, description and state stay as without it`,async({canvasElement:e})=>{let t=g(e).mark();await x(t).toBeVisible(),await x(t).toHaveAttribute(`aria-hidden`,`true`);let n=g(e).textbox(`Seed packet`);await x(n).toHaveAccessibleName(`Seed packet`),await x(n).toHaveAccessibleDescription(`${E} ${D}`),await x(n).toHaveAttribute(`aria-invalid`,`true`)}),W.test(`a width in style keeps the mark inside the field`,{render:()=>b.jsx(y,{label:`Seed packet`,hint:E,error:D,children:b.jsx(h,{defaultValue:`hillside/lavendr`,style:{width:120}})})},async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`),n=g(e).mark();await x(t.getBoundingClientRect().width).toBe(120),await x(n.getBoundingClientRect().right).toBeLessThan(t.getBoundingClientRect().right)}),(G=A.story({render:()=>z,play:async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);await C.tab(),await x(t).toHaveFocus(),await x(t).toHaveAccessibleDescription(O)}})).test(`typing leaves the value`,async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);await C.type(t,`x`),await x(t).toHaveValue(`hillside/lavender`)}),G.test(`drops the edge`,async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`);t.blur(),await x(ne(getComputedStyle(t).borderTopColor)).toBe(0)}),(K=A.story({args:{"aria-label":void 0,defaultValue:T},render:e=>b.jsx(`div`,{"data-testid":`frame`,style:{width:240},children:b.jsx(y,{label:`Seed packet`,children:b.jsx(h,{...e})})}),play:async({canvasElement:e})=>{let t=w(e),n=g(e).textbox(`Seed packet`);await x(n).toHaveValue(T),await x(n.getBoundingClientRect().width).toBeLessThanOrEqual(t.getByTestId(`frame`).getBoundingClientRect().width)}})).test(`with an error the value stops before the mark`,{render:e=>b.jsx(`div`,{"data-testid":`frame`,style:{width:240},children:b.jsx(y,{label:`Seed packet`,error:D,children:b.jsx(h,{...e})})})},async({canvasElement:e})=>{let t=g(e).textbox(`Seed packet`),n=g(e).mark(),r=t.getBoundingClientRect().right-Number.parseFloat(getComputedStyle(t).paddingRight)-Number.parseFloat(getComputedStyle(t).borderRightWidth);await x(n).toBeVisible(),await x(r).toBeLessThanOrEqual(n.getBoundingClientRect().left),await x(t.scrollWidth).toBeGreaterThan(t.clientWidth)}),(q=A.story({args:{type:`search`,"aria-label":`Search plants`,placeholder:`lavender`,leading:R},play:async({canvasElement:e})=>{let t=w(e).getByRole(`searchbox`),n=e.querySelector(`.ui-input__leading`);await x(n).toHaveAttribute(`aria-hidden`,`true`),await x(t).toHaveAccessibleName(`Search plants`)}})).test(`the value starts after the glyph, and typing still calls onValueChange`,{args:{onValueChange:F}},async({canvasElement:e})=>{let t=w(e).getByRole(`searchbox`),n=e.querySelector(`.ui-input__leading`),r=t.getBoundingClientRect().left+Number.parseFloat(getComputedStyle(t).borderLeftWidth)+Number.parseFloat(getComputedStyle(t).paddingLeft);await x(r).toBeGreaterThan(n?.getBoundingClientRect().right??1/0),await C.type(t,`fer`),await x(F).toHaveBeenLastCalledWith(`fer`,x.objectContaining({type:`change`}))}),q.test(`a disabled Input fades its glyph with it`,{args:{disabled:!0}},async({canvasElement:e})=>{let t=e.querySelector(`.ui-input__leading`);await x(Number(getComputedStyle(t??e).opacity)).toBeLessThan(1)}),J=A.story({tags:[`!dev`],render:()=>b.jsx(y,{label:`Seed packet`,hint:E,error:D,children:b.jsx(h,{defaultValue:`hillside/lavendr`,leading:R})}),play:async({canvasElement:e})=>{let t=[`.ui-input__frame`,`.ui-input`,`.ui-input__mark`,`.ui-input__leading`].map(t=>e.querySelector(t));await x(t.filter(e=>e===null)).toEqual([]),await x(new Set(t).size).toBe(4),await x(t[2]).toBeVisible()}}),(Y=A.story({tags:[`!dev`],render:()=>b.jsx(u,{children:b.jsxs(`div`,{style:j,children:[B,b.jsx(y,{label:`Seed packet`,hint:E,children:b.jsx(h,{placeholder:`grower/plant`})}),L,z]})}),play:async({canvasElement:e})=>{let[t,n]=w(e).getAllByRole(`group`);await x(t).toHaveAttribute(`data-mode`,`light`),await x(n).toHaveAttribute(`data-mode`,`dark`),await x(t?.querySelectorAll(`.ui-input`)??[]).toHaveLength(4),await x(n?.querySelectorAll(`.ui-input`)??[]).toHaveLength(4)}})).test(`values, placeholders, edges and invalid marks meet AA and 3:1 in both modes`,async({canvasElement:e})=>{let t=g(e).inputs(),n=t.map(c),r=t.filter(e=>e.placeholder!==``).map(e=>s(getComputedStyle(e,`::placeholder`).color,getComputedStyle(e).backgroundColor)),i=t.filter(e=>!e.readOnly).map(e=>s(getComputedStyle(e).borderTopColor,getComputedStyle(e.closest(`[data-mode]`)??e).backgroundColor)),a=t.filter(e=>e.getAttribute(`aria-invalid`)===`true`).map(e=>s(getComputedStyle(e.nextElementSibling??e).color,getComputedStyle(e).backgroundColor));await x([n.length,r.length,i.length,a.length]).toEqual([8,2,6,2]),await x(Math.min(...n)).toBeGreaterThanOrEqual(4.5),await x(Math.min(...r)).toBeGreaterThanOrEqual(4.5),await x(Math.min(...i)).toBeGreaterThanOrEqual(3),await x(Math.min(...a)).toBeGreaterThanOrEqual(3)}),X=b.jsx(`form`,{"aria-label":`Seed order`,noValidate:!0,onSubmit:e=>e.preventDefault(),style:{maxWidth:480},children:b.jsx(m,{title:`Seed order`,foot:b.jsxs(`div`,{style:M,children:[b.jsx(f,{type:`submit`,variant:`primary`,children:`Save order`}),b.jsx(f,{variant:`ghost`,children:`Cancel`})]}),children:b.jsxs(`div`,{style:j,children:[z,B,b.jsx(y,{label:`Shelf address`,hint:`Greenhouse, bench and tray, counted from the front door`,error:`No free tray at north-greenhouse/bench-4/seedlings-and-cuttings. Pick another bench in the same greenhouse.`,children:b.jsx(h,{defaultValue:`north-greenhouse/bench-4/seedlings-and-cuttings`})}),b.jsx(y,{label:`Door code`,hint:`Five digits for the back door. Leave empty to deliver at the counter`,children:b.jsx(h,{type:`password`,autoComplete:`off`,defaultValue:`40718`})})]})})}),(Z=A.story({tags:[`!dev`],render:()=>X,play:async({canvasElement:e})=>{let t=w(e).getByRole(`form`,{name:`Seed order`}),n=g(e);await x(g(t).inputs()).toHaveLength(4),await x(n.textbox(`Shelf address`)).toBeInvalid(),await x(n.textbox(`Seed packet`)).toHaveAttribute(`readonly`),await x(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`Tab reaches every field in reading order, the read-only one too`,async()=>{let e=await[1,2,3,4,5,6].reduce(async e=>{let t=await e;await C.tab();let n=document.activeElement;return[...t,n instanceof HTMLInputElement?n.labels?.[0]?.textContent??``:n?.textContent??``]},Promise.resolve([]));await x(e).toEqual([`Seed packet`,`Pot size`,`Shelf address`,`Door code`,`Save order`,`Cancel`])}),Z.test(`at a phone width nothing overflows`,{render:()=>b.jsx(`div`,{style:N,children:X})},async({canvasElement:e})=>{let t=w(e).getByRole(`form`,{name:`Seed order`}),n=t.getBoundingClientRect().right;await x([...t.querySelectorAll(`.ui-field`)].filter(e=>e.getBoundingClientRect().right>n)).toEqual([]),await x(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),Q=[`Default`,`Password`,`Disabled`,`Invalid`,`ReadOnly`,`LongContent`,`Leading`,`AllParts`,`BothModes`,`InContext`],V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { 'aria-label': undefined },
    render: (properties) => (
        <Field label="Seed packet">
            <Input {...properties} />
        </Field>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            inputHarness(canvasElement).textbox('Seed packet'),
        ).toHaveValue('');
    },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        type: 'password',
        autoComplete: 'off',
        'aria-label': undefined,
        placeholder: undefined,
    },
    render: (properties) => (
        <Field label="Door code">
            <Input {...properties} />
        </Field>
    ),
    play: async ({ canvasElement }) => {
        const input = inputHarness(canvasElement).input();
        await expect(input).toHaveAttribute('type', 'password');
        await expect(input).toHaveAccessibleName('Door code');
    },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { 'aria-label': undefined },
    render: (properties) => (
        <Field label="Seed packet" hint={LOCKED} disabled>
            <Input {...properties} />
        </Field>
    ),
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
    args: { 'aria-label': undefined, defaultValue: LONG_URL },
    render: (properties) => (
        <div data-testid="frame" style={{ width: 240 }}>
            <Field label="Seed packet">
                <Input {...properties} />
            </Field>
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
        placeholder: 'lavender',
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
})`,...Z.input.parameters?.docs?.source}}}})))()}export{ie as a,Z as i,Y as n,q as o,V as r,$ as s,J as t};