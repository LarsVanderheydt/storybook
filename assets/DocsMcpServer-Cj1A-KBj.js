import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,a as n,b as r,g as i,i as a,o,s,x as c,y as l}from"./iframe-BjeRMX_h.js";import"./docBlocks-CydHo3MZ.js";var u;function d(){return(d=e((()=>{u=[{name:`ds_search`,description:`Find @lsvt/ui components by keyword, before building any UI by hand. One entry per component, best match first: what it is, its status, and what it is not for with the component to use instead. Then read the ones you pick with ds_component.`,inputs:[{name:`query`,type:`string`,isRequired:!0,default:null,description:`Keywords for what the UI does, or a component name.`},{name:`limit`,type:`integer 1-20`,isRequired:!1,default:`8`,description:`The most hits to return.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_component`,description:`How to use 1 to 5 @lsvt/ui components, from the installed version. concise: import, own props, the rules that must hold, one example. detailed adds every rule, inherited props, all examples, story ids and tokens. sections picks parts, for example ["props"].`,inputs:[{name:`names`,type:`string[]`,isRequired:!0,default:null,description:`Export names, exact: ["Badge", "Chip"].`},{name:`format`,type:`"concise" | "detailed"`,isRequired:!1,default:`concise`,description:`How much of each component to return.`},{name:`sections`,type:`("props" | "rules" | "examples" | "tokens")[]`,isRequired:!1,default:null,description:`Only these parts. Default: all of the format.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_tokens`,description:`The --ui-* custom properties of @lsvt/ui: which hooks restyle a component (component), or which tokens match some words and who uses them (query). Give exactly one. Names only; the values are in the theme CSS files listed in the answer.`,inputs:[{name:`component`,type:`string`,isRequired:!1,default:null,description:`An export name, exact.`},{name:`query`,type:`string`,isRequired:!1,default:null,description:`Words that must all be in the token name.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_plan`,description:`Turn a UI task into candidate @lsvt/ui components: the task is split into clauses and each gets its best keyword matches, with the rules that must hold. Candidates, not a composition: judge each, and build by hand only what stays unmatched after a ds_search.`,inputs:[{name:`task`,type:`string`,isRequired:!0,default:null,description:`What the UI shows and does, one thing per clause.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]},{name:`ds_check`,description:`Lint finished code against the contract rules of @lsvt/ui: TSX for the components it uses and for numbers formatted by hand, and a stylesheet with language "css". violations covers only the rules in checked: an empty list is not a pass. notChecked names the rules that did not run, such as those for the other language, unknownHooks the --ui-* properties a stylesheet sets that the package does not have, and reviewYourself the rules only you can judge. Prop names, values and types need tsc. Files the code imports are not seen: send each stylesheet in a call of its own.`,inputs:[{name:`code`,type:`string`,isRequired:!0,default:null,description:`TSX or TS source, or plain CSS with language "css". In TSX an import may be left out: a tag named like a component counts as that component.`},{name:`language`,type:`"tsx" | "css"`,isRequired:!1,default:`tsx`,description:`What code is: tsx (TS too) or css.`},{name:`app`,type:`string`,isRequired:!1,default:null,description:`Only in a monorepo whose apps install different versions: the app to answer for, by folder ("apps/web") or package name.`}]}]})))()}var f,p,m,h,g;function _(){return(_=e((()=>{o(),n(),d(),f=t(),p=`${s}
${a(s)}`,m=e=>u.every(({inputs:t})=>t.some(t=>t.name===e)),h=({label:e,inputs:t})=>f.jsx(`div`,{className:`crew-docs-scroll`,children:f.jsxs(`table`,{className:`crew-docs-table crew-docs-tools__inputs sb-unstyled`,"aria-label":e,children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{scope:`col`,children:`Input`}),f.jsx(`th`,{scope:`col`,children:`Type`}),f.jsx(`th`,{scope:`col`,children:`What it is`})]})}),f.jsx(`tbody`,{children:t.map(e=>f.jsxs(`tr`,{children:[f.jsx(`td`,{className:`crew-docs-table__id`,children:e.name}),f.jsx(`td`,{children:f.jsx(`code`,{children:e.type})}),f.jsxs(`td`,{children:[e.description,` `,f.jsx(`span`,{className:`crew-docs-table__muted`,children:e.isRequired?`Required.`:e.default===null?`Optional.`:`Default: ${e.default}.`})]})]},e.name))})]})}),g=()=>f.jsxs(`div`,{className:`crew-docs-tools`,"data-docs-chrome":``,children:[f.jsx(`style`,{children:p}),u.map(({name:e,description:t,inputs:n})=>f.jsxs(`section`,{"aria-labelledby":`tool-${e}`,children:[f.jsx(`h3`,{id:`tool-${e}`,children:e}),f.jsx(`p`,{children:t}),f.jsx(h,{label:`${e} inputs`,inputs:n.filter(e=>!m(e.name))})]},e)),f.jsxs(`section`,{"aria-labelledby":`tool-shared`,children:[f.jsx(`h3`,{id:`tool-shared`,children:`Every tool`}),f.jsx(h,{label:`Inputs every tool takes`,inputs:(u[0]?.inputs??[]).filter(e=>m(e.name))})]})]})})))()}function v(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...c(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(i,{title:`Docs MCP server`}),`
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
`,b.jsx(t.p,{children:`It writes three things and prints one line per file:`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`created .mcp.json: crew-ui-docs runs ./node_modules/.bin/crew-ui mcp
updated CLAUDE.md: added @node_modules/@lsvt/ui/AGENTS.md
created .claude/skills/ui-theme/SKILL.md: points to node_modules/@lsvt/ui/skills/ui-theme/SKILL.md
`})}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`.mcp.json`}),` gets a server named `,b.jsx(t.code,{children:`crew-ui-docs`}),`. Other servers stay as they
are. If you already have your own server with that name, it is left alone and
the entry to use is printed.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`CLAUDE.md`}),` gets one line that points to the package's rules for agents, so
an agent knows the components exist before it calls a tool.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`.claude/skills/ui-theme/SKILL.md`}),` points to the guide for
`,b.jsx(t.a,{href:`?path=/docs/build-your-own-theme--docs`,children:`building your own theme`}),`. It is
written again on each run until you delete its marker line.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`You can run it again at any time: a second run changes nothing. Then start your
MCP client in the folder that holds `,b.jsx(t.code,{children:`.mcp.json`}),` and approve the server.`]}),`
`,b.jsxs(t.p,{children:[`To let `,b.jsx(t.code,{children:`ds_check`}),` lint, the app also needs three optional peers:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm add -D eslint typescript-eslint stylelint
`})}),`
`,b.jsxs(t.p,{children:[`At the root of a pnpm workspace, add `,b.jsx(t.code,{children:`-w`}),`: pnpm can refuse the command there
without it.`]}),`
`,b.jsxs(t.p,{children:[`Without them every other tool works, and `,b.jsx(t.code,{children:`ds_check`}),` still lists the rules to
judge yourself. A check of CSS needs only `,b.jsx(t.code,{children:`stylelint`}),`, and a check of TSX only
the other two.`]}),`
`,b.jsx(t.h2,{id:`add-the-rules-hook`,children:`Add the rules hook`}),`
`,b.jsxs(t.p,{children:[`An optional part, for Claude Code. When the agent reads or edits a file that
imports from `,b.jsx(t.code,{children:`@lsvt/ui`}),`, the hook gives it the rules of the components in that
file. Each rule comes once per session.`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui init rules-hook
`})}),`
`,b.jsxs(t.p,{children:[`It shows the change to `,b.jsx(t.code,{children:`.claude/settings.json`}),` and writes only after you answer
`,b.jsx(t.code,{children:`y`}),`:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`.claude/settings.json in /code/plant-shop (a new file)
Add under hooks.PostToolUse:
  {
    "matcher": "Read|Edit|Write|MultiEdit",
    "hooks": [
      {
        "type": "command",
        "command": "node \\"$CLAUDE_PROJECT_DIR/node_modules/@lsvt/ui/dist/setup/rulesHook.js\\"",
        "timeout": 10
      }
    ]
  }
Write this? [y/N]:
`})}),`
`,b.jsx(t.p,{children:`Then restart Claude Code in that folder.`}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Without a terminal:`}),` add `,b.jsx(t.code,{children:`--yes`}),` to write without the question. Without it
the command shows the change, writes nothing and exits 1.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Backup:`}),` the old file is copied to `,b.jsx(t.code,{children:`.crew-ui/backups/`}),`, which git ignores.
Only the newest copy is kept.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Again:`}),` a second run changes nothing. If the app that runs the hook has
moved, the path is corrected; your own matcher and timeout stay.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`A hook you wrote yourself:`}),` if an entry runs this hook in another form, such
as together with a second command or after a `,b.jsx(t.code,{children:`cd`}),` into the package folder, it
is shown and left alone. Nothing is written, and you change that entry by hand.
When the entry of `,b.jsx(t.code,{children:`crew-ui`}),` is there too, take yours out first and then run
`,b.jsx(t.code,{children:`--remove`}),` again.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`A file that would lose something:`}),` when the settings file has the same key
twice in one object, or a number too long to keep exactly, the command refuses
and writes nothing. Fix that in the file and run the command again.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Remove:`}),` `,b.jsx(t.code,{children:`pnpm exec crew-ui init rules-hook --remove`}),` shows the entry, asks
and takes it out. Other hooks stay.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Monorepo:`}),` there is one entry, at the workspace root, which runs the app
with the newest version that has the hook. Start Claude Code in that root: it
does not read these settings when it starts in an app's folder.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Your global settings`}),` in `,b.jsx(t.code,{children:`~/.claude`}),` are never changed.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Before an install:`}),` in a clone without `,b.jsx(t.code,{children:`node_modules`}),` the hook cannot
start. Claude Code reports a hook error and goes on; the agent gets no rules
until you install.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`The hook writes down which rules it gave, in `,b.jsx(t.code,{children:`.crew-ui/telemetry/`}),` in your
checkout, or the main checkout when you work in a git worktree. The folder keeps
itself out of git, and nothing is uploaded unless you say yes with
`,b.jsx(t.code,{children:`crew-ui telemetry on`}),`. `,b.jsx(t.code,{children:`crew-ui telemetry status`}),` shows what a yes covers. Set
`,b.jsx(t.code,{children:`CREW_UI_TELEMETRY=0`}),` to write nothing.`]}),`
`,b.jsx(t.h2,{id:`add-the-lint-hook`,children:`Add the lint hook`}),`
`,b.jsxs(t.p,{children:[`An optional part, for Claude Code. When the agent edits a TypeScript or
JavaScript file that imports from `,b.jsx(t.code,{children:`@lsvt/ui`}),`, the hook lints that file with only
the package's contract rules. A violation goes back to the agent as an error to
fix. When the same violations are still there after its next edit, the hook tells
the agent to report them and then stays silent about them.`]}),`
`,b.jsxs(t.p,{children:[`One rule, `,b.jsx(t.code,{children:`ui/no-hand-formatted-numbers`}),`, also runs on a file without that import,
since a file that formats numbers by hand may not use the package yet. The file has
to be `,b.jsx(t.code,{children:`.tsx`}),` and its nearest `,b.jsx(t.code,{children:`package.json`}),` has to list `,b.jsx(t.code,{children:`@lsvt/ui`}),`. The hook does not read your
ESLint config, so a rule you turn off there still runs; a disable comment in the
file does count.`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui init lint-hook
`})}),`
`,b.jsxs(t.p,{children:[`It shows the change to `,b.jsx(t.code,{children:`.claude/settings.json`}),` and writes only after you answer
`,b.jsx(t.code,{children:`y`}),`:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`.claude/settings.json in /code/plant-shop (a new file)
Add under hooks.PostToolUse:
  {
    "matcher": "Edit|Write|MultiEdit",
    "hooks": [
      {
        "type": "command",
        "command": "node \\"$CLAUDE_PROJECT_DIR/node_modules/@lsvt/ui/dist/setup/lintHook.js\\"",
        "timeout": 10
      }
    ]
  }
The lint hook does nothing yet: eslint and typescript-eslint are not installed for this app.
Run this in its folder: pnpm add -D eslint typescript-eslint
Write this? [y/N]:
`})}),`
`,b.jsx(t.p,{children:`Then restart Claude Code in that folder.`}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Missing peers:`}),` the hook needs `,b.jsx(t.code,{children:`eslint`}),` and `,b.jsx(t.code,{children:`typescript-eslint`}),`. The last
two lines before the question name the ones that are missing, and are left out
when both are there. When the app is the root of a pnpm workspace, the line
has `,b.jsx(t.code,{children:`pnpm add -w -D`}),`, because pnpm can refuse to add to that root without
`,b.jsx(t.code,{children:`-w`}),`. The command installs nothing, and you can still answer
`,b.jsx(t.code,{children:`y`}),`: the hook starts to lint once they are installed. Run the command again to
check.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Remove:`}),` `,b.jsx(t.code,{children:`pnpm exec crew-ui init lint-hook --remove`}),` shows the entry, asks
and takes it out. Other hooks stay, the rules hook too.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Monorepo:`}),` there is one entry, at the workspace root. It runs the app
with the newest version that has the hook and both peers, or the newest with
the hook when no app has both. Each file is linted with the rules of the
version its own app installs.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`The rest`}),` is as for `,b.jsx(t.a,{href:`#add-the-rules-hook`,children:`the rules hook`}),`: `,b.jsx(t.code,{children:`--yes`}),`, the
backup, a second run, a hook you wrote yourself, a file that would lose
something, and your global settings, which are never changed.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`When the lint cannot run, the hook blocks nothing and writes one `,b.jsx(t.code,{children:`not-run`}),` line
with the reason. The agent sees nothing. This happens when:`]}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`eslint`}),` or `,b.jsx(t.code,{children:`typescript-eslint`}),` is not installed;`]}),`
`,b.jsxs(t.li,{children:[`the app is on TypeScript 7, which `,b.jsx(t.code,{children:`typescript-eslint`}),` does not support yet;`]}),`
`,b.jsxs(t.li,{children:[`the file's app installs `,b.jsx(t.code,{children:`@lsvt/ui`}),` 0.8.0 or older and has no `,b.jsx(t.code,{children:`stylelint`}),`. The
lint plugin of those versions does not load without it.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`The hook writes its violations and `,b.jsx(t.code,{children:`not-run`}),` lines under
`,b.jsx(t.code,{children:`.crew-ui/telemetry/lint/`}),` in the same checkout as the rules hook, under the same
rules: no upload without your yes, and `,b.jsx(t.code,{children:`CREW_UI_TELEMETRY=0`}),` writes nothing.`]}),`
`,b.jsx(t.h2,{id:`add-the-lint-rules-to-eslint`,children:`Add the lint rules to ESLint`}),`
`,b.jsxs(t.p,{children:[`An optional part, for your own lint run, in the editor and in CI. It adds the
package's contract rules to the ESLint config of each app that uses `,b.jsx(t.code,{children:`@lsvt/ui`}),`.`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui init eslint
`})}),`
`,b.jsxs(t.p,{children:[`It shows the change to each config and writes only after you answer `,b.jsx(t.code,{children:`y`}),`:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`eslint.config.js in /code/plant-shop
Add on line 4:
  import { recommended as lsvtUi } from '@lsvt/ui/lint/eslint'; // crew-ui init eslint
Add as the first entry after "export default [":
  lsvtUi, // crew-ui init eslint
ESLint then also reads the .ts, .tsx and .jsx files the config does not ignore, so the config needs a parser for them, such as typescript-eslint.
Write this? [y/N]:
`})}),`
`,b.jsxs(t.p,{children:[b.jsx(t.code,{children:`recommended`}),` turns on every ESLint rule of the package, at the level its rules
page gives it. Entries after it in your config win, so you can change a level
there. It brings no parser: without one for TypeScript, ESLint reports a parsing
error in each `,b.jsx(t.code,{children:`.ts`}),` and `,b.jsx(t.code,{children:`.tsx`}),` file.`]}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Which config:`}),` the nearest `,b.jsx(t.code,{children:`eslint.config.*`}),` at or above the app, up to the
workspace root. One that apps share is changed once, and only if `,b.jsx(t.code,{children:`@lsvt/ui`}),` is
installed where that file can import it.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`A config that is too custom:`}),` the command prints the two lines, leaves the
file alone and exits 1. It changes only an ES module whose export starts with a
line that is exactly `,b.jsx(t.code,{children:`export default [`}),`, `,b.jsx(t.code,{children:`export default defineConfig([`}),`,
`,b.jsx(t.code,{children:`export default defineConfig(`}),` or `,b.jsx(t.code,{children:`export default tseslint.config(`}),`, and ends
with the matching bracket on a line of its own.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`No config:`}),` the lines are printed too. The command does not make a config.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Again:`}),` a second run changes nothing. If you import the rules in lines of
your own, those stay and nothing is added.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Remove:`}),` `,b.jsx(t.code,{children:`pnpm exec crew-ui init eslint --remove`}),` shows the two lines, asks
and takes them out. Keep the comment behind each line: the command finds them
by it.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Monorepo:`}),` you get one question per config. A no for one app does not stop
the others, and the command then exits 1.`]}),`
`,b.jsxs(t.li,{children:[b.jsxs(t.strong,{children:[b.jsx(t.code,{children:`--yes`}),` and the backup`]}),` work as for `,b.jsx(t.a,{href:`#add-the-rules-hook`,children:`the rules hook`}),`.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`Each lint run then writes its violations under `,b.jsx(t.code,{children:`.crew-ui/telemetry/lint/`}),`, under
the same rules as the lint hook: no upload without your yes, and
`,b.jsx(t.code,{children:`CREW_UI_TELEMETRY=0`}),` writes nothing.`]}),`
`,b.jsx(t.h2,{id:`add-the-lint-rules-to-stylelint`,children:`Add the lint rules to stylelint`}),`
`,b.jsxs(t.p,{children:[`An optional part, for your own CSS lint run, in the editor and in CI. It adds the
package's contract rules for stylesheets to the stylelint config of each app that
uses `,b.jsx(t.code,{children:`@lsvt/ui`}),`.`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui init stylelint
`})}),`
`,b.jsxs(t.p,{children:[`It shows the change to each config and writes only after you answer `,b.jsx(t.code,{children:`y`}),`:`]}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-txt`,children:`stylelint.config.js in /code/plant-shop
Add as the first entry of "extends", which starts on line 2:
  '@lsvt/ui/lint/stylelint-config'
Write this? [y/N]:
`})}),`
`,b.jsxs(t.p,{children:[`That config turns on every stylelint rule of the package, at the level its rules
page gives it. The `,b.jsx(t.code,{children:`rules`}),` of your own config win, so you can change a level there.`]}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[b.jsxs(t.strong,{children:[`Needs `,b.jsx(t.code,{children:`stylelint`}),`:`]}),` the rules cannot load without it. When it is missing, the
command names it, prints the line and changes nothing.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Which config:`}),` the first one stylelint finds at or above the app, up to the
workspace root, the `,b.jsx(t.code,{children:`stylelint`}),` key of a `,b.jsx(t.code,{children:`package.json`}),` included. One that apps
share is changed once, and only if `,b.jsx(t.code,{children:`@lsvt/ui`}),` is installed where that file can
load it.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`A config that is too custom:`}),` the command prints the line, leaves the file
alone and exits 1. It changes JSON, and a script whose export starts with a line
that is `,b.jsx(t.code,{children:`export default {`}),` or `,b.jsx(t.code,{children:`module.exports = {`}),`, with nothing but a type behind
the closing bracket. `,b.jsx(t.code,{children:`extends`}),` has to be a plain list or string there, and no
`,b.jsx(t.code,{children:`...`}),` may follow it or stand in for it. YAML is never changed.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`What else changes:`}),` an `,b.jsx(t.code,{children:`extends`}),` with one string becomes a list, also after
`,b.jsx(t.code,{children:`--remove`}),`. JSON can be laid out again; the question says so.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`No config:`}),` the line is printed too. The command does not make a config.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Again:`}),` a second run changes nothing.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`The plugin on its own:`}),` `,b.jsx(t.code,{children:`@lsvt/ui/lint/stylelint`}),` in `,b.jsx(t.code,{children:`plugins`}),` turns no rule on.
If your config names it and sets none of this package's rules, the command prints
the line, changes nothing and exits 1. If it does set one, the config stays as it is.`]}),`
`,b.jsxs(t.li,{children:[b.jsxs(t.strong,{children:[`Only in `,b.jsx(t.code,{children:`overrides`}),`:`]}),` the entry there does not count, because it is not for
every file. A script the command can change gets the entry at the top level too;
for a config held in a variable, it prints the line. In a YAML config the command
does not see where the entry is, so check that yourself.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`SCSS:`}),` `,b.jsx(t.code,{children:`@extend .ui-card`}),` and `,b.jsx(t.code,{children:`.ui { &-badge {} }`}),` use the package's classes,
but no rule reports them. Look for these yourself.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Remove:`}),` `,b.jsx(t.code,{children:`pnpm exec crew-ui init stylelint --remove`}),` shows the entry, asks and
takes it out. Do this before you uninstall `,b.jsx(t.code,{children:`@lsvt/ui`}),`: without the package,
stylelint stops on the entry.`]}),`
`,b.jsxs(t.li,{children:[b.jsx(t.strong,{children:`Monorepo:`}),` you get one question per config. A no for one app does not stop
the others, and the command then exits 1.`]}),`
`,b.jsxs(t.li,{children:[b.jsxs(t.strong,{children:[b.jsx(t.code,{children:`--yes`}),` and the backup`]}),` work as for `,b.jsx(t.a,{href:`#add-the-rules-hook`,children:`the rules hook`}),`.`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`Each lint run writes its violations to the same place, and under the same rules, as
`,b.jsx(t.a,{href:`#add-the-lint-rules-to-eslint`,children:`the ESLint rules`}),`.`]}),`
`,b.jsx(t.h2,{id:`tools`,children:`Tools`}),`
`,b.jsxs(t.p,{children:[`The usual order is `,b.jsx(t.code,{children:`ds_plan`}),` or `,b.jsx(t.code,{children:`ds_search`}),`, then `,b.jsx(t.code,{children:`ds_component`}),`, then
`,b.jsx(t.code,{children:`ds_check`}),` on the finished code, once for the TSX and once for each stylesheet.`]}),`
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
`,b.jsxs(t.li,{children:[b.jsx(t.code,{children:`ds_check`}),` reads one language per call: TSX and TS, or plain CSS with
`,b.jsx(t.code,{children:`language`}),` set to `,b.jsx(t.code,{children:`css`}),`. The rules for the other one come back in
`,b.jsx(t.code,{children:`notChecked`}),`. SCSS and styles written in TSX are not linted as CSS.`]}),`
`,b.jsxs(t.li,{children:[`Code that uses no component of `,b.jsx(t.code,{children:`@lsvt/ui`}),` gets one rule,
`,b.jsx(t.code,{children:`ui/no-hand-formatted-numbers`}),`. It is for `,b.jsx(t.code,{children:`.tsx`}),` files, and the tool cannot see
the file name: ignore it for a `,b.jsx(t.code,{children:`.ts`}),` file that holds your own formatters.`]}),`
`,b.jsxs(t.li,{children:[`An empty `,b.jsx(t.code,{children:`violations`}),` is not a pass. It covers only the rules in `,b.jsx(t.code,{children:`checked`}),`;
`,b.jsx(t.code,{children:`reviewYourself`}),` lists the ones only a reader can judge.`]}),`
`,b.jsxs(t.li,{children:[`For TSX that imports a stylesheet other than the package's own,
`,b.jsx(t.code,{children:`collapsible/one-left-edge`}),` is in `,b.jsx(t.code,{children:`notChecked`}),`, because `,b.jsx(t.code,{children:`ds_check`}),` does not see
that file. To check the rule for a `,b.jsx(t.code,{children:`.css`}),` file imported by relative path, lint
the TSX file itself, with `,b.jsx(t.code,{children:`stylelint`}),` installed. The rule does not read a
stylesheet imported by alias, with a query such as `,b.jsx(t.code,{children:`?inline`}),`, or in another
format such as SCSS: judge those yourself.`]}),`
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