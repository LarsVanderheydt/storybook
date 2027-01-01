import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,x as i,y as a}from"./iframe-BjeRMX_h.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(r,{title:`Build your own theme`}),`
`,c.jsx(t.h1,{id:`build-your-own-theme`,children:`Build your own theme`}),`
`,c.jsxs(t.p,{children:[`The package has two themes, `,c.jsx(t.code,{children:`plain`}),` and `,c.jsx(t.code,{children:`dune`}),`. A theme is one CSS file with
token values, so your app can have its own. The `,c.jsx(t.code,{children:`crew-ui theme`}),` command writes
that file for you and checks its colours.`]}),`
`,c.jsxs(t.p,{children:[`It runs on plain Node and comes with `,c.jsx(t.code,{children:`@lsvt/ui`}),`. Nothing else has to be installed.`]}),`
`,c.jsx(t.h2,{id:`answer-the-questions`,children:`Answer the questions`}),`
`,c.jsxs(t.p,{children:[`In the folder of an app that has `,c.jsx(t.code,{children:`@lsvt/ui`}),` installed:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui theme
`})}),`
`,c.jsx(t.p,{children:`It asks one question at a time. Enter takes the answer in brackets.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name`}),` (`,c.jsx(t.code,{children:`--name`}),`): lowercase letters, digits and dashes. Default: `,c.jsx(t.code,{children:`app`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Main colour`}),` (`,c.jsx(t.code,{children:`--preset`}),` or `,c.jsx(t.code,{children:`--accent`}),`): a preset, or your own hex such as
`,c.jsx(t.code,{children:`#2f6f4e`}),`. Default: the `,c.jsx(t.code,{children:`instrument`}),` preset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Background tint`}),` (`,c.jsx(t.code,{children:`--neutral`}),`): `,c.jsx(t.code,{children:`cool`}),`, `,c.jsx(t.code,{children:`warm`}),`, `,c.jsx(t.code,{children:`grey`}),` or `,c.jsx(t.code,{children:`accent`}),`. Default:
the preset's own, or `,c.jsx(t.code,{children:`accent`}),` with a hex.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Corners`}),` (`,c.jsx(t.code,{children:`--corners`}),`): `,c.jsx(t.code,{children:`square`}),`, `,c.jsx(t.code,{children:`soft`}),` or `,c.jsx(t.code,{children:`round`}),`. Default: `,c.jsx(t.code,{children:`soft`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Font`}),` (`,c.jsx(t.code,{children:`--font`}),`): one family or a CSS font list. Default: Inter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File`}),` (`,c.jsx(t.code,{children:`--out`}),`): default `,c.jsx(t.code,{children:`src/themes/<name>.css`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:`A flag answers its question. With all of them it asks nothing:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui theme --name plant-shop --accent '#2f6f4e' --neutral warm --corners soft --font Figtree --out src/themes/plant-shop.css
`})}),`
`,c.jsxs(t.p,{children:[`Without a terminal, as in a script, `,c.jsx(t.code,{children:`--name`}),` and a colour are needed and the
rest take their defaults.`]}),`
`,c.jsx(t.p,{children:`Good to know:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The presets are `,c.jsx(t.code,{children:`instrument`}),`, `,c.jsx(t.code,{children:`cobalt`}),`, `,c.jsx(t.code,{children:`dune`}),`, `,c.jsx(t.code,{children:`moss`}),`, `,c.jsx(t.code,{children:`coral`}),`, `,c.jsx(t.code,{children:`grape`}),` and
`,c.jsx(t.code,{children:`graphite`}),`. The `,c.jsx(t.code,{children:`dune`}),` preset is a set of colours, not the `,c.jsx(t.code,{children:`dune`}),` theme.`]}),`
`,c.jsx(t.li,{children:`Your own hex sets the hue of the accent and how strong it is. The palette sets
how light each colour is, so that text stays readable. The exact hex is not in
the file.`}),`
`,c.jsx(t.li,{children:`Some vivid greens and teals are too bright for button text in light mode. The
accent is then made a little darker there, and the command says so.`}),`
`,c.jsx(t.li,{children:`Your app has to load the font. The theme only names it.`}),`
`,c.jsxs(t.li,{children:[`A file that exists is left alone unless you add `,c.jsx(t.code,{children:`--force`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`load-it`,children:`Load it`}),`
`,c.jsxs(t.p,{children:[`Import the file once, at the root of the app, instead of `,c.jsx(t.code,{children:`plain.css`}),` or
`,c.jsx(t.code,{children:`dune.css`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import './themes/plant-shop.css';
import { Button } from '@lsvt/ui';
`})}),`
`,c.jsxs(t.p,{children:[`The theme has a dark and a light mode. It follows the system, and `,c.jsx(t.code,{children:`data-mode`}),` on
`,c.jsx(t.code,{children:`<html>`}),` or `,c.jsx(t.code,{children:`mode`}),` on `,c.jsx(t.code,{children:`UiProvider`}),` picks one. The compact sizes are the default;
`,c.jsx(t.code,{children:`data-density="comfortable"`}),` or `,c.jsx(t.code,{children:`density="comfortable"`}),` picks the roomier ones.`]}),`
`,c.jsxs(t.p,{children:[`You can edit the file. The colours of light mode are in it twice, once for
`,c.jsx(t.code,{children:`data-mode`}),` and once for the system setting, so change both.`]}),`
`,c.jsx(t.h2,{id:`read-the-contrast-check`,children:`Read the contrast check`}),`
`,c.jsx(t.p,{children:`After writing, the command checks the colours in dark and in light:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Text`}),` on every background and fill it can sit on needs 4.5:1.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Control edges, focus rings, chart colours`}),` and other marks need 3:1.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`It does not check placeholders and disabled text, which are faint on purpose, or
divider lines. It also leaves out most settings of one component, such as
`,c.jsx(t.code,{children:`--ui-btn-primary-bg`}),`. If you add one to your theme, look at it yourself.`]}),`
`,c.jsxs(t.p,{children:[`A theme the command just wrote passes. After you change a colour by hand, `,c.jsx(t.code,{children:`--check`}),`
names each pair that is too low, and changes nothing:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-txt`,children:`Contrast: 1 of 130 checked pairs too low.
  Light mode: muted text on the raised surface (--ui-text-3 on --ui-surface-2) is 4.1:1, needs 4.5:1.
