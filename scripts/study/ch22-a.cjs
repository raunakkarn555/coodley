// Stage 1.6 · Chapter c1-6-2 (Storybook & Design Systems) · topics 0-3
module.exports = [
{ i:0, slug:'what-is-a-design-system', icon:'layers', title:'What a design system is — tokens, components, patterns, documentation',
  hook:`Socho Indian Railways ke **signboards**: har station par **same font, same rang, same jagah** par naam — isliye anjaan station par bhi tum **bina pooche samajh** jaate ho. **Design system** software ka wahi signboard system hai: **ek jagah tay kiye hue rang, spacing, buttons, niyam** jo poori company ke sab apps me **ek jaisa** dikhte hain. Bina iske har developer **apna button** banata hai — 5 apps, 5 alag "blue".`,
  points:[
    `**Design system = 4 cheezein ek saath:** (1) **Design tokens** (rang, spacing, font ke naam-wale numbers). (2) **Components** (Button, Input, Modal — code me). (3) **Patterns** (components ko jodkar common kaam: login form, empty state). (4) **Documentation** (kab kya use karna, kaise). Sirf components ki folder **design system nahi** — **niyam + dastavez** bhi chahiye.`,
    `**Style guide vs component library vs design system:** **Style guide** = PDF/Figma me rang-font ke niyam. **Component library** = un niyamon ka **code**. **Design system** = **dono + tokens + patterns + governance** (kaun badlega, kaise). Library design system ka **hissa** hai, poora nahi.`,
    `**Fayda (kis ko):** **Designer** — Figma me wahi components jo code me. **Developer** — button dobara nahi banana, **tez delivery.** **QA/a11y** — ek baar sahi, har jagah sahi. **User** — har page par **ek jaisa** anubhav. **Business** — brand ek, rebrand ek jagah se.`,
    `**Kab zaroori, kab nahi:** **Zaroori:** **kai teams/apps**, ya app bada ho raha hai. **Zaroori nahi:** akela developer, ek chhota app — wahan **seedha ek [[components/]] folder + tokens file** kaafi; design system banane me **mehnat ki keemat** hai. **Sach:** bahut se design systems **ban kar murjha jaate** kyunki koi maintain nahi karta.`,
    `**Maintain karna asli kaam:** owner/team, **versioning**, **changelog**, **deprecation** (purana component dheere hatana), **contribution process** (koi naya component maange to kaise). **Adoption** naapo: kitne apps system use karte. Bina governance ke system **dheere se toot** jaata.`,
    `**Mashhoor udaharan (seekhne ke liye):** **Material UI/Material Design (Google)**, **Ant Design**, **Chakra UI**, **Carbon (IBM)**, **Polaris (Shopify)**, **Primer (GitHub)**, **shadcn/ui** (alag tarah ka — copy-paste). Inke **docs** padho — token naming aur component API ka tareeka seekhne ko. Details badalti rehti hain — **verify karo.**`,
    `**Hum is chapter me kya banayenge:** **tokens** (CSS variables) → **components** (React + TypeScript) → **Storybook** (live docs + testing) → **a11y/visual tests** → **theme/dark mode** → **npm par publish.** Ant me ek chhota **apna design system.**`,
    `**Galtiyan:** (1) **Pehle din hi bada system** banana (jab sirf 3 components chahiye). (2) **Designer ke bina** developer-only system (Figma aur code alag). (3) **Docs na likhna** — koi use hi nahi karega. (4) **Maintain kisi ka nahi.** (5) **Har chhoti variation** ke liye naya component.`
  ],
  code:{demo:false, src:`// Ek chhote design system ka folder dhaancha (udaharan)
//
// design-system/
//   src/
//     tokens/            <- rang, spacing, typography (CSS variables / JSON)
//       colors.css
//       spacing.css
//     components/        <- Button, Input, Modal, Toast ...
//       Button/
//         Button.tsx
//         Button.module.css
//         Button.stories.tsx   <- Storybook story (live demo + docs)
//         Button.test.tsx
//         index.ts
//     index.ts           <- sab kuch yahin se export (public API)
//   .storybook/          <- Storybook config
//   package.json         <- npm par publish ke liye
//   CHANGELOG.md         <- changesets se
//
// Niyam: app sirf index.ts se import kare, andar ki files se nahi.
//   import { Button } from "@mycompany/ui";`, note:`Design system sirf components ki folder nahi: tokens, components, stories (docs), tests aur versioning milkar banate hain. Public API ek jagah (index.ts) se. Naming udaharan hai.`},
  mistakes:[
    `**Pehle din hi bada design system** banana (3 components ke liye) ya **maintain karne wala koi na hona.** Chhota shuru karo; owner tay karo; asli repeat hone par hi component banao.`,
    `**Sirf components ki folder ko design system** samajhna (tokens, docs, niyam nahi) aur **designer se alag** banana. Figma aur code ek jaise rakho; docs likho; governance tay karo.`],
  quiz:[
    {q:`Design system ke chaar hisse kya hain? Component library aur design system me farak?`, a:`**Tokens, components, patterns, documentation.** Component library sirf **code** hai; design system me **tokens + patterns + docs + governance** (kaun/kaise badlega) bhi hai.`},
    {q:`Kab design system banana chahiye, kab nahi?`, a:`**Banao:** kai teams/apps ya bada hota product. **Mat banao:** akela dev, ek chhota app — wahan components folder + tokens file kaafi; maintain ki keemat badi hai.`}],
  recap:`Design system = tokens + components + patterns + docs + governance. Library uska hissa. Fayda: consistency, tez delivery, ek jagah a11y/rebrand. Kai teams par zaroori; chhote project par overkill. Maintain: owner, versioning, deprecation, contribution. Is chapter: tokens → components → Storybook → tests → theme → npm.`,
  can:[`Design system, style guide aur component library ka farak bata sakte ho.`, `Tay kar sakte ho ki kisi project ko design system chahiye ya sirf components folder.`]},

{ i:1, slug:'design-tokens', icon:'palette', title:'Design tokens — colour, spacing, typography, radius as CSS variables',
  hook:`Shaadi ke card me **"Ram ka ghar"** likhne ke bajaye **ghar ka pata ek jagah** register me likha ho aur sab jagah wahi se copy ho — pata badla, **ek jagah** badalna. **Design token** wahi register hai: **#2563eb** ko har jagah likhne ke bajaye **[[--color-primary]]** naam do. Rang badalna ho to **ek line**. Token ka matlab: **design ke faisle ko naam dena.**`,
  points:[
    `**Token kya hai:** ek **naam + value** jodi, jaise [[--space-4: 1rem]]. Naam **maksad** batata ([[--color-danger]]), value nahi ([[--red-500]] sirf raw palette). Web par sabse aasaan tareeka: **CSS custom properties (variables)** — [[:root]] me likho, [[var(--space-4)]] se use karo.`,
    `**Do star ke tokens (zaroori seekh):** **(1) Primitive/global:** raw palette — [[--blue-600: #2563eb]]. **(2) Semantic/alias:** maksad — [[--color-primary: var(--blue-600)]], [[--color-bg]], [[--color-text]]. **Components sirf semantic token** use karein. Isse **dark mode/rebrand** me sirf semantic ka mapping badalta.`,
    `**Kin cheezon ke tokens:** **Rang** (primary, bg, text, border, danger, success). **Spacing** (4px ka grid: 4, 8, 12, 16, 24...). **Typography** (font-family, size scale, weight, line-height). **Radius**, **shadow**, **z-index**, **breakpoints**, **motion** (duration, easing). **Jitne kam utna behtar** — scale chhota rakho.`,
    `**Naming:** **[[--category-property-variant-state]]** jaisa, jaise [[--color-bg-muted]], [[--space-2]], [[--radius-md]], [[--font-size-lg]]. Ek **consistent pattern** chuno aur **dastavez** me likho. **Rang ka naam rang se nahi** ([[--color-blue]] nahi, [[--color-primary]]) — kal primary hara ho sakta.`,
    `**Spacing/typography scale:** random numbers (13px, 17px) nahi — **ek scale** (4, 8, 12, 16, 24, 32, 48). Font ke liye **[[clamp()]]** se fluid size. Isse design **lay me** dikhta aur decision kam.`,
    `**CSS variables ki khoobi:** **runtime par badal sakte** (dark mode, theme) — JS ya build step ki zaroorat nahi. [[[data-theme="dark"]]] ke andar value badlo, sab component badal jaate. **Sass variables** ye nahi kar sakte (compile ke baad nahi badalte).`,
    `**Tools (agar chahiye):** Figma Variables se tokens, **Style Dictionary** jaisa tool ek JSON se **CSS, iOS, Android** sabke liye tokens banata. W3C **Design Tokens format** ka status badalta rehta — **verify karo.** Chhote web project me seedha **[[tokens.css]]** kaafi.`,
    `**Galtiyan:** (1) Components me **seedha hex/px** likhna (token bypass). (2) **Rang ke naam** wale tokens ([[--blue]]). (3) **Bahut zyada tokens** (har chhoti cheez). (4) Sirf primitive, **semantic layer nahi** — dark mode me dard. (5) Tokens **document na karna.**`
  ],
  code:{demo:false, src:`/* tokens.css — do star: primitive phir semantic */
:root {
  /* 1) Primitive (raw palette) — components seedha ye use NA karein */
  --blue-500: #3b82f6;
  --blue-600: #2563eb;
  --gray-50:  #f8fafc;
  --gray-900: #0f172a;
  --red-600:  #dc2626;

  /* 2) Semantic (maksad) — components sirf ye use karein */
  --color-primary: var(--blue-600);
  --color-bg:      var(--gray-50);
  --color-text:    var(--gray-900);
  --color-danger:  var(--red-600);

  /* Scale tokens */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-6: 1.5rem;  --space-8: 2rem;
  --radius-sm: 4px;    --radius-md: 8px;
  --font-sans: system-ui, sans-serif;
  --font-size-md: 1rem;  --font-size-lg: 1.25rem;
}

/* Dark mode: sirf semantic mapping badalti hai */
[data-theme="dark"] {
  --color-bg:   var(--gray-900);
  --color-text: var(--gray-50);
}

/* Component sirf semantic tokens use kare */
.btn {
  background: var(--color-primary);
  color: white;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
}`, note:`Components me kabhi seedha hex ya px nahi; semantic tokens use karo. Primitive palette ek jagah, semantic mapping alag — taaki dark mode ya rebrand me sirf mapping badle.`},
  mistakes:[
    `**Components me seedha hex/px likhna** aur **rang ke naam** wale tokens ([[--blue]]) banana. Semantic naam do ([[--color-primary]]) aur sirf unhe use karo.`,
    `**Sirf primitive tokens** rakhna (semantic layer nahi) ya **bahut zyada tokens** banana. Do star: primitive + semantic; scale chhota rakho.`],
  quiz:[
    {q:`Primitive aur semantic tokens me kya farak aur kyun dono?`, a:`**Primitive** raw palette ([[--blue-600]]); **semantic** maksad ([[--color-primary]]). Components semantic use karein — dark mode/rebrand me sirf semantic ka mapping badalta.`},
    {q:`Design tokens ke liye CSS variables Sass variables se behtar kyun?`, a:`CSS variables **runtime par badal sakte** (dark mode, theme, [[data-theme]]) bina rebuild ke; Sass variables compile hote hi fix ho jaate.`}],
  recap:`Token = design faisle ka naam. CSS variables, :root. Do star: primitive + semantic; components semantic. Scales: spacing 4px grid, type scale, radius, shadow, z-index, motion. Naming maksad se. Runtime theming. Style Dictionary jahan multi-platform. Seedha hex na likhna.`,
  can:[`Primitive aur semantic tokens ka CSS file bana sakte ho.`, `Dark mode ko sirf semantic mapping badal kar chala sakte ho.`]},

{ i:2, slug:'component-library-api-design', icon:'cube', title:'Component library thinking — API design, variants, composition',
  hook:`**Chai ki dukaan** socho: **"ek chai"** order karte ho, phir **"kam cheeni", "extra adrak"** — jitne options, utna confusion. Agar menu me **"chai-kam-cheeni-extra-adrak-bina-doodh-garam"** jaise 50 alag items ho jaayein to dukaandaar pagal. **Component ka API** bhi wahi menu hai: **props** jo tum dete ho. Achha API **chhota, saaf, galat use mushkil** hota hai.`,
  points:[
    `**Component API = props + behavior ka contract.** Ek baar publish hone par **badalna mehnga** (sab apps toot sakte). Isliye pehle **soch kar** likho: kaun se props, kaun se default, kaun sa kaam component karega aur kaun sa **user ke haath me**.`,
    `**Variants ke liye string union:** [[variant: "primary" | "secondary" | "ghost"]], [[size: "sm" | "md" | "lg"]]. **Boolean props ka dher mat lagao** ([[isPrimary]], [[isDanger]], [[isLarge]]) — **galat combos** ban jaate ([[isPrimary isDanger]]?). Ek [[variant]] prop **saaf** hai.`,
    `**Composition > configuration:** 20 props wala [[<Card title footer icon ...>]] ki jagah **chhote hisse** jodo: [[<Card><Card.Header/><Card.Body/></Card>]]. Ya **[[children]]** do. Isse **flexible**, props kam. Pichhle chapter ka **compound components** pattern yahi hai.`,
    `**Native HTML ka sammaan:** Button [[<button>]] hi hona chahiye; **baaki props pass-through:** [[...rest]] ko DOM element par do ([[onClick]], [[aria-label]], [[disabled]], [[type]]). TypeScript me [[ComponentPropsWithoutRef<"button">]] se **extend** karo. Taaki user ko har native prop dobara na banana pade.`,
    `**[[ref]] aur [[className]]:** reusable component me [[className]] **merge** karne do (override ke liye) aur **[[ref]] forward** karo (focus, measure ke liye). React 19 me [[ref]] ek normal prop ki tarah chalta, purane version me [[forwardRef]] — apne React version ke hisaab se **verify karo.**`,
    `**Controlled/uncontrolled:** Input/Select jaise components dono mode do: **[[value]]+[[onChange]]** (controlled) aur **[[defaultValue]]** (uncontrolled). Ek hi mode force mat karo.`,
    `**Accessibility API ka hissa hai:** keyboard, focus, ARIA **default me sahi** ho — user ko yaad na rakhna pade. **"Pit of success":** sahi use aasaan, galat use mushkil (jaise [[Icon-only Button]] par [[aria-label]] required type).`,
    `**Chhota rakho, baad me badhao:** shuru me kam props; user maange tab jodo. **Prop hatana (breaking)** mushkil, jodna aasaan. **Galtiyan:** (1) boolean props ka dher. (2) 25 props wala "God component". (3) Native props pass-through na karna. (4) Sirf controlled ya sirf uncontrolled. (5) a11y user par chhodna. (6) Pehle se har sambhaavit use ke liye prop.`
  ],
  code:{demo:false, src:`import type { ComponentPropsWithoutRef, ReactNode } from "react";

// Button: native <button> ke saare props + hamare variant/size
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost";   // string union (boolean dher nahi)
  size?: "sm" | "md" | "lg";
  leftIcon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  className = "",
  children,
  type = "button",          // form me galti se submit na ho
  ...rest                   // onClick, disabled, aria-* sab seedha DOM par
}: ButtonProps) {
  return (
    <button
      type={type}
      className={"btn btn--" + variant + " btn--" + size + " " + className}
      {...rest}
    >
      {leftIcon}
      {children}
    </button>
  );
}

// Composition: chhote hisse jodo (50 props nahi)
// <Card>
//   <Card.Header>Title</Card.Header>
//   <Card.Body>...</Card.Body>
// </Card>

// Use:
// <Button variant="ghost" size="sm" onClick={save}>Save</Button>`, note:`Variants string union se, native props pass-through, className merge, composition se flexibility. ref handling React version par depend karta hai — verify karo.`},
  mistakes:[
    `**Boolean props ka dher** ([[isPrimary]], [[isDanger]]) aur **25 props wala God component.** String union [[variant]] aur composition (chhote hisse) use karo.`,
    `**Native props pass-through na karna** aur **a11y user par chhodna.** [[...rest]] DOM par do; keyboard/focus/ARIA default me sahi rakho.`],
  quiz:[
    {q:`Variants ke liye boolean props ki jagah string union kyun?`, a:`Boolean combos galat ban jaate ([[isPrimary isDanger]]). [[variant: "primary" | "ghost"]] ek hi jagah, saaf, TypeScript se jaanch.`},
    {q:`Composition configuration se kyun behtar?`, a:`Bade props list ki jagah chhote hisse ([[Card.Header]]/[[Card.Body]]) — flexible, props kam, nayi zaroorat par API toote bina.`}],
  recap:`API ek contract; badalna mehnga. Variant string union. Composition > configuration. Native props pass-through (ComponentPropsWithoutRef, ...rest). className merge, ref forward. Controlled + uncontrolled. A11y default. Chhota shuru, baad me badhao.`,
  can:[`Ek Button ka API (variant, size, native props) type-safe likh sakte ho.`, `Composition aur boolean-props ke farak ko udaharan se samjha sakte ho.`]},

{ i:3, slug:'storybook-setup-vite', icon:'book', title:'Setting up Storybook with Vite and React',
  hook:`Dukaan ka **showroom** socho: kapde godown me dher lage hon to customer ko dikhaana mushkil; **showroom** me har kapda **alag hanger par, roshni me** rakha ho. **Storybook** components ka showroom hai: har component **alag, har halat (state) me**, app ke bahut saare pages/login/API ke bina. Isse **banana, dekhna, test karna** alag-thalag aur tez ho jaata.`,
  points:[
    `**Storybook kya hai:** ek **alag app** jo tumhare components ko **isolation me** dikhata hai. **Fayde:** (1) Component **bina poori app chalaye** dekho. (2) **Har state** (loading, error, disabled) ek click par. (3) **Live docs** designers/teammates ke liye. (4) **Testing** (a11y, interaction, visual) ka ghar.`,
    `**Setup (Vite + React):** project ke andar [[npx storybook@latest init]] chalao. Ye tumhara framework pehchan kar **React + Vite builder** ([[@storybook/react-vite]]) lagata, [[.storybook/]] folder aur kuch **example stories** banata, aur [[package.json]] me scripts jodta. Version aur defaults badalte rehte — **verify karo** (naya Storybook ka docs).`,
    `**Chalana:** [[npm run storybook]] — local server (aam taur par port 6006). **Build:** [[npm run build-storybook]] — static site ([[storybook-static/]]) jo **kisi bhi static host** (Netlify/Vercel/GitHub Pages) par deploy ho sakti.`,
    `**[[.storybook/main.ts]]:** batata hai **stories kahan** ([[stories]] glob, jaise [[stories ka glob (src folder ke andar *.stories.tsx)]]), **addons** ki list, aur **framework** ([[@storybook/react-vite]]). **[[.storybook/preview.ts]]:** **sab stories par lagne wali** cheezein — global CSS (tokens!), decorators, parameters.`,
    `**Tokens/CSS jodna (zaroori):** [[preview.ts]] me **apna global CSS import** karo ([[import "../src/tokens/tokens.css"]]). Warna Storybook me components **bina styling** ke dikhenge — sabse aam pehli dikkat.`,
    `**Addons:** Storybook ki shakti. Default me aam taur par **Controls, Actions, Viewport, Docs, Backgrounds** milte. Hum aage lenge: **a11y**, **interaction tests**, **visual tests**. Kaun sa addon default me aata hai ye version par depend — **verify karo.**`,
    `**TypeScript/alias:** Vite ke [[resolve.alias]] ([[@/components]]) ko Storybook bhi uthata ([[viteFinal]] ya vite config se) — na chale to [[main.ts]] me [[viteFinal]] se jodo. **Tailwind** ho to uska CSS [[preview]] me import karo.`,
    `**Galtiyan:** (1) **Global CSS/tokens** preview me na lagana (unstyled). (2) **Stories glob** galat (stories dikhti hi nahi). (3) **Poori app ka provider/router** na dena (jo component [[useNavigate]] use kare wo toot-ta) — decorator me [[MemoryRouter]] do. (4) **Purane tutorial** ke commands/versions (Storybook 6/7 ka tareeka). (5) **[[storybook-static]] ko git** me commit karna.`
  ],
  code:{demo:false, src:`# Terminal — Vite + React project ke andar
npx storybook@latest init      # framework pehchan kar setup, example stories
npm run storybook              # local par chalao (aam taur par localhost:6006)
npm run build-storybook        # static site -> storybook-static/ (deploy ke liye)

// .storybook/main.ts  (udaharan — version ke hisaab se thoda alag ho sakta)
import type { StorybookConfig } from "@storybook/react-vite";
const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)", "../src/**/*.mdx"],
  addons: ["@storybook/addon-a11y"],        // jo chahiye wo jodo
  framework: { name: "@storybook/react-vite", options: {} },
};
export default config;

// .storybook/preview.ts  — sab stories par lagta hai
import type { Preview } from "@storybook/react";
import "../src/tokens/tokens.css";          // tokens/global CSS yahin se (zaroori)

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    backgrounds: { default: "light" },
  },
};
export default preview;`, note:`Setup ka sabse aam bug: preview.ts me global CSS/tokens import na karna. Storybook ke package naam aur defaults versions ke saath badalte hain; naye docs se verify karo.`},
  mistakes:[
    `**preview.ts me global CSS/tokens na lagana** (components bina styling dikhte) ya **stories glob galat** rakhna. CSS preview me import karo; glob apne folder se match karo.`,
    `**Router/provider wale components** ko bina decorator ke dikhana aur **purane Storybook tutorials** ke commands chalana. Decorator me provider do; naye docs se verify karo.`],
  quiz:[
    {q:`Storybook kya hai aur kyun?`, a:`Components ko **isolation me, har state me** dikhane wali alag app — bina poori app ke dekho/test karo, live docs aur a11y/interaction/visual tests ka ghar.`},
    {q:`Storybook me components unstyled kyun dikhte aur theek kaise karein?`, a:`Global CSS/tokens load nahi hue. [[.storybook/preview.ts]] me [[import "../src/tokens/tokens.css"]] (aur Tailwind/global CSS) karo.`}],
  recap:`Storybook = components ka showroom. npx storybook@latest init (react-vite). npm run storybook / build-storybook. main.ts: stories glob, addons, framework. preview.ts: global CSS/tokens, decorators, parameters. Router/provider decorator. Versions verify karo.`,
  can:[`Vite + React project me Storybook chalakar tokens CSS ke saath dikha sakte ho.`, `main.ts aur preview.ts ka kaam alag-alag bata sakte ho.`]},
];
