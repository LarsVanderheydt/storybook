import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,a as n,b as r,g as i,i as a,o,s,x as c,y as l}from"./iframe-ZhRs7Ns5.js";import"./docBlocks-CydHo3MZ.js";var u;function d(){return(d=e((()=>{u=[{name:`ds_search`,description:`Find @lsvt/ui components by keyword, before building any UI by hand. One entry per component, best match first: what it is, its status, and what it is not for with the component to use instead. Then read the ones you pick with ds_component.`,inputs:[{name:`query`,type:`string`,isRequired:!0,default:null,description:`Keywords for what the UI does, or a component name.`},{name:`limit`,type:`integer 1-20`,isRequired:!1,default:`8`,description:`The most hits to return.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_component`,description:`How to use 1 to 5 @lsvt/ui components, from the installed version. concise: import, own props, the rules that must hold, one example. detailed adds every rule, inherited props, all examples, story ids and tokens. sections picks parts, for example ["props"].`,inputs:[{name:`names`,type:`string[]`,isRequired:!0,default:null,description:`Export names, exact: ["Badge", "Chip"].`},{name:`format`,type:`"concise" | "detailed"`,isRequired:!1,default:`concise`,description:`How much of each component to return.`},{name:`sections`,type:`("props" | "rules" | "examples" | "tokens")[]`,isRequired:!1,default:null,description:`Only these parts. Default: all of the format.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_tokens`,description:`The --ui-* custom properties of @lsvt/ui: which hooks restyle a component (component), or which tokens match some words and who uses them (query). Give exactly one. Names only; the values are in the theme CSS files listed in the answer.`,inputs:[{name:`component`,type:`string`,isRequired:!1,default:null,description:`An export name, exact.`},{name:`query`,type:`string`,isRequired:!1,default:null,description:`Words that must all be in the token name.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_plan`,description:`Turn a UI task into candidate @lsvt/ui components: the task is split into clauses and each gets its best keyword matches, with the rules that must hold. Candidates, not a composition: judge each, and build by hand only what stays unmatched after a ds_search.`,inputs:[{name:`task`,type:`string`,isRequired:!0,default:null,description:`What the UI shows and does, one thing per clause.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_check`,description:`Lint a TSX snippet against the contract rules of the @lsvt/ui components it uses; run it on finished code. violations covers only the rules in checked: an empty list is not a pass. notChecked names rules no TSX lint covers, mostly CSS, and reviewYourself the rules only you can judge. Prop names, values and types need tsc. Styles in files the snippet imports are not seen.`,inputs:[{name:`code`,type:`string`,isRequired:!0,default:null,description:`TSX or TS source. An import may be left out: a tag named like a component counts as that component.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]}]})))()}var f,p,m,h,g;function _(){return(_=e((()=>{o(),n(),d(),f=t(),p=`${s}
${a(s)}`,m=e=>u.every(({inputs:t})=>t.some(t=>t.name===e)),h=({label:e,inputs:t})=>f.jsx(`div`,{className:`crew-docs-scroll`,children:f.jsxs(`table`,{className:`crew-docs-table crew-docs-tools__inputs sb-unstyled`,"aria-label":e,children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{scope:`col`,children:`Input`}),f.jsx(`th`,{scope:`col`,children:`Type`}),f.jsx(`th`,{scope:`col`,children:`What it is`})]})}),f.jsx(`tbody`,{children:t.map(e=>f.jsxs(`tr`,{children:[f.jsx(`td`,{className:`crew-docs-table__id`,children:e.name}),f.jsx(`td`,{children:f.jsx(`code`,{children:e.type})}),f.jsxs(`td`,{children:[e.description,` `,f.jsx(`span`,{className:`crew-docs-table__muted`,children:e.isRequired?`Required.`:e.default===null?`Optional.`:`Default: ${e.default}.`})]})]},e.name))})]})}),g=()=>f.jsxs(`div`,{className:`crew-docs-tools`,"data-docs-chrome":``,children:[f.jsx(`style`,{children:p}),u.map(({name:e,description:t,inputs:n})=>f.jsxs(`section`,{"aria-labelledby":`tool-${e}`,children:[f.jsx(`h3`,{id:`tool-${e}`,children:e}),f.jsx(`p`,{children:t}),f.jsx(h,{label:`${e} inputs`,inputs:n.filter(e=>!m(e.name))})]},e)),f.jsxs(`section`,{"aria-labelledby":`tool-shared`,children:[f.jsx(`h3`,{id:`tool-shared`,children:`Every tool`}),f.jsx(h,{label:`Inputs every tool takes`,inputs:(u[0]?.inputs??[]).filter(e=>m(e.name))})]})]})})))()}function v(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...c(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(i,{title:`Docs MCP server`}),`
`,b.jsx(t.h1,{id:`docs-mcp-server`,children:`Docs MCP server`}),`
`,b.jsxs(t.p,{children:[b.jsx(t.code,{children:`@lsvt/ui`}),` ships an MCP server with its own docs. A coding agent asks it which
component fits, which props and rules that component has, and whether finished
code breaks a rule. The answers come from the version the app has installed, so
they match the code the agent writes against.`]}),`
`,b.jsx(t.p,{children:`It runs on plain Node over stdio. Nothing else has to be installed or running.`}),`
`,b.jsx(t.h2,{id:`set-up`,children:`Set up`}),`
`,b.jsxs(t.p,{children:[`In the folder of an app that has `,b.jsx(t.code,{children:`@lsvt/ui`}),` installed:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui init
`})}),`
`,b.jsx(t.p,{children:`It writes two things and prints one line per file:`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`created .mcp.json: crew-ui-docs runs ./node_modules/.bin/crew-ui mcp
updated CLAUDE.md: added @node_modules/@lsvt/ui/AGENTS.md
`})}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`.mcp.json`}),` gets a server named `,b.jsx(t.code,{children:`crew-ui-docs`}),`. Other servers stay as they
are. If you already have your own server with that name, it is left alone and
the entry to use is printed.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`CLAUDE.md`}),` gets one line that points to the package's rules for agents, so
an agent knows the components exist before it calls a tool.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`You can run it again at any time: a second run changes nothing. Then start your
MCP client in the folder that holds `,b.jsx(t.code,{children:`.mcp.json`}),` and approve the server.`]}),`
`,b.jsxs(t.p,{children:[`To let `,b.jsx(t.code,{children:`ds_check`}),` lint, the app also needs three optional peers:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm add -D eslint typescript-eslint stylelint
`})}),`
`,b.jsxs(t.p,{children:[`Without them every other tool works, and `,b.jsx(t.code,{children:`ds_check`}),` still lists the rules to
judge yourself.`]}),`
`,b.jsx(t.h2,{id:`tools`,children:`Tools`}),`
`,b.jsxs(t.p,{children:[`The usual order is `,b.jsx(t.code,{children:`ds_plan`}),` or `,b.jsx(t.code,{children:`ds_search`}),`, then `,b.jsx(t.code,{children:`ds_component`}),`, then
`,b.jsx(t.code,{children:`ds_check`}),` on the finished code.`]}),`
`,b.jsx(g,{}),`
`,b.jsx(t.h2,{id:`monorepos-and-versions`,children:`Monorepos and versions`}),`
`,b.jsxs(t.p,{children:[`One server is enough for a whole monorepo. `,b.jsx(t.code,{children:`crew-ui init`}),` finds the workspace
root above the app, writes one `,b.jsx(t.code,{children:`.mcp.json`}),` there, and adds the `,b.jsx(t.code,{children:`CLAUDE.md`}),` line
to every app that has `,b.jsx(t.code,{children:`@lsvt/ui`}),` installed.`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`created .mcp.json: crew-ui-docs runs ./apps/shop/node_modules/.bin/crew-ui mcp
created apps/admin/CLAUDE.md: added @node_modules/@lsvt/ui/AGENTS.md
updated apps/shop/CLAUDE.md: added @node_modules/@lsvt/ui/AGENTS.md
`})}),`
`,b.jsx(t.p,{children:`Each app is answered from the version it installs:`}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`All apps on one version:`}),` nothing to choose. Leave `,b.jsx(t.code,{children:`app`}),` out.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Apps on different versions:`}),` a call without `,b.jsx(t.code,{children:`app`}),` answers with the list,
and the agent repeats it with the app it works on.`]}),`
`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`The apps in this workspace install different @lsvt/ui versions:
apps/admin (0.7.0), apps/shop (0.7.1). Repeat the call with the app you
work on, for example "app": "apps/admin".
`})}),`
`,b.jsxs(t.p,{children:[`The server itself runs from the app with the newest version, so only one app
has to be on a version with the `,b.jsx(t.code,{children:`crew-ui`}),` command. That app is also the one
that needs the three lint peers. Run `,b.jsx(t.code,{children:`crew-ui init`}),` again when another app
becomes the newest.`]}),`
`,b.jsxs(t.p,{children:[`A workspace root is a folder with a `,b.jsx(t.code,{children:`pnpm-workspace.yaml`}),`, or a `,b.jsx(t.code,{children:`package.json`}),`
with `,b.jsx(t.code,{children:`workspaces`}),`. Apps are found up to four folders below it. Folders named
`,b.jsx(t.code,{children:`dist`}),` are left out. So is a `,b.jsx(t.code,{children:`build`}),`, `,b.jsx(t.code,{children:`out`}),` or `,b.jsx(t.code,{children:`output`}),` folder inside a package,
unless `,b.jsx(t.code,{children:`@lsvt/ui`}),` is installed in that folder itself.`]}),`
`,b.jsx(t.h2,{id:`limits`,children:`Limits`}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`ds_check`}),` reads TSX and TS, not stylesheets. Rules about CSS come back in
`,b.jsx(t.code,{children:`notChecked`}),`.`]}),`
`,b.jsxs(t.li,{children:[`An empty `,b.jsx(t.code,{children:`violations`}),` is not a pass. It covers only the rules in `,b.jsx(t.code,{children:`checked`}),`;
`,b.jsx(t.code,{children:`reviewYourself`}),` lists the ones only a reader can judge.`]}),`
`,b.jsxs(t.li,{children:[`Prop names, values and types are not checked. Run `,b.jsx(t.code,{children:`tsc`}),` for those.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`ds_check`}),` does not lint in an app on TypeScript 7 until `,b.jsx(t.code,{children:`typescript-eslint`}),`
supports it. The answer says so.`]}),`
`,b.jsx(t.li,{children:`Token values are not in the answers. They name the theme CSS files that hold
them.`}),`
`,b.jsxs(t.li,{children:[`Restart the server after an upgrade of `,b.jsx(t.code,{children:`@lsvt/ui`}),`. The docs are read again on
every call, but the server and its lint rules stay loaded.`]}),`
`,b.jsxs(t.li,{children:[`Up to 0.6.3 the package was named `,b.jsx(t.code,{children:`@crew/ui`}),`. An app on that name is answered
too, from 0.6.0 on: older versions have no docs index, and the error says to
upgrade.`]}),`
`]})]})}function y(e={}){let{wrapper:t}={...c(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),r(),l(),_()})))()}x();export{y as default};