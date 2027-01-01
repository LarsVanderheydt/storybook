import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{a as c,i as l,n as u,r as ee,t as d}from"./contrastRatio-BVbdXLEg.js";import{n as te,t as ne}from"./ModeSplit-G9fI_m38.js";import{n as f,t as p}from"./Button-DfRQVCBl.js";import{n as m,t as re}from"./Card-BrU5sr3b.js";var h,g,_,v,y;function b(){return(b=e((()=>{s(),a(),{within:h}=__STORYBOOK_MODULE_TEST__,g=e=>e.getAttribute(`aria-haspopup`)===`menu`,_=e=>e.querySelector(`.ui-menu__label`)?.textContent,v=(e,t)=>{let[n]=e;if(n===void 0||e.length>1)throw Error(`Found ${e.length} elements for ${t}, not one`);return n},y=e=>{let t=h(e),n=()=>t.queryAllByRole(`menuitem`);return{button:e=>v(t.queryAllByRole(`button`,e===void 0?{}:{name:e}).filter(g),e===void 0?`a menu button`:`menu button "${e}"`),menu:()=>t.queryByRole(`menu`),items:n,item:e=>v(n().filter(t=>_(t)===e),`menu item "${e}"`)}}})))()}var x,S;function C(){return(C=e((()=>{x=n(),S=({ref:e,id:t,label:n,items:r,onPick:i,popover:a})=>x.jsx(`div`,{ref:e,id:t,popover:a,role:`menu`,tabIndex:-1,"aria-label":n,className:`ui-menu__list`,children:r.map(e=>{let t=typeof e.disabledReason==`string`,n=t?e.disabledReason:e.note;return x.jsxs(`button`,{type:`button`,role:`menuitem`,tabIndex:-1,className:`ui-menu__item`,disabled:t,title:e.hint,onClick:()=>i(e.id),children:[x.jsx(`span`,{className:`ui-menu__label`,children:e.label}),n?x.jsx(`span`,{className:`ui-menu__note`,children:n}):null]},e.id)})})})))()}var w,T,E,D,O;function k(){return(k=e((()=>{w=r(),f(),C(),T=n(),E=`[role="menuitem"]:not(:disabled)`,D={ArrowDown:1,ArrowUp:-1},O=({label:e,items:t,onPick:n})=>{let[r,i]=w.useState(!1),a=w.useRef(null),o=w.useRef(null),s=w.useRef(null),c=w.useId();w.useEffect(()=>{if(!r)return;s.current?.showPopover(),(s.current?.querySelector(E)??s.current)?.focus();let e=e=>{e.target instanceof Node&&!a.current?.contains(e.target)&&i(!1)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[r]);let l=()=>{i(!1),o.current?.focus()};return T.jsxs(`span`,{ref:a,className:`ui-menu`,onBlur:({relatedTarget:e})=>{e&&!a.current?.contains(e)&&i(!1)},onKeyDown:e=>{let t=D[e.key]??0;if(!r){if(e.key!==`ArrowDown`)return;e.preventDefault(),i(!0)}else if(e.key===`Tab`)l();else if(e.key===`Escape`)e.preventDefault(),l();else if(t!==0){e.preventDefault();let n=[...s.current?.querySelectorAll(E)??[]],r=n.findIndex(e=>e===document.activeElement);n[((t<0?Math.max(r,0):r)+t+n.length)%n.length]?.focus()}},children:[T.jsx(p,{ref:o,"aria-label":e,"aria-haspopup":`menu`,"aria-expanded":r,"aria-controls":r?c:void 0,onClick:()=>r?l():i(!0),children:`⋯`}),r?T.jsx(S,{ref:s,id:c,popover:`manual`,label:e,items:t,onPick:e=>{l(),n(e)}}):null]})}})))()}var A=t({AllOff:()=>W,AllParts:()=>K,BothModes:()=>q,Default:()=>B,InContext:()=>Z,LabelsOnly:()=>H,LongContent:()=>U,__namedExportsOrder:()=>Q}),j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),u(),te(),i(),b(),c(),f(),m(),k(),C(),j=n(),a(),{expect:M,fn:N,userEvent:P,within:F}=__STORYBOOK_MODULE_TEST__,I=[{id:`move`,label:`Move`,note:`To another shelf`},{id:`repot`,label:`Repot`,note:`Uses one pot`,disabledReason:`No pots left.`},{id:`archive`,label:`Archive`,note:`Off the shelf list`}],L=`More actions for Fern`,R=o.meta({title:`Core/Menu`,component:O,args:{label:L,items:I,onPick:N()},decorators:[e=>j.jsx(`div`,{style:{display:`flex`,justifyContent:`flex-end`},children:j.jsx(e,{})})]}),z=async e=>{let t=y(e).button();return await P.click(t),t},(B=R.story({play:async({canvasElement:e})=>{let t=y(e),n=t.button(L);await M(n).toBeVisible(),await M(n).toHaveAttribute(`aria-expanded`,`false`),await M(n).not.toHaveAttribute(`aria-controls`),await M(t.menu()).toBeNull()}})).test(`a click opens it on the first item, and a second click closes it`,async({canvasElement:e})=>{let t=y(e),n=await z(e);await M(t.menu()).toBeVisible(),await M(t.menu()).toHaveAccessibleName(L),await M(n).toHaveAttribute(`aria-expanded`,`true`),await M(n).toHaveAttribute(`aria-controls`,t.menu()?.id),await M(t.item(`Move`)).toHaveFocus(),await P.click(n),await M(t.menu()).toBeNull(),await M(n).toHaveFocus()}),V=async(e,t)=>{let n=y(e);n.button().focus(),await P.keyboard(t),await M(n.item(`Move`)).toHaveFocus()},B.test(`Enter opens it on the first item`,({canvasElement:e})=>V(e,`{Enter}`)),B.test(`Space opens it on the first item`,({canvasElement:e})=>V(e,` `)),B.test(`Down opens it on the first item`,({canvasElement:e})=>V(e,`{ArrowDown}`)),B.test(`it opens on the first item that is on`,{args:{items:[I[1],I[2]]}},async({canvasElement:e})=>{await z(e),await M(y(e).item(`Archive`)).toHaveFocus()}),B.test(`Down and Up skip an item that is off and wrap at both ends`,async({canvasElement:e})=>{let t=y(e);await z(e),await P.keyboard(`{ArrowDown}`),await M(t.item(`Archive`)).toHaveFocus(),await P.keyboard(`{ArrowDown}`),await M(t.item(`Move`)).toHaveFocus(),await P.keyboard(`{ArrowUp}`),await M(t.item(`Archive`)).toHaveFocus(),await P.keyboard(`{ArrowUp}`),await M(t.item(`Move`)).toHaveFocus()}),B.test(`an item that is off stays listed with its reason and cannot be picked`,async({args:e,canvasElement:t})=>{let n=y(t);await z(t);let r=n.item(`Repot`);await M(r).toBeDisabled(),await M(r).toHaveTextContent(`No pots left.`),await M(r).not.toHaveTextContent(`Uses one pot`),await P.click(r,{pointerEventsCheck:0}),await M(e.onPick).not.toHaveBeenCalled(),await M(n.menu()).toBeVisible()}),B.test(`a pick closes it, returns focus to the button and passes the id`,async({args:e,canvasElement:t})=>{let n=y(t),r=await z(t);await P.keyboard(`{ArrowDown}{Enter}`),await M(e.onPick).toHaveBeenCalledExactlyOnceWith(`archive`),await M(n.menu()).toBeNull(),await M(r).toHaveFocus()}),B.test(`Escape closes it and returns focus to the button`,async({args:e,canvasElement:t})=>{let n=await z(t);await P.keyboard(`{Escape}`),await M(y(t).menu()).toBeNull(),await M(n).toHaveFocus(),await M(e.onPick).not.toHaveBeenCalled()}),B.test(`a press outside closes it and picks nothing`,async({args:e,canvasElement:t})=>{await z(t),await P.click(t),await M(y(t).menu()).toBeNull(),await M(e.onPick).not.toHaveBeenCalled()}),(H=R.story({args:{items:[`Move`,`Repot`,`Archive`].map(e=>({id:e.toLowerCase(),label:e}))}})).test(`every item is at least 24px high`,async({canvasElement:e})=>{await z(e);let t=y(e).items().map(e=>e.getBoundingClientRect().height);await M(t).toHaveLength(3),await M(Math.min(...t)).toBeGreaterThanOrEqual(24)}),(U=R.story({args:{items:[{id:`move`,label:`Move to the north bench of the second greenhouse`,note:`The plant keeps its label and its watering schedule, and leaves the shelf it stands on.`},...I.slice(1)]}})).test(`long text wraps inside the panel`,async({canvasElement:e})=>{await z(e);let t=y(e).menu();await M(t.getBoundingClientRect().width).toBeLessThanOrEqual(320),await M(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}),(W=R.story({args:{items:[{id:`move`,label:`Move`,disabledReason:`Every shelf is full.`},{id:`repot`,label:`Repot`,disabledReason:`No pots left.`},{id:`archive`,label:`Archive`,disabledReason:`Fern is archived.`}]}})).test(`opened by keyboard, the panel takes focus and shows a ring of at least 3:1`,async({canvasElement:e})=>{let t=y(e);t.button().focus(),await P.keyboard(`{Enter}`);let n=t.menu();await M(n).toHaveFocus();let{outlineStyle:r,outlineColor:i,backgroundColor:a}=getComputedStyle(n);await M(r).toBe(`solid`),await M(l(i,a)).toBeGreaterThanOrEqual(3)}),G=e=>j.jsxs(`div`,{style:{display:`grid`,justifyItems:`end`,gap:4},children:[j.jsx(`span`,{className:`ui-menu`,children:j.jsx(p,{"aria-label":e,"aria-haspopup":`menu`,children:`⋯`})}),j.jsx(S,{label:e,items:I,onPick:()=>void 0})]}),K=R.story({tags:[`!dev`],render:()=>G(L),play:async({canvasElement:e})=>{let t=[`.ui-menu`,`.ui-menu__list`,`.ui-menu__item`,`.ui-menu__label`,`.ui-menu__note`].map(t=>e.querySelector(t));await M(t.filter(e=>e===null)).toEqual([]),await M(new Set(t).size).toBe(t.length)}}),(q=R.story({tags:[`!dev`],decorators:[e=>j.jsx(`div`,{style:{flex:1},children:j.jsx(e,{})})],render:()=>j.jsx(ne,{children:G(L)}),play:async({canvasElement:e})=>{let[t,n]=F(e).getAllByRole(`group`);await M(t).toHaveAttribute(`data-mode`,`light`),await M(n).toHaveAttribute(`data-mode`,`dark`),await M(F(e).getAllByRole(`menu`)).toHaveLength(2)}})).test(`labels and notes of items that are on, and the reason of one that is off, meet AA in both modes, at rest and focused`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-menu__item:enabled .ui-menu__label, .ui-menu__note`)];await M(t).toHaveLength(10),await M(Math.min(...t.map(d))).toBeGreaterThanOrEqual(4.5);let n=F(e).getAllByRole(`menuitem`).filter(e=>!e.hasAttribute(`disabled`)).flatMap(e=>(e.focus(),[...e.children].map(d)));await M(n).toHaveLength(8),await M(Math.min(...n)).toBeGreaterThanOrEqual(4.5)}),q.test(`the focus ring of an item meets 3:1 on its fill in both modes`,async({canvasElement:e})=>{await P.keyboard(`{Shift}`);let t=F(e).getAllByRole(`menu`).map(e=>{let t=F(e).getAllByRole(`menuitem`)[0];t.focus();let n=getComputedStyle(t);return[n.outlineStyle,l(n.outlineColor,n.backgroundColor)>=3]});await M(t).toEqual([[`solid`,!0],[`solid`,!0]])}),q.test(`the fill of a focused item stands out from the panel in both modes`,async({canvasElement:e})=>{let t=F(e).getAllByRole(`menu`).map(e=>{let t=F(e).getAllByRole(`menuitem`)[0];return t.focus(),l(getComputedStyle(t).backgroundColor,getComputedStyle(e).backgroundColor)});await M(t).toHaveLength(2),await M(Math.min(...t)).toBeGreaterThanOrEqual(1.2)}),q.test(`the panel has a visible shadow in both modes`,async({canvasElement:e})=>{let t=F(e).getAllByRole(`menu`).map(e=>getComputedStyle(e).boxShadow);await M(t).toHaveLength(2),await M(t).not.toContain(`none`);let n=t.map(e=>ee(e.slice(0,e.indexOf(`)`)+1)));await M(Math.min(...n)).toBeGreaterThan(0)}),J={flex:1,maxWidth:520,padding:`16px 20px`,background:`var(--ui-bg)`,color:`var(--ui-text)`},Y={display:`flex`,alignItems:`center`,gap:`var(--ui-gap)`,padding:`6px 0`},X=({onPick:e})=>j.jsx(re,{title:`North bench`,children:[`Fern`,`Ivy`,`Orchid`].map(t=>j.jsxs(`div`,{style:Y,children:[j.jsx(`span`,{style:{flex:1},children:t}),j.jsx(p,{"aria-label":`Water ${t}`,children:`Water`}),j.jsx(O,{label:`More actions for ${t}`,items:I,onPick:e})]},t))}),(Z=R.story({tags:[`!dev`],render:({onPick:e})=>j.jsx(`div`,{style:J,children:j.jsx(X,{onPick:e})}),play:async({canvasElement:e})=>{await M(y(e).button(`More actions for Ivy`)).toBeVisible()}})).test(`each menu opens under its own button, as wide as its text, and opening one closes the other`,async({canvasElement:e})=>{let t=y(e),n=t.button(`More actions for Ivy`);await P.click(n);let r=t.menu().getBoundingClientRect(),i=n.getBoundingClientRect();await M(Math.abs(r.top-i.bottom-4)).toBeLessThanOrEqual(1),await M(Math.abs(r.right-i.right)).toBeLessThanOrEqual(1),await P.click(t.button(`More actions for Fern`)),await M(t.menu()).toHaveAccessibleName(`More actions for Fern`)}),Z.test(`the button is as high as the Button beside it, and close to square`,async({canvasElement:e})=>{let t=y(e).button(`More actions for Ivy`).getBoundingClientRect(),n=F(e).getByRole(`button`,{name:`Water Ivy`}).getBoundingClientRect();await M(t.height).toBe(n.height),await M(t.top).toBe(n.top),await M(t.width).toBeGreaterThanOrEqual(24),await M(Math.abs(t.width-t.height)).toBeLessThanOrEqual(6)}),Q=[`Default`,`LabelsOnly`,`LongContent`,`AllOff`,`AllParts`,`BothModes`,`InContext`],B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    play: async ({ canvasElement }) => {
        const menu = menuHarness(canvasElement);
        const button = menu.button(LABEL);
        await expect(button).toBeVisible();
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await expect(button).not.toHaveAttribute('aria-controls');
        await expect(menu.menu()).toBeNull();
    },
})`,...B.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: ['Move', 'Repot', 'Archive'].map((label) => ({
            id: label.toLowerCase(),
            label,
        })),
    },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: [
            {
                id: 'move',
                label: 'Move to the north bench of the second greenhouse',
                note: 'The plant keeps its label and its watering schedule, and leaves the shelf it stands on.',
            },
            ...ITEMS.slice(1),
        ],
    },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    args: {
        items: [
            {
                id: 'move',
                label: 'Move',
                disabledReason: 'Every shelf is full.',
            },
            { id: 'repot', label: 'Repot', disabledReason: 'No pots left.' },
            {
                id: 'archive',
                label: 'Archive',
                disabledReason: 'Fern is archived.',
            },
        ],
    },
})`,...W.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => drawn(LABEL),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-menu',
            '.ui-menu__list',
            '.ui-menu__item',
            '.ui-menu__label',
            '.ui-menu__note',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    decorators: [
        (Story) => (
            <div style={{ flex: 1 }}>
                <Story />
            </div>
        ),
    ],
    render: () => <ModeSplit>{drawn(LABEL)}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(within(canvasElement).getAllByRole('menu')).toHaveLength(
            2,
        );
    },
})`,...q.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: ({ onPick }) => (
        <div style={SCREEN}>
            <Template onPick={onPick} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            menuHarness(canvasElement).button('More actions for Ivy'),
        ).toBeVisible();
    },
})`,...Z.input.parameters?.docs?.source}}}})))()}export{A as a,Z as i,q as n,$ as o,B as r,K as t};