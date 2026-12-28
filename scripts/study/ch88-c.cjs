// Stage 6.3 · Chapter c6-3-1 Capstone Projects · topics 10-13
const NOTE = 'Algolia aur Next.js maine NAHI chalaye; search ke liye mera apna toy (edit-distance) aur Postgres full-text chalaya. GraphQL ke test graphql-core (Python) par, REST Flask par; OpenAPI spec ka asli tool maine nahi chalaya. Lighthouse asli v12.8.2 maine Coodley ke apne dist par chalaya, par mere simple Python http.server par (gzip aur cache headers nahi), isliye performance ka number asli host par alag aayega. Git ke tests local repo par. Ye "capstone ka blueprint" hai, poora project maine nahi banaya. Ye career-guidance page hai, koi code-judge nahi; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'search', title:'Feature: Algolia search — instant search with filters, facets, typo tolerance',
  hook:`Algolia ka maine koi test nahi kiya (algoliasearch npm latest 5.65.0, aaj padha). Typo tolerance ka vichaar samajhne ke liye **mera apna toy** (edit distance <= 1, Levenshtein) banaya, asli Algolia nahi: **mouze -> Wireless Mouse, keybord -> Mechanical Keyboard mile; headfones (headphones se 2 akshar door) aur cabel (cable se transposition) nahi mile. "cabel" Levenshtein me 2 hai (transposition = 2), isliye 1 par chhoot gaya.** Facet filter: speaker + audio mila, speaker + cables khaali. **Asli Algolia ka tolerance alag, verify karo.**`,
  points:[
    `**Analogy:** library ka kataalog: kitaab ka naam thoda galat likho to bhi mil jaaye, aur shelf (facet) se chhaanto.`,
    `**Algolia:** hosted search service; **maine nahi chalaya, account/keys nahi;** version npm: algoliasearch 5.65.0 (aaj).`,
    `**Mera toy (edit distance <= 1):** 8 nakli products ('Wireless Mouse', 'Mechanical Keyboard', ...), query ke har shabd se tulna.`,
    `**Mile (asli, toy):** mouse -> Wireless Mouse; mouze -> Wireless Mouse; keybord -> Mechanical Keyboard.`,
    `**Nahi mile (asli, toy):** headfones -> khaali (headphones se 2 edits door); cabel -> khaali (cable se; do akshar ki adla-badli Levenshtein me 2).`,
    `**Seekh:** tolerance ka number aur "transposition" ko kaise ginte, ye matter karta; **Algolia ke asli niyam docs se verify karo.**`,
    `**Facets (asli, toy):** "speaker" ke saath category=audio -> Bluetooth Speaker; category=cables -> khaali.`,
    `**Postgres FTS ka tulna (asli):** adhura shabd "paymen" par 0 rows, prefix "paymen:*" par 67,487; typo tolerance FTS me khud nahi (pg_trgm jaisi extension alag, maine nahi chalayi).`,
    `**Instant search:** har keypress par query; debounce 100-200 ms (meri rai, verify karo).`,
    `**Index sync:** DB badle to search index bhi (webhook/queue); maine nahi chalaya.`,
    `**Nahi chalaya:** Algolia, ranking, relevance, bade data par. **Verify karo.**`,
    `**Galtiyan:** (1) **Toy ko Algolia ka tolerance maan lena.** (2) **Har keypress par bina debounce query.** (3) **Index ko DB se sync na rakhna.** (4) **Facets ko index me na rakhna.** (5) **FTS se typo ki ummeed.**`
  ],
  code:{demo:false, src:`# My own toy (NOT Algolia): 8 fake products, Levenshtein distance <= 1 on each title word, optional facet filter
# mouse/mouze -> Wireless Mouse | keybord -> Mechanical Keyboard | headfones -> [] (distance 2) | cabel -> [] (transposition = 2)
# 'speaker' + facet audio -> Bluetooth Speaker ; + facet cables -> []
# Postgres FTS: 'paymen' 0 rows ; 'paymen:*' 67,487 rows (prefix) ; real Algolia: NOT run, verify karo`, note:NOTE},
  mistakes:[
    `**Mere toy ko Algolia ka tolerance maan lena.** Asli docs dekho.`,
    `**Har keypress par bina debounce query.** 100-200 ms ka debounce.`],
  quiz:[
    {q:`Mere toy ne "cabel" kyu chhoda?`, a:`**Levenshtein me transposition 2 edits; tolerance 1 par chhoot gaya.**`},
    {q:`Facet ka kaam?`, a:`**Category jaise filter se natije chhaantna (speaker + audio ek, + cables khaali).**`}],
  recap:`Kataalog analogy, Algolia, toy, mile, nahi mile, seekh, facets, Postgres FTS, instant search, index sync, nahi chalaya, galtiyan.`,
  can:[`Typo tolerance aur edit distance ka sambandh samjha sakte ho.`, `Facets ka kaam bata sakte ho.`]},

