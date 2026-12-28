// Extra depth for Stage 1.5 · Chapter 5 (Next.js) · topics 0-15 (keyed by slug)
module.exports = {
'why-nextjs': {
  deep:[
    ['Ek request ka safar: CSR vs SSR/SSG, timeline ke saath', `**CSR:** browser [[/products]] maangta → server **khaali HTML** deta → browser [[bundle.js]] download karta → JS chalta → [[fetch]] data ke liye → tab jaake **content dikhta.** (Khaali screen ka waqt lamba.) **SSR/SSG:** browser maangta → server (ya build ka bana) **poora HTML** deta → content **turant dikhta** → phir JS aakar **hydrate** karta (button chalne lagte). **Fark waqt ka hai:** pehla content kitni jaldi dikha (**FCP/LCP**). Par **hydration ki keemat** hai: JS download/chalne tak page **dikhta hai par dabane par kuch nahi hota** — isi ko kam karne ke liye **Server Components** aaye (agle topics).`],
    ['Next.js ka bada sawal: \"kaun sa kaam kahan chale?\"', `Next.js asal me **\"kaam ko server aur browser me baantne ka framework\"** hai. **Server:** data lana, database, secret, bhaari library, HTML banana. **Browser:** click, type, animation, browser APIs. Plain React me **sab browser me** chalta tha. Next.js me **tum chunte ho** — jo server par ho sakta hai, server par; jo browser chahiye, wahi browser me. Isi se **chhota bundle, tez load, surakshit secrets.** Is chapter ke baaki topics isi ek vichaar ke alag-alag pehlu hain: rendering, caching, actions, middleware, auth, database.`]],
  compare:{title:'Rendering ke tareeke', head:['Tareeka','HTML kab banta','Taazagi','Kab'], rows:[
    ['CSR','Browser me (JS ke baad)','Hamesha taaza','Andar ka tool, SEO nahi chahiye'],
    ['SSR','**Har request par** server par','Hamesha taaza','User-wise/roz badalta (dashboard)'],
    ['SSG','**Build par** ek baar','Rebuild tak purana','Blog, docs, marketing'],
    ['ISR','Build + **N second baad** naya','Thoda purana chalega','Products, blog jahan badlav dheere']]},
  before:[['fetch-api','Request/response ka khel.'],['url-api','URL aur path ki samajh.'],['react-router-basics','SPA routing ka purana tareeka.'],['meta-tags','SEO/OG ki neev.']],
  after:[['app-router-vs-pages-router','Next.js ke do systems.'],['nextjs-file-routing','Folder se routes.'],['server-vs-client-components','Server aur browser ka baantwara.'],['core-web-vitals','LCP/CLS naapna.']] },

'app-router-vs-pages-router': {
  deep:[
    ['Naya model kyun aaya: Pages Router ki dikkatein', `Pages Router me **poora page client par hydrate** hota tha — **har component ka JS** browser ko jaata, chahe wo sirf text dikhata ho. **Data** ke liye page ke bahar alag functions ([[getServerSideProps]]) — **sirf page-level** par, chhote component ka data lana mushkil (props ka jaal). **Layout** share karna kasht ([[_app]] ya wrapper). App Router in teeno ko ek saath sulajhata hai: **component-level server data**, **nested layouts**, aur **default zero-JS server components.** React ke naye features (Server Components, Suspense streaming, Actions) bhi **isi** par bane hain.`],
    ['Migration aur sach ki sthiti', `Naye project: **App Router.** Purana project: **chal raha hai to chalne do** — Pages Router support me hai; **ek-ek route** [[app/]] me le jao (dono saath chalte). **Dhyan:** [[next/router]] vs [[next/navigation]]; [[getServerSideProps]] ka jawab ab component me [[await]]; [[_app]]/[[_document]] ka kaam [[layout.tsx]] me; [[pages/api]] ka kaam [[route.ts]] me; [[next/head]] ka kaam Metadata API me. **Interview/naukri:** dono ka naam aana chahiye; naya kaam App Router me. **Verify:** Next.js ka migration guide, kyunki kuch behaviours version me badle hain.`]],
  compare:{title:'Pages vs App Router', head:['Pehlu','Pages Router','App Router'], rows:[
    ['Folder','[[pages/]]','[[app/]]'],
    ['Route banta','Har file','Folder + [[page.tsx]]'],
    ['Component','Sab client par hydrate','**Default Server**; [[\"use client\"]] se client'],
    ['Data','[[getServerSideProps]], [[getStaticProps]]','Component me seedha [[async/await]]'],
    ['Layout','[[_app]] (ek global)','**Nested [[layout.tsx]]**'],
    ['API','[[pages/api]]','[[route.ts]] + Server Actions']]},
  before:[['why-nextjs','Next.js kyun.'],['react-router-basics','Routing ka vichaar.'],['nested-routes-outlet','Nested layouts ka vichaar.']],
  after:[['nextjs-file-routing','App Router ki files.'],['server-vs-client-components','Sabse bada farak.'],['nextjs-server-actions','Naya mutation tareeka.'],['nextjs-metadata-api','Naya head/SEO tareeka.']] },

'nextjs-file-routing': {
  deep:[
    ['Request se response tak: files kis kram me chalti hain', `[[/blog/chai]] aane par Next.js **bahar se andar** ek **tree** banata hai: [[layout.tsx]] (root) → [[blog/layout.tsx]] → [[template.tsx]] → **[[error.tsx]] (Error Boundary)** → **[[loading.tsx]] (Suspense)** → **[[not-found.tsx]] (boundary)** → [[page.tsx]]. Matlab: [[page]] ke andar galti ho to **us route ka [[error.tsx]]** pakadta hai (par **same folder ka [[layout]] nahi** — layout error boundary ke **bahar** hai; uski galti **upar wale** [[error.tsx]] ko jaati, ya root par [[global-error.tsx]]). [[loading.tsx]] [[page]] ko Suspense me lapetta hai, to dheema page **layout turant** dikhata hai aur beech me skeleton.`],
    ['Advanced routing ek jhalak: parallel, intercepting, route groups', `**Route groups** [[(name)]] — URL me nahi, par alag [[layout]] de sakte (jaise [[(marketing)]] aur [[(app)]] ke alag dhaanche). **Parallel routes** [[@slot]] — ek page par **do-teen alag route ek saath** (dashboard me [[@analytics]] aur [[@team]]). **Intercepting routes** [[(.)photo/[id]]] — link par click karne par page ki jagah **modal** dikhao, par URL share karne par poora page (Instagram jaisa). Ye **advanced** hain — pehle basic files pakki karo, phir docs se ([[nextjs.org/docs]]) seekho.`]],
  compare:{title:'Khaas files ka kaam', head:['File','Kaam','Dhyan'], rows:[
    ['[[page.tsx]]','Route ka UI','Bina iske folder public route nahi'],
    ['[[layout.tsx]]','Dhaancha, navigate par bachta','Root me [[html]]+[[body]] zaroori'],
    ['[[loading.tsx]]','Suspense fallback','Streaming'],
    ['[[error.tsx]]','Error boundary','[[\"use client\"]] zaroori'],
    ['[[not-found.tsx]]','404','[[notFound()]] se'],
    ['[[route.ts]]','API endpoint','[[page.tsx]] ke saath nahi']]},
  before:[['react-router-basics','Routes ka vichaar.'],['route-params-search-params','Dynamic segment ka vichaar.'],['nested-routes-outlet','Nested layout ka vichaar.'],['error-boundaries','[[error.tsx]] ka aadhaar.']],
  after:[['server-vs-client-components','Page ke andar kaun sa component kahan.'],['nextjs-server-data-fetching','Page me data.'],['generate-static-params','Dynamic route ko pehle se banana.'],['nextjs-middleware','Route se pehle ki jaanch (proxy.ts).']] },

'server-vs-client-components': {
  deep:[
    ['RSC payload aur hydration: browser ko asal me kya jaata hai', `Server Component render hone par **do cheezein** banti hain: (1) **HTML** (turant dikhane ke liye), aur (2) ek khaas **RSC payload** — component tree ka **compact vivaran**: \"yahan ye HTML, yahan **Client Component [[LikeButton]]** (iska JS file ye), uske props ye.\" Browser HTML dikhata hai, phir **sirf Client Components ka JS** download karke unhe hydrate karta hai. **Server Components ka JS kabhi nahi aata.** Isliye server par ek **bhaari library** (markdown parser) use karne se bundle me **ek bhi byte nahi badhta**. Navigate karne par bhi browser ko **naya RSC payload** aata hai (poora page nahi), jisse layout bacha rehta aur state mitti nahi.`],
    ['Boundary ke niyam ko seedhe taur par samajhna', `**Niyam 1:** [[\"use client\"]] file ke **neeche ka poora import-tree** client ka hai. **Niyam 2:** Server Component Client ko import kar sakta hai (aur props de sakta). **Niyam 3:** Client Server ko **import nahi** kar sakta, par **[[children]]/props me** le sakta — kyunki server wala **pehle hi ban chuka** hota. **Niyam 4:** props **serializable**. **Niyam 5:** Context/[[useState]] wale **Provider** client me. **Is soch se tum \"ye component server ka hai ya client ka?\" ka jawab turant de paoge:** *kya isme hook/event/browser API hai?* haan → client; nahi → server (default).`]],
  compare:{title:'Server vs Client Component', head:['Pehlu','Server Component','Client Component'], rows:[
    ['Default?','**Haan**','Nahi — [[\"use client\"]]'],
    ['JS browser ko','**Nahi jaata**','Jaata (bundle me)'],
    ['Data/DB/secret','**Seedha**','Nahi (API/Action se)'],
    ['[[useState]]/[[useEffect]]/events','**Nahi**','**Haan**'],
    ['Browser APIs ([[window]])','Nahi','Haan'],
    ['[[async]] component','Haan','Nahi']]},
  before:[['why-nextjs','Server par render kyun.'],['nextjs-file-routing','Page/layout files.'],['usestate','Client ka state.'],['useeffect','Client ka effect.'],['context-api','Provider client me.'],['component-composition','[[children]] pattern.']],
  after:[['nextjs-server-data-fetching','Server me data.'],['nextjs-server-actions','Client se server ko.'],['nextjs-env-variables','Secret server me.'],['react-performance','Chhota bundle = tez.']] },

'nextjs-server-data-fetching': {
  deep:[
    ['Streaming andar se: Suspense boundaries aur HTML ke tukde', `Server page ko ek hi baar me nahi bhejta. **Pehle shell** (layout + jo data ready) bhejta hai, aur [[Suspense]] ke jis hisse ka data **abhi nahi aaya** wahan **fallback** daal kar **connection khula rakhta** hai. Data aate hi server **us hisse ka HTML + ek chhoti script** bhejta jo fallback ki jagah use **badal deti**. Isliye **ek dheema query poore page ko nahi rokta.** Ek [[Suspense]] ka matlab ek **\"chhota alag intezaar\"** — kai jagah lagao to har hissa **apni raftaar** se aata hai. **Dhyan:** [[Suspense]] ke **upar wala** data **pehle chahiye** to pehle [[await]] karo; jo baad me aaye wo andar.`],
    ['Data layer ka suljha dhaancha: ek jagah, har jagah', `Har component me [[fetch]]/[[prisma]] bikhra to **dohrav aur suraksha ki galti** (kisi me [[userId]] bhool gaye). Behtar: **ek data layer** — [[lib/data.ts]] ya [[features/notes/queries.ts]] me functions ([[getNotes(userId)]], [[getNote(id, userId)]]) jo **auth jaanch aur [[userId]] filter** andar rakhte hain; [[import "server-only"]]; React [[cache()]] se **ek render me dohrav nahi**. Components sirf **in functions ko bulate** hain. Isse: (1) suraksha ek jagah, (2) test aasaan, (3) kal database badla to ek jagah. **Ye chhote app me bhi achhi aadat** hai.`]],
  compare:{title:'Data laane ki jagah', head:['Jagah','Tareeka','Kab'], rows:[
    ['Server Component','[[await fetch]] / database seedha','**Zyadatar** — pehla load, SEO'],
    ['Client Component','TanStack Query / [[useEffect]]','Live, baar-baar, user ke kaam par'],
    ['Server Action','Form/button se mutation','Likhna/badalna'],
    ['Route Handler','[[GET]] endpoint','Bahar ke clients']]},
  before:[['server-vs-client-components','Kaun sa component kahan.'],['fetch-api','[[fetch]] ka aadhaar.'],['promises','[[Promise.all]].'],['tanstack-query','Client me data ka auzaar.'],['useeffect-async','Purana tareeka jo ye hata deta hai.']],
  after:[['nextjs-fetch-caching','Data ko yaad rakhna.'],['generate-static-params','Static pages.'],['nextjs-server-actions','Data badalna.'],['prisma-nextjs','Database se seedha.']] },

'nextjs-fetch-caching': {
  deep:[
    ['Cache ki parat ek tasveer me', `**(1) Request Memoization:** ek hi render me same [[fetch]] dobara likha to request ek hi. **(2) [["use cache"]] entries:** function/component ka nateeja server par (default memory me; [["use cache: remote"]] se bahar). **(3) Static shell:** build par bana HTML, jisme cached hissa shamil hai. **(4) Client cache:** browser me dekhe/prefetch kiye routes kuch der ([[cacheLife]] ka [[stale]] isse jude). Isliye "purana kyun dikh raha" par pehle pucho: **kaunsi parat?**`],
    ['"Purana dikh raha hai" ka debugging kram', `(1) [[npm run build && npm start]] par dohrao. (2) Data function me [["use cache"]] hai? Kaunsa [[cacheLife]]? (3) [[cacheTag]] ka naam aur [[updateTag]]/[[revalidateTag]] ka naam **bilkul same**? (4) Mutation Server Action me hai? (5) Hard refresh par naya aata hai to browser ka cache. (6) Kai instances/serverless me memory cache alag-alag hota hai. (7) Purane project me [[cacheComponents]] off ho to [[fetch]] ke [[cache]]/[[revalidate]] options dekho.`]],
  compare:{title:'Invalidate karne ke tareeke', head:['API','Asar','Kahan bula sakte'], rows:[
    ['[[updateTag]]','Turant expire','Server Action'],
    ['[[revalidateTag(tag, "max")]]','Purana dikhao, peeche naya','Action, Route Handler'],
    ['[[revalidatePath]]','Us path ka cache','Action, Route Handler'],
    ['[[router.refresh()]]','Browser dobara maangta hai','Client Component']]},
  before:[['nextjs-server-data-fetching','[[fetch]] server me.'],['cache-api','Browser ke cache ka vichaar.'],['caching-with-redis','Cache-Control ka vichaar.'],['tanstack-query','Client cache ka vichaar.']],
  after:[['generate-static-params','Build par pages.'],['cache-components-ppr','Static shell + streaming.'],['nextjs-server-actions','Mutation ke baad invalidation.'],['core-web-vitals','Cache = tez page.']] },

'generate-static-params': {
  deep:[
    ['Build par kya hota hai: pages ka banna aur bundle ki dekhbhaal', `[[next build]] chalne par Next.js [[generateStaticParams]] **bulata** hai, har item par page **render karke** HTML/RSC file **bana leta**. 1000 posts → 1000 pages (har ek par data fetch). **Isliye build ka waqt page ginti ke saath badhta.** Bade sites me: (1) **popular hi** build par; (2) **concurrency/timeout** (config) dhyaan; (3) **API ki limit** se bachne ke liye data ek baar laao (helper [[cache]]); (4) [[cacheLife]] se rebuild ke bina taaza. **Fayda ka hisaab:** static page **CDN se** milte hain — server ka kharch lagbhag **zero**, raftaar **sabse tez.**`],
    ['Static, dynamic aur on-demand: teen tareeke ka milaan', `**Build par:** [[generateStaticParams]] me jo slug diye. **On-demand:** baaki slug pehli request par serve. **Taazagi:** data par [[cacheLife]], turant badlav ke liye [[cacheTag]] + [[updateTag]]/[[revalidateTag]]. **User-wise hissa:** [[<Suspense>]] ke andar request par. Sawaal pucho: kitne pages, kitni jaldi badalte hain, user ke hisaab se alag to nahi?`]],
  compare:{title:'Dynamic route ke tareeke', head:['Tareeka','Pages kab bante','Kab'], rows:[
    ['Saare slug [[generateStaticParams]] me','Build par','Chhoti tay list'],
    ['Sirf popular slug','Baaki request par','Badi site'],
    ['+ [["use cache"]] / [[cacheLife]]','Data samay par taaza','Badalta content'],
    ['User-wise data','Har request (Suspense me)','Dashboard, cart']]},
  before:[['route-params-search-params','Dynamic segment.'],['nextjs-file-routing','[[[slug]]] folder.'],['nextjs-fetch-caching','[["use cache"]] aur [[cacheLife]].'],['nextjs-server-data-fetching','Data laana.']],
  after:[['nextjs-metadata-api','Har page ka SEO.'],['nextjs-image-component','Page ki images.'],['core-web-vitals','Static = tez LCP.'],['build-saas-dashboard-nextjs','Project me landing/blog.']] },

'nextjs-server-actions': {
  deep:[
    ['Action andar se: ek chhupa hua POST endpoint', `[[\"use server\"]] wale function ke liye Next.js **build par ek chhupa hua endpoint** banata hai (ek **unique action id**). Form submit/function call par browser **[[POST]]** bhejta — body me action id aur arguments. Server function chalata, **nateeja** (aur zaroorat par naya RSC payload — revalidate ke baad naya UI) wapas bhejta. **Isiliye:** (1) **koi bhi us endpoint ko seedha bula sakta** → auth/validation zaroori. (2) Arguments/return **serializable** hone chahiye. (3) Actions **ek-ek karke queue** hote hain. (4) **Closure me bhari value** (server ke andar banaya function jo kuch capture kare) encrypt hoti — par phir bhi **secret par bharosa nahi** karo.`],
    ['Galti/loading/optimistic ka sahi pattern', `**Galti:** **expected** galti (validation, \"email pehle se hai\") ko **value ki tarah lautao** ([[{ error }]]) — [[useActionState]] se form me dikhao. **Anokhi** galti (database gira) **throw** — [[error.tsx]] pakdega. **Loading:** [[useFormStatus]] ([[pending]]) ya [[useActionState]] ka teesra return. **Optimistic:** [[useOptimistic]] — turant naya item dikhao, action ke baad asli data. **Reset:** safal hone par form saaf karo (key badal kar ya [[ref.reset()]]). **Accessibility:** error [[role="alert"]] aur field se [[aria-describedby]].`]],
  compare:{title:'Mutation ke tareeke', head:['Tareeka','Code','Kab'], rows:[
    ['Server Action','**Kam** — form [[action]]','Apne app ke form/button'],
    ['Route Handler + [[fetch]]','Zyada — endpoint + client code','Bahar ke clients, webhook, public API'],
    ['Client [[fetch]] + TanStack Query mutation','Zyada, par flexible','Bahut interactive/optimistic, ya alag backend'],
    ['Purana [[onSubmit]] + [[fetch]]','Sabse zyada','Seekhne ke liye']]},
  before:[['nextjs-server-data-fetching','Data padhna.'],['server-vs-client-components','\"use server\" vs \"use client\".'],['react-hook-form','Form ka dusra tareeka.'],['zod-validation','Server par validation.'],['accessible-forms','Form ki accessibility.']],
  after:[['nextjs-route-handlers','Bahar ke clients ke liye.'],['authjs-nextauth','Action me auth.'],['prisma-nextjs','Action me database.'],['build-saas-dashboard-nextjs','Project ke actions.']] },

'nextjs-route-handlers': {
  deep:[
    ['Handler ka jeevan: request se response tak', `Request aane par Next.js [[route.ts]] ka method-naam wala function (jaise [[POST]]) bulata hai, [[Request]] deta hai. Tum [[await request.json()]] se body padhte ho (**ek hi baar** — stream ek baar padhi jaati), validate karte ho, kaam, [[Response]]. **Stream:** [[new Response(stream)]] — badi file ya live data (SSE) tukdo me. **Headers/cookies:** [[Response]] me [[Set-Cookie]]. **Caching:** [[GET]] static ho sakta jab koi dynamic cheez na ho. **Runtime:** Node (default) ya Edge ([[export const runtime = "edge"]]) — Edge me Node ki library nahi chalti.`],
    ['REST API ke achhe niyam (Backend unit ka pehla swaad)', `**Naam:** [[/api/notes]] (sangya, bahuvachan), kriya nahi ([[/api/getNotes]] nahi). **Method ka matlab:** [[GET]] padho (badlav nahi), [[POST]] naya, [[PUT/PATCH]] badlo, [[DELETE]] hatao. **Status code** sahi. **Error ka ek roop:** [[{ error: { code, message } }]]. **Page** ([[?page=&limit=]]), **filter** ([[?q=]]). **Version** ([[/api/v1]]) bade API me. **Suraksha:** auth, validation, rate limit, CORS sirf zaroori origins ko. Poori kahani **Unit 2 (Backend)** me.`]],
  compare:{title:'Handler vs Action', head:['Pehlu','Route Handler','Server Action'], rows:[
    ['Kaun bulaye','**Koi bhi** (HTTP)','Apne app ka UI'],
    ['Format','[[Request]]/[[Response]], JSON','Function + [[FormData]]/args'],
    ['Kab','Mobile app, webhook, public API, file/stream','Form/button mutation'],
    ['Type-safety (client se)','Haath se','**Seedhi**'],
    ['GET ho sakta?','**Haan**','Nahi (POST)']]},
  before:[['nextjs-server-actions','Apne app ki mutation.'],['fetch-api','Client ka [[fetch]].'],['cors','CORS.'],['fetch-post','POST aur methods.'],['zod-validation','Input jaanch.']],
  after:[['authjs-nextauth','[[/api/auth]] bhi ek handler.'],['prisma-nextjs','Handler me database.'],['build-saas-dashboard-nextjs','Stripe webhook.'],['build-blog-rest-api','Poora API design.']] },

'nextjs-image-component': {
  deep:[
    ['Optimization pipeline: request se chhoti image tak', `[[<Image src="/chai.jpg" width={600} height={400} />]] ek [[<img srcset=...>]] banata hai jiske URL [[/_next/image?url=...&w=640&q=75]] hain. Browser apni screen ke hisaab se ek chunta. Pehli baar **Next.js server** original image laata, **chhoti karta (resize)**, **WebP/AVIF me badalta (browser ke [[Accept]] header ke hisaab se)**, **cache karta**, aur bhejta. Agli baar **cache se**. **Isliye:** (1) pehli request dheemi, baad me tez. (2) **Server/CPU/kharcha** lagta. (3) **Bahar ke URL** ki [[remotePatterns]] se ijazat. (4) Static export ([[output: "export"]]) me ye server nahi — [[unoptimized]] ya alag loader chahiye.`],
    ['Image aur Core Web Vitals: LCP aur CLS ka seedha rishta', `**LCP (Largest Contentful Paint):** page ka sabse bada hissa (aksar hero image) **kitni jaldi dikha.** Sudhaar: hero par [[priority]] (preload), sahi size ([[sizes]]), naya format, CDN. **CLS (Cumulative Layout Shift):** image aane par **layout kood** jaata (user galat jagah click). Sudhaar: [[width]]/[[height]] (ya [[fill]] + container size) — **pehle se jagah.** **INP/TBT** par bhi asar: bhaari image decode se. **Napo:** Lighthouse / PageSpeed Insights / DevTools Performance. **Optimization ka aadha kaam sahi [[sizes]] aur [[priority]] hai.**`]],
  compare:{title:'Image lagane ke tareeke', head:['Tareeka','Auto resize/format','Lazy','Kab'], rows:[
    ['[[<img>]]','Nahi','[[loading="lazy"]] haath se','Chhota icon/SVG'],
    ['[[<img srcset sizes>]]','Haath se banao','Haath se','Plain HTML me responsive'],
    ['[[next/image]]','**Haan, automatic**','**Default**','Next.js me zyadatar images'],
    ['CSS [[background-image]]','Nahi','Nahi','Sirf sajaavat']]},
  before:[['images-alt-srcset','[[srcset]] aur [[sizes]] ki neev.'],['alt-text-best-practices','[[alt]].'],['nextjs-env-variables','Image domains config.']],
  after:[['nextjs-metadata-api','OG image.'],['build-saas-dashboard-nextjs','Project ke images.'],['core-web-vitals','LCP/CLS naapna.']] },

'nextjs-metadata-api': {
  deep:[
    ['Metadata ka merge aur resolve: kaun jeeta', `Next.js har route ke liye metadata **parent se bachche tak** merge karta: root [[layout]] → nested [[layout]] → [[page]]. **Niyam:** same **key** par **bachcha jeetta** ([[title]], [[description]]). **Nested object** ([[openGraph]], [[twitter]]) **poora badalta**, andar se merge **nahi**. **[[generateMetadata]]** me doosra argument [[parent]] ([[await parent]]) se upar ka metadata padhke **badha** sakte (jaise parent ki images ke saath apni). **Title:** [[template]] sirf **neeche ke segments** par lagta, usi segment ke [[title]] par nahi. Final [[<head>]] **server par HTML me** aata hai — isliye crawler ko JS ke bina dikhta.`],
    ['SEO ka poora chitra: metadata sirf ek hissa', `**Technical:** [[sitemap.xml]], [[robots.txt]], canonical, tez load (Core Web Vitals), mobile-friendly, HTTPS. **Content:** ek [[h1]], saaf headings, achha [[alt]], andar ke links. **Structured data (JSON-LD):** [[<script type="application/ld+json">]] se Google ko bataana (product, article, FAQ) — **rich results** (star, price). Next.js me ise server component me render karte hain (aur [[<` + `/` + `script>]] me [[<]] ko escape karo — XSS se bachav; verify docs). **Soch:** SEO = **Google ko aasaani + user ko faayda.** Chhal se nahi, **sahi HTML aur tez page** se.`]],
  compare:{title:'Metadata dene ke tareeke', head:['Tareeka','Kab','Dhyan'], rows:[
    ['[[export const metadata]]','Fixed (home/about)','Server file, ek hi tareeka'],
    ['[[generateMetadata]]','Data par nirbhar (post/product)','[[params]] await; same fetch dohrav nahi'],
    ['File: [[opengraph-image]], [[icon]], [[sitemap.ts]], [[robots.ts]]','Images/sitemap','Folder me rakho, Next.js tags jodta'],
    ['[[next/head]]','**Purana (Pages Router)**','App Router me nahi']]},
  before:[['meta-tags','HTML ke meta tags.'],['nextjs-file-routing','Layout/page files.'],['generate-static-params','Static pages.'],['nextjs-server-data-fetching','[[generateMetadata]] me data.']],
  after:[['nextjs-image-component','OG image aur cover.'],['build-saas-dashboard-nextjs','Project ka SEO.'],['core-web-vitals','SEO + speed.']] },

'nextjs-middleware': {
  deep:[
    ['Proxy ka sthaan: request ki zanjeer me kahan', `Kram (saada roop): [[next.config]] ke [[headers]] aur [[redirects]] → **proxy** → [[rewrites]] (beforeFiles) → filesystem routes → baaki rewrites → response. Proxy page se **pehle** chalta hai, isliye jaldi faisla kar sakta hai; par har matching request par chalta hai, to kaam chhota rakho. Sirf Edge runtime ki zaroorat ho to hi purani [[middleware.ts]] rakhne ki baat aati hai.`],
    ['Auth me proxy ki sahi aur galat jagah', `**Sahi:** session cookie hai ya nahi dekh kar [[/login]] bhejna. **Galat:** proxy ko **akeli suraksha** maanna. Server Function ek POST hai jo us page ke raaste par jaata hai; matcher ne wo raasta chhoda to proxy chalega hi nahi. Cookie ka hona uska sahi hona bhi nahi. **Niyam:** proxy = pehla filter; suraksha = data wali jagah.`]],
  compare:{title:'Redirect/rewrite ke tareeke', head:['Tareeka','Kab chalta','Kab'], rows:[
    ['[[next.config]] [[redirects()]]','Proxy se pehle','**Fixed** purana URL → naya'],
    ['[[next.config]] [[rewrites()]]','Config','Fixed alias'],
    ['Proxy','Har matching request par','**Request ke hisaab se** (cookie/header)'],
    ['Page me [[redirect()]]','Render ke andar','Data par nirbhar redirect']]},
  before:[['protected-routes','Guard ka vichaar.'],['cookies','Session cookie.'],['nextjs-file-routing','Routes.'],['nextjs-env-variables','Secrets.']],
  after:[['authjs-nextauth','[[auth]] ke saath guard.'],['build-saas-dashboard-nextjs','Dashboard ka guard.'],['authentication-vs-authorization','Asli suraksha server par.']] },

'nextjs-env-variables': {
  deep:[
    ['Build-time vs run-time: variable kab \"chhap\" jaata hai', `**[[NEXT_PUBLIC_*]]** ki value **build ke waqt JS bundle me text ki tarah chhaap** di jaati ([[process.env.NEXT_PUBLIC_X]] → [[\"https://...\"]]). Isliye: (1) **build ke baad badla to nahi badlega** — dobara build. (2) **Ek hi build ko alag jagah** (staging/prod) chalana ho to [[NEXT_PUBLIC_]] **dikkat** (build par bandh) — wahan runtime config ya server se do. (3) **Dynamic access** ([[process.env[name]]]) client me nahi chalta. **Server variables** ([[DATABASE_URL]]) **run-time** par padhe jaate (dynamic code me), par **static page** ke render me wo **build par** padhe jaate — to **build ke waqt wo variable maujood hona chahiye.** Is farak se kai \"production me kaam nahi karta\" galtiyan aati hain.`],
    ['Secrets ka poora jeevan: rakhna, badalna, leak par kya', `**Rakhna:** local — [[.env.local]]; production — hosting ka secret manager (Vercel env, AWS Secrets Manager, Doppler). **Alag keys** dev/staging/prod. **Kam adhikaar** (least privilege): database user sirf zaroori table/permission. **Badalna (rotate):** niyamit badlo; kisi ke jaane par turant. **Leak par:** (1) **turant chaabi band/badlo** (git history se hataane se kaafi nahi, kyunki copy ho chuki), (2) logs dekho ki galat use hua kya, (3) **secret scanning** (GitHub ka built-in) chalu rakho, (4) [[.gitignore]] aur pre-commit check. **Naya developer:** [[.env.example]] + dastavez. Aur **client ko kabhi secret nahi** — server se kaam karwao.`]],
  compare:{title:'Env file ka matlab', head:['File','Kab load','Git me?'], rows:[
    ['[[.env]]','Hamesha (default)','Haan — **secret nahi**'],
    ['[[.env.local]]','Hamesha (test ko chhodkar)','**Nahi** — secrets'],
    ['[[.env.development]] / [[.env.production]]','Mode ke hisaab se','Haan (secret nahi)'],
    ['[[.env.example]]','Kabhi nahi (sirf dastavez)','**Haan** — naam, bina value']]},
  before:[['localstorage','Browser me kuch rakhna surakshit nahi.'],['zod-validation','Env ki jaanch.'],['nextjs-server-actions','Secret server par.'],['cors','Kaun bula sakta.']],
  after:[['authjs-nextauth','[[AUTH_SECRET]], provider keys.'],['prisma-nextjs','[[DATABASE_URL]].'],['build-saas-dashboard-nextjs','Stripe keys.'],['environment-variables-env-secrets-never-hardcode','Backend me secrets.']] },

'authjs-nextauth': {
  deep:[
    ['OAuth ka safar kadam-ba-kadam (Authorization Code flow)', `(1) User **\"GitHub se login\"** dabata. (2) Tumhara server use **GitHub ke page** par bhejta (saath me [[client_id]], [[redirect_uri]], [[state]] — **CSRF se bachav**). (3) User **GitHub par login** karta aur ijazat deta — **password tumhe nahi milta.** (4) GitHub use **tumhare callback URL** par wapas bhejta ek **chhote code** ke saath. (5) Tumhara **server** wo code + [[client_secret]] GitHub ko deta aur **access token** paata (**server se server**, browser ke bina). (6) Server user ki jaankari (naam/email) leta. (7) Auth.js **session** banata (cookie). **Isliye [[client_secret]] server par** hi rehta; **callback URL** exact milana chahiye (galat to \"redirect_uri mismatch\").`],
    ['JWT cookie andar se aur kab database session', `Auth.js (JWT mode) me session ek **JWE (encrypted token)** hai jo [[httpOnly]] cookie me. Server [[AUTH_SECRET]] se use **kholta/jaanchta** — bina database. **Plus:** tez, sasta, serverless-friendly. **Minus:** (1) **turant logout/ban** mushkil (token expire tak chalega), (2) token me **zyada data** cookie size badhata, (3) user ki taaza ijazat (role badla) **tab dikhegi jab token refresh ho.** **Database session:** har request par DB se session — **turant hata sakte**, role taaza. **Faisla:** chhote/medium app, bina turant-revoke ki zaroorat → JWT. **Bank/admin/sensitive** → database session. Aur **kuch bhi ho — authorization har server jagah** dobara jaancho.`]],
  compare:{title:'Login ke tareeke', head:['Tareeka','Password kaun sambhale','Dhyan'], rows:[
    ['OAuth (Google/GitHub)','**Provider** (tum nahi)','Callback URL, secrets; sabse surakshit shuruaat'],
    ['Credentials (email+password)','**Tum**','Hash (bcrypt/argon2), rate limit, reset flow — jokhim'],
    ['Email magic link','Koi password nahi','Mail delivery, link ki umr'],
    ['Passkeys/WebAuthn','Koi password nahi','Naya, bahut surakshit (verify support)']]},
  before:[['protected-routes','Guard ka vichaar.'],['cookies','Session cookie.'],['nextjs-middleware','Pehla darwaaza.'],['nextjs-env-variables','[[AUTH_SECRET]].'],['nextjs-server-actions','Login Server Action se.']],
  after:[['prisma-nextjs','Adapter aur users DB me.'],['build-saas-dashboard-nextjs','Project ka login.'],['interview-jwt-authentication-access-refresh-flow','Poori kahani.']] },

'prisma-nextjs': {
  deep:[
    ['Prisma andar se: schema → client → query engine → database', `[[schema.prisma]] ko [[prisma generate]] padhta aur **ek type-safe client** ([[node_modules/.prisma/client]]) banata — isliye schema badalne par **dobara generate** chahiye (migrate dev ye karta). Tumhari [[prisma.note.findMany(...)]] query ko client **query engine** ke saath SQL me badalta (naye versions me engine ka tareeka badla — verify) aur **driver** se database bhejta. **Type-safety** schema se aati: [[select]] me jo field likha wahi return type me. **Fayda:** galat naam editor me pakda. **Nuksaan:** schema aur database ko **sync** rakhna (migrations).`],
    ['Migration ki anushaasan aur galtiyan jo jaan leti hain', `**Migration = database ka git.** Niyam: (1) schema badlo → [[migrate dev]] → **migration file git me**. (2) **Kabhi database haath se mat badlo** (drift). (3) **Production** par sirf [[migrate deploy]]. (4) **Khatarnak badlav** (column hatana/naam badalna) = **data jaata** — pehle naya column jodo, data le jao, phir purana hatao (**expand-contract**), aur **backup** pehle. (5) **Index** ([[@@index]]) wahan jahan [[where]] karte (jaise [[userId]]) — warna badi table par **dheema.** (6) **N+1** ([[for]] loop me query) se bacho — [[include]]/[[select]] ya ek query. (7) **Transaction** jahan kai likhai saath ya bilkul nahi. **Kal ka khud ko dhanyavaad** — migrations saaf rakho.`]],
  compare:{title:'Database se baat karne ke tareeke', head:['Tareeka','Type-safety','Kab'], rows:[
    ['Raw SQL ([[pg]] driver)','Nahi (haath se)','Jatil query, poora control'],
    ['Query builder (Kysely)','Achhi','SQL jaisa par type-safe'],
    ['ORM (Prisma)','**Bahut achhi**','Zyadatar apps — aasaan, migration'],
    ['ORM (Drizzle)','**Bahut achhi, SQL jaisa**','Halka, SQL pasand to (verify)']]},
  before:[['nextjs-server-data-fetching','Server me data.'],['nextjs-env-variables','[[DATABASE_URL]].'],['promises','[[await]].'],['zod-validation','Input jaanch.'],['authjs-nextauth','Users/adapter.']],
  after:[['build-saas-dashboard-nextjs','Project ka database.'],['relational-model-tables-rows-columns-primary-foreign-keys','SQL aur design.'],['react-typescript-components','Prisma ke types.']] },

'build-saas-dashboard-nextjs': {
  deep:[
    ['Architecture ka naksha: request se database tak', `**Browser** → **proxy** (cookie hai? pehla darwaaza) → **layout** ([[app/(app)/layout.tsx]]: [[auth()]], sidebar) → **page** (Server Component: [[Promise.all]] se Prisma queries, [[userId]] filter) → HTML+RSC browser ko. **Likhna:** form → **Server Action** (auth → Zod → plan seema → Prisma → [[revalidatePath]]). **Paisa:** [[Upgrade]] button → Action → **Stripe Checkout** (hosted) → user Stripe par → **webhook** ([[/api/stripe/webhook]], signature) → [[plan = PRO]] → user wapas dashboard par naya plan dekhta. **Sab jagah** server-side jaanch; **client par sirf UI.** Isi naksha se tum koi bhi SaaS (CRM, invoice, booking) bana sakte ho.`],
    ['Launch ke baad: asli product ki baatein', `(1) **Monitoring:** Sentry (errors), uptime check, logs. (2) **Backup:** database ka daily backup aur **restore ka abhyas.** (3) **Migrations ka dar:** production me badlav chhote aur ulte jaa sakne waale. (4) **Rate limit/abuse:** login, API par. (5) **Privacy:** user ka data — kitna rakhte, kaise hatate (**data hataane ka option**), privacy policy; **India me DPDP Act** ki jaankari (verify). (6) **Paisa:** refund, failed payment, invoice, GST (verify, vyavsaay ke hisaab se). (7) **Support:** email/chat. (8) **Metrics:** kitne signup, kitne Pro (analytics). **Sabse zaroori:** pehle **kuch log istemaal karein**, phir sudhaaro — mukammal ka intezaar mat karo.`]],
  compare:{title:'Is project me kaun kya sambhalta', head:['Cheez','Kaun','Kahan'], rows:[
    ['Login/session','Auth.js','[[auth.ts]], [[proxy.ts]], har page/action'],
    ['Data','Prisma + PostgreSQL','Server Components, Actions'],
    ['Likhna (customer, entry)','Server Actions + Zod','[[features/*/actions.ts]]'],
    ['Paisa/plan','Stripe Checkout + webhook','[[/api/stripe/webhook]] (signature)'],
    ['Secrets','Env variables','[[.env.local]] / hosting dashboard'],
    ['Guard','Proxy + page + action','Teen jagah']]},
  before:[['nextjs-server-actions','Mutations.'],['nextjs-route-handlers','Webhook.'],['nextjs-middleware','Pehla guard.'],['authjs-nextauth','Login.'],['prisma-nextjs','Database.'],['nextjs-env-variables','Secrets.'],['nextjs-server-data-fetching','Dashboard ka data.']],
  after:[['react-typescript-components','Is project ko typed banana.'],['testing-pyramid-frontend','Playwright/Vitest se tests.'],['core-web-vitals','Dashboard ki raftaar.'],['express-app-setup-listen-port','Is par gehra backend.']] },
};
