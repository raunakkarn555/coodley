// Stage 1.4 · Chapter c1-4-3 (Build Tools, Bundlers & Dev Tooling) · topics 4-6
module.exports = [
{ i:4, slug:'babel', icon:'swap', title:'Babel — transpiling, presets (@babel/preset-env, @babel/preset-react), polyfills',
  hook:`Tumhare gaon me ek dadaji hain jo **sirf purani Hindi** samajhte hain, aur tum **aaj ki chatpati Hinglish** bolte ho. Beech me ek **anuwadak (translator)** chahiye jo tumhari baat dadaji ki bhasha me badal de. Browsers ke saath bhi yahi hai: **naye browsers** naya JavaScript samajhte hain (arrow functions, [[?.]]), par **purane browsers** (purane phone, office ke purane computer) nahi samajhte. **Babel** wo translator hai — tumhare **naye JS ko purane JS me badal deta hai**, taaki har kisi ke browser me app chale. Aur JSX (React ka HTML-jaisa likhna) to koi browser samajhta hi nahi — usse bhi Babel (ya uska bhai) normal JS banata hai. Is page ke ant tak tum jaanoge: **transpile kya hai, preset kya hai, aur polyfill kyun alag cheez hai.**`,
  points:[
    `**Babel kya hai:** ek **JavaScript compiler** (JS → JS). Teen kaam: (1) code ko **padhna aur AST** (code ka tree jaisa nakshaa) banana, (2) plugins se us tree me **badlav**, (3) wapas code **likh dena**. **Transpile** = ek tarah ka source code ko usi bhasha ke **doosre rup** me badalna (jaise [[const sum = (a, b) => a + b]] → [[var sum = function sum(a, b) { return a + b; }]]). Ye **sirf syntax** (likhne ka tareeka) badalta hai. Dhyan: Babel **type-check nahi karta**, aur **code ko tez nahi banata**.`,
    `**Install aur chalana:** [[npm i -D @babel/core @babel/cli @babel/preset-env]]. [[@babel/core]] = dimaag, [[@babel/cli]] = terminal command ([[npx babel src --out-dir lib]]). Zyadatar log Babel ko **seedha nahi chalate** — bundler ke andar loader/plugin ki tarah lagate hain (Webpack ka [[babel-loader]], Vite ka React plugin, Jest/Vitest wagairah).`,
    `**Plugin vs Preset:** **Plugin** = ek **chhota badlav** (jaise \"arrow function ko function me badlo\"). **Preset** = **plugins ka taiyar bundle** (ek-ek plugin likhne ki jagah ek naam). Tum ek-ek plugin kam hi likhte ho, **presets** likhte ho.`,
    `**[[@babel/preset-env]] (sabse zaroori):** \"jo browsers tumhe chahiye, unke hisaab se **sirf utna hi** badlo jitna zaroori ho.\" Browsers ki list tum dete ho — [[targets]] me ya [[browserslist]] me (jaise [[\"> 0.5%, last 2 versions, not dead\"]]). Naye browsers target karo to Babel **kam badlega** (chhota, tez code); purane target karo to zyada. **Isliye target soch-samajhkar rakho.** Bundler ke saath [[modules: false]] rakho taaki ES Modules **bane rahein** (tree shaking chale).`,
    `**[[@babel/preset-react]]:** **JSX** ko [[React.createElement(...)]] (ya naye tareeke me [[_jsx(...)]]) me badalta hai. [[runtime: \"automatic\"]] set karo to har file me [[import React from \"react\"]] **likhna nahi padta**. Aur: [[@babel/preset-typescript]] ([[.ts/.tsx]] se types hatata hai — **check nahi karta**; check ke liye [[tsc]]). Vite me React ka kaam [[@vitejs/plugin-react]] sambhalta hai, aksar Babel ke bina bhi (verify karo apne version me).`,
    `**Transpile vs Polyfill (bahut important farak):** **Transpile** = **syntax** badalna (arrow, class, [[?.]], [[??]]) — naye **likhne ke tareeke** ko purane me. **Polyfill** = ek **missing feature ko khud likhkar jod dena** — naye **functions/objects** jo purane browser me hain hi nahi ([[Promise]], [[Array.prototype.includes]], [[Object.fromEntries]], [[fetch]]). Syntax ko polyfill nahi kar sakte, aur missing function ko transpile nahi kar sakte. Dono alag kaam, dono kabhi-kabhi zaroori.`,
    `**Polyfills kaise:** **[[core-js]]** library me sab polyfills hain. [[preset-env]] me [[useBuiltIns: \"usage\"]] + [[corejs: \"3.x\"]] — Babel **tumhare code me jo use hua**, sirf uske polyfill jodta hai (bundle chhota). [[useBuiltIns: \"entry\"]] — tum ek jagah [[import \"core-js\"]] karte ho, Babel use tod-tod kar target ke hisaab se rakhta. **Purana [[@babel/polyfill]] ab deprecated** hai — mat lo. Nayi site me aksar polyfill ki zaroorat bahut kam hoti hai (naye browsers me sab hai) — **pehle dekho kaun se browsers chahiye**.`,
    `**Config files:** [[babel.config.js]] (poore project ki, **root par**, zyadatar yahi) ya [[.babelrc]] (folder-wise). Chhota udaharan: @@module.exports = { presets: [[\"@babel/preset-env\", { targets: \"> 0.5%, not dead\" }], [\"@babel/preset-react\", { runtime: \"automatic\" }]] }@@. **Alternatives:** **SWC** (Rust me, bahut tez), **esbuild**, naye Vite me alag compilers — kaam wahi (JSX/TS ko badalna), par Babel ke paas **sabse bada plugin ecosystem** hai. **Kab nahi chahiye:** agar sirf naye browsers ko support karna hai aur JSX/TS ka kaam bundler kar leta hai, to alag Babel **zaroori nahi** — build ko halka rakho.`],
  code:{demo:false, src:`// babel.config.js
module.exports = {
  presets: [
    ['@babel/preset-env', {
      targets: '> 0.5%, last 2 versions, not dead', // kin browsers ke liye
      modules: false,                  // ES modules rakho (tree shaking ke liye)
      useBuiltIns: 'usage',            // jo use hua, sirf uska polyfill
      corejs: '3.40'                   // core-js ka version (apna dalo)
    }],
    ['@babel/preset-react', { runtime: 'automatic' }]  // JSX -> JS
  ]
};

// ---------- pehle (tumhara likha, naya JS) ----------
// const greet = (name = 'dost') => \`Namaste \${name}\`;
// const city = user?.address?.city ?? 'Delhi';
// const ok = [1, 2, 3].includes(2);

// ---------- baad me (purane target ke liye Babel ka output, roughly) ----------
// var greet = function greet() {
//   var name = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'dost';
//   return "Namaste ".concat(name);
// };
// var _user$address;
// var city = (_user$address = user === null || user === void 0 ? void 0 : user.address) ... ;
// require('core-js/modules/es.array.includes.js');   // polyfill (missing function)
// var ok = [1, 2, 3].includes(2);                    // includes ko transpile nahi, polyfill kiya

// terminal
// npm i -D @babel/core @babel/cli @babel/preset-env @babel/preset-react
// npx babel src --out-dir lib`, note:`Arrow, template string, [[?.]] jaisa **syntax** transpile hota hai; [[includes]] jaisa **missing function** polyfill hota hai. Dono alag kaam.`},
  mistakes:[
    `Samajhna ki Babel naye **functions** (jaise [[Promise]], [[includes]]) apne aap purane browser me chala dega. Babel sirf **syntax** badalta hai; missing functions ke liye **polyfill** ([[core-js]] + [[useBuiltIns]]) chahiye — warna purane browser me \"x is not a function\" aata hai.`,
    `Target ( [[browserslist]] ) na dena ya bahut purana de dena. Bina target ke Babel sab kuch purane JS me badal deta hai — **bundle bhaari aur dheema**. Sahi target do, [[modules: false]] rakho, aur bina zaroorat ke polyfill mat jodo.`],
  quiz:[
    {q:`Transpile aur polyfill me kya farak hai? Ek-ek udaharan do.`, a:`**Transpile** = naye **syntax** ko purane syntax me badalna (arrow function → function). **Polyfill** = missing **feature/function** khud likhkar jod dena ([[Array.prototype.includes]], [[Promise]]). Syntax polyfill nahi hota, function transpile nahi hota.`},
    {q:`[[@babel/preset-env]] aur [[@babel/preset-react]] kya karte hain? [[browserslist]] kyun zaroori hai?`, a:`[[preset-env]]: target browsers ke hisaab se **sirf zaroori** modern syntax badalta (aur polyfill jod sakta). [[preset-react]]: JSX → JS. [[browserslist]] batati hai kin browsers ko support karna hai — isi se Babel tay karta hai kitna badalna hai (bina target ke bundle bhaari).`}],
  recap:`Babel naye JS ko purane/targeted JS me badalta hai (AST ke raste). Presets plugins ke bundle: preset-env (browserslist ke hisaab se), preset-react (JSX). Transpile = syntax, polyfill (core-js) = missing functions. Target sahi rakho, modules:false, zaroorat ho tabhi.`,
  can:[`Transpile aur polyfill ka farak udaharan ke saath samjha sakte ho`, `[[babel.config.js]] me [[preset-env]] aur [[preset-react]] laga sakte ho`, `[[browserslist]] se target tay karke bundle chhota rakh sakte ho`] },

{ i:5, slug:'eslint', icon:'shield', title:'ESLint — rules, extends, plugins (react, jsx-a11y), --fix',
  hook:`Board exam ki copy likhne ke baad tum use **dobara padhte** ho — \"yahan spelling galat, yahan sawaal chhoot gaya, yahan shabd kat gaya.\" Agar koi **tez-nazar wala teacher** copy jama karne se **pehle hi** laal pen se ye sab nishaan laga de to? **ESLint** wahi teacher hai, par **tumhare code ke liye**. Ye code ko **chalaye bina padhta hai** aur batata hai: \"yahan variable banaya par kabhi use nahi kiya\", \"yahan [[==]] ki jagah [[===]] likho\", \"is image me alt text nahi hai\". Bahut se bug **code chalne se pehle hi pakad** liye jaate hain. Isse tum aur tumhari team ka code **saaf, ek jaisa aur surakshit** rehta hai.`,
  points:[
    `**Linting kya hai:** code ko **bina chalaye** padhkar galtiyan aur \"buri aadatein\" dhundhna (**static analysis**). ESLint JavaScript/JSX ka sabse jaana-maana linter hai. Wo do tarah ki cheezein pakadta hai: (1) **asli bug ke sanket** (undefined variable, unreachable code, hooks ke niyam todna), (2) **code-quality/style ki baatein** (unused variables, [[var]] ki jagah [[const]]). **Formatting** (spaces, quotes) ka kaam alag tool **Prettier** karta hai (agla topic).`,
    `**Install aur chalana:** [[npm i -D eslint @eslint/js]], phir [[npx eslint .]] (poora project) ya [[npx eslint src/App.jsx]]. [[package.json]] me script: [[\"lint\": \"eslint .\"]]. **Flat config:** naye ESLint (v9) me config file **[[eslint.config.js]]** hai — ek **array** jisme har item ek \"config object\" hai. Purani [[.eslintrc]] style ab purani maani jaati hai (**apne version ka doc verify karo**). Is repo me hi [[eslint.config.js]] hai — kholkar dekho.`,
    `**Rules aur severity:** har rule ka ek naam hota hai ([[no-unused-vars]], [[eqeqeq]], [[prefer-const]], [[no-console]]) aur ek **severity**: [[\"off\"]] (0, band), [[\"warn\"]] (1, peela nishaan, build nahi rukta), [[\"error\"]] (2, laal, [[npm run lint]] fail). Option ke saath: [[\"no-unused-vars\": [\"warn\", { argsIgnorePattern: \"^_\" }]]] (jo naam [[_]] se shuru ho unhe chhod do). Rules me **kuch bug rokte hain, kuch sirf pasand-napasand** — team milkar tay kare.`,
    `**\"extends\" / taiyar configs:** saare rules khud likhna thaka dene wala kaam hai, isliye **taiyar bundle**: [[js.configs.recommended]] (ESLint ke \"zaroor maano\" wale rules). Flat config me tum use **array me jodte** ho: [[export default [ js.configs.recommended, { rules: { ... } } ]]]. (Purani [[.eslintrc]] me [[\"extends\": [...]]] likhte the; naye ESLint me kuch helpers bhi hain — verify.) **Baad wala override pehle wale ko badal deta hai** — isliye order ka dhyan.`,
    `**Plugins:** extra rules ka dabba. **[[eslint-plugin-react]]** (JSX/React ke niyam: [[react/jsx-key]] — list me [[key]] bhoolna), **[[eslint-plugin-react-hooks]]** (**hooks ke niyam** — [[useEffect]] ki dependency array sahi? hooks condition ke andar to nahi? — ye bahut bachata hai), **[[eslint-plugin-jsx-a11y]]** (**accessibility**: [[<img>]] me [[alt]], [[onClick]] wale [[<div>]] ko keyboard/role, galat [[aria-*]], khaali [[<a>]]). Plugin install karo, config me [[plugins: { \"jsx-a11y\": jsxA11y }]] likho aur uske [[recommended]] rules jodo.`,
    `**[[jsx-a11y]] ka mahatva:** accessibility chapter me jo seekha (alt text, keyboard, ARIA), uski **kai galtiyan ESLint likhte waqt hi pakad leta hai** — par **sab nahi**. Aise tools kuch hi accessibility problems pakad paate hain; baaki ke liye **keyboard se khud chalana, screen reader aur Lighthouse/axe** zaroori hain. Lint = pehli chhalni, aakhri nahi.`,
    `**[[--fix]] aur editor:** [[npx eslint . --fix]] jo galtiyan **seedhi aur surakshit** hain unhe khud theek kar deta hai (jaise [[var]] → [[const]], extra semicolon). Sab rule fixable nahi hote. **VS Code** me ESLint extension lagao — galti **likhte hi** laal lakeer. **Disable karna (kam se kam):** [[// eslint-disable-next-line no-console]] (ek line), saath me **kaaran** likho. Poori file/rule band karna aadat mat banao.`,
    `**Team workflow:** (1) **CI** me [[npm run lint]] — fail hua to PR merge nahi. (2) **Pre-commit:** [[husky]] + [[lint-staged]] — commit se pehle sirf badli hui files par lint (Git topics ke baad). (3) **[[globals]]** — config me batao ki code browser me chalta hai ya Node me ([[globals.browser]], [[globals.node]]), warna [[document]] ya [[process]] \"undefined\" bataya jayega. (4) **[[ignores]]** — [[dist]] aur [[node_modules]] jaisi cheezein chhod do. (5) **Purane project par naya lint:** pehle [[warn]] se shuru, phir dheere-dheere [[error]].`],
  code:{demo:false, src:`// eslint.config.js  (flat config — ek array)
import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'node_modules/**'] },     // inhe lint mat karo
  js.configs.recommended,                          // taiyar bunyadi rules
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser }              // document, window, fetch...
    },
    plugins: { react, 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,    // alt, aria, keyboard...
      'react/react-in-jsx-scope': 'off',           // naye React me zaroori nahi
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      eqeqeq: 'error',                             // == nahi, === likho
      'no-console': 'warn'
    }
  }
];

// terminal
// npx eslint .            -> galtiyan dikhao
// npx eslint . --fix      -> jo seedhi theek ho sakti hain, theek karo

// ESLint kya pakdega:
// <img src="a.png" />      -> jsx-a11y/alt-text: alt do
// items.map(i => <li>{i}</li>)  -> react/jsx-key: key do
// if (x) { useEffect(...) }     -> react-hooks/rules-of-hooks`, note:`Naye ESLint me config ek array hai: ignores, taiyar [[recommended]], phir apne rules. Baad wala pehle ko override karta hai.`},
  mistakes:[
    `Har warning ko [[// eslint-disable]] se chup kara dena, ya poori file par [[/* eslint-disable */]] laga dena. Rule kisi wajah se hai — pehle samjho, kam se kam disable karo aur **kaaran** likho. Warna lint ka matlab hi khatam.`,
    `ESLint aur Prettier ka kaam mila dena (spaces/quotes ke rule ESLint me likhna) ya \"ESLint pass = accessible\" maan lena. ESLint **bug/quality** pakadta hai, formatting Prettier ka; aur [[jsx-a11y]] accessibility ka **sirf ek hissa** pakadta hai — keyboard/screen reader se khud jaancho.`],
  quiz:[
    {q:`ESLint code ko chalaye bina kya karta hai? Severity ke teen level kya hain?`, a:`Code **padhkar** (static analysis) bug-sanket aur buri aadatein dhundhta hai. Severity: [[off]] (0), [[warn]] (1, build nahi rukta), [[error]] (2, lint fail).`},
    {q:`[[eslint-plugin-react-hooks]] aur [[jsx-a11y]] kya pakadte hain? [[--fix]] kya karta hai?`, a:`[[react-hooks]]: hooks ke niyam (condition me hook, dependency array). [[jsx-a11y]]: accessibility galtiyan ([[alt]] gayab, galat aria, keyboard). [[--fix]]: jo galtiyan surakshit tareeke se seedhi theek ho sakti hain unhe khud sudhaar deta hai.`}],
  recap:`ESLint code ko bina chalaye padhkar bug aur buri aadatein pakadta hai. Flat config (eslint.config.js) ek array: ignores, js.configs.recommended, plugins (react, react-hooks, jsx-a11y), rules (off/warn/error). --fix surakshit galtiyan sudharta hai; CI aur editor me lagao. a11y ka sirf ek hissa pakadta hai.`,
  can:[`[[eslint.config.js]] padh aur likh sakte ho (plugins, rules, ignores, globals)`, `[[jsx-a11y]], [[react-hooks]] se galtiyan likhte waqt pakad sakte ho`, `[[--fix]], editor aur CI me lint ka sahi istemal kar sakte ho`] },

{ i:6, slug:'prettier', icon:'sliders', title:'Prettier — formatting, config, .prettierignore, integration with ESLint',
  hook:`Ek group project me paanch dost ne milkar ek chart banaya. Ek ne **bade akshar** me likha, ek ne **chhote**, ek ne **laal pen**, ek ne **tedhi lines**. Dekhne me **bhadda**! Phir class monitor ne kaha: \"Sab **ek hi tarah** likhenge — ek hi pen, ek hi size, ek hi margin.\" Ab chart saaf dikha, aur kisi ko ye bahas nahi karni padi ki \"kaun sa style achha hai\". **Prettier** wahi monitor hai code ke liye. Tum kaise bhi likho — kam-zyada space, kahin [[']] kahin [[\"]] — **save karte hi poora code ek jaisa saaf** ho jata hai. **Ab code style par jhagde band.**`,
  points:[
    `**Prettier kya hai:** ek **opinionated code formatter** — \"opinionated\" matlab uske paas **pakke apne niyam** hain aur options **bahut kam** (dhyan se, taaki bahas kam ho). Wo code ko **parse** karke apne niyam se **dobara likh** deta hai (line lambai dekhkar kahan todna, spaces, quotes). Ye JS, JSX, TypeScript, **CSS, SCSS, HTML, JSON, Markdown, YAML** sab ko format karta hai. **Ye code ka matlab nahi badalta** — sirf dikhna badalta hai.`,
    `**Install aur chalana:** [[npm i -D prettier]]. [[npx prettier --write .]] (poora project **badal do**), [[npx prettier --check .]] (**sirf jaancho** ki sab formatted hai ya nahi — **CI** ke liye), [[npx prettier --write src/App.jsx]] (ek file). Script: [[\"format\": \"prettier --write .\"]] (is repo me hai).`,
    `**Config file:** root par [[.prettierrc]] ya [[.prettierrc.json]] (ya [[prettier.config.js]], ya [[package.json]] ke andar [[\"prettier\"]]). Mukhya options: [[printWidth]] (ek line ki lambai, default **80**), [[tabWidth]] (**2**), [[useTabs]] (false), [[semi]] (semicolon, true), [[singleQuote]] (false → [[\"]]), [[trailingComma]] (**Prettier 3 me default [[\"all\"]]**), [[bracketSpacing]] (true), [[arrowParens]] ([[\"always\"]]), [[endOfLine]] ([[\"lf\"]]). **Team ek baar tay kare, phir bahas band.** Config chhoti rakho — jitna kam badlo utna accha.`,
    `**[[.prettierignore]]:** jo files format nahi karni unka naam, bilkul [[.gitignore]] ki tarah: [[dist]], [[node_modules]], [[package-lock.json]], [[coverage]], bani hui ya doosron ki files. Prettier [[.gitignore]] ko bhi padh leta hai (naye versions me). Kisi **ek hisse** ko bachana ho: [[// prettier-ignore]] us line ke upar (jaise haath se sajaya hua table/matrix).`,
    `**Editor me save par format:** VS Code me **Prettier extension** + settings me [[\"editor.formatOnSave\": true]] aur default formatter Prettier. Phir tumhe kabhi format karna **yaad hi nahi rakhna padta**. Project me [[.vscode/settings.json]] me ye daal do to poori team ka same ho.`,
    `**ESLint ke saath kaise:** ESLint aur Prettier ke **kaam alag** hain — **ESLint = code ki quality/bug**, **Prettier = dikhna (formatting)**. Dikkat tab aati hai jab ESLint ke **style wale rules** ([[quotes]], [[indent]], [[semi]]) Prettier se **ladte** hain. Hal: **[[eslint-config-prettier]]** — ye ESLint ke aise style rules **band kar deta hai** (flat config me array ke **aakhir me** daalo taaki wo baaki sab ko override kare). **Dono ko alag chalao:** [[prettier --check]] aur [[eslint .]]. Prettier ko ESLint ke **andar rule** bana kar chalane wala [[eslint-plugin-prettier]] bhi hai, par Prettier ke docs aam taur par alag chalane ko behtar batate hain (verify).`,
    `**Team workflow:** (1) **[[husky]] + [[lint-staged]]** — [[git commit]] par sirf badli hui files par [[prettier --write]] aur [[eslint --fix]] chalaye. (2) **CI** me [[prettier --check .]]. (3) **Ek hi bada \"format\" commit** — purane project me pehli baar Prettier lagao to **alag commit** me, taaki baad me \"kisne kya badla\" ([[git blame]]) saaf rahe; [[.git-blame-ignore-revs]] se us commit ko blame se hata sakte ho.`,
    `**Kab Prettier ko rokna:** haath se sajaya hua alignment, generated files, lock files, bahut bade data files. Aur dhyan: **Markdown me [[proseWrap]]** se text ki lines tootti hain (default [[\"preserve\"]], thik hai). Dusre formatter (jaise Biome) bhi hain jo tez hain — par Prettier abhi bhi sabse aam hai.`],
  code:{demo:false, src:`// .prettierrc.json  (chhota aur kam-se-kam)
{
  "printWidth": 100,
  "singleQuote": true,
  "trailingComma": "all",
  "semi": true
}

// .prettierignore
// dist
// node_modules
// package-lock.json

// ---------- pehle (bikhra hua) ----------
// const user = {name:"Asha",age:21,
//     skills:['html','css',"js"]}
// function add(a,b){return a+b}

// ---------- npx prettier --write . ke baad ----------
// const user = { name: 'Asha', age: 21, skills: ['html', 'css', 'js'] };
// function add(a, b) {
//   return a + b;
// }

// ESLint ke saath (flat config me, array ke AAKHIR me)
// import prettier from 'eslint-config-prettier';
// export default [ js.configs.recommended, /* ...apne rules... */, prettier ];

// terminal
// npx prettier --check .     -> CI me: format galat ho to fail
// npx prettier --write .     -> sab theek karo`, note:`ESLint = galti pakdo, Prettier = ek jaisa dikhao. [[eslint-config-prettier]] dono ka jhagda mita deta hai.`},
  mistakes:[
    `ESLint me [[quotes]]/[[indent]]/[[semi]] jaise style rules rakhna aur saath me Prettier chalana — dono **ek-doosre ko ulta** karte hain (format ka loop). [[eslint-config-prettier]] jodo (config ke **aakhir me**) ya ESLint se style rules hata do.`,
    `Pehle se bade project par bina batay Prettier lagakar **normal feature commit ke saath** poore code ka format badal dena — review aur [[git blame]] bekaar ho jate hain. Format ek **alag commit** me karo (aur team ko batao).`],
  quiz:[
    {q:`Prettier aur ESLint me kya farak hai? Dono ek saath kaise chalate hain?`, a:`**Prettier** code ka **dikhna (format)** ek jaisa karta hai; **ESLint** bug aur code-quality pakadta hai. Saath me: [[eslint-config-prettier]] se ESLint ke style rules band karo aur dono ko alag chalao ([[prettier --check]], [[eslint .]]).`},
    {q:`[[prettier --write]] aur [[prettier --check]] me kab kaunsa? [[.prettierignore]] kyun?`, a:`[[--write]]: files badal do (apne computer par / pre-commit). [[--check]]: sirf jaancho, galat ho to fail (CI). [[.prettierignore]]: jin files ko format nahi karna ([[dist]], [[node_modules]], lock files).`}],
  recap:`Prettier opinionated formatter: save/commit par poora code ek jaisa. .prettierrc me thode options (printWidth, singleQuote, trailingComma...), .prettierignore se files bachao, --write badalta aur --check jaanchta. ESLint se jhagda mitane ko eslint-config-prettier (aakhir me); husky + lint-staged se commit par.`,
  can:[`[[.prettierrc]] aur [[.prettierignore]] bana sakte ho`, `Editor me format-on-save aur CI me [[--check]] laga sakte ho`, `ESLint + Prettier ko bina takraye saath chala sakte ho`] },
];
