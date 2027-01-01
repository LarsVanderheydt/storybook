import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,x as i,y as a}from"./iframe-BjeRMX_h.js";import{n as o,t as s}from"./FormatTable-BlmPpytN.js";var c;function l(){return(l=e((()=>{c=(e,{smallest:t=`second`}={})=>{if(e==null||!Number.isFinite(e))return`—`;let n=Math.floor(Math.max(0,e)/1e3),r=Math.floor(n/60),i=Math.floor(r/60),a=Math.floor(i/24);return a>0?`${a}d ${i%24}h`:i>0?`${i}h ${r%60}m`:t===`minute`?r>0?`${r}m`:`<1m`:r>0?`${r}m ${n%60}s`:`${n}s`}})))()}function u(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(r,{title:`Duration formatting`}),`
`,f.jsx(t.h1,{id:`duration-formatting`,children:`Duration formatting`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`formatDuration`}),` turns a length of time in milliseconds into the text a page
shows, from seconds up to days. It prints the two largest units and drops the
rest, so a long wait reads `,f.jsx(t.code,{children:`4d 3h`}),` and not `,f.jsx(t.code,{children:`99h 16m`}),`.`]}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-tsx`,children:`import { formatDuration } from '@lsvt/ui';

<td>{formatDuration(build.durationMs)}</td>
<p>Waiting for {formatDuration(now - Date.parse(order.placedAt), { smallest: 'minute' })}</p>
`})}),`
`,f.jsx(t.h2,{id:`what-it-prints`,children:`What it prints`}),`
`,f.jsx(s,{label:`What each call prints`,head:[`Call`,`Prints`,`Note`],rows:[[`formatDuration(31_000)`,c(31e3),`Seconds alone under a minute.`],[`formatDuration(139_000)`,c(139e3),`Minutes keep their seconds.`],[`formatDuration(3_900_000)`,c(39e5),`From an hour, seconds are gone.`],[`formatDuration(357_360_000)`,c(35736e4),`From 24 hours, days and hours.`],[`formatDuration(139_000, { smallest: 'minute' })`,c(139e3,{smallest:`minute`}),f.jsxs(f.Fragment,{children:[f.jsx(t.code,{children:`smallest`}),` leaves the seconds out.`]})],[`formatDuration(31_000, { smallest: 'minute' })`,c(31e3,{smallest:`minute`}),`Under a minute, it says so.`],[`formatDuration(59_900)`,c(59900),`Always rounded down.`],[`formatDuration(7_200_000)`,c(72e5),`A zero second unit stays.`],[`formatDuration(0)`,c(0),`Zero is a value, not a missing one.`],[`formatDuration(-5000)`,c(-5e3),`A negative counts as zero.`],[`formatDuration(null)`,c(null),`Null and undefined print a dash.`],[`formatDuration(Date.parse('soon'))`,c(Date.parse(`soon`)),`So does NaN, which a bad date gives.`]]}),`
`,f.jsxs(t.ul,{children:[`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Waits:`}),` pass `,f.jsx(t.code,{children:`smallest: 'minute'`}),` for a wait that can last hours, so the
text does not change every second. Leave it out where the seconds matter, such
as a build's length, finished or still running.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Days:`}),` a day is 24 hours of elapsed time, not a date on the calendar.`]}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),a(),o(),l()})))()}p();export{d as default};