// Stage 1.4 · Chapter c1-4-3 (Build Tools, Bundlers & Dev Tooling) · topics 0-3
module.exports = [
{ i:0, slug:'npm-package-json', icon:'package', title:'npm & package.json — dependencies, devDependencies, scripts, engines, exports',
  hook:`Socho tumhe ghar me **dawat** karni hai. Tum aata, tel, masale, sabzi — sab khud nahi ugaoge. Tum **mohalle ki kirana dukaan** se mangaoge, aur dukaan wale ko ek **parchi (list)** doge: \"2 kg aata, 1 litre tel, 500 g namak.\" Programming me bhi yahi hota hai. Tumhara project ek **dawat** hai, aur usme lagne wali taiyar cheezein (date-picker, React, lint tool) dusre logon ne pehle hi bana rakhi hain. **npm** wo kirana dukaan (aur delivery wala) hai, **[[package.json]]** wo parchi hai jisme likha hai \"is project ko kya-kya chahiye\", aur **[[node_modules]]** tumhare ghar ka **store room** hai jisme saman aakar rakha jata hai. Is page ke baad tum kisi bhi project ki [[package.json]] kholkar bata paoge ki wo kya hai, kaise chalta hai aur kya-kya mangata hai.`,
  points:[
    `**npm kya hai:** **n**ode **p**ackage **m**anager. **Node.js** ek program hai jo JavaScript ko browser ke bahar (apne computer par) chalata hai. npm Node ke saath aata hai aur 3 kaam karta hai: (1) **registry** (npmjs.com — packages ka bada online godown) se **package download** karna, (2) project ki **list ([[package.json]])** sambhalna, (3) **scripts chalana** ([[npm run build]]). **Package** = kisi ne likhkar baant diya hua code ka dabba (jaise [[react]], [[lodash]], [[vite]]). Alternative tools: **pnpm**, **yarn**, **bun** — kaam lagbhag wahi, tareeka thoda alag.`,
    `**Shuru kaise:** project folder me [[npm init -y]] chalao — [[-y]] ka matlab \"saare sawalon me haan\". Ek [[package.json]] ban jati hai. **Package lagana:** [[npm install lodash]] (ya chhota [[npm i lodash]]) — ye 3 kaam ek saath karta hai: package [[node_modules]] me daalta hai, [[package.json]] ke [[dependencies]] me naam likhta hai, aur [[package-lock.json]] banata/badalta hai. **Hatana:** [[npm uninstall lodash]]. **Sirf dev ke liye:** [[npm install -D eslint]] (ya [[--save-dev]]).`,
    `**[[dependencies]] vs [[devDependencies]]:** [[dependencies]] = wo packages jo **app chalte waqt (users ke paas)** chahiye — [[react]], [[firebase]]. [[devDependencies]] = wo jo **sirf banate waqt** chahiye — [[eslint]], [[prettier]], [[vite]], [[vitest]] (tools). Thumb rule: \"user ke browser me jo code chalega usme import hota hai?\" To dependencies; sirf tumhare laptop/CI par kaam aata hai? To devDependencies. Vite-type projects me ye farak thoda dhundhla hai (kyunki sab bundle ho jata hai), par library publish karte waqt ye farak **bahut zaroori** hai. Teesra aur chautha type: [[peerDependencies]] (\"mere saath ye package tumhare paas bhi hona chahiye\" — jaise React plugin ko React) aur [[optionalDependencies]] (na lage to bhi chalega).`,
    `**[[scripts]] — shortcuts ka khazana:** @@\"scripts\": { \"dev\": \"vite\", \"build\": \"vite build\" }@@ — ab [[npm run dev]] ya [[npm run build]]. Khaas naam [[start]] aur [[test]] ke liye [[run]] likhna zaroori nahi ([[npm start]], [[npm test]]). Scripts ke andar **local tools ka naam seedha** likh sakte ho ([[vite]], [[eslint .]]) — npm khud [[node_modules/.bin]] me dhundh leta hai, global install nahi chahiye. **pre/post hooks:** [[prebuild]] [[build]] se pehle apne aap chalta hai, [[postbuild]] baad me (pnpm me ye default band hota hai — verify karo). Ek script me dusri script bula sakte ho: [[\"check\": \"npm run lint && npm run build\"]] ([[&&]] = pehla fail hua to ruk jao).`,
    `**Zaroori fields (identity):** [[name]] (chhote akshar, space nahi), [[version]] (semver — agla topic), [[description]], [[license]], [[repository]], [[keywords]]. **[[private: true]]** — \"ye project registry par publish na ho\" (galti se publish hone se bachata hai; apps me hamesha lagao). **[[type]]**: [[\"module\"]] matlab [[.js]] files **ES Modules** ([[import/export]]) hain; [[\"commonjs\"]] (default) matlab purana [[require()]] style. Ye topic [[es-modules]] se seedha judta hai.`,
    `**[[engines]]:** @@\"engines\": { \"node\": \">=20\" }@@ — project kis Node version par chalta hai. Ye **salaah (advisory)** hai: npm sirf warning deta hai, jab tak [[engine-strict]] on na ho. Team me sabko ek hi Node version dilane ke liye [[.nvmrc]] ya [[engines]] saath rakho. **[[files]]**: publish karte waqt kaunsi files jaayein. **[[bin]]**: package command-line tool de to uska naam. **[[browserslist]]**: kin browsers ko support karna hai (Babel/autoprefixer padhte hain).`,
    `**[[main]], [[module]], [[exports]] (library banane walon ke liye):** jab koi tumhara package [[import]] karta hai to **kaunsi file** mile — ye batate hain. [[main]] purana tareeka hai; **[[exports]]** naya aur behtar: conditions ke saath alag file de sakta hai ([[\"import\"]] ke liye ESM file, [[\"require\"]] ke liye CJS file) aur **sirf wahi raste kholta hai jo tum chaho** (baaki andar ki files bahar se chhoo nahi sakte). Ek app banate waqt tumhe ye bahut kam likhna padega, par **padhna aana chahiye** kyunki dusre packages ki [[package.json]] me milega.`,
    `**[[package-lock.json]] aur [[node_modules]]:** lock file me **har package ka exact version** (aur uski dependencies ka bhi) likha hota hai — ye \"bill\" hai, taaki tumhare aur team ke computer par **bilkul same** cheezein lage. **Lock file git me commit karo.** [[node_modules]] **kabhi commit mat karo** (bahut bhaari, [[npm install]] se wapas ban jata hai) — [[.gitignore]] me [[node_modules/]] likho. **[[npm install]]** vs **[[npm ci]]:** [[npm ci]] lock file ke hisaab se **bilkul saaf, exact install** karta hai (CI/deploy ke liye bhaiya), aur lock aur [[package.json]] me mismatch ho to error deta hai.`,
    `**Roz ke kaam aur suraksha:** [[npm outdated]] (kaun purana), [[npm update]] (range ke andar naya), [[npm ls react]] (kaun kahan se aaya), [[npm audit]] (jaani-pehchani suraksha kamiyan), [[npx vite]] (bina install kiye ek baar chalana). **Supply-chain savdhani:** package install karna matlab **anjaan ka code apne machine par chalana** (kuch packages install ke waqt scripts bhi chalate hain). Naam dhyan se likho (typosquatting: [[reacct]] jaisa nakli naam), kam-downloads wale packages se bacho, lock file review karo. Sirf ek chhoti kaam ke liye bhaari package mat lao.`],
  code:{demo:false, src:`// package.json  (ek chhote Vite project ki)
{
  "name": "meri-app",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "check": "npm run lint && npm run build"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "vite": "^8.3.1",
    "eslint": "^9.39.5"
  },
  "engines": { "node": ">=20" }
}

# terminal me
npm install              # list padhkar sab laga do (lock ka dhyan rakhta hai)
npm install lodash       # naya package -> dependencies me
npm install -D prettier  # sirf dev tool -> devDependencies me
npm run dev              # scripts.dev chalao (vite dev server)
npm run check            # pehle lint, theek ho to build
npm ci                   # CI/deploy: lock ke hisaab se exact, saaf install`, note:`[[dependencies]] = users ke paas jaane wale; [[devDependencies]] = sirf banane ke tools. Lock file commit karo, [[node_modules]] nahi.`},
  mistakes:[
    `[[node_modules]] ko git me daal dena, ya [[package-lock.json]] ko [[.gitignore]] kar dena. Ulta karo: **lock commit karo**, [[node_modules]] ignore karo — warna team me \"mere computer par chal raha hai\" wali dikkat aati hai.`,
    `Har package ko \"global\" ([[npm i -g]]) lagana, ya [[package.json]] ko haath se bigaadna. Project ke tools **project ke andar** ([[-D]]) lagao aur [[npm install]] se hi badlo; global sirf thoda-sa (jaise ek-do CLI) rakho. Aur [[npm audit fix --force]] ko bina soche mat chalao — wo major version badalkar app tod sakta hai.`],
  quiz:[
    {q:`[[dependencies]] aur [[devDependencies]] me kya farak hai? [[eslint]] aur [[react]] kahan jayenge?`, a:`[[dependencies]] wo jo **app chalte waqt** chahiye ([[react]]); [[devDependencies]] wo jo **sirf banane/jaanchne ke tools** hain ([[eslint]]). [[npm install -D]] se dev wale lagte hain.`},
    {q:`[[npm install]] aur [[npm ci]] me kab kaunsa? Lock file commit kyun karte hain?`, a:`Roz ke kaam me [[npm install]]; CI/deploy me [[npm ci]] (lock se exact, saaf install, mismatch par error). Lock file me har package ka **exact version** hota hai, isliye commit karte hain — sabke paas wahi version lage.`}],
  recap:`npm packages ki dukaan + manager hai; package.json project ki parchi (name, scripts, dependencies, devDependencies, engines, exports); package-lock.json exact bill; node_modules store room (git me nahi). npm run <script> se kaam chalte hain, npm ci deploy ke liye.`,
  can:[`Kisi bhi project ki [[package.json]] padhkar uske scripts aur dependencies samjha sakte ho`, `[[dependencies]] vs [[devDependencies]] sahi jagah par laga sakte ho`, `Lock file, [[npm ci]] aur [[.gitignore]] ka sahi use kar sakte ho`] },

{ i:1, slug:'semantic-versioning', icon:'hash', title:'Semantic versioning — ^1.2.3, ~1.2.3, 1.2.3, exact vs ranges',
  hook:`Tumne dekha hoga ki mobile ka app \"v2.4.1\" jaisa kuch dikhata hai. Ye number **bina matlab ke nahi** hai. Socho **school ki report card** — class 5 se class 6 me jaana **bada badlav** hai (nayi kitaabein, naya syllabus). Class ke andar term-2 ka syllabus aana **chhota naya hissa** hai. Aur kisi sawaal ki **typo theek** karna ek **chhoti marammat** hai. **Semantic versioning (SemVer)** yahi sikhata hai: version ka number **batata hai ki update me kitna khatra hai**. Isse tum npm se kehte ho: \"mujhe sirf **safe** updates do, jo mere app ko na todein.\" Page ke ant tak tum [[^1.2.3]], [[~1.2.3]] aur [[1.2.3]] ka farak aankh band karke bata paoge.`,
  points:[
    `**Teen number: MAJOR.MINOR.PATCH** (jaise [[2.4.1]]). **PATCH** ([[2.4.1]] → [[2.4.2]]): sirf **bug fix**, purana kaam waisa hi. **MINOR** ([[2.4.1]] → [[2.5.0]]): **nayi suvidha**, par purane code ko todna nahi chahiye (backward compatible). **MAJOR** ([[2.4.1]] → [[3.0.0]]): **tod-phod ho sakti hai (breaking change)** — purana code badalna pad sakta hai. Jab MINOR badhta hai to PATCH [[0]] ho jata hai; MAJOR badhne par dono [[0]].`,
    `**Caret [[^]] (npm ka default):** [[^1.2.3]] matlab \"**1.2.3 ya usse upar, par MAJOR (1) wahi rahe**\" → [[>=1.2.3 <2.0.0]]. Yaani naye MINOR aur PATCH lo, MAJOR nahi. Jab tum [[npm install react]] karte ho to npm [[^18.3.1]] hi likhta hai.`,
    `**Tilde [[~]] (zyada saavdhan):** [[~1.2.3]] matlab \"**sirf PATCH badhne do**\" → [[>=1.2.3 <1.3.0]]. MINOR bhi nahi. Jab tumhe naye features par bhi bharosa na ho, ya package bhaari ho aur har MINOR me kuch na kuch badal jata ho, tab. Chhota rup: [[~1.2]] = [[>=1.2.0 <1.3.0]], [[~1]] = [[>=1.0.0 <2.0.0]].`,
    `**Exact [[1.2.3]]:** sirf wahi ek version, kabhi nahi badlega. Sabse surakshit par **update tumhe haath se karna padega** (security patches bhi). npm me aise lagao: [[npm install pkg --save-exact]] ya [[npm install pkg@1.2.3]]. Bahut sensitive jagah (jaise build tool ka ek khaas version) ya jab team ko bilkul pakka chahiye tab.`,
    `**Ranges ke aur tareeke:** [[>=1.2.0 <2.0.0]] (khud likho), [[1.x]] ya [[1.2.x]] (x = koi bhi), [[*]] (kuch bhi — **khatarnak**, mat likho), [[1.2.3 - 2.3.4]] (se tak), [[^1.2.0 || ^2.0.0]] (ya ye ya wo — libraries ke peerDependencies me). **Dhyan:** **0.x.y ka caret alag** chalta hai — [[^0.2.3]] = [[>=0.2.3 <0.3.0]] (kyunki 0.x matlab \"abhi stable nahi\", har MINOR tod sakta hai), aur [[^0.0.3]] = sirf [[0.0.3]].`,
    `**Pre-release aur build:** [[1.0.0-beta.2]] ya [[2.0.0-rc.1]] (rc = release candidate) — **final se pehle ka** version, ye [[1.0.0]] se **chhota** maana jata hai. Range me ye tab hi aate hain jab tum khud likho. [[1.0.0+20260101]] (**+** ke baad build info) — version compare me ginti me nahi aata. npm ke **tags**: [[latest]] (default stable), [[next]], [[beta]] — [[npm install pkg@beta]].`,
    `**Range vs lock file:** [[package.json]] me tum **range** likhte ho ([[^18.3.1]]), par [[package-lock.json]] me **exact chuna hua version** hota hai (jaise [[18.3.1]]). [[npm install]] lock ko maanta hai; [[npm update]] range ke andar naya version dhundhkar lock badalta hai. **Major upar jaana** ho to jaanboojhkar: [[npm install react@latest]] (changelog padhkar, branch par). [[npm outdated]] dikhata hai: Current / Wanted (range ke andar) / Latest.`,
    `**Sach ye hai:** SemVer ek **vachan (promise)** hai, **guarantee nahi**. Library banane wale galti kar sakte hain — ek \"PATCH\" bhi tumhara app tod sakta hai. Isliye: (1) lock file commit karo, (2) update ke baad **test chalao**, (3) bade packages ke **changelog / release notes** padho, (4) dependency ek-ek karke badlo. Apni library publish karo to **sach me ye niyam nibhao** (breaking = MAJOR) — aage **Conventional commits** is kaam ko automatic bana dete hain.`],
  code:{demo:false, src:`// package.json ke dependencies me alag-alag likhne ke tareeke
{
  "dependencies": {
    "react":   "^18.3.1",   // >=18.3.1 <19.0.0  (minor+patch ok)
    "vite":    "~8.3.1",    // >=8.3.1  <8.4.0   (sirf patch ok)
    "zod":     "4.6.5",     // exact: bas yahi ek
    "legacy":  "^0.2.3",    // >=0.2.3  <0.3.0   (0.x me caret tang)
    "pkg-x":   ">=2.0.0 <3.0.0",
    "pkg-y":   "1.x"        // 1.0.0 se <2.0.0 tak
  }
}

// terminal
// npm install react          -> ^18.3.1 likhta hai (default caret)
// npm install zod --save-exact  -> "4.6.5" (bina ^)
// npm outdated               -> Current | Wanted | Latest table
// npm update                 -> range ke andar naya version, lock badalta hai
// npm install react@latest   -> range ke bahar (major) jaana: soch-samajhkar

// version compare ka khayal:
// 1.9.0 < 1.10.0 (numbers hain, text nahi!)   2.0.0-beta.1 < 2.0.0`, note:`[[^]] = MINOR+PATCH ok, MAJOR nahi. [[~]] = sirf PATCH ok. Exact = kuch nahi badlega. Lock file asli chuna hua version rakhta hai.`},
  mistakes:[
    `Samajhna ki [[^1.2.3]] ka matlab \"sirf 1.2.3\" hai, ya [[*]] / [[latest]] likh dena. [[^1.2.3]] = [[1.x.x]] ka koi bhi naya (>= 1.2.3); [[*]] ya [[latest]] se kal koi major aakar app tod dega. Lock file na ho to aur bhi risky.`,
    `[[1.10.0]] ko [[1.9.0]] se chhota samajhna (text ki tarah), aur **0.x** versions par caret ka bharosa karna. SemVer me numbers **hisso me** compare hote hain ([[1.10.0]] bada hai), aur [[^0.2.3]] [[0.3.0]] tak nahi jata — 0.x me har MINOR tod sakta hai.`],
  quiz:[
    {q:`[[^1.2.3]], [[~1.2.3]] aur [[1.2.3]] me se kaunsa kaunsa version install hone dega? ([[1.2.9]], [[1.3.0]], [[2.0.0]])`, a:`[[^1.2.3]]: [[1.2.9]] aur [[1.3.0]] haan, [[2.0.0]] nahi. [[~1.2.3]]: sirf [[1.2.9]]. [[1.2.3]] (exact): teeno nahi — sirf [[1.2.3]].`},
    {q:`MAJOR, MINOR, PATCH kab badhta hai? Lock file ka SemVer se kya rishta hai?`, a:`MAJOR = breaking change, MINOR = nayi suvidha (purane ke saath chalne wali), PATCH = bug fix. [[package.json]] me **range** hoti hai, lock file me us range me se **exact chuna hua** version — isliye sabke paas same version lagta hai.`}],
  recap:`SemVer = MAJOR.MINOR.PATCH (breaking.feature.bugfix). ^ minor+patch ok, ~ sirf patch ok, exact kuch nahi badlega; 0.x me caret tang; range package.json me, exact choice lock me. SemVer vachan hai, guarantee nahi — update ke baad test chalao.`,
  can:[`[[^]], [[~]], exact aur ranges ka matlab bata sakte ho (aur kaun sa version aayega)`, `[[npm outdated]] / [[npm update]] se safe update kar sakte ho`, `Breaking change aur major update ka khatra samjha sakte ho`] },

{ i:2, slug:'vite', icon:'zap', title:'Vite — config, HMR, build, preview, plugins',
  hook:`Purane zamane me jab tum ek photo-album banate the to **pehle saari photos print**, phir chipkao, phir dikhao — har baar poora kaam. Purane tools (jaise Webpack) dev server shuru karte waqt pehle **poora project bundle** karte the — project bada to chai peekar aao! **Vite** (French me \"tez\", bolte hain **\"veet\"**) alag sochta hai: **\"jis page ki zaroorat hai, sirf wahi file abhi do.\"** Jaise **tiffin service** — poora mahine ka khana pehle se nahi, **jo abhi chahiye wahi garam-garam**. Aur jab tum code badalte ho to browser **poora reload nahi hota** — sirf badla hua tukda **chupke se badal** jata hai. Isse **HMR** kehte hain. Aur jab app tayyar ho jaye (production) to Vite sab kuch **chhota aur tez** karke ek dabbe me pack kar deta hai. Is page ke ant tak tum Vite ki config, dev, build aur preview ko samajh jaoge — aur dekhoge ki **Coodley khud Vite par chalta hai**.`,
  points:[
    `**Vite kya hai:** ek **build tool + dev server**. Do mode: (1) **Dev ([[vite]]):** browser ke **native ES modules** ka istemal — Vite har file ko **maangne par** bhejta hai (bundle nahi karta), isliye shuru hone me **second ka khel**. (2) **Build ([[vite build]]):** production ke liye **bundle + minify + hash wale file names** (jaise [[index-a1b2c3.js]]) — ye kaam ek bundler karta hai (pehle **Rollup**; naye Vite versions me **Rolldown** — apne version ka doc **verify karo**).`,
    `**Naya project:** [[npm create vite@latest]] — naam aur template (React, Vue, Vanilla...) chuno. Phir [[cd]], [[npm install]], [[npm run dev]] — [[http://localhost:5173]] par app. **Folder dhancha:** root par **[[index.html]]** (yahi entry hai — isme [[<script type=\"module\" src=\"/src/main.jsx\">]]), [[src/]] (tumhara code), **[[public/]]** (jaisi ki taisi serve hone wali files: favicon, robots.txt — [[/favicon.ico]] se seedha), [[vite.config.js]].`,
    `**Teen commands:** [[vite]] (dev server, HMR ke saath), [[vite build]] (production files [[dist/]] me), [[vite preview]] (**bani hui [[dist/]] ko** local par chalakar dekhna — \"production jaisa\" test; **ye production server nahi hai**, deploy ke liye Netlify/Vercel/nginx jaisa host). Pehle [[build]] phir [[preview]] — warna purana/khaali dist dikhega.`,
    `**HMR (Hot Module Replacement):** file save karte hi **sirf badla module** browser me badal jata hai, **page reload nahi**, aur React me **state bachi rehti hai** (React Fast Refresh, [[@vitejs/plugin-react]] se). Jaise TV par **sirf ek channel ka logo** badalna, poora TV band-chalu nahi. Kabhi HMR atak jaye (gadbad) to browser refresh kar do. CSS badlav to turant dikhte hain.`,
    `**[[vite.config.js]]:** [[export default defineConfig({ ... })]] (autocomplete ke liye [[defineConfig]]). Mukhya hisse: [[plugins: [react()]]], **[[server]]** ([[port]], [[host]], [[proxy]] — API calls ko dusre server par bhejna, CORS bachane ke liye), **[[build]]** ([[outDir]], [[sourcemap]], [[target]], [[minify]], [[rollupOptions]] ya naye me uska naya naam — verify), **[[resolve.alias]]** ([[\"@\": \"/src\"]] — chhote imports), **[[base]]** (sub-folder par deploy: [[base: \"/meri-app/\"]]), **[[define]]** (compile-time constants).`,
    `**Environment variables:** root par [[.env]], [[.env.production]], [[.env.local]] files. Code me **[[import.meta.env.VITE_API_URL]]**. **Sirf [[VITE_]] se shuru hone wale** variables browser code me jaate hain — kyunki jo browser me gaya wo **sab dekh sakte hain**, isliye **secret keys ([[VITE_]] ke saath) kabhi mat daalo**. Built-in: [[import.meta.env.MODE]], [[.DEV]], [[.PROD]], [[.BASE_URL]]. Modes: [[vite --mode staging]] ([[.env.staging]] padhega). [[.env.local]] ko git me mat daalo.`,
    `**Plugins:** Vite ki shakti plugins se aati hai. Sabse aam: **[[@vitejs/plugin-react]]** (JSX + Fast Refresh). Aur: PWA, SVG-as-component, image optimize, bundle analyzer. Plugin = ek chhota object jisme **hooks** hote hain (jaise [[transform]], [[configureServer]]). Coodley ka khud ka plugin dekho: [[staticToolPages]] — dev server me [[/tools/progress-tracker/]] jaise folder URL ko uski [[index.html]] se jodta hai (**is repo ki [[vite.config.js]] kholkar dekho**).`,
    `**Assets aur code splitting:** [[import logo from \"./logo.png\"]] — build me file ka **hash wala URL** milta hai (cache ka fayda). Chhoti files inline ho jaati hain. **Dynamic import:** [[const m = await import(\"./Chart.js\")]] — us file ko **alag chunk** bana deta hai, jo **jab zaroorat ho tab** load hota hai (page fast). [[import.meta.glob(\"./pages/*.jsx\")]] se kai files ek saath. CSS, Sass, PostCSS, TypeScript — **bina extra config** chalte hain (Sass ke liye [[npm i -D sass]]). Purane browsers ke liye [[build.target]] / legacy plugin dekho.`],
  code:{demo:false, src:`// vite.config.js  (React + proxy + alias + build settings)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],            // JSX + Fast Refresh (HMR)

  resolve: {
    alias: { '@': '/src' }       // import x from '@/utils/x.js'
  },

  server: {
    port: 5173,
    proxy: {
      // /api/... ko local backend par bhejo (dev me CORS ki dikkat nahi)
      '/api': { target: 'http://localhost:3000', changeOrigin: true }
    }
  },

  build: {
    outDir: 'dist',
    sourcemap: true              // debug ke liye (production me soch-samajhkar)
  }
});

// .env  ->  VITE_API_URL=https://api.example.com
// code me:  fetch(import.meta.env.VITE_API_URL + '/courses')

// terminal
// npm run dev       # http://localhost:5173  (HMR on)
// npm run build     # dist/ me hash wali files
// npm run preview   # dist/ ko local par chalakar dekho`, note:`Dev me native ES modules + HMR (tez), build me bundle + minify. [[preview]] sirf dekhne ke liye hai — asli server nahi.`},
  mistakes:[
    `Secret ya private key ko [[VITE_...]] variable me daalna (ya [[.env]] ko git me commit karna). [[VITE_]] wale sab **browser me jaate hain** — koi bhi dekh sakta hai. Secrets **server/serverless function** par rakho aur [[.env.local]] ko [[.gitignore]] karo.`,
    `[[vite preview]] ko production server samajhna, ya [[npm run build]] kiye bina chalana. [[preview]] sirf bani hui [[dist/]] ko local dekhne ke liye hai; asli deploy ke liye static host (Netlify, Vercel, nginx). Aur sub-folder par deploy karte waqt [[base]] bhoolna (CSS/JS 404 aate hain).`],
  quiz:[
    {q:`Vite ka dev server itna tez kyun hai, aur HMR kya hai?`, a:`Dev me wo browser ke **native ES modules** se file **maangne par** deta hai (poora bundle nahi banata). **HMR** me save par sirf badla hua module (aur React me state bachakar) **bina page reload** ke badal jata hai.`},
    {q:`[[VITE_]] prefix kyun zaroori hai, aur [[vite build]], [[vite preview]] me kya farak?`, a:`Sirf [[VITE_]] wale variables browser code me aate hain (isliye secrets nahi). [[vite build]] production files [[dist/]] banata hai; [[vite preview]] us [[dist/]] ko local par chalakar dikhata hai (asli production server nahi).`}],
  recap:`Vite = tez dev server (native ESM + HMR) + production build (bundle, minify, hash). vite.config.js me plugins/server/build/alias/base; env sirf VITE_ wale browser me; dev/build/preview teen commands; dynamic import se code splitting.`,
  can:[`Vite project bana sakte ho aur [[dev]], [[build]], [[preview]] ka farak bata sakte ho`, `[[vite.config.js]] me plugin, proxy, alias, [[base]] laga sakte ho`, `[[.env]] aur [[VITE_]] variables ko surakshit tareeke se use kar sakte ho`] },

{ i:3, slug:'webpack', icon:'box', title:'Webpack — entry, output, loaders, plugins, code splitting, tree shaking',
  hook:`Shaadi ke baad ghar ka **saman packers & movers** se shift hota hai. Wo **pehle ek hi kamre se shuru** karte hain (entry), dekhte hain ki isme kaunsi cheez kis dusri cheez se judi hai, sab cheezein **dabbo me pack** karte hain, aur ek **truck (output)** me daal dete hain. Nazuk saman ke liye alag packing (loader), aur bade kaam ke liye extra staff (plugin) hota hai. **Webpack** bilkul yahi karta hai: tumhari **ek entry file** se shuru karke saare [[import]] dhundhta hai, **JS, CSS, images** sabko jodkar **kuch pack kiye hue files (bundles)** banata hai jo browser ko bhej sakte hain. Ye **bahut purana aur bahut chalne wala** tool hai — kai company projects aaj bhi Webpack par chalte hain, isliye iske **concepts** (entry, output, loader, plugin, splitting, tree shaking) aana zaroori hai, chahe tum roz Vite use karo.`,
  points:[
    `**Bundler kyun?** Browser ko 200 chhoti files alag-alag maangni padein to slow. Bundler un sab ko jodkar **kam, optimized files** banata hai, aur JSX/TypeScript/Sass jaisi cheezein browser ke samajhne layak bana deta hai. Webpack **dependency graph** banata hai: entry file → uske [[import]] → unke [[import]] ... sab ek jaal. Jo file graph me nahi, wo bundle me nahi.`,
    `**Entry:** graph kahan se shuru ho. [[entry: \"./src/index.js\"]]. Kai pages ho to kai entries: [[entry: { home: \"./src/home.js\", admin: \"./src/admin.js\" }]]. **Output:** bundle kahan aur kis naam se: [[output: { path: path.resolve(__dirname, \"dist\"), filename: \"[name].[contenthash].js\", clean: true }]] — [[[contenthash]]] file ka naam **content ke hisaab se** badalta hai (browser cache sahi chalta hai); [[clean: true]] purani files hata deta hai.`,
    `**Mode:** [[mode: \"development\"]] (jaldi build, debug-friendly) ya [[\"production\"]] (minify, tree shaking, optimizations **apne aap**). **Loaders:** Webpack khud sirf **JS aur JSON** samajhta hai. Baaki cheezon ke liye **loader** — \"file ko JS me badalne wala anuwadak\". [[module: { rules: [ { test: /\\.css$/, use: [\"style-loader\", \"css-loader\"] } ] }]]. Aam loaders: [[babel-loader]] (modern JS/JSX), [[css-loader]] ([[@import]]/[[url()]] samajhta), [[style-loader]] (CSS ko page me daalta), [[sass-loader]], [[ts-loader]]. **Dhyan:** [[use]] array **neeche se upar (right-to-left)** chalta hai.`,
    `**Asset Modules (Webpack 5):** images/fonts ke liye alag loader nahi — [[type: \"asset/resource\"]] (alag file banao), [[\"asset/inline\"]] (data URL), [[\"asset\"]] (chhoti ho to inline, badi ho to file), [[\"asset/source\"]] (text). **Plugins:** loaders **ek file** par kaam karte hain; plugins **poore build** par. **[[HtmlWebpackPlugin]]** ([[index.html]] banakar bundle ka [[<script>]] apne aap jod deta), **[[MiniCssExtractPlugin]]** (CSS ko alag [[.css]] file me nikalna — production me), **[[DefinePlugin]]** (constants), **[[CopyWebpackPlugin]]**, **[[BundleAnalyzerPlugin]]** (kaun si cheez bhaari — nakshe me).`,
    `**Dev server:** [[webpack-dev-server]] — [[devServer: { port: 3000, hot: true, historyApiFallback: true }]]. [[hot]] = HMR; [[historyApiFallback]] = single-page app me kisi bhi URL par [[index.html]] dena. **Resolve:** [[resolve: { extensions: [\".js\", \".jsx\"], alias: { \"@\": path.resolve(__dirname, \"src\") } }]] — import me [[.jsx]] likhna zaroori nahi. [[devtool: \"source-map\"]] — debug ke liye (last topic me).`,
    `**Code splitting (bundle ko tukdon me todna):** (1) **Alag entries**, (2) **Dynamic import:** [[import(\"./Chart\")]] — wo file **alag chunk** ban jati hai jo zaroorat par load hoti hai (React me [[React.lazy]] ke saath), (3) **[[optimization.splitChunks]]** — **common/vendor** code ([[node_modules]]) alag chunk me, taaki app ka code badle to bhi bhaari vendor file **cache se** aaye. Faayda: pehla page **halka**, jaldi khulta hai.`,
    `**Tree shaking (sookhe patte jhaadna):** bundle se **wo code hata dena jo kabhi use hi nahi hua**. Shart: **ES Modules** ([[import/export]]; [[require]] nahi, kyunki static hain), **production mode** (minifier [[Terser]] dead code hata deta hai), aur [[package.json]] me **[[\"sideEffects\": false]]** (batata hai ki **import karne se hi koi kaam nahi hota**, isliye unused file hata sakte ho; CSS files ko [[sideEffects]] list me rakho nahi to CSS gayab ho jayegi!). Babel me [[modules: false]] rakho warna ESM CommonJS ban jata aur tree shaking ruk jata. Import karo [[import { debounce } from \"lodash-es\"]], poora [[lodash]] nahi.`,
    `**Webpack vs Vite — kab kya:** **Webpack:** bahut purane/bade projects, bahut custom control, **Module Federation** (micro-frontends), bahut loaders/plugins ka ecosystem. **Vite:** nayi app, jaldi dev server, kam config. Ek naya React/Vue project aaj zyadatar **Vite** se shuru hota hai; Create React App ab **purana (deprecated)** maana jata hai — verify karo. Par job me Webpack config **padhna aur thoda badalna** pad sakta hai — isliye concepts seekho.`],
  code:{demo:false, src:`// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'production',                    // minify + tree shaking
  entry: './src/index.js',               // yahin se graph shuru
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js', // content badla to naam badla (cache safe)
    clean: true                          // purani files hatao
  },
  module: {
    rules: [
      // .jsx/.js ko Babel se (node_modules chhodkar)
      { test: /\\.jsx?$/, exclude: /node_modules/, use: 'babel-loader' },
      // CSS: neeche se upar chalta hai -> pehle css-loader, phir style-loader
      { test: /\\.css$/, use: ['style-loader', 'css-loader'] },
      // images ko file bana do
      { test: /\\.(png|jpg|svg)$/, type: 'asset/resource' }
    ]
  },
  plugins: [ new HtmlWebpackPlugin({ template: './public/index.html' }) ],
  optimization: {
    splitChunks: { chunks: 'all' }       // vendor/common code alag chunk
  },
  devServer: { port: 3000, hot: true, historyApiFallback: true }
};

// code splitting ka ek udaharan (app code me):
// button.onclick = async () => {
//   const { drawChart } = await import('./chart.js');  // alag chunk, tab load
//   drawChart();
// };`, note:`Entry se graph, output me bundle; loaders file badalte hain, plugins poora build. Tree shaking ke liye ES Modules + production + sideEffects.`},
  mistakes:[
    `Loader ka order ulta likhna: [[use: [\"css-loader\", \"style-loader\"]]] (galat). [[use]] **neeche se upar** chalta hai — pehle [[css-loader]] chahiye, phir [[style-loader]], isliye array me [[[\"style-loader\", \"css-loader\"]]] likhte hain. Aur [[node_modules]] ko Babel se na chhodna ([[exclude]]) — build bahut dheema ho jata hai.`,
    `Tree shaking ki ummeed bina shart ke: [[require()]] use karna, Babel se ES modules ko CommonJS bana dena, ya poora library import karna ([[import _ from \"lodash\"]]). Ya [[\"sideEffects\": false]] likhkar CSS imports ko ura dena. ES modules rakho, sirf jo chahiye wahi import karo, aur CSS ko [[sideEffects]] list me daalo.`],
  quiz:[
    {q:`Webpack me **entry**, **output**, **loader** aur **plugin** ka kaam ek-ek line me batao.`, a:`**Entry**: graph ki shuruaat wali file. **Output**: bani hui bundle files kahan aur kis naam se. **Loader**: ek-ek file ko (CSS, JSX, image...) JS me badalna. **Plugin**: poore build par extra kaam (HTML banana, CSS nikalna, analyze).`},
    {q:`Code splitting aur tree shaking me kya farak hai?`, a:`**Code splitting**: bundle ko **tukdon me todna** taaki zaroorat par load ho (dynamic [[import()]], splitChunks). **Tree shaking**: bundle se **bina use hua code hatana** (ES Modules + production + sideEffects).`}],
  recap:`Webpack: entry se dependency graph, output me bundle ([contenthash]); loaders file ko JS me badalte (neeche se upar), plugins poora build; splitChunks/dynamic import se code splitting; ES modules + production + sideEffects se tree shaking. Nayi app me aksar Vite, par Webpack ke concepts zaroori.`,
  can:[`Webpack config padhkar entry, output, loaders aur plugins pehchan sakte ho`, `Code splitting aur tree shaking ka matlab aur shartein samjha sakte ho`, `Webpack aur Vite me se sahi chunav ke karan bata sakte ho`] },
];
