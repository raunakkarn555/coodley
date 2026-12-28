// Extra depth for Stage 1.5 ke naye topics — React 19 / Next.js 16 (keyed by slug)
module.exports = {
'react-19-actions': {
  deep:[
    ['Action andar se: transition hi asli engine hai', `React 19 me [[startTransition]] ke andar [[async]] function de sakte ho. Jab tak wo chal raha hai, React us transition ko **pending** maanta hai; isi par [[isPending]], [[useFormStatus]] aur [[useOptimistic]] teeno tike hain. [[<form action={fn}>]] aur [[useActionState]] ka [[formAction]] ye transition tumhare liye khud shuru karte hain. Ek baareeki: [[await]] ke **baad** wala [[setState]] abhi apne aap transition nahi maana jaata, isliye use dobara [[startTransition]] me lapetna padta hai.`],
    ['Kab Actions, kab koi library', `Seedha form, ek save button, like toggle: Actions kaafi hain. Jab **har field par live validation**, field arrays ya bade wizard ho to form library (React Hook Form) aaram deti hai. Aur server ka data **cache, retry, refetch** karna ho to TanStack Query jaisi library ka kaam alag hai; Actions cache nahi karte.`]],
  compare:{title:'Teen hooks, teen sawaal', head:['Hook','Sawaal','Kahan se'], rows:[
    ['[[useActionState]]','Natija kya aaya, chal raha hai?','react'],
    ['[[useFormStatus]]','Upar wala form bhej raha hai?','react-dom'],
    ['[[useOptimistic]]','Jawab se pehle kya dikhaun?','react']]},
  before:[['controlled-vs-uncontrolled-inputs','Form aur [[FormData]] ki samajh.'],['usestate','State ke bina ye hooks ajeeb lagenge.'],['useeffect-async','Loading/error haath se sambhalne ka purana tareeka.']],
  after:[['nextjs-server-actions','Yahi hooks Server Action ke saath.'],['use-hook-suspense-data','Data padhne wali taraf: [[use()]].'],['tanstack-query','Server data aur optimistic updates library ke saath.']] },

'you-might-not-need-an-effect': {
  deep:[
    ['Effect ek "bahar ki duniya" ka darwaaza hai', `Effect ka kaam React ko **bahar ki cheez** se jodna hai: network, timer, browser API, koi non-React widget. Agar jodne ko bahar kuch hai hi nahi (sirf props aur state), to Effect ki zaroorat nahi. Sawaal pucho: **"ye code kyun chal raha hai?"** Kyunki component **screen par dikha** to Effect; kyunki user ne **kuch kiya** to event handler; kyunki ye value **nikalni hai** to render.`],
    ['Effect se derived state me kharabi kya hai', `[[useEffect(() => setFull(first + " " + last), [first, last])]] likho to React pehle **purani** [[full]] ke saath render karke screen banata hai, phir Effect chalta hai, phir **dobara render**. Ek jhalak galat UI, ek faltu render, aur ek dependency array jo bhoolne par chupchap tootta hai. Render me [[const full = first + " " + last]] me ye teeno nahi.`]],
  compare:{title:'Kahan likhein', head:['Kaam','Sahi jagah'], rows:[
    ['Props/state se value nikalna','Render me (bhaari ho to [[useMemo]])'],
    ['Button dabne par request bhejna','Event handler'],
    ['Naye item par saari state reset','[[key]]'],
    ['Chat server se judna','Effect (cleanup ke saath)'],
    ['Browser store ko padhna','[[useSyncExternalStore]]']]},
  before:[['useeffect','Effect kab chalta hai.'],['usestate','State aur render ka rishta.'],['usememo','Bhaari hisaab yaad rakhna.']],
  after:[['lifting-state-up','State sahi jagah rakhna.'],['react-compiler','Memoization automatic.'],['activity-and-useeffectevent','Effect ke andar taaza value.']] },

'lifting-state-up': {
  deep:[
    ['React state ko kiske saath yaad rakhta hai', `State component ke **naam** se nahi, **tree me uski jagah** se judi hoti hai. Usi jagah usi type ka component dobara aaya to state **bachi** rehti hai, chahe props badal gaye hon. Jagah badli, type badla ya **[[key]]** badli to React purana hata kar **naya** banata hai. Isliye [[<Form key={contactId} />]] "dusre contact par form saaf karo" ka sabse saaf tareeka hai, aur isi wajah se component ko kisi component ke **andar define** karna state udaa deta hai.`],
    ['Controlled ya uncontrolled component', `Jab state **parent** ke paas hai aur child ko [[value]] + [[onChange]] milta hai, child **controlled** hai: parent jaisa chahe waisa. Jab child apni state khud rakhta hai, wo **uncontrolled** hai: istemaal aasaan, par parent beech me nahi bol sakta. Shared library component aksar dono dete hain ([[value]] ya [[defaultValue]]).`]],
  compare:{title:'State kahan rakhein', head:['Kaun use karta hai','Jagah'], rows:[
    ['Sirf ek component','Usi ke andar'],
    ['Do bhai component','Sabse paas wale saanjhe parent me'],
    ['Door-door ke bahut component','Context ya store'],
    ['Reload/share par bhi chahiye','URL'],
    ['Server ka data','Query cache / server']]},
  before:[['usestate','State banana.'],['props','Parent se child tak data.'],['list-rendering-keys','[[key]] ka asli kaam.']],
  after:[['usecontext','Prop drilling ka hal.'],['server-vs-client-state','Bade app me state ka naksha.'],['zustand','Global state store.']] },

'react-compiler': {
  deep:[
    ['Compiler karta kya hai', `Build ke waqt ye tumhara component padhta hai aur andar ki values, JSX aur functions ko **cache** karne wala code jod deta hai, waisa hi jaisa tum [[useMemo]]/[[useCallback]]/[[React.memo]] se karte, par **har jagah aur dependency bhoole bina**. Ye tabhi kar sakta hai jab code **Rules of React** maane: render saaf (pure) ho, props/state mutate na ho, hooks upar ke level par hon. Jahan shak ho, wahan component ko **chhod** deta hai.`],
    ['Purane memo code ka kya karein', `Turant hatane ki zaroorat nahi. Naye code me pehle saada likho; [[useMemo]]/[[useCallback]] tab rakho jab value ki pehchaan par **kuch aur tika** ho (jaise effect dependency) aur tumhe pakka control chahiye. Purane manual memo hatane se pehle Profiler aur test se jaancho.`]],
  compare:{title:'Haath se vs Compiler', head:['Baat','Manual memo','React Compiler'], rows:[
    ['Kaun likhta hai','Tum','Build tool'],
    ['Dependency bhool','Ho sakti hai','Compiler khud nikalta hai'],
    ['Rules tootne par','Chupchap bug','Component chhod deta hai'],
    ['Dheema algorithm','Theek nahi karta','Theek nahi karta']]},
  before:[['usememo','Memo kya hota hai.'],['react-memo','Re-render kyun rukta hai.'],['rules-of-hooks','Compiler inhi niyamon par tika hai.']],
  after:[['react-performance','Asar naapna.'],['you-might-not-need-an-effect','Saaf render likhne ki aadat.']] },

'use-hook-suspense-data': {
  deep:[
    ['Suspend hona kya hai', `[[use(promise)]] ko promise **abhi pending** mila to React us component ka render **rok** deta hai, upar ki sabse nazdeeki [[Suspense]] ka fallback dikhata hai, aur promise poora hone par **dobara render** karta hai. Isiliye promise **wahi** (cached) hona chahiye: har render par naya promise bana to wo hamesha "pending" rahega aur fallback kabhi nahi hatega.`],
    ['use() akela data library nahi hai', `[[use()]] sirf **padhta** hai. Cache kab saaf ho, dobara kab laana ho, retry, dedupe: ye sab kisi aur ko karna hai. Isliye asli app me promise **framework** (Next.js Server Component se prop) ya **TanStack Query** ([[useSuspenseQuery]]) se aata hai. Haath ka Map-cache seekhne ke liye theek hai, production ke liye kam.`]],
  compare:{title:'Data laane ke tareeke', head:['Tareeka','Loading/Error kahan','Kab'], rows:[
    ['[[useEffect]] + state','Component ke andar haath se','Chhota, seekhne wala kaam'],
    ['[[use()]] + [[Suspense]]','Boundary me','Promise framework/cache se mile'],
    ['TanStack Query','Hook ya boundary','Cache, refetch, mutation chahiye']]},
  before:[['code-splitting-lazy-suspense','Fallback boundary.'],['error-boundaries','Rejection kaun pakadta hai.'],['useeffect-async','Purana tareeka.']],
  after:[['nextjs-streaming-hydration','Server se streaming.'],['server-vs-client-components','Server Component promise de sakta hai.'],['tanstack-query','Poora data layer.']] },

'activity-and-useeffectevent': {
  deep:[
    ['Activity: chhupaya gaya, mitaya nahi', `[[mode="hidden"]] me React DOM ko [[display: none]] karta hai aur us hisse ke **Effects ko saaf** kar deta hai, jaise component hata ho; par **state aur DOM** bachaye rakhta hai. Wapas [[visible]] hone par Effects dobara chalte hain. To subscription band ho jaati hai, par tumhara likha text wahin milta hai. Dhyan: [[<video>]] jaisa DOM element chhupne par khud nahi rukta, uske liye Effect cleanup me [[pause()]] karo.`],
    ['useEffectEvent: Effect ke andar ka "event"', `Effect me kuch hissa **kab chalana hai** tay karta hai (jaise [[roomId]] badla), aur kuch hissa **us waqt ki value** padhta hai (jaise theme). Doosre hisse ko [[useEffectEvent]] me nikalo: wo hamesha taaza value dekhta hai, aur Effect usse dobara nahi chalta. Ise sirf Effects (ya doosre Effect Event) ke andar se bulao, render me nahi, aur kisi ko prop me mat do.`]],
  compare:{title:'Chhupane ke tareeke', head:['Tareeka','State','Effects'], rows:[
    ['[[cond && <X />]]','Mit jaati hai','Saaf'],
    ['CSS [[display: none]]','Bachi','Chalte rehte hain'],
    ['[[<Activity mode="hidden">]]','Bachi','Saaf, wapas aane par dobara']]},
  before:[['useeffect','Effect aur cleanup.'],['conditional-rendering','Hata kar chhupana.'],['useref','Purana "latest ref" jugaad.']],
  after:[['cache-components-ppr','Next.js navigation me Activity.'],['code-splitting-lazy-suspense','Zaroorat par load karna.']] },

'nextjs-streaming-hydration': {
  deep:[
    ['Streaming me kya-kya aata hai', `Server pehle **shell** bhejta hai: layout, static hissa aur har [[Suspense]] ka fallback. Jaise-jaise koi boundary ka data ready hota hai, server usi response me uska HTML aur ek chhota script bhejta hai jo fallback ko **badal** deta hai. React boundaries ko **alag-alag hydrate** kar sakta hai, aur user jis hisse par click kare use pehle. Isliye boundary soch kar rakhna speed aur UX dono hai.`],
    ['Hydration mismatch dhoondhne ka tareeka', `Development me error overlay **server aur client ka fark** dikhata hai; pehle wo padho. Phir teen sawaal: (1) render me time/random/browser API? (2) HTML nesting sahi? (3) extension band karke incognito me bhi aata hai? Production me sirf chhota error code dikhta hai, isliye dev me reproduce karo.`]],
  compare:{title:'Loading ke tareeke', head:['Tareeka','Kya dhakta hai'], rows:[
    ['[[loading.tsx]]','Poora route segment'],
    ['[[<Suspense>]]','Sirf chuna hua hissa'],
    ['Client state spinner','JS aane ke baad wala fetch']]},
  before:[['code-splitting-lazy-suspense','Boundary kya hai.'],['server-vs-client-components','Kya server par chalta hai.'],['nextjs-server-data-fetching','Server par data laana.']],
  after:[['cache-components-ppr','Static shell + streaming.'],['nextjs-file-routing','[[error.tsx]] aur [[loading.tsx]] files.']] },

'cache-components-ppr': {
  deep:[
    ['Build ke waqt Next.js kya sochta hai', `[[next build]] har route ko **chalane ki koshish** karta hai. Jo saada hai ya [["use cache"]] me hai, wo **shell** me likh deta hai. Jahan request-wali cheez ya uncached kaam mile, wahan upar ki [[Suspense]] ka fallback rakh deta hai. Boundary na mile to **error**, taaki galti se poora page dheema na ban jaaye.`],
    ['ISR aur purane route configs se rishta', `Pehle route-level [[export const revalidate]] se **poore page** ko taaza karte the. Ab lifetime **data ya component** par [[cacheLife]] se lagti hai, aur [[cacheTag]] + [[updateTag]]/[[revalidateTag]] se on-demand. Purana model [[cacheComponents]] off rakhne par ab bhi chalta hai, to dono padhna aana chahiye.`]],
  compare:{title:'Page ke hisse', head:['Hissa','Kaise pehchaane','Kab banta hai'], rows:[
    ['Static','Saada JSX','Build'],
    ['Cached','[["use cache"]]','Build/revalidate'],
    ['Dynamic','[[Suspense]] ke andar request data','Har request']]},
  before:[['nextjs-fetch-caching','[["use cache"]] aur [[cacheLife]].'],['nextjs-streaming-hydration','Suspense boundary.'],['generate-static-params','Dynamic routes prerender.']],
  after:[['nextjs-server-actions','Badlav aur invalidation.'],['nextjs-deployment','Live karna.'],['activity-and-useeffectevent','[[<Activity>]] ka asar.']] },

'nextjs-deployment': {
  deep:[
    ['Build ke waqt aur chalne ke waqt', `Build **ek baar** hota hai, chalta **baar-baar**. Jo value build me JS me chhap gayi ([[NEXT_PUBLIC_]], prerendered pages) wo container badalne se nahi badalti. Isliye staging aur production ke public values alag hain to **alag build**, ya public value ko server se request par do. Server secrets runtime par hi padho.`],
    ['Vercel ya apna server', `Vercel par CDN, preview deploy, image optimization aur cache ka intezaam bana-banaya hai; badle me platform ke niyam aur bill. Docker par poora control aur kahin bhi chalane ki aazadi; badle me HTTPS, scaling, logs, updates **tumhari** zimmedari. Netlify, Cloudflare jaise platforms ke apne Next.js integrations hain; unke supported features ka page padh lo.`]],
  compare:{title:'Deploy ke raaste', head:['Raasta','Aapko kya karna','Kab'], rows:[
    ['Vercel','Repo jodo, env bharo','Jaldi aur kam ops'],
    ['Docker','Image, server, HTTPS','Apna infra chahiye'],
    ['Node server','[[next build]] + [[next start]]','Ek VPS'],
    ['Static export','HTML files host karo','Server feature nahi chahiye']]},
  before:[['nextjs-env-variables','Env ke niyam.'],['nextjs-server-actions','Server par chalne wala code.'],['cache-components-ppr','Cache kahan rehta hai.']],
  after:[['nextjs-font-link-navigation','Speed ke chhote auzaar.'],['nextjs-metadata-api','Live site ka SEO.']] },

'nextjs-font-link-navigation': {
  deep:[
    ['Prefetch ka hisaab', `Production me [[<Link>]] screen par aate hi Next.js us route ka kuch hissa **pehle se** le aata hai, isliye click turant lagta hai. Bahut saare links wali list me ye bandwidth kha sakta hai; wahan [[prefetch={false}]] soch sakte ho. Dev mode me prefetch nahi hota, to speed ki jaanch [[next build && next start]] par karo.`],
    ['Server props ya client hooks', `Filter/pagination ka data **server** par laana hai to page ke [[searchParams]] prop se lo. Sirf UI (active tab, client filter) ke liye [[useSearchParams]]. Dono taraf se ek hi cheez padhna aur alag state me rakhna mat; URL hi sach hai.`]],
  compare:{title:'Kaunsa hook kya deta hai', head:['Hook','Milta hai','Example'], rows:[
    ['[[usePathname]]','Path','[[/blog/chai]]'],
    ['[[useSearchParams]]','Query (read-only)','[[?q=adrak]]'],
    ['[[useParams]]','Dynamic segments','[[{ slug: "chai" }]]'],
    ['[[useRouter]]','Navigate karne ke method','[[push("/blog")]]']]},
  before:[['nextjs-file-routing','Route kaise bante hain.'],['server-vs-client-components','[[use client]] kab.'],['route-params-search-params','URL ka data.']],
  after:[['nextjs-image-component','Images bhi optimize.'],['nextjs-metadata-api','Title aur SEO.']] },
};