`})}),`
`,c.jsx(t.p,{children:`Change the token in every block of that mode and check again. A value it cannot
read, such as a variable from another file, is listed as not measured. Look at
those yourself.`}),`
`,c.jsx(t.h2,{id:`check-it-after-an-upgrade`,children:`Check it after an upgrade`}),`
`,c.jsxs(t.p,{children:[`A new version of `,c.jsx(t.code,{children:`@lsvt/ui`}),` can need a token your theme does not have yet:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui theme --check src/themes/plant-shop.css
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-txt`,children:`Checked src/themes/plant-shop.css
Missing tokens:
  Default (:root): --ui-gap
Copy them from a new theme file, or from @lsvt/ui/themes/plain.css.
`})}),`
`,c.jsx(t.p,{children:`It changes nothing, and works for a theme you wrote by hand too.`}),`
`,c.jsx(t.p,{children:`The command exits 0 when all is well, 1 when it did nothing (a wrong flag, a
missing answer, a file that exists) and 2 when a token is missing or a colour
pair is too low.`}),`
`,c.jsx(t.h2,{id:`let-an-agent-guide-you`,children:`Let an agent guide you`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`pnpm exec crew-ui init
`})}),`
`,c.jsxs(t.p,{children:[`This adds a `,c.jsx(t.code,{children:`ui-theme`}),` skill to `,c.jsx(t.code,{children:`.claude/skills/`}),`. Ask your coding agent for a
theme, and it asks you about the look, runs the command, reads the check and
adjusts.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),a()})))()}l();export{s as default};