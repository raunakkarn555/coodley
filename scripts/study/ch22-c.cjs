// Stage 1.6 · Chapter c1-6-2 (Storybook & Design Systems) · topics 8-11
module.exports = [
{ i:8, slug:'headless-ui-libraries', icon:'blocks', title:'Headless libraries — Radix UI, Headless UI, shadcn/ui',
  hook:`Ghar banwate waqt **dhaancha (pillar, beam)** aur **paint-furniture** alag cheezein hain. **Headless library** dhaancha deti hai — **behavior, keyboard, accessibility, focus** — par **dikhawat (paint) tumhari.** Dropdown, Dialog, Tabs ka **sahi behavior** khud likhna bahut mushkil (focus trap, Esc, arrow keys, ARIA). Headless library wo **mushkil hissa** sambhal leti hai; **styling tum apne tokens se** karte ho.`,
  points:[
    `**Headless = bina styling ka:** component ka **logic aur accessibility** (state, keyboard, ARIA, focus) deti hai, **CSS nahi.** Tum **apna look** lagate. Isliye design system ke liye **bahut achhi** — behavior kisi aur ka, brand tumhara.`,
    `**Radix UI (Primitives):** **unstyled, accessible** React primitives — Dialog, DropdownMenu, Popover, Tabs, Tooltip, Select, Accordion aadi. Har component **chhote hisson** (Root, Trigger, Content...) me — composition. **Styling:** apna CSS/Tailwind, [[data-state]] attributes se state ke hisaab se style.`,
    `**Headless UI (Tailwind Labs):** Radix jaisa idea — **unstyled, accessible** components (Menu, Dialog, Listbox, Tabs, Combobox...). **Tailwind** ke saath bana, par bina Tailwind ke bhi chalta. Components ki list aur API Radix se alag — doc dekho.`,
    `**shadcn/ui (alag soch):** ye **npm package nahi** — ek **CLI jo component ka code tumhare project me copy** kar deta hai. Andar aam taur par **Radix + Tailwind** hota. Fayda: code **tumhara**, jaisa chaho badlo. Nuksaan: **update khud** karna (copy hai, dependency nahi). Aaj ka details/CLI ka tareeka badalta rehta — **verify karo.**`,
    `**Kaun sa kab:** **Naya design system, apni branding:** Radix/Headless UI ke upar apne components. **Jaldi, achha default look, kam customisation:** shadcn/ui ya styled library (MUI/Chakra). **Ekdum custom design + kam dependency:** khud likho (par **a11y ka bojh** samjho). **Kabhi bhi:** modal/dropdown/combobox **zero se likhne se bacho.**`,
    `**Kaise jodte:** Radix ke upar **wrapper**: [[<Dialog.Root><Dialog.Trigger/><Dialog.Content/></Dialog.Root>]] ko tum apne [[Modal]] component me **lapet** do, tokens ki styling lagao, aur apne API ([[open]], [[onOpenChange]], [[title]]) bahar do. App ko Radix ka **pata nahi** chalna chahiye — kal badalna ho to ek jagah.`,
    `**Accessibility ka fayda:** focus trap, Esc se band, focus wapas trigger par, **ARIA roles**, keyboard (arrow/Home/End), **screen reader** — sab ready. **Phir bhi** tum **label/title** dena, **contrast** sahi rakhna, aur **screen reader se test** karna. Library **tumhari galti** nahi pakadti.`,
    `**Animation/portal:** Content aam taur par **Portal** (body me) render hota. Animation ke liye [[data-state="open"]] par CSS, ya Framer Motion. **Presence** ka dhyan — band hone par animation ka intezaar.`,
    `**Galtiyan:** (1) **Khud Modal/Select zero se** likhna (focus trap, keyboard bhool). (2) Radix ko **seedha poori app me** failaana (badalna mushkil) — wrapper do. (3) **shadcn code ko update na karna** (copy hai). (4) **Label/title** na dena (a11y). (5) Library ke **version/API** purane tutorial se — **verify karo.** (6) **Bahut saari libraries** mila dena (bundle bhaari).`
  ],
  code:{demo:false, src:`// Modal: Radix Dialog ke upar apna wrapper (package naam/API version ke hisaab se verify karo)
import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;                 // a11y: Dialog ko naam zaroori
  children: ReactNode;
};

export function Modal({ open, onOpenChange, title, children }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-content">
          <Dialog.Title className="modal-title">{title}</Dialog.Title>
          {children}
          <Dialog.Close asChild>
            <button className="btn btn--ghost" aria-label="Band karo">X</button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* modal.css — tokens se styling; state ke hisaab se */
/* .modal-content[data-state="open"]  { animation: fade-in 150ms; }
   .modal-content[data-state="closed"] { animation: fade-out 100ms; } */

// App ko Radix ka pata nahi: sirf <Modal open onOpenChange title="..." /> use hota`, note:`Radix primitives behavior aur a11y dete hain, styling tumhari. App ko library se bachane ke liye apna wrapper (Modal) banao. Package naam aur API version ke saath badal sakte hain; shadcn/ui ka CLI aur defaults bhi — verify karo.`},
  mistakes:[
    `**Modal/Select/Dropdown zero se khud likhna** (focus trap, Esc, keyboard, ARIA bhool jaate). Headless library use karo aur apni styling lagao.`,
    `**Radix ko poori app me seedha failana** aur **shadcn code ko update na karna.** Apna wrapper component do taaki library badalna aasaan ho; copy kiya code khud maintain karo.`],
  quiz:[
    {q:`Headless library kya hai aur design system ke liye kyun achhi?`, a:`Behavior, keyboard aur accessibility deti hai par **styling nahi** — mushkil hissa library ka, look tumhara (tokens). Isliye brand ke saath accessible components banana aasaan.`},
    {q:`shadcn/ui Radix/MUI se kaise alag?`, a:`shadcn **npm dependency nahi**, CLI se component ka **code tumhare project me copy** hota (aam taur par Radix + Tailwind). Customisation aasaan, par **updates khud** karne padte.`}],
  recap:`Headless = behavior + a11y, bina styling. Radix primitives, Headless UI, shadcn/ui (copy-paste code). Wrapper component se library chhupao. Naya design system: Radix + tokens. Modal/select zero se na likho. a11y label/test phir bhi tumhara kaam. Versions/CLI verify.`,
  can:[`Radix jaisi library ke upar apna Modal wrapper bana sakte ho.`, `Headless, styled aur shadcn/ui ka farak bata kar chunav kar sakte ho.`]},

{ i:9, slug:'theming-dark-mode-strategy', icon:'moon', title:'Theming and dark mode strategy',
  hook:`Dukaan me **din aur raat** ki light alag — par **saamaan wahi**, sirf roshni ka mood badla. **Theming** bhi yahi: components wahi, **tokens ka mapping** badla (light → dark → brand B). Agar tumne components me seedha rang likha hota to har component badalna padta; tokens ke saath **ek switch** — **[[data-theme]] attribute** — poori app ka mood badal deta hai.`,
  points:[
    `**Theme = tokens ka alag set:** light, dark, ya kisi client ka brand. Components **sirf semantic tokens** ([[--color-bg]], [[--color-text]]) use karte, to **kuch nahi badalna** — bas tokens ki values.`,
    `**Mechanism:** [[:root]] me light values; [[[data-theme="dark"]]] me dark values. [[<html data-theme="dark">]] lagao to sab badal jaata. **Teen mode:** light / dark / **system** (user ka OS setting).`,
    `**System preference:** CSS me [[@media (prefers-color-scheme: dark)]]. JS se [[matchMedia("(prefers-color-scheme: dark)")]]. **Achha UX:** pehle **system** follow karo; user manually badle to **uska choice yaad** rakho (localStorage).`,
    `**Choice yaad rakhna:** theme [[localStorage]] me save. **Storage fail** ho sakta (private mode) — [[try/catch]] me. Page load par pehle saved choice, nahi to system.`,
    `**Flash (FOUC) ki samasya:** server HTML light bhejta, JS baad me dark lagata → **chamak (flash)**. Upaay: **head me chhota blocking script** jo [[data-theme]] pehle hi set kare (React/Next me aam tareeka). **CSP me inline script blocked** ho to **nonce/hash** ya **external chhoti script file** — apni CSP ke hisaab se **verify karo.** Cookie se server-side theme bhi ek tareeka.`,
    `**[[color-scheme]] property:** [[color-scheme: light dark]] browser ko batata ki page dono support karta — **scrollbar, form controls, default colors** apne aap sahi hote. Chhoti line, bada fayda.`,
    `**Dark mode sirf rang ulta nahi:** (1) **Pure black (#000) nahi** — halka gehra grey (aankhon ko aaram, OLED par smear kam). (2) **Contrast dobara check** (dono theme me AA). (3) **Shadows kam kaam karte** — elevation ke liye halka lighter surface. (4) **Images/logos** ka dark version. (5) **Saturated colors** thode halke.`,
    `**Multi-brand theming:** [[data-brand="a"]] alag tokens. **Dark + brand** combos ([[[data-theme="dark"][data-brand="b"]]]) — **tokens ka layer** dhyan se. Kam combos rakho (har combo = test + bug).`,
    `**Storybook me:** toolbar me **theme switcher** (decorator se [[data-theme]] set) taaki **har story dono theme me** dikhe; **a11y check dono me.** Visual tests dono theme ke liye (zaroori components par).`,
    `**Galtiyan:** (1) Components me **seedha rang** (dark kaam nahi karta). (2) **Theme flash** ignore. (3) **Pure black + pure white** (kadi chamak). (4) Dark me **contrast check** na karna. (5) Choice **save na karna** / system na follow karna. (6) **Bahut saare theme combos.** (7) Images/shadows dark me **waise ke waise.**`
  ],
  code:{demo:false, src:`/* tokens.css */
:root {
  color-scheme: light dark;            /* browser controls/scrollbar bhi sahi */
  --color-bg:      #f8fafc;
  --color-surface: #ffffff;
  --color-text:    #0f172a;
  --color-border:  #e2e8f0;
}
[data-theme="dark"] {
  --color-bg:      #0b1220;            /* pure black nahi */
  --color-surface: #131c2e;            /* elevation = halka lighter surface */
  --color-text:    #e8edf5;
  --color-border:  #243049;
}
/* user ne kuch chuna nahi to system follow */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --color-bg: #0b1220; --color-surface: #131c2e;
    --color-text: #e8edf5; --color-border: #243049;
  }
}

// theme.ts — choice yaad rakhna (storage fail ho sakta hai)
export type Theme = "light" | "dark" | "system";
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch { /* private mode */ }
}
export function initTheme() {
  let saved: Theme = "system";
  try { saved = (localStorage.getItem("theme") as Theme) || "system"; } catch {}
  applyTheme(saved);
}
// Flash se bachne ke liye initTheme ka chhota version head me pehle chalao
// (CSP ke hisaab se nonce/external file — verify karo).`, note:`Components sirf semantic tokens use karen; theme ek data-theme attribute se badalti hai. System preference follow karo, user ka choice yaad rakho, aur theme flash se bacho. Dark me contrast dobara check karo; pure black se bacho. CSP ke saath inline script ka tareeka verify karo.`},
  mistakes:[
    `**Components me seedha rang** likhna aur **theme flash (FOUC)** ko ignore karna. Semantic tokens use karo; theme ko HTML render se pehle set karo.`,
    `**Dark me sirf rang ulta karna** (pure black, contrast check nahi, shadows waise ke waise). Gehra grey, AA contrast dobara, lighter surface elevation ke liye.`],
  quiz:[
    {q:`Dark mode implement karne ka saaf tareeka kya hai?`, a:`Semantic tokens + [[[data-theme="dark"]]] me unki alag values; components tokens se hi rang lete. System preference follow, user ka choice save, [[color-scheme]] set.`},
    {q:`Theme flash (FOUC) kya hai aur kaise bachein?`, a:`HTML light me aata aur JS baad me dark lagata to chamak dikhti. Upaay: head me chhota script/cookie se pehle hi [[data-theme]] set karo (CSP ke hisaab se nonce/external file).`}],
  recap:`Theme = tokens ka set. data-theme attribute; light/dark/system. prefers-color-scheme, localStorage (try/catch). FOUC: head me early set, CSP verify. color-scheme property. Dark: no pure black, contrast, elevation. Multi-brand kam combos. Storybook me switcher.`,
  can:[`Tokens aur data-theme se light/dark/system theming bana sakte ho.`, `Theme flash ki wajah aur upaay bata sakte ho.`]},

{ i:10, slug:'publish-component-package-npm', icon:'package', title:'Publishing a component package to npm and versioning it',
  hook:`Dabbewala ka **dabba** har din sahi ghar pahunchta hai kyunki **pata aur label** pakka hai. **npm package** bhi aisa dabba hai: tum components ko **packaged, versioned (v1.2.3)** karke bhejte ho taaki **dusre apps** [[npm install]] karke use karein — aur **naya version aaye to purane ko na tode.** Ye **versioning (semver)** aur **changesets** ka kaam hai.`,
  points:[
    `**Kyun package:** ek hi components **kai apps** me use ho (copy-paste nahi). **Ek jagah fix → sab apps ko update.** npm registry (ya private registry/GitHub Packages) par publish.`,
    `**Build (library mode):** app jaisa bundle nahi, **library** ka output: **ESM (+ CJS agar chahiye)**, **type declarations** ([[.d.ts]]), CSS. Tools: **Vite library mode**, **tsup**, ya **Rollup.** TypeScript ke liye [[tsc --emitDeclarationOnly]] ya plugin se [[.d.ts]]. Ye tools/config badalte hain — **verify karo.**`,
    `**[[package.json]] ke zaroori fields:** [[name]] ([[@org/ui]] scoped), [[version]], [[main]]/[[module]]/[[types]], **[[exports]]** (modern entry map), **[[files]]** (kya publish ho: [[dist]]), [[sideEffects]] (tree-shaking), **[[peerDependencies]]** ([[react]], [[react-dom]]), [[license]]. **[[exports]]** galat to import toot-ta.`,
    `**peerDependencies (bahut zaroori):** **React ko dependency me mat bundle karo** — **peer** rakho, warna app me **do React copies** (hooks toot-te: "Invalid hook call"). Build me bhi React ko **external** karo.`,
    `**Tree-shaking:** [[sideEffects: false]] (agar CSS import nahi to) aur **named exports.** CSS ho to [[sideEffects]] me CSS ko list karo. Taaki app sirf use kiye components ka code bundle kare.`,
    `**Semver (Semantic Versioning):** **MAJOR.MINOR.PATCH.** **PATCH** = bug fix (1.2.3→1.2.4). **MINOR** = naya feature, **purana na toote** (1.3.0). **MAJOR** = **breaking change** (2.0.0). Component library me **prop hatana/naam badalna = MAJOR.** Users [[^1.2.0]] se **minor/patch auto** lete — isliye breaking par major zaroori.`,
    `**Changesets:** har PR me **chhoti changeset file** ([[npx changeset]]) — kaun sa package, **major/minor/patch**, aur **changelog line.** Release par saare changesets se **version bump + CHANGELOG** apne aap. **Monorepo** ke liye bhi achha. Badle hue tareeke **verify karo.**`,
    `**Publish flow:** [[npm login]] → [[npm publish --access public]] (scoped public ke liye) — ya **CI se** ( GitHub Actions + changesets action ) **automatic.** **Pehle [[npm pack --dry-run]]** se dekho kya jaayega. **2FA** lagao; **token secret** me rakho, repo me nahi. **Publish wapas nahi** hota (unpublish ke strict niyam).`,
    `**Deprecation aur compat:** purana prop **ek MINOR me deprecate** (warning), **agle MAJOR me hatao.** **Migration guide** likho. **React version support** (kaun se) README me.`,
    `**Galtiyan:** (1) **React bundle** kar dena (peer nahi). (2) **[[exports]]/[[types]]** galat (import ya TS toot-ta). (3) **Breaking ko minor** me nikaalna. (4) **[[files]]** na dena (sab kuch, **secrets/test** bhi publish). (5) **Token repo me.** (6) **Changelog nahi.** (7) **npm pack se check nahi.** (8) **CSS** bhool jaana.`
  ],
  code:{demo:false, src:`// package.json (udaharan — fields aur tooling version ke hisaab se verify karo)
{
  "name": "@mycompany/ui",
  "version": "1.0.0",
  "type": "module",
  "files": ["dist"],                              // sirf dist publish
  "sideEffects": ["**/*.css"],                    // tree-shaking; CSS side effect
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".":          { "types": "./dist/index.d.ts", "import": "./dist/index.js", "require": "./dist/index.cjs" },
    "./styles.css": "./dist/styles.css"
  },
  "peerDependencies": { "react": ">=18", "react-dom": ">=18" },   // React bundle nahi
  "scripts": {
    "build": "tsup src/index.ts --format esm,cjs --dts --external react,react-dom",
    "changeset": "changeset",
    "release": "npm run build && changeset publish"
  }
}

# Release flow (terminal)
npx changeset            # kaun sa bump (patch/minor/major) + changelog line
npx changeset version    # version bump + CHANGELOG.md
npm pack --dry-run       # kya publish hoga dekho
npm publish --access public   # scoped public package (2FA ke saath)

# App me:  npm i @mycompany/ui   ->   import { Button } from "@mycompany/ui";
# semver:  PATCH bug fix | MINOR naya feature (purana na toote) | MAJOR breaking`, note:`React ko peerDependency rakho, exports/types sahi rakho, aur breaking change par MAJOR bump karo. Changesets version aur changelog sambhalte hain. npm pack --dry-run se publish se pehle jaanch lo. Build tooling aur fields version par depend karte hain — verify karo.`},
  mistakes:[
    `**React ko dependency me bundle karna** (peer nahi) aur **[[exports]]/[[types]]** galat rakhna. React ko peer + external karo; npm pack aur ek test app me import karke jaanch lo.`,
    `**Breaking change ko minor/patch me nikaalna** aur **[[files]]/token** ka dhyan na rakhna. Breaking = MAJOR; sirf dist publish; token secret/CI me.`],
  quiz:[
    {q:`React ko peerDependency kyun rakhte hain?`, a:`Bundle kar diya to app me **do React copies** — hooks toot-te ("Invalid hook call"). Peer rakhne se app ka React hi use hota; build me external karo.`},
    {q:`Semver me MAJOR/MINOR/PATCH kab?`, a:`**PATCH** bug fix; **MINOR** naya feature (purana na toote); **MAJOR** breaking change (prop hatana/naam badalna). Users [[^]] se minor/patch auto lete, isliye breaking par major zaroori.`}],
  recap:`Package = ek jagah fix, kai apps. Library build (ESM/CJS + .d.ts + CSS). package.json: name, exports, types, files, sideEffects, peerDependencies. React peer. Semver. Changesets (bump + changelog). npm pack --dry-run, 2FA, token secret. Deprecate minor me, hatao major me.`,
  can:[`Component library ko npm-ready package.json aur build ke saath set kar sakte ho.`, `Semver aur changesets se versioning aur changelog sambhal sakte ho.`]},

{ i:11, slug:'practice-button-input-modal-toast', icon:'tool', title:'Practice: build Button, Input, Modal and Toast components with tokens and stories',
  hook:`Cricket seekhne ke liye **net practice** — seedha match nahi. Ye **practice** topic hai: **4 asli components** — **Button, Input, Modal, Toast** — **tokens se styled, stories ke saath, har prop documented.** Ye chaaron **har design system ke buniyaadi** hain aur **alag-alag seekh** dete: Button (variants), Input (form + a11y), Modal (focus/overlay), Toast (state + timing).`,
  points:[
    `**Setup:** Vite + React + TypeScript, **[[tokens.css]]** (topic 1), **Storybook** (topic 3). Folder: [[src/components/Button/Button.tsx, Button.css, Button.stories.tsx, index.ts]]. **Pehle Button poora**, phir baaki — har ek ke saath **stories** likho.`,
    `**1) Button:** props: [[variant]] (primary/secondary/ghost/danger), [[size]], [[loading]], [[leftIcon]], native props pass-through. **States:** hover, **focus-visible (dikhna zaroori)**, disabled, loading ([[aria-busy]], click band). **Stories:** har variant, disabled, loading, lamba text, icon-only ([[aria-label]] zaroori).`,
    `**2) Input:** props: [[label]] (zaroori), [[error]], [[hint]], [[id]] ([[useId]] se), native props. **A11y:** [[<label htmlFor>]], error [[aria-describedby]] + [[aria-invalid]], error ka **text** (sirf rang nahi). **Stories:** default, with hint, error, disabled, filled. Controlled/uncontrolled dono.`,
    `**3) Modal:** [[open]], [[onOpenChange]], [[title]], [[children]]. **Behavior:** **focus andar fase**, **Esc se band**, **overlay click band**, **focus wapas trigger par**, **background scroll lock**, [[role="dialog"]] + [[aria-modal]]. **Radix Dialog use karo** (topic 8) — zero se mat likho. Story: open, long content (scroll).`,
    `**4) Toast:** [[ToastProvider]] + [[useToast()]] hook ([[toast.success("Saved")]]). **Behavior:** auto-dismiss (4-5 s), **hover par ruko**, manual close, **stack**, [[role="status"]]/[[aria-live="polite"]] (error ke liye [[assertive]] — dhyan se). **Reduced motion** ka sammaan. Story: success/error/info, multiple.`,
    `**Har component ke saath:** **(a) tokens** — koi hardcoded rang/px nahi. **(b) Stories** — har state. **(c) Docs** — JSDoc + autodocs. **(d) a11y addon** clean. **(e) Interaction test** (Modal Esc, Toast dismiss).`,
    `**Folder/public API:** [[src/index.ts]] se sab export. **App sirf wahi se import.** Types bhi export ([[ButtonProps]]).`,
    `**Jaanch-suchi:** (1) Tokens, hardcoded nahi? (2) Native props pass-through? (3) Focus-visible dikhta? (4) Keyboard se chalta (Tab/Enter/Esc)? (5) Label/aria sahi? (6) Har state ki story? (7) Dark theme me theek? (8) a11y addon me violation nahi? (9) Props documented? (10) Edge case (lamba text, error)?`,
    `**Bonus:** Storybook me **theme switcher**, Input me **password show/hide**, Toast me **action button** ("Undo"), Button me **polymorphic [[as]]** (link ki tarah) — par **pehle basics.**`,
    `**Galtiyan:** (1) Modal zero se (focus trap miss). (2) Input me **label nahi** (placeholder ko label). (3) Toast **sirf screen reader ke bina** (live region nahi). (4) **Hardcoded** rang. (5) **Focus ring hata** dena. (6) **Sirf happy-path** stories. (7) Docs **na likhna.**`
  ],
  code:{demo:false, src:`// Input.tsx — label, hint, error ke saath a11y sahi
import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  /** Zaroori: dikhne wala label */
  label: string;
  /** Madad ka text */
  hint?: string;
  /** Galti ka message (rang ke saath text bhi) */
  error?: string;
};

export function Input({ label, hint, error, id, className = "", ...rest }: InputProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const hintId = inputId + "-hint";
  const errId = inputId + "-err";
  const describedBy = [hint ? hintId : "", error ? errId : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div className={"field " + className}>
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {hint && <p id={hintId} className="field__hint">{hint}</p>}
      {error && <p id={errId} className="field__error" role="alert">{error}</p>}
    </div>
  );
}

// Input.stories.tsx — har state ki story
// export const Default = { args: { label: "Email", type: "email" } };
// export const WithHint = { args: { label: "Email", hint: "Hum spam nahi bhejte" } };
// export const WithError = { args: { label: "Email", error: "Sahi email likho" } };
// export const Disabled = { args: { label: "Email", disabled: true } };

// Toast ka hook ka dhaancha (aap likho):
//   const { toast } = useToast();   toast.success("Saved");   // auto-dismiss, hover par ruke, aria-live`, note:`Input ka label, hint aur error aria-describedby se jude hain aur error text me bhi dikhta hai. Har component ke saath tokens, stories, docs aur a11y check. Modal ke liye Radix jaisi library use karo; Toast me live region zaroor.`},
  mistakes:[
    `**Placeholder ko label banana** aur **focus ring hata dena.** Label hamesha dikhe; focus-visible style rakho; error me text bhi.`,
    `**Sirf happy-path stories** likhna aur **Modal zero se banana.** Edge states (error, lamba text, disabled, loading) ki stories; Modal ke liye accessible primitive library.`],
  quiz:[
    {q:`Input component me a11y ke liye kya zaroori?`, a:`**Label** ([[htmlFor]]), error ka **text** ([[aria-describedby]] + [[aria-invalid]]), hint, native props pass-through, aur focus style.`},
    {q:`Modal aur Toast me kaun si behavior sahi karni padti?`, a:`**Modal:** focus trap + wapas trigger par, Esc/overlay band, scroll lock, [[role="dialog"]]. **Toast:** auto-dismiss (hover par ruke), manual close, live region ([[role="status"]]), reduced motion.`}],
  recap:`Practice: Button, Input, Modal, Toast — tokens, stories, docs. Button variants/states/loading. Input label/hint/error a11y. Modal focus/Esc/scroll lock (Radix). Toast provider + hook, live region, auto-dismiss. Har state ki story, a11y addon, dark theme. Public API index.ts.`,
  can:[`Tokens aur stories ke saath Button, Input, Modal, Toast bana sakte ho.`, `Har component ki a11y jaanch-suchi chala sakte ho.`]},
];
