import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,n as r,nt as i,r as a,tt as o}from"./iframe-BjeRMX_h.js";import{n as s,t as c}from"./contrastRatio-BVbdXLEg.js";import{n as l,t as u}from"./ModeSplit-G9fI_m38.js";import{n as d,t as f}from"./Link-BR1OU8bC.js";import{n as ee,t as p}from"./Table-DJ5i0OTG.js";var m,h;function g(){return(g=e((()=>{o(),i(),{within:m}=__STORYBOOK_MODULE_TEST__,h=e=>({region:t=>{if(t!==void 0)return m(e).getByRole(`region`,{name:t});let n=e.querySelector(`.ui-table`);if(n===null)throw Error(`No .ui-table under the canvas`);return n},rows:()=>[...e.querySelectorAll(`.ui-table__row`)],rowHeaders:()=>[...e.querySelectorAll(`.ui-table__rowheader`)],showAll:()=>e.querySelector(`.ui-table__more button`)})})))()}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{d(),_=n(),v={"--ui-link-fg":`var(--ui-text)`},y=(e,t)=>{let[n,r,i,a,o,s,c,l,u,d]=t;return{name:e,grown:n,sold:r,lost:i,held:a,unsold:o,heldUnsold:s,lateReturns:c,earlyReturns:l,online:u,inShop:d}},b=[{key:`name`,header:`Plant`,sortable:!0,cell:e=>_.jsx(f,{href:`#${e.name}`,variant:`standalone`,style:v,children:e.name})},{key:`grown`,header:`Grown`,numeric:!0,sortable:!0},{key:`sold`,header:`Sold`,numeric:!0,group:`Season`},{key:`lost`,header:`Lost`,numeric:!0,group:`Season`},{key:`held`,header:`Held`,numeric:!0,group:`Season`},{key:`unsold`,header:`Unsold`,numeric:!0,group:`Season`,sortable:!0},{key:`heldUnsold`,header:`Reserved`,numeric:!0,group:`Season`},{key:`lateReturns`,header:`After a week`,numeric:!0,group:`Returns`},{key:`earlyReturns`,header:`Same day`,numeric:!0,group:`Returns`},{key:`online`,header:`Online`,numeric:!0,group:`Sold where`},{key:`inShop`,header:`In shop`,numeric:!0,group:`Sold where`}],x=[{label:`Greenhouse`,meta:`· 4 plants`,rows:[y(`Boston fern`,[1480,1236,0,0,244,31,42,0,512,724]),y(`Moth orchid`,[905,688,0,36,181,12,27,9,401,287]),y(`Barrel cactus`,[312,250,0,0,62,0,8,0,97,153]),y(`Aloe`,[74,74,0,0,0,0,3,0,22,52])]},{label:`Outdoors`,meta:`· 3 plants`,rows:[y(`Lavender`,[12650,10218,0,95,2337,186,640,58,3905,6313]),y(`Rosemary`,[2096,1715,0,0,381,24,75,0,760,955]),y(`Ivy`,[138,127,0,0,11,0,0,0,49,78])]}],S=[{name:`greenhouse_shelf_label_watering_schedule_for_seedlings_and_cuttings`,place:`Shelf label, under the name of the plant`,views:1204},{name:`garden.beds.north.lavender_and_rosemary.label`,place:`Bed list`,views:86},{name:`order_total`,place:`Receipt`,views:14031}],C=[{key:`name`,header:`Text key`},{key:`place`,header:`Shown on`},{key:`views`,header:`Views`,numeric:!0}],w=e=>[{key:`name`,header:`Text key`},...Array.from({length:e},(e,t)=>({key:`week-${t+1}`,header:`Week ${t+1}`,numeric:!0,cell:e=>e.views.toLocaleString(`en-US`)}))]})))()}var E=t({AllParts:()=>q,BothModes:()=>Y,Capped:()=>H,Default:()=>z,InContext:()=>Z,Narrow:()=>U,RowGroups:()=>B,WrappedRowHeaders:()=>K,__namedExportsOrder:()=>Q}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),s(),l(),r(),g(),ee(),T(),D=n(),i(),{expect:O,fn:k,userEvent:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,N=p,P=a.meta({title:`Core/Table`,component:N,args:{label:`Table of the plants`,columns:b,groups:x,rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`},onSortChange:k()}}),F={maxWidth:1100},I={width:390},L=(e,t,n)=>{let r=document.createElement(`span`);r.style[t]=`var(${n})`,h(e).region().append(r);let i=getComputedStyle(r)[t];return r.remove(),i},R=e=>{let t=document.createRange();return t.selectNodeContents(e),[...t.getClientRects()]},(z=P.story({render:e=>D.jsx(`div`,{style:F,children:D.jsx(N,{...e})}),play:async({canvasElement:e})=>{let t=h(e).region(`Table of the plants`);await O(M(t).getAllByRole(`rowgroup`)).toHaveLength(3)}})).test(`a sortable header asks for the next sort: the sorted column flips, another starts at its first direction`,async({args:e,canvasElement:t})=>{let n=M(t);await A.click(n.getByRole(`button`,{name:`Unsold`})),await A.click(n.getByRole(`button`,{name:`Grown`})),await A.click(n.getByRole(`button`,{name:`Plant`})),await O(e.onSortChange).toHaveBeenNthCalledWith(1,{key:`unsold`,direction:`ascending`}),await O(e.onSortChange).toHaveBeenNthCalledWith(2,{key:`grown`,direction:`descending`}),await O(e.onSortChange).toHaveBeenNthCalledWith(3,{key:`name`,direction:`ascending`})}),z.test(`aria-sort sits on the sorted header and reads none on the other sortable ones`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-table__th[aria-sort]`)].map(e=>[e.textContent,e.getAttribute(`aria-sort`)]);await O(t).toEqual([[`Plant`,`none`],[`Grown`,`none`],[`Unsold↓`,`descending`]])}),z.test(`the sorted header reads in --ui-text at 600, its arrow in the UI font, on the plain headers' baseline`,async({canvasElement:e})=>{let t=e.querySelector(`.ui-table__th[aria-sort="descending"]`),n=t.querySelector(`.ui-table__sort-mark`),r=t.querySelector(`.ui-table__sort`),i=[...e.querySelectorAll(`.ui-table__th:not([aria-sort])`)].find(e=>e.textContent===`Held`);await O(getComputedStyle(t).color).toBe(L(e,`color`,`--ui-text`)),await O(getComputedStyle(t).fontWeight).toBe(`600`),await O(getComputedStyle(n).fontFamily).toBe(L(e,`fontFamily`,`--ui-font-ui`));let[a]=R(r.firstChild),[o]=R(i);await O(Math.abs(a.bottom-o.bottom)).toBeLessThan(.5)}),z.test(`the region is a Tab stop exactly when it overflows`,async({canvasElement:e})=>{let t=h(e).region(),n=()=>t.scrollWidth>t.clientWidth||t.scrollHeight>t.clientHeight;await j(()=>O(t.getAttribute(`tabindex`)).toBe(n()?`0`:null))}),z.test(`numbers are right-aligned tabular figures and a zero is muted in --ui-text-3`,async({canvasElement:e})=>{let[t]=e.querySelectorAll(`.ui-table__cell[data-zero]`),[n]=e.querySelectorAll(`.ui-table__cell[data-numeric]:not([data-zero])`),r=document.createElement(`span`);r.style.color=`var(--ui-text-3)`,h(e).region().append(r);let i=getComputedStyle(r).color;r.remove(),await O(getComputedStyle(t).color).toBe(i),await O(getComputedStyle(n).textAlign).toBe(`end`),await O(getComputedStyle(n).fontVariantNumeric).toBe(`tabular-nums`)}),z.test(`a column group starts after a gap, never a vertical rule`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`[data-group-start]`)].map(e=>getComputedStyle(e));await O(t.length).toBeGreaterThan(0),await O(t.flatMap(e=>[e.paddingInlineStart,e.borderLeftStyle,e.borderRightStyle])).toEqual(t.flatMap(()=>[`22px`,`none`,`none`]))}),(B=P.story({render:()=>D.jsx(`div`,{style:F,children:D.jsx(p,{label:`Table of the places`,columns:[{key:`name`,header:`Plant`},{key:`grown`,header:`Grown`,numeric:!0},{key:`unsold`,header:`Unsold`,numeric:!0}],groups:[{label:`Greenhouse`,meta:`· 2 plants`,rows:[{name:`Boston fern`,grown:642,unsold:124},{name:`Aloe`,grown:86,unsold:0}]},{label:`Outdoors`,meta:`· 1 plant`,rows:[{name:`Lavender`,grown:14031,unsold:2571}]}],rowKey:e=>e.name,rowHeader:`name`})}),play:async({canvasElement:e})=>{let t=M(e);await O(t.getAllByRole(`rowheader`).map(e=>e.getAttribute(`scope`))).toEqual([`rowgroup`,`row`,`row`,`rowgroup`,`row`]),await O(e.querySelectorAll(`.ui-table__table > tbody`)).toHaveLength(2)}})).test(`a region that fits is no Tab stop`,async({canvasElement:e})=>{let t=h(e).region();await O(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await O(t).not.toHaveAttribute(`tabindex`)}),V={maxWidth:980,"--ui-table-max-height":`320px`},(H=P.story({render:()=>D.jsx(`div`,{style:V,children:D.jsx(p,{label:`Plants left on the shelf`,columns:[{key:`label`,header:`Label`},{key:`checked`,header:`Checked`}],rows:Array.from({length:250},(e,t)=>({label:`plant_label_${t}`,checked:t%3==0?`Yes`:`No`})),rowKey:e=>e.label,rowHeader:`label`,rowCap:200,showAllLabel:e=>`Show all ${e} plants`,capNote:(e,t)=>`Showing ${e} of ${t} plants`})}),play:async({canvasElement:e})=>{await O(h(e).rows()).toHaveLength(200)}})).test(`Show all reveals every row, focuses the first revealed row header and removes the button`,async({canvasElement:e})=>{let t=M(e);await A.click(t.getByRole(`button`,{name:`Show all 250 plants`})),await j(()=>O(document.activeElement).toHaveTextContent(`plant_label_200`)),await O(document.activeElement).toHaveAttribute(`scope`,`row`),await O(h(e).rows()).toHaveLength(250),await O(t.queryByRole(`button`,{name:/Show all/})).toBe(null)}),H.test(`the header row sticks to the top of the scroll box`,async({canvasElement:e})=>{let t=h(e).region(),n=e.querySelector(`.ui-table__head`);await O(getComputedStyle(n).position).toBe(`sticky`),t.scrollTop=600,await j(()=>O(Math.abs(n.getBoundingClientRect().top-t.getBoundingClientRect().top)).toBeLessThan(1))}),H.test(`a region that scrolls is a Tab stop`,async({canvasElement:e})=>{await j(()=>O(h(e).region()).toHaveAttribute(`tabindex`,`0`))}),(U=P.story({render:e=>D.jsx(`div`,{style:I,children:D.jsx(N,{...e})}),play:async({canvasElement:e})=>{await j(()=>O(h(e).region()).toHaveAttribute(`tabindex`,`0`))}})).test(`the row header column stays in view when the region scrolls sideways`,async({canvasElement:e})=>{let t=h(e).region(),[n]=h(e).rowHeaders();await O(t.scrollWidth).toBeGreaterThan(t.clientWidth),t.scrollLeft=200,await j(()=>O(Math.abs(n.getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThan(1))}),U.test(`a row name stays on one line at 390, the region scrolling instead`,async({canvasElement:e})=>{let t=h(e).rowHeaders().map(e=>R((e.querySelector(`a`)??e).firstChild).length);await O(t.length).toBeGreaterThan(0),await O(t).toEqual(t.map(()=>1))}),U.test(`the header over the row headers stays at the left edge, on top, after a sideways scroll`,async({canvasElement:e})=>{let t=h(e).region(),n=e.querySelector(`.ui-table__th[data-rowheader]`);t.scrollLeft=200,await j(()=>O(Math.abs(n.getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThan(1));let r=n.getBoundingClientRect();await O(n.contains(document.elementFromPoint(r.left+4,r.bottom-4))).toBe(!0)}),W=(e=C)=>D.jsx(p,{label:`Table of the label texts`,columns:e,rows:S,rowKey:e=>e.name,rowHeader:`name`,rowHeaderWrap:!0}),G=e=>h(e).rowHeaders().map(e=>R(e).length),(K=P.story({render:()=>D.jsx(`div`,{style:I,children:W()}),play:async({canvasElement:e})=>{let t=h(e).rowHeaders();await O(t.length).toBeGreaterThan(0),await O(t.filter(e=>e.scrollWidth>e.clientWidth)).toEqual([])}})).test(`at 390 a long key takes more than one line and a short one stays on one`,async({canvasElement:e})=>{let[t,n,r]=G(e);await O(Math.min(t??0,n??0)).toBeGreaterThan(1),await O(r).toBe(1)}),K.test(`beside two counts the region fits 390 and is no Tab stop`,{render:()=>D.jsx(`div`,{style:I,children:W(w(2))})},async({canvasElement:e})=>{let t=h(e).region();await O(t.clientWidth).toBe(390),await O(t.scrollWidth).toBeLessThanOrEqual(390),await O(t).not.toHaveAttribute(`tabindex`)}),K.test(`beside six counts the row header keeps its least width and stays in view while the region scrolls`,{render:()=>D.jsx(`div`,{style:I,children:W(w(6))})},async({canvasElement:e})=>{let t=h(e).region(),n=h(e).rowHeaders()[0],r=getComputedStyle(n),i=Number.parseFloat(r.minWidth);await O(i).toBeGreaterThan(100),await O(Number.parseFloat(r.width)).toBeGreaterThanOrEqual(i-.5),await O(t.scrollWidth).toBeGreaterThan(t.clientWidth),await j(()=>O(t).toHaveAttribute(`tabindex`,`0`)),t.scrollLeft=200,await j(()=>O(Math.abs(n.getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThan(1))}),K.test(`--ui-table-rowheader-min on an ancestor sets the least width`,{render:()=>D.jsx(`div`,{style:{...I,"--ui-table-rowheader-min":`200px`},children:W(w(6))})},async({canvasElement:e})=>{let t=h(e).rowHeaders()[0];await O(Number.parseFloat(getComputedStyle(t).width)).toBeCloseTo(200,0)}),K.test(`with room to spare every key stays on one line`,{render:()=>D.jsx(`div`,{style:F,children:W()})},async({canvasElement:e})=>{await O(h(e).region().clientWidth).toBeGreaterThan(900),await O(G(e)).toEqual([1,1,1])}),K.test(`wrapped row headers meet AA in both modes`,{render:()=>D.jsx(u,{children:W()})},async({canvasElement:e})=>{let[t,n]=M(e).getAllByRole(`group`);await O([t?.dataset.mode,n?.dataset.mode]).toEqual([`light`,`dark`]);let r=h(e).rowHeaders().map(c);await O(r).toHaveLength(2*S.length),await O(Math.min(...r)).toBeGreaterThanOrEqual(4.5)}),q=P.story({tags:[`!dev`],render:()=>D.jsxs(`div`,{style:{...F,display:`grid`,gap:24},children:[D.jsx(p,{label:`Table of the plants`,columns:[{key:`name`,header:`Plant`},{key:`unsold`,header:`Unsold`,numeric:!0,group:`Season`,sortable:!0},{key:`sold`,header:`Sold`,numeric:!0,group:`Season`}],groups:[{label:`Greenhouse`,meta:`· 1 plant`,rows:[{name:`Aloe`,unsold:0,sold:86}]}],rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`}}),D.jsx(p,{label:`Plants left on the shelf`,columns:[{key:`label`,header:`Label`}],rows:[`label_a`,`label_b`,`label_c`].map(e=>({label:e})),rowKey:e=>e.label,rowHeader:`label`,rowCap:2,capNote:(e,t)=>`Showing ${e} of ${t} plants`})]}),play:async({canvasElement:e})=>{let t=[`.ui-table`,`.ui-table__table`,`.ui-table__head`,`.ui-table__th`,`.ui-table__colgroup`,`.ui-table__sort`,`.ui-table__sort-mark`,`.ui-table__rowgroup`,`.ui-table__meta`,`.ui-table__row`,`.ui-table__rowheader`,`.ui-table__cell`,`.ui-table__more`,`.ui-table__cap-note`].map(t=>e.querySelector(t));await O(t.filter(e=>e===null)).toEqual([]),await O(new Set(t).size).toBe(t.length)}}),J=D.jsx(p,{label:`Table of the plants`,columns:b.slice(0,6),groups:x,rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`}}),(Y=P.story({tags:[`!dev`],render:()=>D.jsx(u,{children:J}),play:async({canvasElement:e})=>{let[t,n]=M(e).getAllByRole(`group`);await O(t).toHaveAttribute(`data-mode`,`light`),await O(n).toHaveAttribute(`data-mode`,`dark`),await O(t?.querySelectorAll(`.ui-table`)??[]).toHaveLength(1)}})).test(`headers, row headers and their links, cells and muted zeros meet AA on the ground in both modes`,async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.ui-table__th, .ui-table__colgroup, .ui-table__rowheader, .ui-table__rowheader a, .ui-table__cell, .ui-table__rowgroup, .ui-table__meta`)].map(c);await O(t.length).toBeGreaterThan(0),await O(Math.min(...t)).toBeGreaterThanOrEqual(4.5)}),X={display:`flex`,flexDirection:`column`,gap:16,maxWidth:1100,padding:`16px 20px`,borderRadius:8,background:`var(--ui-bg)`,color:`var(--ui-text)`},Z=P.story({tags:[`!dev`],render:()=>D.jsx(`div`,{style:X,children:D.jsxs(`section`,{"aria-labelledby":`plants-heading`,children:[D.jsx(`h2`,{id:`plants-heading`,style:{margin:`0 0 12px`},children:`Plants`}),D.jsx(p,{label:`Table of the plants`,columns:b,groups:x,rowKey:e=>e.name,rowHeader:`name`,sort:{key:`unsold`,direction:`descending`}})]})}),play:async({canvasElement:e})=>{let t=h(e).region(`Table of the plants`),n=M(t).getAllByRole(`link`);await O(n).toHaveLength(7),await O(getComputedStyle(n[0]).color).toBe(getComputedStyle(t).color)}}),Q=[`Default`,`RowGroups`,`Capped`,`Narrow`,`WrappedRowHeaders`,`AllParts`,`BothModes`,`InContext`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...B.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...U.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => <div style={NARROW}>{labelTable()}</div>,
    play: async ({ canvasElement }) => {
        const headers = tableHarness(canvasElement).rowHeaders();
        await expect(headers.length).toBeGreaterThan(0);
        await expect(
            headers.filter((header) => header.scrollWidth > header.clientWidth),
        ).toEqual([]);
    },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...q.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Y.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Z.input.parameters?.docs?.source}}}})))()}export{E as a,Z as i,Y as n,$ as o,z as r,q as t};