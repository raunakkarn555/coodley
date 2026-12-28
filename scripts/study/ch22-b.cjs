// Stage 1.6 · Chapter c1-6-2 (Storybook & Design Systems) · topics 4-7
module.exports = [
{ i:4, slug:'storybook-stories-args-controls', icon:'film', title:'Writing stories — args, controls, decorators, parameters',
  hook:`Film ke **scenes** socho: ek hi hero, par **alag scene** — gussa, khushi, ro raha. Director har scene alag shoot karta hai. **Story** component ka ek **scene** hai: "Button — primary", "Button — disabled", "Button — loading." Ek component, **kai stories**, har ek ek **dikhne wali halat.** Niyam: **ek story = ek visual state.**`,
  points:[
    `**CSF3 (Component Story Format):** ek [[.stories.tsx]] file. **Default export = meta** (component ka title, kaun sa component, common args). **Named exports = stories** (har ek ek object). Ye aaj ka standard format hai (CSF3).`,
    `**Meta aur StoryObj types:** [[import type { Meta, StoryObj } from "@storybook/react"]]. [[const meta = { title: "UI/Button", component: Button } satisfies Meta<typeof Button>]]; [[type Story = StoryObj<typeof meta>]]. Import ka package naam version/framework par depend ([[@storybook/react-vite]] bhi chalta) — **verify karo.**`,
    `**Args (props ka data):** story ke **props** [[args]] me dete: [[export const Primary: Story = { args: { variant: "primary", children: "Save" } }]]. **Meta ke args** sab stories me default; story ke args unhe **override** karte. Args hi **Controls** ko chalate.`,
    `**Controls (live edit):** Storybook UI me **panel** jahan tum props **badal kar** turant dekh sakte (dropdown, toggle, text). **[[argTypes]]** se control ka type tay karo (jaise [[variant]] ko select). TypeScript props se Storybook **apne aap** zyada control bana leta.`,
    `**Ek story = ek state:** Default, Primary, Secondary, Disabled, Loading, WithIcon, Long text (overflow!), **Error**, **Empty**. **Edge cases** ki stories **sabse zyada kaam** ki — kharab text, lambe naam, khaali data. Ye wahi cheezein hain jo production me tootti.`,
    `**Decorators (lapetne wale):** story ko **kisi wrapper** me daalte — provider, router, theme, padding. [[decorators: [(Story) => <div style={{padding:16}}><Story/></div>]]]. **Global** ho to [[preview.ts]] me; sirf ek component ke liye meta me. Router/Context chahiye to yahin dete.`,
    `**Parameters (config):** story/component ka **metadata**: [[parameters: { layout: "centered", backgrounds: {...}, docs: {...} }]]. **Layout** (centered/fullscreen/padded), background, viewport, docs ke option. Addons bhi parameters se configure hote.`,
    `**Actions:** [[onClick]] jaise callbacks ka **log** Storybook ke panel me dikhane ke liye [[args: { onClick: fn() }]] ( [[fn]] ko test utility se import — naye version me naam/jagah badli hai, **verify karo** ). Isse dikhta ki handler chala ya nahi.`,
    `**Render function:** bahut complex story ho to [[render: (args) => <Component {...args} />]] — par **args-based** story ko tarjeeh do (Controls aur docs behtar chalte).`,
    `**Galtiyan:** (1) **Ek story me kai states** (kaun sa dikh raha pata nahi). (2) **Edge cases ki stories nahi** (lamba text, error). (3) **Real API/data** story me (flaky) — **fake/static data** do. (4) **Decorator me duplicate** provider. (5) **Stories ko ek-doosre par depend** karana. (6) **Story ka naam** vague ("Test1").`
  ],
  code:{demo:false, src:`// Button.stories.tsx — CSF3
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],                       // docs page apne aap (agle topic me)
  args: { children: "Save" },                // sab stories ka default
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
    size:    { control: "radio",  options: ["sm", "md", "lg"] },
  },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Har story = ek visual state
export const Primary:   Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Disabled:  Story = { args: { disabled: true } };
export const LongText:  Story = {          // edge case
  args: { children: "Ye ek bahut lamba button text hai jo overflow ban sakta hai" },
};

// Decorator: wrapper (padding, provider, router...)
export const OnDark: Story = {
  decorators: [(Story) => <div style={{ background: "#0f172a", padding: 24 }}><Story /></div>],
};`, note:`Ek story ek state; edge cases ki stories sabse kaam ki. Package naam (@storybook/react vs @storybook/react-vite) aur fn/actions ka import version par depend karte hain — naye docs se verify karo.`},
  mistakes:[
    `**Ek story me kai states** dikhana aur **edge cases (lamba text, error, empty) ki stories na likhna.** Ek story = ek state; production wale kharab cases ki story zaroor banao.`,
    `**Real API/random data** story me rakhna aur stories ko **ek-doosre par depend** karana. Static/fake data do; har story akeli chalne layak ho.`],
  quiz:[
    {q:`Args, Controls aur Decorators ka kaam alag-alag batao.`, a:`**Args** = story ke props; **Controls** = Storybook panel jahan args live badal sakte; **Decorators** = story ko wrapper (provider/router/padding) me lapetna.`},
    {q:`Kaun si stories sabse kaam ki aur kyun?`, a:`**Edge cases** — lamba text, error, empty, disabled, loading — kyunki production me yahin UI tootta; story me dikhne par pehle hi pakad me aata.`}],
  recap:`CSF3: default export meta, named exports stories. Args = props (meta default, story override). Controls/argTypes live edit. Ek story ek state; edge cases. Decorators wrapper; parameters config (layout, backgrounds). fn() actions. Static data. Package/import verify.`,
  can:[`Ek component ke liye args, controls aur decorators wali stories likh sakte ho.`, `Edge-case stories ki ahmiyat samjha sakte ho.`]},

{ i:5, slug:'storybook-autodocs-mdx', icon:'clipboard', title:'Documenting components with autodocs and MDX',
  hook:`Naya phone lete ho to saath me **manual** aata hai — par kaun padhta hai? Jo **phone ke ekdum andar hi "tips" dikha de** wo zyada kaam ka. **Autodocs** component ki **docs page apne aap** banata hai — props ki table, stories, code snippet — **code se hi.** Docs code ke **paas** rahein, alag Notion/Word me nahi, taaki **purane na hon.**`,
  points:[
    `**Docs code ke saath rehti hain:** alag wiki ki docs **purani** ho jaati hain. Storybook docs **component ki props/types** aur **stories** se bante — to code badla, docs badli. **Docs ka sabse bada dushman: purani docs.**`,
    `**Autodocs:** meta me [[tags: ["autodocs"]]] lagao. Storybook us component ke liye **Docs page** banata: **description** (JSDoc se), **props table** (TypeScript types se), **har story ka live demo + code**, aur **Controls.** Global ke liye [[preview.ts]] me [[tags: ["autodocs"]]] ya main config. Behavior version par depend — **verify karo.**`,
    `**Props ka description: JSDoc comments:** props type me [[variant?: ...]] ke upar JSDoc comment likho — Storybook ye **table me** dikha deta. **Component ke upar** JSDoc likho jo "kab use karna" batata. Achhi docs = achhe comments + stories.`,
    `**MDX kya hai:** **Markdown + JSX** ek file me — likhne ke liye Markdown, aur beech me **components/stories embed**. Jahan **kahani/niyam** likhne ho (Introduction, "Kab Button, kab Link", Tokens ki list, Do/Don't) wahan [[.mdx]] pages. Storybook me [[Meta]], [[Canvas]], [[Controls]], [[Story]] jaise **doc blocks** milte.`,
    `**MDX me story jodna:** [[import * as ButtonStories from "./Button.stories"]]; [[<Meta of={ButtonStories} />]]; phir [[<Canvas of={ButtonStories.Primary} />]], [[<Controls of={ButtonStories.Primary} />]]. Isse **story ek hi jagah** likhi, docs me **dobara copy nahi.**`,
    `**Kya likhein docs me:** (1) **Kab use karna** (aur kab nahi). (2) **Variants/states** ke saath. (3) **Accessibility notes** (keyboard, label). (4) **Do / Don't** (seedha seedha). (5) **Code snippet**. (6) **Design tokens** page. **"Kaise" se pehle "kyun/kab".**`,
    `**Design-system-level pages:** **Introduction** (kaise install, kaise import), **Tokens** (rang/spacing swatches), **Principles**, **Changelog**. MDX me tokens ke swatches dikhana ek achha pattern — **design aur code ek jagah.**`,
    `**Galtiyan:** (1) **Docs alag jagah** (Notion) — purani. (2) **JSDoc na likhna** (props table khaali). (3) Sab MDX me **manually** likh dena jab autodocs kaafi tha. (4) **"Kaise" hi, "kab/kyun" nahi.** (5) **Docs ki story copy-paste** (alag ho jaati). (6) **A11y/Do-Don't** na likhna.`
  ],
  code:{demo:false, src:`// Button.tsx — JSDoc = docs table ka text
type ButtonProps = {
  /** Button ka style. "primary" ek page par ek hi baar. */
  variant?: "primary" | "secondary" | "ghost";
  /** Chhota/medium/bada */
  size?: "sm" | "md" | "lg";
  /** Click par kya ho (native onClick) */
  onClick?: () => void;
};
/** Action ke liye button. Navigation ke liye Link use karo. */
export function Button(props: ButtonProps) { /* ... */ }

// Button.stories.tsx me meta me:  tags: ["autodocs"]   -> Docs page auto ban jaati

// Introduction.mdx — kahani/niyam
//   import { Meta } from "@storybook/blocks";          // naam/package version par — verify karo
//   <Meta title="Guide/Introduction" />
//   # Hamara Design System
//   Install: npm i @mycompany/ui
//   ## Kab Button, kab Link
//   - Action (save, delete) -> Button
//   - Navigation -> Link

// Button.mdx — story embed (copy nahi)
//   import { Meta, Canvas, Controls } from "@storybook/blocks";
//   import * as ButtonStories from "./Button.stories";
//   <Meta of={ButtonStories} />
//   <Canvas of={ButtonStories.Primary} />
//   <Controls of={ButtonStories.Primary} />`, note:`Autodocs types aur JSDoc se props table banata hai; MDX kahani, kab-use aur do/dont ke liye. Doc-blocks ke package/imports Storybook version ke saath badalte hain — naye docs se verify karo.`},
  mistakes:[
    `**Docs alag jagah** (Notion/Word) rakhna aur **JSDoc na likhna** (props table khaali). Docs code ke paas, autodocs + JSDoc se.`,
    `**Sirf "kaise" likhna, "kab/kyun" nahi** aur **a11y aur Do/Don't chhod dena.** Har component me kab use, kab nahi, a11y note aur do/don't likho.`],
  quiz:[
    {q:`Autodocs aur MDX me kab kya?`, a:`**Autodocs** component ki docs page types/JSDoc/stories se apne aap banata; **MDX** kahani/niyam/guides (kab use, Do/Don't, tokens) likhne ke liye, stories embed karke.`},
    {q:`Docs code ke paas rakhne ka kya fayda?`, a:`Types aur stories se banne wali docs **code ke saath badalti** hain — purani nahi hoti; alag wiki ki docs aksar purani ho jaati.`}],
  recap:`Docs code ke paas. Autodocs: tags autodocs, props table types+JSDoc se, stories demo. MDX = Markdown+JSX, doc blocks (Meta, Canvas, Controls). Story embed copy nahi. Kya likhein: kab use, variants, a11y, do/dont, snippet. Tokens page. Versions verify.`,
  can:[`Autodocs aur JSDoc se component ki docs page banwa sakte ho.`, `MDX me kab-use aur do/dont guide likh sakte ho.`]},

{ i:6, slug:'storybook-a11y-addon', icon:'eye', title:'Accessibility checks in Storybook with the a11y addon',
  hook:`Ghar banate waqt **neev me** darar pakadna aasaan hai; chhat dalne ke baad mushkil aur mehnga. **Accessibility** ke saath bhi yahi: component **banate hi** pakad lo ki **contrast kam hai, label nahi hai**, to sab apps me wo galti ghusti hi nahi. **a11y addon** Storybook ke andar **axe** engine chalakar har story par **automatic check** karta hai.`,
  points:[
    `**Addon kya karta hai:** Storybook ke [[@storybook/addon-a11y]] **axe-core** engine chalata hai aur har story ke liye **violations** (galtiyan), **passes**, **incomplete** (haath se dekhne wali) ki list dikhata. **Kaun sa element, kya galat, kaise theek** — sab ek panel me.`,
    `**Setup:** [[npm i -D @storybook/addon-a11y]], phir [[.storybook/main.ts]] ke [[addons]] me jodo. Naye version me install/naam alag ho sakta — **verify karo.** Storybook ka **Accessibility panel** dikhne lagega.`,
    `**Kya pakadta hai (aam):** **rang ka contrast** kam, **form field ka label nahi**, **image par alt nahi**, **button ka naam nahi** (icon-only), **ARIA galat**, **heading order** galat, **duplicate id.** Ye **aksar** pakad leta — par **sab nahi.**`,
    `**Seema (bahut zaroori):** automated tools **kuch hi** (lagbhag 30-50% ka andaza, source ke hisaab se badalta — **verify karo**) a11y issues pakadte hain. **Keyboard flow, screen reader ka anubhav, focus order, matlab** (alt text **sahi** hai ya nahi) **haath se** dekhna padta. "Zero violations" ka matlab "accessible" **nahi.**`,
    `**Story ke hisaab se check:** **har state** (error, disabled, focus) ki story par check chalta — isliye **error state ki story** likhna a11y ke liye bhi kaam ka (error ka rang + text?). **Dark/light** dono theme me contrast dekho.`,
    `**Rules configure:** [[parameters.a11y]] me kisi rule ko **band** ya **context** badal sakte. **Par band karna** sirf **jaanbujh kar, kaaran ke saath** (comment) — warna "tool chup karao" ki aadat ban jaati.`,
    `**CI me:** a11y ko **test** ki tarah chalao (Storybook test runner/Vitest addon — **verify karo**) taaki **naya violation PR me hi** pakda jaaye. **Warning se shuru**, phir **fail** karo jab purane theek ho jaayein.`,
    `**Galtiyan:** (1) **"0 violations" = accessible** maan lena. (2) **Violations ignore/band** kar dena. (3) Sirf **default state** par check (error/focus nahi). (4) **Haath se keyboard/screen reader test** na karna. (5) **Sirf light theme.** (6) **CI me nahi** — sirf kabhi-kabhi dekhna.`
  ],
  code:{demo:false, src:`# Install (version ke hisaab se verify karo)
npm i -D @storybook/addon-a11y

// .storybook/main.ts
const config = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y"],     // Accessibility panel jud jaayega
  framework: { name: "@storybook/react-vite", options: {} },
};
export default config;

// Button.stories.tsx — icon-only button: aria-label ke bina addon violation dikhayega
export const IconOnly = {
  args: { children: <svg aria-hidden="true" width="16" height="16" />, "aria-label": "Search" },
};

// Kisi rule ko band karna ho (sirf kaaran ke saath):
export const OnPhoto = {
  parameters: {
    a11y: {
      config: { rules: [{ id: "color-contrast", enabled: false }] },  // KAARAN: photo bg par manual check hua
    },
  },
};

// Yaad: automated check sirf kuch hissa pakadta hai.
// Haath se: keyboard (Tab/Shift+Tab/Enter/Esc), focus dikhna, screen reader (NVDA/VoiceOver).`, note:`Addon axe-core par chalta hai aur sirf kuch a11y issues pakadta hai. Keyboard aur screen reader ka haath se test zaroori. Rule band karna ho to kaaran comment me likho. Install/config version ke saath badal sakta hai.`},
  mistakes:[
    `**"0 violations" ko accessible maan lena** aur **violations ko chup karwa dena.** Automated tool sirf hissa pakadta hai; keyboard/screen reader haath se dekho; rule band karo to kaaran likho.`,
    `**Sirf default state aur light theme** par check karna. Error/focus/disabled states aur dark theme ki stories par bhi check chalao.`],
  quiz:[
    {q:`a11y addon kya pakadta hai aur kya nahi?`, a:`Axe se **contrast, labels, alt, ARIA, heading order** jaisi cheezein pakadta; **keyboard flow, focus order, screen reader ka anubhav, alt ka sahi matlab** nahi — wo haath se dekhne padte.`},
    {q:`Component stage par a11y check kyun faydemand?`, a:`Galti **banate hi** pakdi jaati, to har app me nahi ghusti; baad me fix mehnga. CI me daalo to naya violation PR me hi dikhta.`}],
  recap:`@storybook/addon-a11y = axe-core panel. addons me jodo. Pakadta: contrast, labels, alt, ARIA. Seema: sirf hissa, haath se keyboard/screen reader. Har state aur dono theme. Rule band = kaaran ke saath. CI me. Version verify.`,
  can:[`Storybook me a11y addon lagakar violations padh sakte ho.`, `Samjha sakte ho ki automated a11y check kyun kaafi nahi.`]},

{ i:7, slug:'storybook-interaction-visual-tests', icon:'scan', title:'Interaction tests and visual regression (Chromatic or Playwright snapshots)',
  hook:`Naya paint karwane ke baad **purani photo** se **nayi photo** milao — kahin **rang chhoot** to nahi gaya? **Visual regression test** yahi hai: UI ki **tasveer** (screenshot) pehle se rakho, har badlav ke baad **nayi tasveer** se milao; **farak** dikhe to tumhe batao. **Interaction test** alag hai: "click karo, text likho — **sahi hua?**" Dono milkar UI ko **chupchaap tootne** se bachate hain.`,
  points:[
    `**Do alag kism ke test:** **(1) Interaction test** — component **kaam** karta hai? (click par modal khula? type karne par value aayi?) **(2) Visual regression** — component **dikhta** waisa hi hai jaisa pehle? Ek **behavior** jaanchta, doosra **dikhawat.**`,
    `**Interaction tests (play function):** story me [[play]] function likho jo **user ki tarah** kaam kare. Testing Library ke [[userEvent]], [[expect]], [[within]] Storybook ke test package se aate ([[@storybook/test]] — **naye version me package naam/jagah badli, verify karo**). Storybook UI me **Interactions panel** step-by-step dikhata.`,
    `**Play function ka udaharan:** [[await userEvent.click(canvas.getByRole("button", { name: "Open" }))]]; [[await expect(canvas.getByRole("dialog")).toBeVisible()]]. **Role/label se dhundo** (Testing Library ka niyam) — **class/id se nahi.** Ye story ko **chalta-phirta test** bana deta.`,
    `**Interaction tests chalana:** Storybook me dikhe (manual), ya **test runner** se CI me, ya **Vitest addon** se (naya tareeka — **verify karo**). **Smoke test** idea: **har story render** hoti hai bina error ke — ye bhi bada kaam ka.`,
    `**Visual regression kaise:** tool har story ka **screenshot** leta → **baseline** (approved) se **pixel/AI se tulna** → farak dikhe to **review** (approve ya fix). **Chromatic** (Storybook team ka service, **paid plan/free limit** — **verify karo**), ya **Playwright snapshots** ([[toHaveScreenshot]]) apne CI me, ya **Percy** jaise tools.`,
    `**Playwright snapshots ka rasta:** Storybook ko chalao, har story ke iframe URL par jao, [[expect(page).toHaveScreenshot()]]. **Free, apna control**, par **OS/font ke farak** se pixels badal sakte — **ek hi Docker/CI image** par baseline banao. **Chromatic** ye cloud me sambhal leta.`,
    `**Flaky screenshots se bachav:** **animations band**, **fixed data/dates**, **font load hone ka intezaar**, **random/real API nahi**, **ek hi viewport/browser.** Warna har run me alag farak (false alarm) aur log tests ko **anadekha** karne lagte.`,
    `**Kya test karein (samajhdari):** **pehle** shared, bahut use hone wale components (Button, Input, Modal). Har chhoti cheez ka visual test **bojh** (maintenance). **Stories hi tests** — ek baar likhi, docs + a11y + interaction + visual sab.`,
    `**Galtiyan:** (1) **Flaky screenshot** (animation, date, font) — log tests ignore karte. (2) **Baseline bina dekhe approve** karna. (3) Class/id se element dhundna. (4) **Har cheez ka visual test** (maintenance bojh). (5) **Alag-alag OS** par baseline. (6) **Sirf visual**, interaction nahi (ya ulta).`
  ],
  code:{demo:false, src:`// Interaction test — story ka play function (package naam version ke hisaab se verify karo)
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";   // naye version me jagah badal sakti
import { Dialog } from "./Dialog";

const meta = { title: "UI/Dialog", component: Dialog } satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OpensOnClick: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));  // role + naam se
    await expect(canvas.getByRole("dialog")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
  },
};

// Visual regression — Playwright snapshot (apne CI me)
// import { test, expect } from "@playwright/test";
// test("Button/Primary dikhta waisa hi hai", async ({ page }) => {
//   await page.goto("http://localhost:6006/iframe.html?id=ui-button--primary&viewMode=story");
//   await page.addStyleTag({ content: "*{animation:none!important;transition:none!important}" });
//   await expect(page).toHaveScreenshot("button-primary.png");
// });
// Pehli baar: npx playwright test --update-snapshots  (baseline banta)

// Chromatic: npx chromatic --project-token=<token>   (cloud visual review; plan/limit verify karo)`, note:`Interaction test behavior jaanchta hai (play function), visual regression dikhawat. Flaky screenshots se bachne ke liye animation band aur fixed data rakho; baseline ek hi environment par banao. Package naam aur tool plans verify karo.`},
  mistakes:[
    `**Flaky screenshots** (animation, date, font, real API) banana aur **baseline bina dekhe approve** karna. Animation band, fixed data, ek hi environment, aur diff ko dhyan se review.`,
    `**Har component ka visual test** ya class/id se element dhundna. Shared components se shuru; role/label se dhundo; maintenance ka bojh dhyan me rakho.`],
  quiz:[
    {q:`Interaction test aur visual regression test me farak?`, a:`**Interaction** (play function) = component **kaam** karta hai? (click/type ka nateeja). **Visual regression** = component **dikhta** pehle jaisa? (screenshot ko baseline se milana).`},
    {q:`Visual tests flaky kyun hote aur kaise bachein?`, a:`Animation, dates/random data, font load, alag OS/viewport se pixels badalte. **Animation band, fixed data, font intezaar, ek hi environment/viewport**, aur baseline dhyan se approve.`}],
  recap:`Interaction: play function, userEvent/expect/within, role se dhundo, Interactions panel, CI test runner/Vitest addon. Visual: screenshot vs baseline; Chromatic ya Playwright toHaveScreenshot. Flaky se bachav: animation off, fixed data, ek environment. Shared components pehle. Stories hi tests. Packages verify.`,
  can:[`Ek story me play function se interaction test likh sakte ho.`, `Visual regression ka tareeka chun kar flaky screenshots se bacha sakte ho.`]},
];
