import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as ee,t as te}from"./ModeSplit-MEwo-4ux.js";import{n as ne,t as s}from"./Button-D4mNRSzA.js";import{i as c,n as re,t as l}from"./contrastRatio-BVbdXLEg.js";import{n as ie,t as ae}from"./Input-BL3Qok6e.js";var u,d;function f(){return(f=e((()=>{o(),i(),{within:u}=__STORYBOOK_MODULE_TEST__,d=e=>{let t=u(e),n=e=>t.getByRole(`button`,e===void 0?{}:{name:e});return{button:n,buttons:e=>t.getAllByRole(`button`,e===void 0?{}:{name:e}),label:(e=n())=>e.querySelector(`.ui-btn__label`),icon:(e=n())=>e.querySelector(`.ui-btn__icon`)}}})))()}var p=t({AllParts:()=>z,BothModes:()=>B,Danger:()=>T,Default:()=>S,Disabled:()=>E,FocusableWhenDisabled:()=>D,FormRow:()=>L,Ghost:()=>w,InContext:()=>Z,LongContent:()=>A,NarrowRow:()=>P,Secondary:()=>C,WithIcon:()=>M,__namedExportsOrder:()=>Q}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),re(),ee(),r(),f(),ie(),ne(),m=n(),i(),{expect:h,fireEvent:g,fn:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b=a.meta({title:`Core/Button`,component:s,args:{children:`Build now`,onClick:_()}}),x={display:`flex`,gap:8,padding:12,background:`var(--ui-bg)`},(S=b.story({args:{variant:`primary`},play:async({canvasElement:e})=>{await h(d(e).button(`Build now`)).toHaveClass(`ui-btn--primary`)}})).test(`a click calls onClick once`,async({args:e,canvasElement:t})=>{await v.click(d(t).button(`Build now`)),await h(e.onClick).toHaveBeenCalledOnce()}),S.test(`Tab focuses it, Enter and Space each call onClick`,async({args:e,canvasElement:t})=>{let n=d(t).button(`Build now`);await v.tab(),await h(n).toHaveFocus(),await v.keyboard(`{Enter}`),await v.keyboard(` `),await h(e.onClick).toHaveBeenCalledTimes(2)}),S.test(`unlayered app CSS wins over the component`,{render:e=>m.jsxs(m.Fragment,{children:[m.jsx(`style`,{children:`.ui-btn { padding: 0; }`}),m.jsx(s,{...e})]})},async({canvasElement:e})=>{let t=d(e).button();await h(getComputedStyle(t).paddingLeft).toBe(`0px`)}),S.test(`a hook on an ancestor sets the fill`,{render:e=>m.jsxs(`div`,{style:{"--ui-btn-primary-bg":`var(--ui-bad)`},children:[m.jsx(s,{...e}),m.jsx(`span`,{"data-testid":`probe`,style:{backgroundColor:`color-mix(in srgb, var(--ui-bad) 100%, var(--ui-bg))`}})]})},async({canvasElement:e})=>{await h(getComputedStyle(d(e).button()).backgroundColor).toBe(getComputedStyle(y(e).getByTestId(`probe`)).backgroundColor)}),S.test(`a label that fits is not cut`,async({canvasElement:e})=>{let t=d(e).label();await h(t?.scrollWidth).toBe(t?.clientWidth)}),C=b.story({play:async({canvasElement:e})=>{await h(d(e).button(`Build now`)).toHaveClass(`ui-btn--secondary`)}}),(w=b.story({args:{variant:`ghost`,children:`Show all 36 plants`},play:async({canvasElement:e})=>{await h(d(e).button(`Show all 36 plants`)).toHaveClass(`ui-btn--ghost`)}})).test(`a disabled ghost keeps a transparent fill`,{args:{disabled:!0}},async({canvasElement:e})=>{await h(getComputedStyle(d(e).button()).backgroundColor).toMatch(/\/ 0\)$|^rgba\(0, 0, 0, 0\)$|^transparent$/)}),T=b.story({args:{variant:`danger`,children:`Delete plant list`},play:async({canvasElement:e})=>{await h(d(e).button(`Delete plant list`)).toHaveClass(`ui-btn--danger`)}}),(E=b.story({args:{disabled:!0},play:async({canvasElement:e})=>{await h(d(e).buttons()[0]).toBeDisabled()}})).test(`a click calls nothing`,async({args:e,canvasElement:t})=>{await v.click(d(t).button(`Build now`)),await h(e.onClick).not.toHaveBeenCalled()}),E.test(`a disabled primary label keeps the contrast opacity gave it`,{args:{variant:`primary`},render:e=>m.jsxs(`div`,{style:{display:`flex`,gap:16},children:[m.jsx(`div`,{"data-mode":`light`,style:x,children:m.jsx(s,{...e})}),m.jsx(`div`,{"data-mode":`dark`,style:x,children:m.jsx(s,{...e})})]})},async({canvasElement:e})=>{let[t,n]=d(e).buttons();await h(l(t)).toBeGreaterThanOrEqual(1.85),await h(l(n)).toBeGreaterThanOrEqual(2.55)}),(D=b.story({args:{disabled:!0,focusableWhenDisabled:!0},play:async({canvasElement:e})=>{await h(d(e).button(`Build now`)).toHaveAttribute(`aria-disabled`,`true`)}})).test(`Tab focuses it and Enter calls nothing`,async({args:e,canvasElement:t})=>{let n=d(t).button(`Build now`);await v.tab(),await h(n).toHaveFocus(),await v.keyboard(`{Enter}`),await h(e.onClick).not.toHaveBeenCalled()}),D.test(`a click calls nothing`,async({args:e,canvasElement:t})=>{await v.click(d(t).button(`Build now`)),await h(e.onClick).not.toHaveBeenCalled()}),O=_(e=>e.preventDefault()),D.test(`as a submit button, a click does not submit its form`,{args:{type:`submit`},render:e=>m.jsx(`form`,{onSubmit:O,children:m.jsx(s,{...e})})},async({canvasElement:e})=>{O.mockClear(),await v.click(d(e).button(`Build now`)),await h(O).not.toHaveBeenCalled()}),D.test(`a pointerdown is cancelled and calls nothing`,{args:{onPointerDown:_()}},async({args:e,canvasElement:t})=>{let n=d(t).button(`Build now`);await h(g.pointerDown(n)).toBe(!1),await h(e.onPointerDown).not.toHaveBeenCalled()}),D.test(`a mousedown calls no onMouseDown`,{args:{onMouseDown:_()}},async({args:e,canvasElement:t})=>{g.mouseDown(d(t).button(`Build now`)),await h(e.onMouseDown).not.toHaveBeenCalled()}),D.test(`a key released on it calls no onKeyUp`,{args:{onKeyUp:_()}},async({args:e,canvasElement:t})=>{let n=d(t).button(`Build now`);await v.tab(),await h(n).toHaveFocus(),await v.keyboard(`{Enter}`),await h(e.onKeyUp).not.toHaveBeenCalled()}),k=`Open @acme/watering-schedule-templates`,(A=b.story({args:{children:k},render:e=>m.jsx(`div`,{"data-testid":`column`,style:{width:180},children:m.jsx(s,{...e})}),play:async({canvasElement:e})=>{let t=d(e),n=t.button(k),r=t.label(n),i=y(e).getByTestId(`column`).getBoundingClientRect(),a=n.getBoundingClientRect();await h(r).not.toBeNull(),await h(r?.scrollWidth).toBeGreaterThan(r?.clientWidth??1/0),await h(getComputedStyle(r).textOverflow).toBe(`ellipsis`),await h(a.right).toBeLessThanOrEqual(i.right),await h(a.height).toBe(28)}})).test(`the full label stays its name, with no title tooltip`,async({canvasElement:e})=>{let t=d(e).button();await h(t).toHaveAccessibleName(k),await h(t.textContent).toBe(k),await h(t).not.toHaveAttribute(`title`)}),j=m.jsx(`svg`,{"data-testid":`icon`,"aria-hidden":`true`,width:`12`,height:`12`,viewBox:`0 0 12 12`,children:m.jsx(`path`,{d:`M2 6h8M6 2v8`,stroke:`currentColor`,strokeWidth:`1.5`})}),(M=b.story({args:{children:[j,`Add shelf`]},play:async({canvasElement:e})=>{let t=d(e),n=t.button(),r=y(n).getByTestId(`icon`),i=t.label(n),a=t.icon(n);await h(r.parentElement).toBe(a),await h(a?.parentElement).toBe(n),await h(i?.textContent).toBe(n.textContent),await h((i?.getBoundingClientRect().left??0)-(a?.getBoundingClientRect().right??0)).toBe(6)}})).test(`in a narrow column only the label is cut`,{args:{children:[j,k]},render:e=>m.jsx(`div`,{style:{width:160},children:m.jsx(s,{...e})})},async({canvasElement:e})=>{let t=d(e).button(),n=d(e).label(t);await h(y(t).getByTestId(`icon`).getBoundingClientRect().width).toBe(12),await h(n?.scrollWidth).toBeGreaterThan(n?.clientWidth??1/0),await h(t).toHaveAccessibleName(k)}),N={display:`flex`,gap:8,width:160},P=b.story({render:()=>m.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[m.jsxs(`div`,{role:`group`,"aria-label":`As they are`,style:N,children:[m.jsx(s,{children:`Preview changes`}),m.jsx(s,{children:`Import now`})]}),m.jsxs(`div`,{role:`group`,"aria-label":`In wrappers`,style:N,children:[m.jsx(`div`,{style:{minWidth:0},children:m.jsx(s,{children:`Preview changes`})}),m.jsx(`div`,{style:{minWidth:0},children:m.jsx(s,{children:`Import now`})})]})]}),play:async({canvasElement:e})=>{let t=y(e),n=e=>[...e.querySelectorAll(`.ui-btn__label`)].map(e=>e.scrollWidth>e.clientWidth),r=t.getByRole(`group`,{name:`As they are`}),i=t.getByRole(`group`,{name:`In wrappers`});await h(n(r)).toEqual([!1,!1]),await h(r.scrollWidth).toBeGreaterThan(r.clientWidth),await h(n(i)).toEqual([!0,!0]),await h(i.scrollWidth).toBe(i.clientWidth)}}),F={display:`flex`,alignItems:`center`,gap:8,padding:12},I=[{name:`On the page`,fill:`var(--ui-bg)`},{name:`In a Card`,fill:`var(--ui-surface)`},{name:`On a raised fill`,fill:`var(--ui-surface-2)`}],(L=b.story({args:{children:`Preview`},render:e=>m.jsx(`div`,{style:{display:`flex`,flexDirection:`column`},children:I.map(({name:t,fill:n})=>m.jsxs(`div`,{role:`group`,"aria-label":t,style:{...F,background:n},children:[m.jsx(ae,{"aria-label":`Shelf`,defaultValue:`Ferns`}),m.jsx(s,{...e}),m.jsx(s,{disabled:!0,children:`Build now`})]},t))}),play:async({canvasElement:e})=>{let t=y(e).getAllByRole(`group`);await h(t).toHaveLength(3),await h(t.map(e=>e.querySelectorAll(`.ui-btn--secondary`).length)).toEqual([2,2,2])}})).test(`the Input gives way, so no label beside it is cut`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-btn__label`)];await h(t).toHaveLength(6),await h(t.filter(e=>e.scrollWidth>e.clientWidth)).toEqual([])}),L.test(`the secondary edge is Input's edge, at 3:1 on every ground`,async({canvasElement:e})=>{let t=y(e).getAllByRole(`group`).map(e=>{let t=d(e).button(`Preview`),n=y(e).getByRole(`textbox`),r=getComputedStyle(t).borderTopColor;return{toInput:c(r,getComputedStyle(n).borderTopColor),toGround:c(r,getComputedStyle(e).backgroundColor)}});await h(t.map(({toInput:e})=>e.toFixed(2))).toEqual([`1.00`,`1.00`,`1.00`]),await h(Math.min(...t.map(({toGround:e})=>e))).toBeGreaterThanOrEqual(3)}),R={display:`flex`,flexWrap:`wrap`,gap:8},z=b.story({tags:[`!dev`],render:()=>m.jsxs(`div`,{style:R,children:[m.jsx(s,{children:`Cancel`}),m.jsxs(s,{variant:`primary`,children:[j,`Save`]})]}),play:async({canvasElement:e})=>{let t=[`.ui-btn`,`.ui-btn__label`,`.ui-btn__icon`,`.ui-btn--primary`].map(t=>e.querySelector(t));await h(t.filter(e=>e===null)).toEqual([]),await h(new Set(t).size).toBe(t.length)}}),(B=b.story({tags:[`!dev`],render:()=>m.jsx(te,{children:m.jsxs(`div`,{style:R,children:[m.jsx(s,{variant:`primary`,children:`Save`}),m.jsx(s,{children:`Retry`}),m.jsx(s,{variant:`ghost`,children:`Show all 36 plants`}),m.jsx(s,{variant:`danger`,children:`Clear shelf`})]})}),play:async({canvasElement:e})=>{let[t,n]=y(e).getAllByRole(`group`);await h(t).toHaveAttribute(`data-mode`,`light`),await h(n).toHaveAttribute(`data-mode`,`dark`),await h(t?.querySelectorAll(`.ui-btn`)??[]).toHaveLength(4),await h(n?.querySelectorAll(`.ui-btn`)??[]).toHaveLength(4)}})).test(`every variant's label meets AA on its fill in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-btn`)].map(l);await h(t).toHaveLength(8),await h(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),B.test(`light and dark primaries differ`,{tags:[`plain-only`]},async({canvasElement:e})=>{let[t,n]=d(e).buttons(`Save`);await h(getComputedStyle(t).backgroundColor).not.toBe(getComputedStyle(n).backgroundColor)}),V={display:`flex`,flexDirection:`column`,maxWidth:1e3,padding:`16px 20px`,background:`var(--ui-surface)`,color:`var(--ui-text)`},H={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:8,paddingBottom:12},U={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`4px 16px`,padding:`12px 0`,borderTop:`1px solid var(--ui-line)`},W={flex:`1 1 12rem`,minWidth:0,fontFamily:`var(--ui-font-mono)`,overflowWrap:`anywhere`},G={color:`var(--ui-text-2)`},K={display:`flex`,flexDirection:`column`,gap:8,marginBottom:12,padding:12,background:`var(--ui-surface-2)`},q={width:240},J=[{name:`Spring bulbs`,kind:`Bulbs`},{name:`Summer herbs`,kind:`Herbs`},{name:`Autumn-and-winter-flowering-plants`,kind:`Pots`}],Y=`Summer herbs`,X=m.jsxs(`section`,{"aria-label":`Seasonal shelves`,style:V,children:[m.jsxs(`div`,{style:H,children:[m.jsx(`span`,{style:{fontWeight:600},children:`Seasonal shelves`}),m.jsx(`span`,{style:{flex:1}}),m.jsx(s,{variant:`primary`,children:`Add shelf`})]}),J.map(e=>m.jsxs(`div`,{children:[m.jsxs(`div`,{style:U,children:[m.jsx(`span`,{style:W,children:e.name}),m.jsx(`span`,{style:G,children:e.kind}),m.jsx(s,{"aria-label":`Clear ${e.name}`,children:`Clear…`})]}),e.name===Y?m.jsxs(`div`,{style:K,children:[m.jsxs(`span`,{style:{fontWeight:600},children:[`Clear `,Y,` for the winter?`]}),m.jsx(`span`,{children:`The pots go to the compost and the price signs come down. The shelf stays empty until the first warm week of March.`}),m.jsxs(`div`,{style:R,children:[m.jsx(s,{variant:`danger`,children:`Clear shelf`}),m.jsx(s,{variant:`ghost`,children:`Cancel`})]})]}):null]},e.name))]}),(Z=b.story({tags:[`!dev`],render:()=>X,play:async({canvasElement:e})=>{let t=y(e).getByRole(`region`,{name:`Seasonal shelves`});await h(t.querySelectorAll(`.ui-btn--primary`)).toHaveLength(1),await h(t.querySelectorAll(`.ui-btn--secondary`)).toHaveLength(3),await h(t.querySelectorAll(`.ui-btn--danger`)).toHaveLength(1),await h(t.querySelectorAll(`.ui-btn--ghost`)).toHaveLength(1),await h(d(t).button(`Clear Spring bulbs`)).toBeInTheDocument(),await h(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}})).test(`Tab reaches the buttons in reading order`,async()=>{let e=await[1,2,3,4,5,6].reduce(async e=>{let t=await e;return await v.tab(),[...t,document.activeElement?.getAttribute(`aria-label`)??document.activeElement?.textContent??``]},Promise.resolve([]));await h(e).toEqual([`Add shelf`,`Clear Spring bulbs`,`Clear Summer herbs`,`Clear shelf`,`Cancel`,`Clear Autumn-and-winter-flowering-plants`])}),Z.test(`at a phone width nothing overflows`,{render:()=>m.jsx(`div`,{style:q,children:X})},async({canvasElement:e})=>{let t=y(e).getByRole(`region`,{name:`Seasonal shelves`}),n=t.getBoundingClientRect().right,r=[...t.querySelectorAll(`.ui-btn`)];await h(r).toHaveLength(6),await h(r.filter(e=>e.getBoundingClientRect().right>n)).toEqual([]),await h(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),Q=[`Default`,`Secondary`,`Ghost`,`Danger`,`Disabled`,`FocusableWhenDisabled`,`LongContent`,`WithIcon`,`NarrowRow`,`FormRow`,`AllParts`,`BothModes`,`InContext`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'primary' },
    play: async ({ canvasElement }) => {
        await expect(
            buttonHarness(canvasElement).button('Build now'),
        ).toHaveClass('ui-btn--primary');
    },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        await expect(
            buttonHarness(canvasElement).button('Build now'),
        ).toHaveClass('ui-btn--secondary');
    },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'ghost', children: 'Show all 36 plants' },
    play: async ({ canvasElement }) => {
        await expect(
            buttonHarness(canvasElement).button('Show all 36 plants'),
        ).toHaveClass('ui-btn--ghost');
    },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { variant: 'danger', children: 'Delete plant list' },
    play: async ({ canvasElement }) => {
        await expect(
            buttonHarness(canvasElement).button('Delete plant list'),
        ).toHaveClass('ui-btn--danger');
    },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true },
    play: async ({ canvasElement }) => {
        await expect(buttonHarness(canvasElement).buttons()[0]).toBeDisabled();
    },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { disabled: true, focusableWhenDisabled: true },
    play: async ({ canvasElement }) => {
        await expect(
            buttonHarness(canvasElement).button('Build now'),
        ).toHaveAttribute('aria-disabled', 'true');
    },
})`,...D.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { children: LONG_LABEL },
    render: (properties) => (
        <div data-testid="column" style={{ width: 180 }}>
            <Button {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const buttons = buttonHarness(canvasElement);
        const button = buttons.button(LONG_LABEL);
        const label = buttons.label(button);
        const column = within(canvasElement)
            .getByTestId('column')
            .getBoundingClientRect();
        const box = button.getBoundingClientRect();
        await expect(label).not.toBeNull();
        await expect(label?.scrollWidth).toBeGreaterThan(
            label?.clientWidth ?? Infinity,
        );
        await expect(getComputedStyle(label as Element).textOverflow).toBe(
            'ellipsis',
        );
        await expect(box.right).toBeLessThanOrEqual(column.right);
        await expect(box.height).toBe(28);
    },
})`,...A.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { children: [ICON, 'Add shelf'] },
    play: async ({ canvasElement }) => {
        const buttons = buttonHarness(canvasElement);
        const button = buttons.button();
        const icon = within(button).getByTestId('icon');
        const label = buttons.label(button);
        const part = buttons.icon(button);
        await expect(icon.parentElement).toBe(part);
        await expect(part?.parentElement).toBe(button);
        await expect(label?.textContent).toBe(button.textContent);
        await expect(
            (label?.getBoundingClientRect().left ?? 0) -
                (part?.getBoundingClientRect().right ?? 0),
        ).toBe(6);
    },
})`,...M.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div role="group" aria-label="As they are" style={NARROW_ROW}>
                <Button>Preview changes</Button>
                <Button>Import now</Button>
            </div>
            <div role="group" aria-label="In wrappers" style={NARROW_ROW}>
                <div style={{ minWidth: 0 }}>
                    <Button>Preview changes</Button>
                </div>
                <div style={{ minWidth: 0 }}>
                    <Button>Import now</Button>
                </div>
            </div>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const cut = (row: HTMLElement): boolean[] =>
            [...row.querySelectorAll('.ui-btn__label')].map(
                (label) => label.scrollWidth > label.clientWidth,
            );
        const bare = canvas.getByRole('group', { name: 'As they are' });
        const wrapped = canvas.getByRole('group', { name: 'In wrappers' });
        await expect(cut(bare)).toEqual([false, false]);
        await expect(bare.scrollWidth).toBeGreaterThan(bare.clientWidth);
        await expect(cut(wrapped)).toEqual([true, true]);
        await expect(wrapped.scrollWidth).toBe(wrapped.clientWidth);
    },
})`,...P.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    args: { children: 'Preview' },
    render: (properties) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            {GROUNDS.map(({ name, fill }) => (
                <div
                    key={name}
                    role="group"
                    aria-label={name}
                    style={{ ...FORM_ROW, background: fill }}
                >
                    <Input aria-label="Shelf" defaultValue="Ferns" />
                    <Button {...properties} />
                    <Button disabled>Build now</Button>
                </div>
            ))}
        </div>
    ),
    play: async ({ canvasElement }) => {
        const rows = within(canvasElement).getAllByRole('group');
        await expect(rows).toHaveLength(3);
        await expect(
            rows.map(
                (row) => row.querySelectorAll('.ui-btn--secondary').length,
            ),
        ).toEqual([2, 2, 2]);
    },
})`,...L.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={ROW}>
            <Button>Cancel</Button>
            <Button variant="primary">
                {ICON}
                Save
            </Button>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-btn',
            '.ui-btn__label',
            '.ui-btn__icon',
            '.ui-btn--primary',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <ModeSplit>
            <div style={ROW}>
                <Button variant="primary">Save</Button>
                <Button>Retry</Button>
                <Button variant="ghost">Show all 36 plants</Button>
                <Button variant="danger">Clear shelf</Button>
            </div>
        </ModeSplit>
    ),
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-btn') ?? []).toHaveLength(4);
        await expect(dark?.querySelectorAll('.ui-btn') ?? []).toHaveLength(4);
    },
})`,...B.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => seasonalShelves,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const panel = canvas.getByRole('region', { name: 'Seasonal shelves' });
        await expect(panel.querySelectorAll('.ui-btn--primary')).toHaveLength(
            1,
        );
        await expect(panel.querySelectorAll('.ui-btn--secondary')).toHaveLength(
            3,
        );
        await expect(panel.querySelectorAll('.ui-btn--danger')).toHaveLength(1);
        await expect(panel.querySelectorAll('.ui-btn--ghost')).toHaveLength(1);
        await expect(
            buttonHarness(panel).button('Clear Spring bulbs'),
        ).toBeInTheDocument();
        await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    },
})`,...Z.input.parameters?.docs?.source}}}})))()}export{Z as a,S as i,B as n,$ as o,p as r,z as t};