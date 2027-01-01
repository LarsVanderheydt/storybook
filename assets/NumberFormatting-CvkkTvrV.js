import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,x as i,y as a}from"./iframe-BjeRMX_h.js";import{i as o,n as s,r as c,t as l}from"./formatNumber-BWyhqZbS.js";import{n as u,t as d}from"./FormatTable-BlmPpytN.js";function f(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(r,{title:`Number formatting`}),`
`,m.jsx(t.h1,{id:`number-formatting`,children:`Number formatting`}),`
`,m.jsxs(t.p,{children:[`Three plain functions turn a number into the text a page shows: `,m.jsx(t.code,{children:`formatNumber`}),`
for counts, `,m.jsx(t.code,{children:`formatMoney`}),` for amounts and `,m.jsx(t.code,{children:`formatPercent`}),` for ratios. They always
print US English, whatever language the browser is set to.`]}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-tsx`,children:`import { formatMoney, formatNumber, formatPercent } from '@lsvt/ui';

<td>{formatMoney(order.total)}</td>
<Badge variant="warn" title={\`\${formatNumber(late)} orders are late\`}>Late</Badge>
`})}),`
`,m.jsx(t.h2,{id:`what-they-print`,children:`What they print`}),`
`,m.jsx(d,{label:`What each call prints`,head:[`Call`,`Prints`,`Note`],rows:[[`formatNumber(12400)`,s(12400),`Grouped from 1,000.`],[`formatMoney(1234.5)`,l(1234.5),`US dollars with cents, unless you say otherwise.`],[`formatMoney(2055.09, { digits: 0 })`,l(2055.09,{digits:0}),m.jsxs(m.Fragment,{children:[m.jsx(t.code,{children:`digits`}),` sets how many decimals show.`]})],[`formatMoney(1234.5, { currency: 'EUR' })`,l(1234.5,{currency:`EUR`}),`Any ISO 4217 code. It changes the symbol, not the amount.`],[`formatPercent(0.12)`,c(.12),`Takes the ratio, not the percentage.`],[`formatPercent(12)`,c(12),`So 12 means twelve times the whole.`],[`formatPercent(0.125)`,c(.125),`Always a whole percent, rounded.`],[`formatMoney(null)`,l(null),`Null and undefined print a dash.`],[`formatMoney(0)`,l(0),`Zero is a value, not a missing one.`],[`formatMoney(-0.001)`,l(-.001),`No minus on what prints as zero.`],[`formatMoney(1.005)`,l(1.005),`A half rounds away from zero.`]]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.strong,{children:`Percent:`}),` if your data holds `,m.jsx(t.code,{children:`12`}),` for 12%, divide by 100 first. The function
does not guess, because `,m.jsx(t.code,{children:`1`}),` could mean 1% or 100%.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.strong,{children:`No value:`}),` the dash suits a table cell. A `,m.jsx(t.code,{children:`Stat`}),` with nothing counted leaves
out `,m.jsx(t.code,{children:`value`}),` and says why in `,m.jsx(t.code,{children:`hint`}),`, so do not pass it the dash.`]}),`
`]})]})}function p(e={}){let{wrapper:t}={...i(),...e.components};return t?m.jsx(t,{...e,children:m.jsx(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=t(),n(),a(),u(),o()})))()}h();export{p as default};