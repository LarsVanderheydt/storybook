import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{L as n,et as r,n as i,nt as a,r as o,tt as s}from"./iframe-BjeRMX_h.js";import{n as c,t as l}from"./Button-DfRQVCBl.js";import{n as u,t as d}from"./VisuallyHidden-4b7mzhkb.js";var f=t({Caption:()=>x,Default:()=>b,Heading:()=>S,StatusLine:()=>C,__namedExportsOrder:()=>w}),p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{s(),p=r(),i(),c(),u(),m=n(),a(),{expect:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v=()=>{let[e,t]=p.useState(0);return m.jsxs(`div`,{children:[m.jsx(l,{onClick:()=>t(e+1),children:`Water a plant`}),m.jsx(d,{as:`p`,role:`status`,children:e>0&&`Plants watered: ${e}`})]})},y=o.meta({title:`Core/VisuallyHidden`,component:d,args:{children:`for `}}),b=y.story({render:e=>m.jsxs(`span`,{children:[m.jsx(d,{...e}),`4 min`]}),play:async({canvasElement:e})=>{let t=_(e).getByText(`for`);await h(t.tagName).toBe(`SPAN`),await h(t.parentElement).toHaveTextContent(`for 4 min`),await h(t.getBoundingClientRect().width).toBe(1)}}),x=y.story({render:()=>m.jsxs(`table`,{children:[m.jsx(d,{as:`caption`,children:`Plants by greenhouse`}),m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{scope:`col`,children:`Greenhouse`}),m.jsx(`th`,{scope:`col`,children:`Plants`})]})}),m.jsx(`tbody`,{children:m.jsxs(`tr`,{children:[m.jsx(`td`,{children:`North`}),m.jsx(`td`,{children:`42`})]})})]}),play:async({canvasElement:e})=>{await h(_(e).getByRole(`table`,{name:`Plants by greenhouse`})).toBeVisible()}}),S=y.story({render:()=>m.jsxs(`section`,{children:[m.jsx(d,{as:`h2`,children:`Plants to water`}),m.jsxs(`ul`,{style:{margin:0},children:[m.jsx(`li`,{children:`Fern`}),m.jsx(`li`,{children:`Basil`})]})]}),play:async({canvasElement:e})=>{await h(_(e).getByRole(`heading`,{level:2,name:`Plants to water`})).toBeInTheDocument()}}),(C=y.story({render:()=>m.jsx(v,{}),play:async({canvasElement:e})=>{await h(_(e).getByRole(`status`)).toBeInTheDocument()}})).test(`the status line is there and empty before the press, and the same element has the text after it`,async({canvasElement:e})=>{let t=_(e),n=t.getByRole(`status`);await h(n).toBeEmptyDOMElement(),await g.click(t.getByRole(`button`)),await h(n).toHaveTextContent(`Plants watered: 1`),await h(t.getByRole(`status`)).toBe(n)}),w=[`Default`,`Caption`,`Heading`,`StatusLine`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
    render: (properties) => (
        <span>
            <VisuallyHidden {...properties} />4 min
        </span>
    ),
    play: async ({ canvasElement }) => {
        const hidden = within(canvasElement).getByText('for');
        await expect(hidden.tagName).toBe('SPAN');
        await expect(hidden.parentElement).toHaveTextContent('for 4 min');
        await expect(hidden.getBoundingClientRect().width).toBe(1);
    },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <table>
            <VisuallyHidden as="caption">Plants by greenhouse</VisuallyHidden>
            <thead>
                <tr>
                    <th scope="col">Greenhouse</th>
                    <th scope="col">Plants</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>North</td>
                    <td>42</td>
                </tr>
            </tbody>
        </table>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('table', {
                name: 'Plants by greenhouse',
            }),
        ).toBeVisible();
    },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => (
        <section>
            <VisuallyHidden as="h2">Plants to water</VisuallyHidden>
            <ul style={{ margin: 0 }}>
                <li>Fern</li>
                <li>Basil</li>
            </ul>
        </section>
    ),
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('heading', {
                level: 2,
                name: 'Plants to water',
            }),
        ).toBeInTheDocument();
    },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
    render: () => <WaterPlants />,
    play: async ({ canvasElement }) => {
        await expect(
            within(canvasElement).getByRole('status'),
        ).toBeInTheDocument();
    },
})`,...C.input.parameters?.docs?.source}}}})))()}export{f as a,C as i,b as n,T as o,S as r,x as t};