{ i:11, icon:'braces', title:'Capstone 4: REST + GraphQL API with full test suite and OpenAPI/GraphQL Playground docs',
  hook:`Capstone 4: REST aur GraphQL dono, tests aur docs ke saath. **Asli tests (Flask, pytest 9.1.1 installed, graphql-core):** REST status codes 401/403/404/413/415 pehle pages me dikhe. **GraphQL: 100 posts + har ek ka author maangne par author resolver 100 baar bula (N+1); per-request cache se 50 lookups (50 unique authors). Galat field "nope" par error "Cannot query field 'nope' on type 'Post'."** OpenAPI/GraphQL Playground ke tool maine nahi chalaye. npm: graphql latest 17.1.0 (aaj padha).`,
  points:[
    `**Analogy:** ek hi dukaan ke do darwaaze: REST (fix kataalog) aur GraphQL (jo chahiye wahi maango).`,
    `**REST tests (asli, Flask test client):** 401 bina token, 403 galat role, 404, 413 bada file, 415 galat type (pichhle pages).`,
    `**GraphQL schema (asli, graphql-core):** Author, Post, Query posts. Query: {posts{id author{name}}}.`,
    `**N+1 (asli):** 100 posts ke liye author resolver 100 baar chala (har post par ek).`,
    `**DataLoader jaisa fix (asli, mera cache):** per-request cache ke saath 50 lookups (50 alag authors). **Asli DataLoader maine nahi chalaya.**`,
    `**Validation (asli):** schema me nahi wala field maanga: "Cannot query field 'nope' on type 'Post'." -> GraphQL type-checking.`,
    `**Test suite (meri rai):** unit + API + (GraphQL queries) tests; pytest 9.1.1 (pip list). **Coverage ka koi number maine nahi napa.**`,
    `**OpenAPI:** API ka spec (YAML/JSON) jisse docs bante; **maine spec/Swagger UI nahi chalaya;** jsonschema 4.26.0 installed hai par maine spec validation nahi chalayi.`,
    `**GraphQL Playground (syllabus):** query try karne ka UI; **maine nahi chalaya, tool ki sthiti (naam badle ho sakte), verify karo.**`,
    `**REST ya GraphQL kab:** simple CRUD ho to REST; kai nested data ho to GraphQL (meri rai).`,
    `**Nahi chalaya:** OpenAPI tooling, Playground, DataLoader, bade tests. **Verify karo.**`,
    `**Galtiyan:** (1) **GraphQL me N+1 na dekhna.** (2) **Tests bina.** (3) **Docs aur code alag.** (4) **Auth sirf REST par.** (5) **Mere cache ko DataLoader ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real Python: graphql-core (pip) ; Flask test client ; pytest 9.1.1 installed (no coverage measured)
# query: { posts { id author { name } } }  (100 posts, 50 unique authors)
# naive resolver: 100 author lookups | with per-request cache: 50 lookups
# { posts { id nope } } -> "Cannot query field 'nope' on type 'Post'."
# npm today: graphql 17.1.0 ; OpenAPI tooling, Playground, DataLoader: NOT run`, note:NOTE},
  mistakes:[
    `**GraphQL me N+1 na dekhna.** Mere test me 100 baar resolver.`,
    `**Docs aur code alag rakhna.** Spec se docs banao.`],
  quiz:[
    {q:`GraphQL N+1 ka mera nateeja?`, a:`**100 posts par author resolver 100 baar; per-request cache se 50.**`},
    {q:`Galat field maangne par?`, a:`**Schema error: "Cannot query field 'nope' on type 'Post'."**`}],
  recap:`Do darwaaze analogy, REST tests, GraphQL schema, N+1, fix, validation, test suite, OpenAPI, Playground, REST ya GraphQL, nahi chalaya, galtiyan.`,
  can:[`GraphQL ka N+1 pakad sakte ho.`, `REST aur GraphQL me chunna samjha sakte ho.`]},

