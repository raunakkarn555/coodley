// Extra depth for Stage 1.6 · Chapter 1 (Web Performance & Core Web Vitals) · topics 0-15 (keyed by slug)
module.exports = {
'why-performance-matters': {
  deep:[
    ['Speed paise aur bharosa se judi hai', `Dheema page sirf \"thoda irritating\" nahi — **log chhod ke chale jaate hain.** Mobile par bahut se users kuch second me **back dabate** hain. Ecommerce me **conversion**, content me **bounce rate**, search me **page experience** — sab par asar. **Sach:** exact numbers (jaise \"1 s = 7% kam sales\") alag-alag studies ke hain aur purane ho sakte hain — **verify karo** aur apne analytics ke numbers ko tarjeeh do. **Shuruaat ka niyam:** pehle apne users ka data dekho, phir tay karo kitna mehnat.`],
    ['India ka sandarbh: sasta phone aur dheema network', `Bharat me bahut se users **sasti Android CPU** aur **utaar-chadhaav wale 4G** par hote hain. Tumhara laptop + office WiFi **jhoothi tasveer** deta hai. Isliye **mobile + throttle** par naapo. **Data cost** bhi mayne rakhta hai — **bhaari page = users ka data kharch.** Performance yahan **accessibility ka hi ek roop** hai: kam saadhan wale user ko bhi site chalni chahiye.`]],
  compare:{title:'Tez vs dheema page ka asar', head:['Pehlu','Tez page','Dheema page'], rows:[
    ['User ka vyavhaar','Rukta hai, kaam karta hai','Back dabata hai'],
    ['Business','Behtar conversion','Kam conversion'],
    ['SEO','Page experience signal accha','Kamzor'],
    ['Kam saadhan wale user','Kaam karta hai','Chalta hi nahi']]},
  before:[['why-react','React me bada UI banane se performance ki zimmedari badhti hai.']],
  after:[['core-web-vitals','Speed ko naapne ke teen number.'],['measuring-performance-tools','Naapne ke tools.']] },

'core-web-vitals': {
  deep:[
    ['75th percentile ka matlab', `CWV **asli users ke 75th percentile** par judge hota hai: yaani **4 me se 3 users** ko achha anubhav milna chahiye. **Sirf average ya sabse tez users** nahi. Isliye ek-do tez run se \"pass\" mat maano. **Mobile aur desktop alag** judge hote hain.`],
    ['FID se INP kyun', `FID sirf **pehli interaction ki shuruaati deri** naapta tha. **INP** poore session ki **sabse dheemi interaction** ka **poora jawab** (input delay + processing + paint) naapta hai. March 2024 me INP ne FID ki jagah li. **Naya sach batao** — interview me FID ko Core batana galat hai.`]],
  compare:{title:'Teen Core Web Vitals', head:['Metric','Kya naapta hai','Good'], rows:[
    ['LCP','Sabse bada content kab dikha','<= 2.5 s'],
    ['INP','Interaction ka jawab','<= 200 ms'],
    ['CLS','Layout ka kooda','<= 0.1']]},
  before:[['why-performance-matters','Pehle samjho speed kyun zaroori.']],
  after:[['measuring-performance-tools','Inhe kaise naapein.'],['interview-core-web-vitals-improve','Interview jawab.']] },

'measuring-performance-tools': {
  deep:[
    ['Kaun sa tool kab', `**PageSpeed Insights** = field (CrUX) + lab ek saath, sabse pehle. **Lighthouse** = lab audit, sujhaav. **DevTools Performance** = gehri jaanch (long tasks, shifts). **WebPageTest** = asli device/location, waterfall. **web-vitals library** = apna RUM. **Search Console** = poori site ke URL groups. Kaam ke hisaab se chuno; ek tool kaafi nahi.`],
    ['Run-to-run farak', `Lighthouse score **har run me badalta** hai (network, CPU, extensions). Isliye **Incognito me 3 run ka median** lo, aur **same setting** par before/after tulna karo. **Chhote farak (1-3 point) shor** ho sakte hain. Lighthouse ke metric weights version ke saath badalte hain — **verify karo.**`]],
  compare:{title:'Tools ek nazar me', head:['Tool','Data','Kab'], rows:[
    ['PSI','Field + lab','Pehla nazar'],
    ['Lighthouse','Lab','Audit aur sujhaav'],
    ['DevTools Performance','Lab','Kaaran dhoondhna'],
    ['web-vitals / RUM','Field','Lagataar nigrani']]},
  before:[['core-web-vitals','Kya naapna hai.']],
  after:[['lab-vs-field-data','Lab aur field ka farak.'],['practice-lighthouse-audit','Practice audit.']] },

'lab-vs-field-data': {
  deep:[
    ['Lab kyun field se alag', `Lab ek **control wali setting** hai: ek device, ek network, khaali cache. **Field** me hazaaron alag devices, networks, cache, logged-in state, ads, consent banner. Isliye **lab me pass, field me fail** aam hai. **Field sach** hai (ranking isi se), **lab kaaran dhoondhne** ke liye.`],
    ['CrUX ki seema', `CrUX **28-din ka rolling** data hai — sudhaar ka asar **der se** dikhta. **Kam traffic** wali site/URL par data hi nahi hota. Isliye **apna RUM** (web-vitals) lagao jo turant dikhaye. CrUX sirf Chrome users ka hai — ye bhi dhyan rakho.`]],
  compare:{title:'Lab vs Field', head:['Pehlu','Lab','Field (RUM/CrUX)'], rows:[
    ['Data','Ek control run','Asli users'],
    ['Kaam','Debug, reproduce','Sach, ranking'],
    ['Deri','Turant','CrUX: 28 din'],
    ['Kami','Asli duniya nahi','Kaaran nahi batata']]},
  before:[['measuring-performance-tools','Tools.']],
  after:[['critical-rendering-path','Page kaise banta hai.'],['interview-slow-page-debug','Interview me lab-field farak.']] },

'critical-rendering-path': {
  deep:[
    ['Browser ka safar: bytes se pixels', `HTML → **DOM**, CSS → **CSSOM**, dono → **render tree** → **layout** → **paint** → **composite**. **CSS render-blocking** hai (CSSOM ke bina paint nahi). Sync **script parser-blocking** hai. Isliye **critical CSS chhota**, baaki script [[defer]] — pehla paint jaldi.`],
    ['Preload scanner aur late discovery', `Browser ek **preload scanner** chalata hai jo HTML me [[<img>]]/[[<link>]] jaldi dhoondhta hai. **CSS background-image** ya **JS se lagi image** is scanner ko **dikhti nahi** — late milti hai. LCP image ko HTML me [[<img>]] rakho ya [[preload]] karo.`]],
  compare:{title:'Script load ke tareeke', head:['Tareeka','Parse rokta?','Order'], rows:[
    ['Normal [[<script>]]','Haan','Order me'],
    ['[[async]]','Download ke dauran nahi, chalte waqt rokta','Koi order nahi'],
    ['[[defer]]','Nahi','Order me, parse ke baad'],
    ['[[type="module"]]','Nahi (defer jaisa)','Order me']]},
  before:[['lab-vs-field-data','Pehle naapna.']],
  after:[['image-optimisation-performance','Sabse bada bojh aksar images.'],['font-optimisation','Fonts ka rendering par asar.']] },

'image-optimisation-performance': {
  deep:[
    ['Format, size aur priority', `**AVIF/WebP** JPEG se bahut chhote. [[srcset]] + [[sizes]] se **device ke hisaab se size**. **LCP image par lazy nahi**, [[fetchpriority="high"]]; neeche ki images par [[loading="lazy"]]. AVIF support aur savings **verify karo** apne audience ke browsers par.`],
    ['CLS se bachav', `Har image par [[width]]/[[height]] ya [[aspect-ratio]] do taaki jagah pehle se reserve ho. Warna image aane par layout kooda marega. **Decode** ke liye [[decoding="async"]]. CDN image resizing ya Next.js [[Image]] ye sab sambhal leta hai.`]],
  compare:{title:'Image formats', head:['Format','Size','Kab'], rows:[
    ['JPEG','Bada','Purana fallback'],
    ['WebP','Chhota','Aam default'],
    ['AVIF','Sabse chhota','Jahan support ho'],
    ['SVG','Bahut chhota','Icons/logos']]},
  before:[['critical-rendering-path','Resource kab milte hain.'],['alt-text-best-practices','Optimise karte waqt alt bacha ke rakho.']],
  after:[['nextjs-image-component','Next.js ka Image.'],['font-optimisation','Fonts.']] },

'font-optimisation': {
  deep:[
    ['Font ka bojh aur kooda', `Web font **late** aaye to ya text **gayab** (FOIT) ya **badal** jaata (FOUT) — dono me **CLS/LCP** ka khatra. [[font-display: swap]] text turant dikhata; **fallback metrics** ([[size-adjust]], [[ascent-override]]) se kooda kam. **Self-host woff2**, **subset**, **2 weights ya variable font**, aur zaroori font ka [[preload]].`],
    ['Google Fonts ka mol-tol', `Teesri site se font = **extra DNS/connection.** Self-host karna aksar tez. Next.js [[next/font]] ye apne aap karta hai. **Kam fonts, kam weights** — har weight ek file.`]],
  compare:{title:'font-display', head:['Value','Behavior','Risk'], rows:[
    ['block','Text chhupa, phir font','Text der se'],
    ['swap','Fallback turant, phir badle','Thoda kooda'],
    ['optional','Der se aaya to fallback hi','Font kabhi na dikhe']]},
  before:[['critical-rendering-path','Render blocking.']],
  after:[['javascript-cost-bundles','Ab JavaScript ka bojh.'],['interview-core-web-vitals-improve','CLS ke upaay.']] },

'javascript-cost-bundles': {
  deep:[
    ['JS sabse mehnga byte', `1 KB image se **1 KB JS zyada mehnga**: download ke baad **parse, compile, execute** — sasti CPU par bahut dheere. **Bundle analyzer** se dekho kya bhaari hai. **Code splitting** (route-based, [[import()]]), **tree shaking** (named imports), halki libraries (moment → dayjs/Intl).`],
    ['Hydration ki keemat', `SSR page jaldi dikhta par **hydration** par JS chalna padta — tab tak **INP** kharab ho sakta. **Server Components**/islands se client JS kam. **Unused JS** Coverage tab me dekho.`]],
  compare:{title:'JS kam karne ke tareeke', head:['Tareeka','Asar'], rows:[
    ['Code splitting','Pehle load kam'],
    ['Tree shaking','Unused hata'],
    ['Halki library','Seedha size kam'],
    ['Server Components','Client JS kam']]},
  before:[['font-optimisation','Fonts.'],['server-vs-client-components','Server/Client baant.']],
  after:[['react-performance-rerenders','React render ki raftaar.'],['third-party-scripts-cost','Dusron ka JS.']] },

'react-performance-rerenders': {
  deep:[
    ['Pehle naapo, phir memo', `React me dheemapan aksar **bekaar re-render** se. **React DevTools Profiler** se dekho kaun component aur kyun. Sabse pehle **state ko neeche le jao** (colocation), phir [[memo]]/[[useMemo]]/[[useCallback]] **zaroorat par**. Har jagah memo lagana khud overhead hai. React Compiler ka status aur asar **verify karo.**`],
    ['Badi list', `Hazaaron rows ho to **virtualisation** (sirf dikhne wale render). Bhaari kaam [[useTransition]]/[[startTransition]] se taal sakte ho taaki input halka rahe. **Key** sahi rakho.`]],
  compare:{title:'Render kam karne ke tareeke', head:['Tareeka','Kab'], rows:[
    ['State colocation','Pehla upaay'],
    ['memo / useMemo','Naap ke baad'],
    ['Virtualisation','Badi list'],
    ['startTransition','Bhaari update']]},
  before:[['react-memo','Memo ki buniyaad.'],['react-devtools','Profiler.']],
  after:[['caching-and-delivery','Network aur cache.'],['main-thread-long-tasks-inp','Main thread.']] },

'caching-and-delivery': {
  deep:[
    ['Hashed files par lamba cache', `Build ki files ke naam me **hash** ([[app.9f3a.js]]) ho to unhe [[Cache-Control: public, max-age=31536000, immutable]] do. HTML ko **chhota/revalidate** rakho taaki naya deploy turant mile. **CDN** user ke paas se deta, **Brotli** compress, **HTTP/2-3** ek saath files. Early Hints jaise naye features **verify karo.**`],
    ['TTFB ke upaay', `**TTFB** badha to LCP bhi. **SSG/ISR/edge cache** se HTML turant. **Redirects kam.** DB query tez ya cached. CDN **latency** ghatata par bhaari JS/images nahi sudhaarta.`]],
  compare:{title:'Cache strategy', head:['Cheez','Cache'], rows:[
    ['Hashed JS/CSS','1 saal immutable'],
    ['HTML','Chhota / revalidate'],
    ['API','Use ke hisaab se'],
    ['Images (hashed)','Lamba']]},
  before:[['nextjs-fetch-caching','Next.js ka cache.']],
  after:[['third-party-scripts-cost','Teesre party scripts.'],['build-lighthouse-50-to-90','Project me deploy aur cache.']] },

'third-party-scripts-cost': {
  deep:[
    ['Ads, analytics, chat widget ka bill', `Third-party scripts **tumhare control ke bahar** hote aur **main thread** khaate hain. **Audit karo:** kaun zaroori, kaun nahi. **Facade** (click par load), **idle par load**, [[defer]]/[[async]], **consent ke baad**. [[Partytown]] jaise worker tareeke aur [[next/script]] ke strategies ka support **verify karo.**`],
    ['CLS aur INP par asar', `Late aane wale ads/widgets **layout kudate**. Slot [[min-height]] se reserve karo. Bhaari tag manager scripts **long tasks** banate. Har naye tag ki **keemat naapo.**`]],
  compare:{title:'Third-party load ranneeti', head:['Tareeka','Fayda'], rows:[
    ['Hata do','Sabse tez'],
    ['Facade','Click par load'],
    ['Idle par load','Pehle paint nahi rukta'],
    ['Worker','Main thread khali']]},
  before:[['caching-and-delivery','Delivery.']],
  after:[['main-thread-long-tasks-inp','INP aur long tasks.']] },

'main-thread-long-tasks-inp': {
  deep:[
    ['50 ms ka niyam', `Jo task **50 ms se lamba** chale wo **long task** — us dauran click/tap ka jawab nahi. **Todo:** kaam chhote tukdon me, beech me **yield** ([[scheduler.yield]] — support **verify karo**, warna [[setTimeout]]). Bhaari computation **Web Worker** me. LoAF API se kaaran dhoondh sakte (support **verify karo**).`],
    ['INP ke teen hisse', `**Input delay** (main thread vyast), **processing** (handler), **presentation** (paint). Handler halka rakho; **pehle paint, baad me bhaari kaam** ([[startTransition]]). **DOM chhota**, [[content-visibility]] se off-screen skip.`]],
  compare:{title:'INP ke hisse', head:['Hissa','Upaay'], rows:[
    ['Input delay','Long tasks todo, third-party kam'],
    ['Processing','Halka handler, worker'],
    ['Presentation','Chhota DOM, content-visibility']]},
  before:[['third-party-scripts-cost','Third-party.'],['react-performance-rerenders','React render.']],
  after:[['practice-lighthouse-audit','Practice audit.'],['interview-core-web-vitals-improve','Interview.']] },

'practice-lighthouse-audit': {
  deep:[
    ['Report padhne wale ke liye likho', `Report ka asli pathak **manager ya client** hai jo Lighthouse nahi jaanta. **Pehla paragraph** me asar (\"LCP 4.1 s, users ka 25% kharab\"), phir top 3, phir table. **Jargon kam**, numbers zyada. **Evidence** (screenshot/number) har dave ke saath.`],
    ['Dusre ki site ka adab', `Public site par sirf **normal page load** audit karo — **load test ya crawl** mat chalao. Apni ya permission wali site best. **Report me sirf wo likho jo tumne naapa.**`]],
  compare:{title:'Achhi vs kamzor report', head:['Pehlu','Kamzor','Achhi'], rows:[
    ['Saboot','Sirf score','Element/file/number'],
    ['Prioritise','Sab barabar','Impact x Effort'],
    ['Run','Ek','3 run median'],
    ['Aage','Nahi','Verify + budget']]},
  before:[['measuring-performance-tools','Tools.'],['main-thread-long-tasks-inp','Concepts.']],
  after:[['build-lighthouse-50-to-90','Ab sudhaar karke dikhao.']] },

'build-lighthouse-50-to-90': {
  deep:[
    ['Case study kyun portfolio me chamakta hai', `Recruiter dekhta hai **soch aur saboot**. \"Maine 52 se 93 kiya\" ke saath **har kadam ka number, commit aur screenshot** ho to wo bharosa dilata. **Trade-offs** likhna (font swap ne CLS badhaya) **parakhta** dikhata hai.`],
    ['Score ka jaal', `Lab score **70-100 ke beech** chhote badlav se uchhalta. Lakshya **LCP/TBT/CLS aur asli users.** Deploy karke **RUM** se dikhao ki field me bhi sudhra. **90+ har app me zaroori nahi.**`]],
  compare:{title:'Kadam aur asar', head:['Kadam','Aam asar'], rows:[
    ['Images','Sabse bada'],
    ['Fonts/third-party','Medium'],
    ['JS splitting','Bada (TBT)'],
    ['React render','INP']]},
  before:[['practice-lighthouse-audit','Pehle audit.'],['react-performance-rerenders','React sudhaar.'],['build-saas-dashboard-nextjs','Ek bada project jisme ye lagao.']],
  after:[['interview-slow-page-debug','Is project ko interview me bolo.'],['testing-pyramid-frontend','Aage ka chapter.']] },

'interview-slow-page-debug': {
  deep:[
    ['Jawab ka dhaancha ek saans me', `**Poochho → Naapo → Kaaran → Sudhaaro → Verify.** Har kadam me ek udaharan jodo. Seedha \"image compress karo\" bologe to **random tips** lagenge. **Apna case study** bolna sabse mazboot.`],
    ['Senior wala signal', `**Lab vs field**, **mobile throttle**, **prioritisation**, **nigrani (budget/CI)** — ye chaar baatein bolo. \"Ek baar fix karke bhool jaana\" **junior** soch hai.`]],
  compare:{title:'Junior vs senior jawab', head:['Pehlu','Junior','Senior'], rows:[
    ['Shuruaat','Tips ratna','Sawal + naapna'],
    ['Data','Lab','Field + lab'],
    ['Order','Sab ek saath','Impact x Effort'],
    ['Ant','Khatam','Verify + nigrani']]},
  before:[['build-lighthouse-50-to-90','Apna case study.'],['lab-vs-field-data','Lab-field.']],
  after:[['interview-core-web-vitals-improve','Agla interview.'],['interview-rules-of-hooks','Pichhle chapter ka interview style.']] },

'interview-core-web-vitals-improve': {
  deep:[
    ['LCP ke 4 hisse', `**TTFB, load delay, load time, render delay.** Sudhaar usi hisse par jo bada ho: **TTFB** (CDN/SSG), **load delay** (lazy nahi, fetchpriority, preload), **load time** (AVIF, srcset), **render delay** (blocking CSS/JS, fonts, SSR). Ye 4-hisse wali soch interview me alag dikhati.`],
    ['CLS ka ek niyam', `**Jo aane wala hai uski jagah pehle se do.** Images/embeds par dimensions, ads par min-height, fonts par fallback metrics, upar content mat jodo. User input ke baad ke 500 ms ke shift CLS me nahi ginte.`]],
  compare:{title:'LCP vs CLS upaay', head:['Metric','Pehle karo','Phir'], rows:[
    ['LCP','LCP element pehchano','fetchpriority, AVIF, TTFB'],
    ['CLS','Dimensions do','Slot reserve, font metrics'],
    ['INP','Long tasks todo','Splitting, third-party']]},
  before:[['core-web-vitals','Buniyaad.'],['interview-slow-page-debug','Pichhla interview.']],
  after:[['what-is-a-design-system','Agla chapter.'],['testing-pyramid-frontend','Testing chapter.']] },
};
