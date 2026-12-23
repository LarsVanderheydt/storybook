import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-ZhRs7Ns5.js";import{n as s,t as c}from"./ModeSplit-MEwo-4ux.js";import{n as l,t as u}from"./Link-B5PAgueA.js";import{n as d,t as f}from"./contrastRatio-BVbdXLEg.js";import{n as p,t as m}from"./Table-KZy3YoPf.js";var h,g;function _(){return(_=e((()=>{o(),i(),{within:h}=__STORYBOOK_MODULE_TEST__,g=e=>({region:t=>{if(t!==void 0)return h(e).getByRole(`region`,{name:t});let n=e.querySelector(`.ui-table`);if(n===null)throw Error(`No .ui-table under the canvas`);return n},rows:()=>[...e.querySelectorAll(`.ui-table__row`)],rowHeaders:()=>[...e.querySelectorAll(`.ui-table__rowheader`)],showAll:()=>e.querySelector(`.ui-table__more button`)})})))()}var v,y,b,x,S;function C(){return(C=e((()=>{l(),v=n(),y={"--ui-link-fg":`var(--ui-text)`},b=(e,t)=>{let[n,r,i,a,o,s,c,l,u,d]=t;return{name:e,grown:n,sold:r,lost:i,held:a,unsold:o,heldUnsold:s,lateReturns:c,earlyReturns:l,online:u,inShop:d}},x=[{key:`name`,header:`Plant`,sortable:!0,cell:e=>v.jsx(u,{href:`#${e.name}`,variant:`standalone`,style:y,children:e.name})},{key:`grown`,header:`Grown`,numeric:!0,sortable:!0},{key:`sold`,header:`Sold`,numeric:!0,group:`Season`},{key:`lost`,header:`Lost`,numeric:!0,group:`Season`},{key:`held`,header:`Held`,numeric:!0,group:`Season`},{key:`unsold`,header:`Unsold`,numeric:!0,group:`Season`,sortable:!0},{key:`heldUnsold`,header:`Reserved`,numeric:!0,group:`Season`},{key:`lateReturns`,header:`After a week`,numeric:!0,group:`Returns`},{key:`earlyReturns`,header:`Same day`,numeric:!0,group:`Returns`},{key:`online`,header:`Online`,numeric:!0,group:`Sold where`},{key:`inShop`,header:`In shop`,numeric:!0,group:`Sold where`}],S=[{label:`Greenhouse`,meta:`· 4 plants`,rows:[b(`Boston fern`,[1480,1236,0,0,244,31,42,0,512,724]),b(`Moth orchid`,[905,688,0,36,181,12,27,9,401,287]),b(`Barrel cactus`,[312,250,0,0,62,0,8,0,97,153]),b(`Aloe`,[74,74,0,0,0,0,3,0,22,52])]},{label:`Outdoors`,meta:`· 3 plants`,rows:[b(`Lavender`,[12650,10218,0,95,2337,186,640,58,3905,6313]),b(`Rosemary`,[2096,1715,0,0,381,24,75,0,760,955]),b(`Ivy`,[138,127,0,0,11,0,0,0,49,78])]}]})))()}var w=t({AllParts:()=>H,BothModes:()=>W,Capped:()=>B,Default:()=>L,InContext:()=>K,Narrow:()=>V,RowGroups:()=>R,__namedExportsOrder:()=>q}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{o(),d(),s(),r(),_(),p(),C(),T=n(),i(),{expect:E,fn:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j=m,M=a.meta({title:`Core/Table`,component:j,args:{label:`Table of the plants`,columns:x,groups:S,rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`},onSortChange:D()}}),N={maxWidth:1100},P={width:390},F=(e,t,n)=>{let r=document.createElement(`span`);r.style[t]=`var(${n})`,g(e).region().append(r);let i=getComputedStyle(r)[t];return r.remove(),i},I=e=>{let t=document.createRange();return t.selectNodeContents(e),[...t.getClientRects()]},(L=M.story({render:e=>T.jsx(`div`,{style:N,children:T.jsx(j,{...e})}),play:async({canvasElement:e})=>{let t=g(e).region(`Table of the plants`);await E(A(t).getAllByRole(`rowgroup`)).toHaveLength(3)}})).test(`a sortable header asks for the next sort: the sorted column flips, another starts at its first direction`,async({args:e,canvasElement:t})=>{let n=A(t);await O.click(n.getByRole(`button`,{name:`Unsold`})),await O.click(n.getByRole(`button`,{name:`Grown`})),await O.click(n.getByRole(`button`,{name:`Plant`})),await E(e.onSortChange).toHaveBeenNthCalledWith(1,{key:`unsold`,direction:`ascending`}),await E(e.onSortChange).toHaveBeenNthCalledWith(2,{key:`grown`,direction:`descending`}),await E(e.onSortChange).toHaveBeenNthCalledWith(3,{key:`name`,direction:`ascending`})}),L.test(`aria-sort sits on the sorted header and reads none on the other sortable ones`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-table__th[aria-sort]`)].map(e=>[e.textContent,e.getAttribute(`aria-sort`)]);await E(t).toEqual([[`Plant`,`none`],[`Grown`,`none`],[`Unsold↓`,`descending`]])}),L.test(`the sorted header reads in --ui-text at 600, its arrow in the UI font, on the plain headers' baseline`,async({canvasElement:e})=>{let t=e.querySelector(`.ui-table__th[aria-sort="descending"]`),n=t.querySelector(`.ui-table__sort-mark`),r=t.querySelector(`.ui-table__sort`),i=[...e.querySelectorAll(`.ui-table__th:not([aria-sort])`)].find(e=>e.textContent===`Held`);await E(getComputedStyle(t).color).toBe(F(e,`color`,`--ui-text`)),await E(getComputedStyle(t).fontWeight).toBe(`600`),await E(getComputedStyle(n).fontFamily).toBe(F(e,`fontFamily`,`--ui-font-ui`));let[a]=I(r.firstChild),[o]=I(i);await E(Math.abs(a.bottom-o.bottom)).toBeLessThan(.5)}),L.test(`the region is a Tab stop exactly when it overflows`,async({canvasElement:e})=>{let t=g(e).region(),n=()=>t.scrollWidth>t.clientWidth||t.scrollHeight>t.clientHeight;await k(()=>E(t.getAttribute(`tabindex`)).toBe(n()?`0`:null))}),L.test(`numbers are right-aligned tabular figures and a zero is muted in --ui-text-3`,async({canvasElement:e})=>{let[t]=e.querySelectorAll(`.ui-table__cell[data-zero]`),[n]=e.querySelectorAll(`.ui-table__cell[data-numeric]:not([data-zero])`),r=document.createElement(`span`);r.style.color=`var(--ui-text-3)`,g(e).region().append(r);let i=getComputedStyle(r).color;r.remove(),await E(getComputedStyle(t).color).toBe(i),await E(getComputedStyle(n).textAlign).toBe(`end`),await E(getComputedStyle(n).fontVariantNumeric).toBe(`tabular-nums`)}),L.test(`a column group starts after a gap, never a vertical rule`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`[data-group-start]`)].map(e=>getComputedStyle(e));await E(t.length).toBeGreaterThan(0),await E(t.flatMap(e=>[e.paddingInlineStart,e.borderLeftStyle,e.borderRightStyle])).toEqual(t.flatMap(()=>[`22px`,`none`,`none`]))}),(R=M.story({render:()=>T.jsx(`div`,{style:N,children:T.jsx(m,{label:`Table of the places`,columns:[{key:`name`,header:`Plant`},{key:`grown`,header:`Grown`,numeric:!0},{key:`unsold`,header:`Unsold`,numeric:!0}],groups:[{label:`Greenhouse`,meta:`· 2 plants`,rows:[{name:`Boston fern`,grown:642,unsold:124},{name:`Aloe`,grown:86,unsold:0}]},{label:`Outdoors`,meta:`· 1 plant`,rows:[{name:`Lavender`,grown:14031,unsold:2571}]}],rowKey:e=>e.name,rowHeader:`name`})}),play:async({canvasElement:e})=>{let t=A(e);await E(t.getAllByRole(`rowheader`).map(e=>e.getAttribute(`scope`))).toEqual([`rowgroup`,`row`,`row`,`rowgroup`,`row`]),await E(e.querySelectorAll(`.ui-table__table > tbody`)).toHaveLength(2)}})).test(`a region that fits is no Tab stop`,async({canvasElement:e})=>{let t=g(e).region();await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await E(t).not.toHaveAttribute(`tabindex`)}),z={maxWidth:980,"--ui-table-max-height":`320px`},(B=M.story({render:()=>T.jsx(`div`,{style:z,children:T.jsx(m,{label:`Plants left on the shelf`,columns:[{key:`label`,header:`Label`},{key:`checked`,header:`Checked`}],rows:Array.from({length:250},(e,t)=>({label:`plant_label_${t}`,checked:t%3==0?`Yes`:`No`})),rowKey:e=>e.label,rowHeader:`label`,rowCap:200,showAllLabel:e=>`Show all ${e} plants`,capNote:(e,t)=>`Showing ${e} of ${t} plants`})}),play:async({canvasElement:e})=>{await E(g(e).rows()).toHaveLength(200)}})).test(`Show all reveals every row, focuses the first revealed row header and removes the button`,async({canvasElement:e})=>{let t=A(e);await O.click(t.getByRole(`button`,{name:`Show all 250 plants`})),await k(()=>E(document.activeElement).toHaveTextContent(`plant_label_200`)),await E(document.activeElement).toHaveAttribute(`scope`,`row`),await E(g(e).rows()).toHaveLength(250),await E(t.queryByRole(`button`,{name:/Show all/})).toBe(null)}),B.test(`the header row sticks to the top of the scroll box`,async({canvasElement:e})=>{let t=g(e).region(),n=e.querySelector(`.ui-table__head`);await E(getComputedStyle(n).position).toBe(`sticky`),t.scrollTop=600,await k(()=>E(Math.abs(n.getBoundingClientRect().top-t.getBoundingClientRect().top)).toBeLessThan(1))}),B.test(`a region that scrolls is a Tab stop`,async({canvasElement:e})=>{await k(()=>E(g(e).region()).toHaveAttribute(`tabindex`,`0`))}),(V=M.story({render:e=>T.jsx(`div`,{style:P,children:T.jsx(j,{...e})}),play:async({canvasElement:e})=>{await k(()=>E(g(e).region()).toHaveAttribute(`tabindex`,`0`))}})).test(`the row header column stays in view when the region scrolls sideways`,async({canvasElement:e})=>{let t=g(e).region(),[n]=g(e).rowHeaders();await E(t.scrollWidth).toBeGreaterThan(t.clientWidth),t.scrollLeft=200,await k(()=>E(Math.abs(n.getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThan(1))}),V.test(`a row name stays on one line at 390, the region scrolling instead`,async({canvasElement:e})=>{let t=g(e).rowHeaders().map(e=>I((e.querySelector(`a`)??e).firstChild).length);await E(t.length).toBeGreaterThan(0),await E(t).toEqual(t.map(()=>1))}),V.test(`the header over the row headers stays at the left edge, on top, after a sideways scroll`,async({canvasElement:e})=>{let t=g(e).region(),n=e.querySelector(`.ui-table__th[data-rowheader]`);t.scrollLeft=200,await k(()=>E(Math.abs(n.getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThan(1));let r=n.getBoundingClientRect();await E(n.contains(document.elementFromPoint(r.left+4,r.bottom-4))).toBe(!0)}),H=M.story({tags:[`!dev`],render:()=>T.jsxs(`div`,{style:{...N,display:`grid`,gap:24},children:[T.jsx(m,{label:`Table of the plants`,columns:[{key:`name`,header:`Plant`},{key:`unsold`,header:`Unsold`,numeric:!0,group:`Season`,sortable:!0},{key:`sold`,header:`Sold`,numeric:!0,group:`Season`}],groups:[{label:`Greenhouse`,meta:`· 1 plant`,rows:[{name:`Aloe`,unsold:0,sold:86}]}],rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`}}),T.jsx(m,{label:`Plants left on the shelf`,columns:[{key:`label`,header:`Label`}],rows:[`label_a`,`label_b`,`label_c`].map(e=>({label:e})),rowKey:e=>e.label,rowHeader:`label`,rowCap:2,capNote:(e,t)=>`Showing ${e} of ${t} plants`})]}),play:async({canvasElement:e})=>{let t=[`.ui-table`,`.ui-table__table`,`.ui-table__head`,`.ui-table__th`,`.ui-table__colgroup`,`.ui-table__sort`,`.ui-table__sort-mark`,`.ui-table__rowgroup`,`.ui-table__meta`,`.ui-table__row`,`.ui-table__rowheader`,`.ui-table__cell`,`.ui-table__more`,`.ui-table__cap-note`].map(t=>e.querySelector(t));await E(t.filter(e=>e===null)).toEqual([]),await E(new Set(t).size).toBe(t.length)}}),U=T.jsx(m,{label:`Table of the plants`,columns:x.slice(0,6),groups:S,rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`}}),(W=M.story({tags:[`!dev`],render:()=>T.jsx(c,{children:U}),play:async({canvasElement:e})=>{let[t,n]=A(e).getAllByRole(`group`);await E(t).toHaveAttribute(`data-mode`,`light`),await E(n).toHaveAttribute(`data-mode`,`dark`),await E(t?.querySelectorAll(`.ui-table`)??[]).toHaveLength(1)}})).test(`headers, row headers and their links, cells and muted zeros meet AA on the ground in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-table__th, .ui-table__colgroup, .ui-table__rowheader, .ui-table__rowheader a, .ui-table__cell, .ui-table__rowgroup, .ui-table__meta`)].map(f);await E(t.length).toBeGreaterThan(0),await E(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),G={display:`flex`,flexDirection:`column`,gap:16,maxWidth:1100,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},K=M.story({tags:[`!dev`],render:()=>T.jsx(`div`,{style:G,children:T.jsxs(`section`,{"aria-labelledby":`plants-heading`,children:[T.jsx(`h2`,{id:`plants-heading`,style:{margin:`0 0 12px`},children:`Plants`}),T.jsx(m,{label:`Table of the plants`,columns:x,groups:S,rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`}})]})}),play:async({canvasElement:e})=>{let t=g(e).region(`Table of the plants`),n=A(t).getAllByRole(`link`);await E(n).toHaveLength(7),await E(getComputedStyle(n[0]).color).toBe(getComputedStyle(t).color)}}),q=[`Default`,`RowGroups`,`Capped`,`Narrow`,`AllParts`,`BothModes`,`InContext`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <div style={WIDE}>
            <PlantTable {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const region = tableHarness(canvasElement).region(
            'Table of the plants',
        );
        await expect(within(region).getAllByRole('rowgroup')).toHaveLength(3);
    },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={WIDE}>
            <Table
                label="Table of the places"
                columns={[
                    { key: 'name', header: 'Plant' },
                    { key: 'grown', header: 'Grown', numeric: true },
                    { key: 'unsold', header: 'Unsold', numeric: true },
                ]}
                groups={[
                    {
                        label: 'Greenhouse',
                        meta: '· 2 plants',
                        rows: [
                            {
                                name: 'Boston fern',
                                grown: 642,
                                unsold: 124,
                            },
                            { name: 'Aloe', grown: 86, unsold: 0 },
                        ],
                    },
                    {
                        label: 'Outdoors',
                        meta: '· 1 plant',
                        rows: [
                            { name: 'Lavender', grown: 14031, unsold: 2571 },
                        ],
                    },
                ]}
                rowKey={(row) => row.name}
                rowHeader="name"
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(
            canvas
                .getAllByRole('rowheader')
                .map((header) => header.getAttribute('scope')),
        ).toEqual(['rowgroup', 'row', 'row', 'rowgroup', 'row']);
        await expect(
            canvasElement.querySelectorAll('.ui-table__table > tbody'),
        ).toHaveLength(2);
    },
})`,...R.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <div style={CAPPED}>
            <Table
                label="Plants left on the shelf"
                columns={[
                    { key: 'label', header: 'Label' },
                    { key: 'checked', header: 'Checked' },
                ]}
                rows={Array.from({ length: 250 }, (_, index) => ({
                    label: \`plant_label_\${index}\`,
                    checked: index % 3 === 0 ? 'Yes' : 'No',
                }))}
                rowKey={(row) => row.label}
                rowHeader="label"
                rowCap={200}
                showAllLabel={(total) => \`Show all \${total} plants\`}
                capNote={(shown, total) =>
                    \`Showing \${shown} of \${total} plants\`
                }
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        await expect(tableHarness(canvasElement).rows()).toHaveLength(200);
    },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <div style={NARROW}>
            <PlantTable {...properties} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        await waitFor(() =>
            expect(tableHarness(canvasElement).region()).toHaveAttribute(
                'tabindex',
                '0',
            ),
        );
    },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={{ ...WIDE, display: 'grid', gap: 24 }}>
            <Table
                label="Table of the plants"
                columns={[
                    { key: 'name', header: 'Plant' },
                    {
                        key: 'unsold',
                        header: 'Unsold',
                        numeric: true,
                        group: 'Season',
                        sortable: true,
                    },
                    {
                        key: 'sold',
                        header: 'Sold',
                        numeric: true,
                        group: 'Season',
                    },
                ]}
                groups={[
                    {
                        label: 'Greenhouse',
                        meta: '· 1 plant',
                        rows: [{ name: 'Aloe', unsold: 0, sold: 86 }],
                    },
                ]}
                rowKey={(row) => row.name}
                rowHeader="name"
                sort={{ key: 'unsold', direction: 'descending' }}
            />
            <Table
                label="Plants left on the shelf"
                columns={[{ key: 'label', header: 'Label' }]}
                rows={['label_a', 'label_b', 'label_c'].map((label) => ({
                    label,
                }))}
                rowKey={(row) => row.label}
                rowHeader="label"
                rowCap={2}
                capNote={(shown, total) =>
                    \`Showing \${shown} of \${total} plants\`
                }
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const first = [
            '.ui-table',
            '.ui-table__table',
            '.ui-table__head',
            '.ui-table__th',
            '.ui-table__colgroup',
            '.ui-table__sort',
            '.ui-table__sort-mark',
            '.ui-table__rowgroup',
            '.ui-table__meta',
            '.ui-table__row',
            '.ui-table__rowheader',
            '.ui-table__cell',
            '.ui-table__more',
            '.ui-table__cap-note',
        ].map((selector) => canvasElement.querySelector(selector));
        await expect(first.filter((part) => part === null)).toEqual([]);
        await expect(new Set(first).size).toBe(first.length);
    },
})`,...H.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => <ModeSplit>{pair}</ModeSplit>,
    play: async ({ canvasElement }) => {
        const [light, dark] = within(canvasElement).getAllByRole('group');
        await expect(light).toHaveAttribute('data-mode', 'light');
        await expect(dark).toHaveAttribute('data-mode', 'dark');
        await expect(light?.querySelectorAll('.ui-table') ?? []).toHaveLength(
            1,
        );
    },
})`,...W.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    tags: ['!dev'],
    render: () => (
        <div style={SCREEN}>
            <section aria-labelledby="plants-heading">
                <h2 id="plants-heading" style={{ margin: '0 0 12px' }}>
                    Plants
                </h2>
                <Table
                    label="Table of the plants"
                    columns={PLANT_COLUMNS}
                    groups={PLANT_GROUPS}
                    rowKey={(row) => row.name}
                    rowHeader="name"
                    sort={{ key: 'unsold', direction: 'descending' }}
                />
            </section>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const region = tableHarness(canvasElement).region(
            'Table of the plants',
        );
        const links = within(region).getAllByRole('link');
        await expect(links).toHaveLength(7);
        await expect(getComputedStyle(links[0]!).color).toBe(
            getComputedStyle(region).color,
        );
    },
})`,...K.input.parameters?.docs?.source}}}})))()}export{w as a,K as i,W as n,J as o,L as r,H as t};