{ i:12, icon:'zap', title:'All projects: 90+ Lighthouse score, deployed, live demo link, comprehensive README',
  hook:`"90+ Lighthouse" ka maine Coodley ke apne build par asli test kiya (Lighthouse 12.8.2, mobile, simulated throttling): **home page: performance 56, accessibility 92, best-practices 93, SEO 100 (LCP 10.7 s, kul size 1,839 KiB, "unused JavaScript ~982 KiB", text compression fail). Study hub page (stage-6-1): performance 99, accessibility 98, best-practices 96, SEO 100 (LCP 1.7 s, 65 KiB).** Dhyan: mera server Python http.server tha (gzip/cache headers nahi), isliye home ka number asli hosting par alag aayega.`,
  points:[
    `**Analogy:** dukaan ka inspection: raftaar, saaf-safai, suvidha, aur dikhne ki sahulat ke 4 number.`,
    `**Tool (asli):** Lighthouse 12.8.2 (npm), headless Chromium (Playwright wala), mobile form factor, throttling "simulate".`,
    `**Coodley home (asli):** performance 56, accessibility 92, best-practices 93, SEO 100. FCP/LCP 10.7 s; TBT 0 ms; CLS 0; total byte weight 1,839 KiB.`,
    `**Coodley study hub (asli):** performance 99, accessibility 98, best-practices 96, SEO 100; LCP 1.7 s; TBT 0; CLS 0; size 65 KiB.`,
    `**Kaisa fark:** hub chhota (65 KiB) aur home bhaari (1.8 MB): bade bundle ka asar saaf.`,
    `**Caveat:** mera http.server gzip nahi karta ("uses-text-compression" fail), cache headers nahi, charset header nahi; asli hosting (gzip/brotli, CDN) par home ka performance behtar aa sakta. **Maine asli hosting par nahi chalaya.**`,
    `**Seekh (meri rai):** pehle bundle chhota karo (code splitting, unused JS), phir compression, phir images.`,
    `**90+ ka matlab:** ek page, ek samay, ek tool ka score; noise ke saath (ek hi run, kai baar chalane par thoda badlega).`,
    `**Deployed + live demo:** link chalta ho; **maine koi deploy nahi kiya.**`,
    `**README:** pichhle chapter ka README page (sections, broken image check, mera toy linter).`,
    `**Nahi chalaya:** asli hosting par Lighthouse, repeat runs, desktop mode, field data. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf ek page ka 90+ dikhana.** (2) **Dev server par naapkar production ka dava.** (3) **Ek run ka number pakka maan lena.** (4) **Bundle bhaari rakhna.** (5) **Deploy ka link tootta chhodna.**`
  ],
  code:{demo:false, src:`# Real: Lighthouse 12.8.2 (npm), mobile, simulate throttling, against dist served by python -m http.server (no gzip)
# /                         performance 56 | accessibility 92 | best-practices 93 | seo 100
#   FCP/LCP 10.7 s, TBT 0 ms, CLS 0, total 1,839 KiB, unused JS ~982 KiB, text compression: fail
# /study/stage-6-1/         performance 99 | accessibility 98 | best-practices 96 | seo 100
#   LCP 1.7 s, TBT 0, CLS 0, total 65 KiB
# single run each; real host (gzip/CDN) NOT tested -> verify karo
npx lighthouse http://localhost:9301/ --only-categories=performance,accessibility,best-practices,seo`, note:NOTE},
  mistakes:[
    `**Dev server par naapkar production ka dava.** Asli hosting par naapo.`,
    `**Sirf ek page ka 90+ dikhana.** Mere home page ka 56 aur hub ka 99 alag.`],
  quiz:[
    {q:`Mere Lighthouse run me home aur study hub ka performance?`, a:`**Home 56 (LCP 10.7 s, 1.8 MB), hub 99 (LCP 1.7 s, 65 KiB); python http.server par.**`},
    {q:`Caveat kya?`, a:`**Server me gzip/cache nahi, ek hi run; asli hosting par alag.**`}],
  recap:`Inspection analogy, tool, home, hub, fark, caveat, seekh, 90+ ka matlab, deployed, README, nahi chalaya, galtiyan.`,
  can:[`Lighthouse chalakar scores padh sakte ho.`, `Dev server aur asli host ka fark samjha sakte ho.`]},

