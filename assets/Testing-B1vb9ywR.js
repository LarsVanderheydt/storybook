import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,b as n,g as r,x as i,y as a}from"./iframe-BjeRMX_h.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(r,{title:`Testing`}),`
`,c.jsx(t.h1,{id:`testing-harnesses`,children:`Testing harnesses`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@lsvt/ui/testing`}),` holds one harness per component: a plain function that takes
the element a test renders into and returns the queries tests of that component
repeat. Use it in play functions and in unit or browser tests that mount into a
real DOM. A harness only finds elements; the test makes every assertion.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import {
    alertHarness,
    badgeHarness,
    breadcrumbsHarness,
    buttonHarness,
    cardHarness,
    checkboxHarness,
    chipHarness,
    collapsibleHarness,
    fieldHarness,
    inputHarness,
    keyValueHarness,
    linkHarness,
    menuHarness,
    meterHarness,
    progressHarness,
    segmentedHarness,
    showMoreListHarness,
    skeletonHarness,
    statHarness,
    tableHarness,
    tabsHarness,
    toggleHarness,
} from '@lsvt/ui/testing';
`})}),`
`,c.jsxs(t.p,{children:[`The harnesses run on `,c.jsx(t.code,{children:`within`}),` from `,c.jsx(t.code,{children:`storybook/test`}),`, so the consuming app
needs `,c.jsx(t.code,{children:`storybook`}),` installed: it is an optional peer dependency of `,c.jsx(t.code,{children:`@lsvt/ui`}),`. The
main `,c.jsx(t.code,{children:`@lsvt/ui`}),` entry never imports `,c.jsx(t.code,{children:`@lsvt/ui/testing`}),`, so an app bundle that does
not import the harnesses does not pull in `,c.jsx(t.code,{children:`storybook`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Pass any element: a story's `,c.jsx(t.code,{children:`canvasElement`}),`, a unit test's container, or one
row or group to narrow the scope. `,c.jsx(t.code,{children:`get`}),`-style queries throw on no match or on
more than one, as Testing Library's `,c.jsx(t.code,{children:`getBy*`}),` do.`]}),`
`,c.jsx(t.h2,{id:`buttonharness`,children:`buttonHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`button(name?)`}),`, `,c.jsx(t.code,{children:`buttons(name?)`}),`, `,c.jsx(t.code,{children:`label(button?)`}),` (the `,c.jsx(t.code,{children:`.ui-btn__label`}),`
part) and `,c.jsx(t.code,{children:`icon(button?)`}),` (the `,c.jsx(t.code,{children:`.ui-btn__icon`}),` part).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const buttons = buttonHarness(canvasElement);
    await expect(buttons.button('Build now')).toHaveClass('ui-btn--primary');
    await expect(buttons.label()?.scrollWidth).toBe(buttons.label()?.clientWidth);
},
`})}),`
`,c.jsx(t.h2,{id:`tabsharness`,children:`tabsHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`tab(name)`}),`, `,c.jsx(t.code,{children:`tabs()`}),`, `,c.jsx(t.code,{children:`list(name?)`}),`, `,c.jsx(t.code,{children:`lists()`}),`, `,c.jsx(t.code,{children:`panel()`}),` (the one shown
tabpanel) and `,c.jsx(t.code,{children:`selected()`}),` (the tab with `,c.jsx(t.code,{children:`aria-selected="true"`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const tabs = tabsHarness(canvasElement);
    await userEvent.click(tabs.tab('Components'));
    await expect(tabs.selected()).toHaveTextContent('Components');
    await expect(tabs.panel()).toHaveTextContent('26 components have no photo yet.');
},
`})}),`
`,c.jsx(t.h2,{id:`collapsibleharness`,children:`collapsibleHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`root()`}),` (the `,c.jsx(t.code,{children:`details`}),`), `,c.jsx(t.code,{children:`summary()`}),` (the native trigger), `,c.jsx(t.code,{children:`marker()`}),`, `,c.jsx(t.code,{children:`body()`}),`
(null while a `,c.jsx(t.code,{children:`lazy`}),` fold is closed) and `,c.jsx(t.code,{children:`text(content)`}),`. The part queries
read the first fold under the element; pass an element around just one fold
to read that fold.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const fold = collapsibleHarness(canvasElement);
    await userEvent.click(fold.summary());
    await expect(fold.root().open).toBe(true);
    await expect(fold.text('Peat 6 · Sand 5 · Bark 3')).toBeVisible();
},
`})}),`
`,c.jsx(t.h2,{id:`tableharness`,children:`tableHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`region(name?)`}),` (the named scroll region, or the first `,c.jsx(t.code,{children:`.ui-table`}),`), `,c.jsx(t.code,{children:`rows()`}),`
(body rows, not row group headers), `,c.jsx(t.code,{children:`rowHeaders()`}),` and `,c.jsx(t.code,{children:`showAll()`}),` (the Show
all button, null while every row shows). Pass a region to read one table of
several.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const table = tableHarness(canvasElement);
    await expect(table.rows()).toHaveLength(200);
    await userEvent.click(table.showAll() as HTMLElement);
    await expect(table.region()).toHaveAttribute('tabindex', '0');
},
`})}),`
`,c.jsx(t.h2,{id:`segmentedharness`,children:`segmentedHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`group(name?)`}),`, `,c.jsx(t.code,{children:`groups()`}),`, `,c.jsx(t.code,{children:`root()`}),` (the first `,c.jsx(t.code,{children:`.ui-segmented`}),`, its scroll
box), `,c.jsx(t.code,{children:`option(name)`}),` (the name reads label and count, "All 2,571"),
`,c.jsx(t.code,{children:`options()`}),`, `,c.jsx(t.code,{children:`optionAt(index)`}),` and `,c.jsx(t.code,{children:`counts()`}),`. Disabled options count in
`,c.jsx(t.code,{children:`options()`}),` and `,c.jsx(t.code,{children:`optionAt`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const segmented = segmentedHarness(canvasElement);
    segmented.optionAt(0).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(segmented.optionAt(1)).toHaveFocus();
    await expect(segmented.option('Ready to ship 2,183')).toHaveAttribute('aria-checked', 'true');
},
`})}),`
`,c.jsx(t.h2,{id:`showmorelistharness`,children:`showMoreListHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`list(name?)`}),` (the `,c.jsx(t.code,{children:`list`}),`), `,c.jsx(t.code,{children:`items()`}),` (every shown item) and `,c.jsx(t.code,{children:`button()`}),` (null
when every item fits under `,c.jsx(t.code,{children:`cap`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const list = showMoreListHarness(canvasElement);
    await userEvent.click(list.button() as HTMLElement);
    await expect(list.items()).toHaveLength(45);
    await expect(list.items()[12]).toHaveFocus();
},
`})}),`
`,c.jsx(t.h2,{id:`menuharness`,children:`menuHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`button(name?)`}),` (the ⋯ button), `,c.jsx(t.code,{children:`menu()`}),` (null while closed), `,c.jsx(t.code,{children:`items()`}),` (the
disabled ones too) and `,c.jsx(t.code,{children:`item(label)`}),`: the item with this label, whatever its
note says.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const menu = menuHarness(canvasElement);
    await userEvent.click(menu.button());
    await expect(menu.item('Move')).toHaveFocus();
},
`})}),`
`,c.jsx(t.h2,{id:`chipharness`,children:`chipHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`chip()`}),` (the first `,c.jsx(t.code,{children:`.ui-chip`}),`), `,c.jsx(t.code,{children:`chips()`}),` and `,c.jsx(t.code,{children:`remove(label?)`}),`: the button
named "Remove " plus the chip's label, or the one button.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ args, canvasElement }) => {
    await userEvent.click(chipHarness(canvasElement).remove('Grower: hillside-seeds'));
    await expect(args.onRemove).toHaveBeenCalledOnce();
},
`})}),`
`,c.jsx(t.h2,{id:`skeletonharness`,children:`skeletonHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`skeleton()`}),` (the first `,c.jsx(t.code,{children:`.ui-skeleton`}),`, labelled or not), `,c.jsx(t.code,{children:`status(name?)`}),` (a
labelled skeleton) and `,c.jsx(t.code,{children:`lines(skeleton?)`}),` (its `,c.jsx(t.code,{children:`.ui-skeleton__line`}),` rows,
default the first skeleton's).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const skeletons = skeletonHarness(canvasElement);
    const status = skeletons.status('Loading plant care');
    await expect(skeletons.lines(status)).toHaveLength(3);
},
`})}),`
`,c.jsx(t.h2,{id:`badgeharness`,children:`badgeHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`badge(text)`}),` (the one `,c.jsx(t.code,{children:`.ui-badge`}),` whose text matches a string or RegExp;
other text on the page does not match) and `,c.jsx(t.code,{children:`badges()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const badges = badgeHarness(canvasElement);
    await expect(badges.badges()).toHaveLength(5);
    await expect(badges.badge('Out of stock')).toHaveClass('ui-badge--bad');
},
`})}),`
`,c.jsx(t.h2,{id:`keyvalueharness`,children:`keyValueHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`list()`}),` (the first `,c.jsx(t.code,{children:`.ui-key-value`}),`; an empty KeyValue renders none),
`,c.jsx(t.code,{children:`pairs()`}),`, `,c.jsx(t.code,{children:`terms()`}),` (the labels) and `,c.jsx(t.code,{children:`definitions()`}),` (the values).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const keyValue = keyValueHarness(canvasElement);
    await expect(keyValue.terms().map((term) => term.textContent)).toEqual(['Shelf label', 'Pots on the shelf']);
    await expect(keyValue.list().scrollWidth).toBeLessThanOrEqual(keyValue.list().clientWidth);
},
`})}),`
`,c.jsx(t.h2,{id:`linkharness`,children:`linkHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`link(text?)`}),` (the `,c.jsx(t.code,{children:`.ui-link`}),` with that visible text, with or without the
new-tab hint, or the one link), `,c.jsx(t.code,{children:`links()`}),`, `,c.jsx(t.code,{children:`label(link?)`}),` (the underlined part)
and `,c.jsx(t.code,{children:`arrow(link?)`}),` (null unless the link opens in a new tab).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const links = linkHarness(canvasElement);
    await expect(links.link('PR #83')).toHaveAttribute('target', '_blank');
    await expect(links.arrow(links.link('Open history'))).toBeNull();
},
`})}),`
`,c.jsx(t.h2,{id:`breadcrumbsharness`,children:`breadcrumbsHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`trail(name?)`}),` (the `,c.jsx(t.code,{children:`nav`}),` landmark), `,c.jsx(t.code,{children:`steps()`}),` (every step, the current one
included), `,c.jsx(t.code,{children:`links()`}),` and `,c.jsx(t.code,{children:`current()`}),` (the text with `,c.jsx(t.code,{children:`aria-current="page"`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const trail = breadcrumbsHarness(canvasElement);
    await expect(trail.links()).toHaveLength(trail.steps().length - 1);
    await expect(trail.current()).toHaveTextContent('@acme/plant-shop');
},
`})}),`
`,c.jsx(t.h2,{id:`meterharness`,children:`meterHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`meter()`}),` (the first `,c.jsx(t.code,{children:`.ui-meter`}),`), `,c.jsx(t.code,{children:`figure(name?)`}),` (named by the meter's
`,c.jsx(t.code,{children:`label`}),`), `,c.jsx(t.code,{children:`bar()`}),`, `,c.jsx(t.code,{children:`segments()`}),`, `,c.jsx(t.code,{children:`zeros()`}),` (segments with `,c.jsx(t.code,{children:`data-zero`}),`),
`,c.jsx(t.code,{children:`rest()`}),` (what a compact meter's `,c.jsx(t.code,{children:`total`}),` leaves, or null), and the legend
parts `,c.jsx(t.code,{children:`items()`}),`, `,c.jsx(t.code,{children:`swatches()`}),`, `,c.jsx(t.code,{children:`labels()`}),`, `,c.jsx(t.code,{children:`counts()`}),` and `,c.jsx(t.code,{children:`shares()`}),`. Pass a
figure to read one meter of several; a compact meter has none, so pass its
cell.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const meter = meterHarness(canvasElement);
    await expect(meter.zeros().map((segment) => segment.getBoundingClientRect().width)).toEqual([1, 1, 1]);
    await expect(meter.items().map((item) => item.textContent)).toEqual(['Sold 86 100.0%', 'Lost 0', 'Held 0', 'Unsold 0']);
},
`})}),`
`,c.jsx(t.h2,{id:`progressharness`,children:`progressHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`progressbar(name?)`}),` (the `,c.jsx(t.code,{children:`.ui-progress`}),` root, named by its label),
`,c.jsx(t.code,{children:`progressbars()`}),`, and the parts `,c.jsx(t.code,{children:`label()`}),`, `,c.jsx(t.code,{children:`value()`}),` (the printed
percentage), `,c.jsx(t.code,{children:`track()`}),` and `,c.jsx(t.code,{children:`fill()`}),`, each the first under the element.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const progress = progressHarness(canvasElement);
    await expect(progress.progressbar('Uploading plant-shop')).toHaveAttribute('aria-valuenow', '40');
    await expect(progress.value().textContent).toBe('40%');
},
`})}),`
`,c.jsx(t.h2,{id:`cardharness`,children:`cardHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`card()`}),` (the first `,c.jsx(t.code,{children:`.ui-card`}),`), `,c.jsx(t.code,{children:`cards()`}),`, `,c.jsx(t.code,{children:`title(name?)`}),` (the level-2
heading a card's `,c.jsx(t.code,{children:`title`}),` renders, so a page heading of another level does not
match) and `,c.jsx(t.code,{children:`titles()`}),`. Pass a card to read its own title.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const cards = cardHarness(canvasElement);
    await expect(cards.cards()).toHaveLength(8);
    await expect(cards.title('Best sellers')).toHaveClass('ui-card__title');
},
`})}),`
`,c.jsx(t.h2,{id:`alertharness`,children:`alertHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`alert()`}),` and `,c.jsx(t.code,{children:`alerts()`}),` (role `,c.jsx(t.code,{children:`alert`}),`: `,c.jsx(t.code,{children:`bad`}),` and `,c.jsx(t.code,{children:`warn`}),`), `,c.jsx(t.code,{children:`status()`}),` and
`,c.jsx(t.code,{children:`statuses()`}),` (role `,c.jsx(t.code,{children:`status`}),`: `,c.jsx(t.code,{children:`info`}),` and `,c.jsx(t.code,{children:`ok`}),`), and `,c.jsx(t.code,{children:`boxes()`}),` (every
`,c.jsx(t.code,{children:`.ui-alert`}),`, either role).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const alerts = alertHarness(canvasElement);
    await expect(alerts.boxes()).toHaveLength(4);
    await expect(alerts.status()).toHaveClass('ui-alert--info');
},
`})}),`
`,c.jsx(t.h2,{id:`statharness`,children:`statHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`stat()`}),` (the first `,c.jsx(t.code,{children:`.ui-stat`}),` tile) and `,c.jsx(t.code,{children:`stats()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const stats = statHarness(canvasElement);
    await expect(stats.stat()).toHaveClass('ui-stat--hero');
    await expect(stats.stats()).toHaveLength(4);
},
`})}),`
`,c.jsx(t.h2,{id:`inputharness`,children:`inputHarness`}),`
`,c.jsxs(t.p,{children:[`Queries on the input itself: `,c.jsx(t.code,{children:`textbox(name?)`}),`, `,c.jsx(t.code,{children:`input()`}),` (the first
`,c.jsx(t.code,{children:`.ui-input`}),`, for a `,c.jsx(t.code,{children:`password`}),` input, which has no textbox role), `,c.jsx(t.code,{children:`inputs()`}),`
and `,c.jsx(t.code,{children:`mark()`}),` (the aria-hidden invalid mark). A wrapping Field's label, hint
and error are Field's parts, not Input's.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const inputs = inputHarness(canvasElement);
    await expect(inputs.textbox('Seed packet')).toBeInvalid();
    await expect(inputs.mark()).toBeVisible();
},
`})}),`
`,c.jsx(t.h2,{id:`fieldharness`,children:`fieldHarness`}),`
`,c.jsxs(t.p,{children:[`Field's own parts: `,c.jsx(t.code,{children:`field()`}),`, `,c.jsx(t.code,{children:`fields()`}),`, `,c.jsx(t.code,{children:`label()`}),`, `,c.jsx(t.code,{children:`labels()`}),`, `,c.jsx(t.code,{children:`hint()`}),`
(the first hint that is not an error), `,c.jsx(t.code,{children:`hints()`}),` (errors included),
`,c.jsx(t.code,{children:`error()`}),` and `,c.jsx(t.code,{children:`errors()`}),`. The control inside is its own component's: query it
with that component's harness, `,c.jsx(t.code,{children:`inputHarness`}),` for an Input.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const fields = fieldHarness(canvasElement);
    await expect(inputHarness(canvasElement).textbox('Seed packet')).toHaveAccessibleDescription(\`\${HINT} \${ERROR}\`);
    await expect(fields.errors()).toHaveLength(1);
},
`})}),`
`,c.jsx(t.h2,{id:`checkboxharness`,children:`checkboxHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`checkbox(name?)`}),` (the one `,c.jsx(t.code,{children:`checkbox`}),`, by name or RegExp), `,c.jsx(t.code,{children:`checkboxes()`}),`,
`,c.jsx(t.code,{children:`row(checkbox?)`}),` (the `,c.jsx(t.code,{children:`.ui-checkbox`}),` label that wraps box and text),
`,c.jsx(t.code,{children:`mark(checkbox?)`}),` (the tick), `,c.jsx(t.code,{children:`label()`}),` and `,c.jsx(t.code,{children:`labels()`}),` (the visible text).
`,c.jsx(t.code,{children:`row`}),` and `,c.jsx(t.code,{children:`mark`}),` default to the first Checkbox's.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const boxes = checkboxHarness(canvasElement);
    await userEvent.click(boxes.label());
    await expect(boxes.checkbox('Email me the order list')).toBeChecked();
    await expect(boxes.mark()).toBeVisible();
},
`})}),`
`,c.jsx(t.h2,{id:`toggleharness`,children:`toggleHarness`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`toggle(name?)`}),` (the one `,c.jsx(t.code,{children:`switch`}),`, by name or RegExp), `,c.jsx(t.code,{children:`toggles()`}),`, `,c.jsx(t.code,{children:`row()`}),`
(the `,c.jsx(t.code,{children:`.ui-toggle`}),` label that wraps switch and text), `,c.jsx(t.code,{children:`thumb(toggle?)`}),`
(default the first switch's), `,c.jsx(t.code,{children:`label()`}),` and `,c.jsx(t.code,{children:`labels()`}),` (the visible text).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`play: async ({ canvasElement }) => {
    const toggles = toggleHarness(canvasElement);
    await userEvent.click(toggles.label());
    await expect(toggles.toggle('Water at night')).toHaveAttribute('aria-checked', 'true');
},
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),a()})))()}l();export{s as default};