{ i:13, icon:'branch', title:'GitHub: clean commit history, feature branches, PRs, issue tracking',
  hook:`Maine local git me ek feature branch par 5 commit ("wip", "fix", "feat(auth): add login form", "test(auth): cover empty email", "fix typo") banaye aur dono tarah merge kiye. **--no-ff merge: branch ke saare 5 commit history me rahe; squash merge: ek hi commit ("feat(cart): add cart (#2)"). Poori history me 8 commit, main ki first-parent history me 3 entries. Mere conventional-commit regex ne 8 me se 4 pass kiye; fail: "Merge pull request ...", "fix typo", "fix", "wip".** GitHub ka asli PR/issue tracking maine nahi chalaya.`,
  points:[
    `**Analogy:** diary: har din ka saaf entry, kuch jagah "kuch kiya" nahi.`,
    `**Feature branch (asli):** feat/login par 5 commit; main alag.`,
    `**--no-ff merge (asli):** "Merge pull request #1 ..." commit; branch ke 5 commit history me. Graph me alag lakeer.`,
    `**Squash merge (asli):** branch ka sara kaam ek commit "feat(cart): add cart (#2)".`,
    `**Ginti (asli):** git log --oneline: 8 commit; --first-parent: 3.`,
    `**Seekh:** "wip"/"fix" jaise commit squash se ek achhe commit me ho sakte; par detail kho jaati. Team ki rai.`,
    `**Conventional commits (mera regex, asli):** 8 me 4 pass; fail "Merge pull request #1 from feat/login", "fix typo", "fix", "wip". Regex meri banai, koi standard tool nahi.`,
    `**PR (theory):** GitHub par review ke liye; **maine asli PR nahi chalaya.**`,
    `**Issue tracking (theory):** issues, labels, milestones; **maine nahi chalaya.**`,
    `**Branch naam:** feat/..., fix/... (meri rai).`,
    `**Nahi chalaya:** GitHub PR, issues, Actions, branch protection. **Verify karo.**`,
    `**Galtiyan:** (1) **"wip/fix" commit history me.** (2) **Seedha main par kaam.** (3) **Bina description ka PR.** (4) **Issue tracking na karna.** (5) **Mere regex ko standard maan lena.**`
  ],
  code:{demo:false, src:`# Real local git 2.43
git switch -c feat/login   # 5 commits: wip, fix, feat(auth): add login form, test(auth): cover empty email, fix typo
git merge --no-ff feat/login -m "Merge pull request #1 from feat/login"   # keeps all 5 + a merge commit
git merge --squash feat/cart && git commit -m "feat(cart): add cart (#2)" # one commit
# git log --oneline: 8 commits ; git log --first-parent --oneline: 3
# my regex ^(feat|fix|chore|docs|test|refactor)(\\(scope\\))?: ... passed 4 of 8`, note:NOTE},
  mistakes:[
    `**"wip"/"fix" jaise commit main history me.** Squash ya rebase se saaf karo (team ki rai).`,
    `**Seedha main par kaam.** Feature branch aur PR.`],
  quiz:[
    {q:`--no-ff aur squash me fark (mere test)?`, a:`**--no-ff: branch ke 5 commit rahe; squash: ek commit.**`},
    {q:`Mere conventional-commit regex ka nateeja?`, a:`**8 me 4 pass; "wip", "fix", "fix typo" aur merge commit fail.**`}],
  recap:`Diary analogy, feature branch, no-ff, squash, ginti, seekh, conventional commits, PR, issues, branch naam, nahi chalaya, galtiyan.`,
  can:[`Merge aur squash ka fark samjha sakte ho.`, `Saaf commit history rakh sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
