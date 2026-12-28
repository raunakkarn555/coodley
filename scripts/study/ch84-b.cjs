// Stage 6.2 · Chapter c6-2-1 Technical Interview Preparation · topics 5-9
const NOTE = 'Live-coding/whiteboard udaharan maine asli Python par chalaye (do-sum ke 6 cases, O(n^2) vs O(n) ka timing); load-balancer ka chhota simulation mera TOY hai (asli LB/CDN/queue nahi). Take-home aur pair programming meri rai/theory hai, koi asli interview ya company process maine nahi napa. Timings mere laptop/sandbox ke, "verify karo". Ye career-guidance page hai, koi code-judge nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'layers', title:'Common system design concepts — load balancer, CDN, cache, message queue, SQL vs NoSQL at scale',
  hook:`Ye concepts ka shabdkosh hai; detail pichhle Unit 5 me asli tests ke saath hain. Is page par ek hi naya, chhota **mera toy sim** hai: 100,000 requests (90 percent halki, 10 percent bhaari) 5 servers par: **max/avg load: round-robin 1.006, random 1.024, least-loaded 1.0.** Yaani is toy me teeno lagbhag barabar; **asli LB (nginx, cloud) ka koi test is page par nahi,** aur CDN, queue, NoSQL at scale yahan chalaye nahi, Unit 5 ke pages dekho.`,
  points:[
    `**Analogy:** shahar ka plan: sadak par traffic police (load balancer), mohalle ki dukaan (CDN/cache), dak-ghar ki line (queue).`,
    `**Load balancer:** request ko kai servers me baantna. Round-robin, random, least-loaded jaise tareeke.`,
    `**Mera toy sim:** 100,000 requests, 90 percent halki (expovariate) + 10 percent bhaari (20 unit), 5 servers. Max load / avg load: **round-robin 1.006, random 1.024, least 1.0.**`,
    `**Seekh (toy ki seema):** itne requests par sab average me aa gaye; kam requests ya zyada bhaari kaam par fark badh sakta (maine nahi napa). **Asli LB (health check, sticky sessions) nahi chalaya.**`,
    `**CDN:** static files nazdeeki server se. **Mera yahan koi test nahi; Unit 5 me CDN ka simulation dekho.**`,
    `**Cache:** baar-baar padhi cheez tez jagah par; kab invalidate ho, ye sawal. Unit 5 me asli Redis tests.`,
    `**Message queue:** kaam ko baad me, alag worker se (Unit 5 ka Message Queues chapter, asli tests).`,
    `**SQL vs NoSQL at scale (meri rai):** pehle SQL se shuru; scale par sharding/replica ya NoSQL. **Is page par chalaya nahi.**`,
    `**Interview me kaise bolein:** pehle zaroorat poochho, phir 2-3 concept, har ek ka tradeoff (agle pages me whiteboard ke tareeke).`,
    `**Andaza dena:** "10 lakh users, ~X requests/sec" jaise andaze labelled ("andaza") rakho.`,
    `**Nahi chalaya:** asli LB, CDN, queue, sharding is page par. **Verify karo.**`,
    `**Galtiyan:** (1) **Shabd ratna, tradeoff nahi.** (2) **Har cheez daal dena (over-engineering).** (3) **Bina zaroorat pooche design.** (4) **Mere toy LB sim ko asli maan lena.** (5) **Cache invalidation bhoolna.**`
  ],
  code:{demo:false, src:`# My own toy simulation (NOT a real load balancer): 100,000 requests, 90% light + 10% heavy (20 units), 5 servers
# max load / average load:  round-robin 1.006 | random 1.024 | least-loaded 1.0
# (all nearly equal at this size; real LB, CDN, queue, NoSQL were not run here)
def pick(strategy, load, rr):
    if strategy == "rr": return rr % len(load)
    if strategy == "random": return random.randrange(len(load))
    return load.index(min(load))`, note:NOTE},
  mistakes:[
    `**Sirf shabd ratna, tradeoff nahi.** Har concept ke saath ek "kab nahi".`,
    `**Zaroorat se zyada components.** Pehle sabse seedha design.`],
  quiz:[
    {q:`Mere toy sim me kaun sa LB behtar tha?`, a:`**Teeno lagbhag barabar (1.006, 1.024, 1.0); toy ki seema, asli LB nahi.**`},
    {q:`Interview me design kaise shuru?`, a:`**Pehle requirements poochho, phir kuch concepts tradeoff ke saath.**`}],
  recap:`Shahar analogy, load balancer, toy sim, seema, CDN, cache, queue, SQL vs NoSQL, kaise bolein, andaza, nahi chalaya, galtiyan.`,
  can:[`Concepts ko tradeoff ke saath bol sakte ho.`, `Mere toy sim ki seema bata sakte ho.`]},

{ i:6, icon:'package', title:'Take-home projects — clean code, README, tests, deployed demo, error handling',
  hook:`Take-home me kuch din ya ghante ka chhota project milta. **Is page par maine koi asli take-home ya company ka review nahi napa;** ye meri rai aur pichhle chapters ke asli sabak ka jod hai: README ka linter (Portfolio chapter), JS/DB ke asli udaharan, aur error-handling. Dhyan se: **kitna samay lein, kaun sa feature pehle, ye company par nirbhar, poochho.**`,
  points:[
    `**Analogy:** ghar ka kaam (homework): sab ke saamne nahi, par safai aur sahi jawab dono dekhte.`,
    `**Pehle samjho:** kya maanga, kitna samay, kaunsi language/tool. Shak ho to email par poochho.`,
    `**Chhota aur poora:** adhura bada project se poora chhota behtar (meri rai).`,
    `**Clean code:** saaf naam, chhote functions, ek jagah ek kaam.`,
    `**README:** install, run, test, kya socha, kya chhoda. Portfolio chapter ka mera toy linter: tech stack/installation/usage sections.`,
    `**Tests:** kuch zaroori cases ke tests; mera live-coding udaharan (agla page) dikhata ki edge cases (khaali list, duplicate) tootte.`,
    `**Error handling:** galat input par saaf message, crash nahi. Jaise mere DB test me CHECK toot kar rollback.`,
    `**Deployed demo:** chalta link ho to behtar; **free hosting ki sharte badalti rehti hain, verify karo; maine yahan koi deploy nahi kiya.**`,
    `**Tradeoff likho:** "agar samay hota to ye karta".`,
    `**Samay ki seema:** company ne jitna kaha usi me; zyada lagana nahi (meri rai).`,
    `**Nahi chalaya:** kisi asli take-home ka review, company ke rubrics, kitne log pass. **Verify karo.**`,
    `**Galtiyan:** (1) **Sawal bina samjhe shuru.** (2) **Bina README ya run kadam ke bhejna.** (3) **Tests bilkul nahi.** (4) **Tootta demo link.** (5) **Meri rai ko company ka rubric maan lena.**`
  ],
  code:{demo:false, src:`# No real take-home was run. Checklist (my opinion), tied to earlier real tests
# 1 clarify scope/time  2 small but complete  3 clean names, small functions
# 4 README: install / run / test / decisions (my toy README lint checked sections)
# 5 tests for edge cases (empty, duplicates)  6 error handling, no crashes
# 7 working demo link if possible  8 note tradeoffs ("with more time I would...")`, note:NOTE},
  mistakes:[
    `**Sawal bina samjhe shuru.** Pehle scope poochho.`,
    `**README aur run kadam ke bina bhejna.** Reviewer chalayega kaise.`],
  quiz:[
    {q:`Take-home me sabse pehle?`, a:`**Kya maanga, kitna samay, kaunsi tech, ye samjho/poochho.**`},
    {q:`Maine kya napa?`, a:`**Koi asli take-home nahi; ye meri rai hai.**`}],
  recap:`Homework analogy, pehle samjho, chhota poora, clean code, README, tests, error handling, demo, tradeoff, samay, nahi chalaya, galtiyan.`,
  can:[`Take-home ka checklist bana sakte ho.`, `Scope pehle poochhna jaante ho.`]},

{ i:7, icon:'keyboard', title:'Live coding tips — explain approach first, code cleanly, handle edge cases, test manually',
  hook:`Live coding me sabse mehnga: bina soche likhna. Mera asli udaharan (do-sum): ek galat version **hash me pehle store, phir check karta tha.** **6 cases me se [3,3], [3], [3,2,4] par galat jawab (apne hi index [0,0] jaisa), [] aur [1,2] par None; sahi version (pehle check, phir store) 6/6 par theek ([3,3]->[0,1], [3]->[], [3,2,4]->[1,2]).** Dhyan: ye meri apni likhi galti hai, interview me kya poochhte, maine nahi napa.`,
  points:[
    `**Analogy:** raste ka naksha pehle bolna: gaadi chalane se pehle batana kahan jaana hai.`,
    `**Pehle approach bolo (meri rai):** brute force ek line me, phir behtar tareeka, phir complexity. Phir code.`,
    `**Do-sum ka galat version (mera):** har element par pehle d[x]=i store, phir t-x check. Isse ek element apne se jud jaata.`,
    `**Mere 6 cases (asli):** ([2,7,11,15],9), ([3,3],6), ([3],6), ([],5), ([3,2,4],6), ([1,2],10).`,
    `**Galat version ke output:** pehla case sahi ([0,1]); [3,3]->[0,0] (galat), [3]->[0,0] (galat), []->None, [3,2,4]->[0,0] (galat), [1,2]->None.`,
    `**Sahi version:** pehle check phir store: [0,1], [0,1], [], [], [1,2], []. Sab 6 sahi.`,
    `**Seekh:** pehla (khushi wala) test pass hua par chhe me se 3 galat. Isliye edge cases: khaali, ek element, duplicate, na milne wala.`,
    `**Manually test:** code likhne ke baad ek chhote input par haath se chalao aur bolo.`,
    `**Saaf naam:** "d" jaisa chhota theek par seen ho to saaf naam (seen, index). Bolo kyu.`,
    `**Atko to:** chup mat raho; kya soch rahe ho bolo, hint maango. (meri rai)`,
    `**Nahi chalaya:** asli interview, interviewer ki pasand, kitna samay milta. **Verify karo.**`,
    `**Galtiyan:** (1) **Bina approach bole code.** (2) **Edge cases chhodna.** (3) **Sirf ek example par test.** (4) **Chup rehkar atakna.** (5) **Mere do-sum udaharan ko interview ka pattern maan lena.**`
  ],
  code:{demo:false, src:`# Real Python run of my two-sum versions (6 cases)
def two_sum_bad(a, t):
    d = {}
    for i, x in enumerate(a):
        d[x] = i                 # bug: store before check
        if t - x in d: return [d[t - x], i]
def two_sum_ok(a, t):
    d = {}
    for i, x in enumerate(a):
        if t - x in d: return [d[t - x], i]
        d[x] = i
    return []
# [3,3],6 bad [0,0] ok [0,1] | [3],6 bad [0,0] ok [] | [3,2,4],6 bad [0,0] ok [1,2]`, note:NOTE},
  mistakes:[
    `**Bina approach bole code.** Pehle ek line me yojana bolo.`,
    `**Sirf ek example par test.** Mere bug 3 edge cases par hi pakda gaya.`],
  quiz:[
    {q:`Mera do-sum bug kya tha?`, a:`**Check se pehle store; ek element apne se jud jaata ([3] ->[0,0]).**`},
    {q:`Atko to kya?`, a:`**Soch bolo aur hint maango, chup mat raho.**`}],
  recap:`Naksha analogy, approach, galat version, 6 cases, galat output, sahi version, seekh, manual test, naam, atko to, nahi chalaya, galtiyan.`,
  can:[`Live coding me approach bolkar code kar sakte ho.`, `Edge cases se bug pakad sakte ho.`]},

{ i:8, icon:'smile', title:'Pair programming interviews — write clean code, ask before assuming, communicate tradeoffs',
  hook:`Pair programming me tum aur interviewer saath code karte. **Is page par maine koi asli pair-programming interview ya company ka rubric nahi napa:** ye meri rai/theory hai ("verify karo"). Ek asli baat jo yahan kaam aati: **pichhle page ka mera do-sum bug: "pehle poochho" ka mauka tha. "Kya ek element do baar use ho sakta hai?" poochhne se galat version ka [3]->[0,0] jaisa case pehle hi saaf ho jaata.**`,
  points:[
    `**Analogy:** do log ek hi cycle: ek chalata, doosra raasta batata; baat se hi cycle seedhi chalti.`,
    `**Ask before assuming (meri rai):** input ki seema, duplicate, khaali, galat type par kya karein; mera do-sum udaharan: "ek element do baar?"`,
    `**Mera udaharan:** agar poochha hota to bug ka case ([3],6 -> [0,0]) pehle hi niyam ban jaata. (do-sum chalaya asli)`,
    `**Clean code:** chhote functions, saaf naam, jo bolo wahi likho.`,
    `**Tradeoff bolo:** "ye O(n) memory leta par tez, doosra kam memory par dheema." Sankhya ke liye agla page.`,
    `**Interviewer ek saathi hai:** hint dein to sunna aur apnana; ladna nahi.`,
    `**Galti par:** shaanti se "ye galat hai, ye theek karta hoon" bolo; maine apne hi bug dobara chalakar theek kiya.`,
    `**Naya tool ya editor:** pehle poochho kaun sa editor, language chalegi.`,
    `**Test saath:** chhota test likho/chalao, bolkar.`,
    `**Seema:** is page ke kuch bhi maine asli interview me nahi parkha; **verify karo.**`,
    `**Nahi chalaya:** kisi asli pair interview ka format, company-wise farak. **Verify karo.**`,
    `**Galtiyan:** (1) **Maan lena bina poochhe.** (2) **Chup chap code.** (3) **Hint ko ignore.** (4) **Galti par ghabrana ya chhupana.** (5) **Meri rai ko niyam maan lena.**`
  ],
  code:{demo:false, src:`# No real pair-programming interview was run (opinion). Questions worth asking before coding:
# - Can an element be used twice? What if there is no answer? Empty input? Duplicates?
# - Is the input sorted? How big can n be?
# From my real two-sum run: answering "can an element be used twice?" would have exposed my bug ([3],6 -> [0,0])`, note:NOTE},
  mistakes:[
    `**Bina poochhe maan lena.** Duplicate, khaali input jaise sawal pehle.`,
    `**Hint ko ignore karna.** Interviewer saathi hai.`],
  quiz:[
    {q:`Code se pehle kya poochein?`, a:`**Input ki seema aur edge cases (duplicate, khaali, galat input).**`},
    {q:`Is page ka test kya tha?`, a:`**Koi asli pair interview nahi; mera do-sum bug sirf udaharan.**`}],
  recap:`Cycle analogy, poochho, mera udaharan, clean code, tradeoff, saathi, galti par, naya tool, test, seema, nahi chalaya, galtiyan.`,
  can:[`Pair interview me sawal poochhna jaante ho.`, `Galti par shaanti se sudhar sakte ho.`]},

{ i:9, icon:'frame', title:'Whiteboard interviews — draw diagrams, write pseudocode, talk through complexity',
  hook:`Whiteboard par bolkar sochna: diagram, pseudocode, complexity. Mera asli timing (Python, ek sandbox): **pair-sum ka O(n^2) vs O(n): n=1000 par 24 ms vs 0.07 ms, n=2000 par 119 ms vs 0.33 ms, n=4000 par 399 ms vs 0.19 ms.** n double hone par O(n^2) lagbhag 4-5 guna (24, 119, 399), O(n) chhota-moti hilta. **Ye ek hi run, mera sandbox, kam-zyada ho sakta (verify karo).**`,
  points:[
    `**Analogy:** blackboard par samjhane wala master: pehle naksha, phir seedhi baat, phir kitna samay lagega.`,
    `**Diagram:** boxes aur arrows; kaun kisse baat karta. Badi cheez pehle, detail baad me.`,
    `**Pseudocode:** language ki chinta chhodkar kadam likho. Phir bolkar chalao ek chhote input par.`,
    `**Complexity bolna (asli timing):** pair-sum: O(n^2) n=1000: 24 ms, 2000: 119 ms, 4000: 399 ms; O(n): 0.07, 0.33, 0.19 ms. Double input par ~4-5x, ye O(n^2) ki pehchaan.`,
    `**Caveat:** timing ek run, bahut chhote O(n) numbers (0.07-0.33 ms) shor jaise hilte; sirf dishaa dekho. Alag machine par alag.`,
    `**Big-O ka matlab:** sankhya nahi, badhne ki raftaar. Timing sirf dikhati hai ki n badhne par kitna badla.`,
    `**Space bhi:** O(n) wala tez par memory leta (set). Tradeoff bolo.`,
    `**Edge cases whiteboard par:** khaali, ek element, duplicate (pichhla page ka bug).`,
    `**Bolte raho:** soch ki awaaz; chup rehkar likhna dekhne walon ko kuch nahi dikhata (meri rai).`,
    `**Neat likhna:** bade akshar, jagah chhodo, badalna ho to line ek taraf.`,
    `**Nahi chalaya:** asli whiteboard interview, alag languages ka timing, bade n par. **Verify karo.**`,
    `**Galtiyan:** (1) **Complexity bina bataye.** (2) **Chhota likhna, sab bhar dena.** (3) **Timing ko Big-O ka saboot maan lena.** (4) **Edge cases na likhna.** (5) **Chup rehna.**`
  ],
  code:{demo:false, src:`# Real timing, Python, one run in my sandbox (verify karo on your machine)
# n      O(n^2) pair loop   O(n) set lookup
# 1000        24 ms             0.07 ms
# 2000       119 ms             0.33 ms
# 4000       399 ms             0.19 ms   (tiny numbers are noisy)
def pairs_slow(a):                      # O(n^2)
    return sum(1 for i in range(len(a)) for j in range(i+1, len(a)) if a[i]+a[j] == -1)
def pairs_fast(a):                      # O(n) time, O(n) space
    s = set(a); return sum(1 for x in a if -1 - x in s)`, note:NOTE},
  mistakes:[
    `**Complexity bina bataye.** Time aur space dono bolo.`,
    `**Chup rehkar likhna.** Soch bolte raho.`],
  quiz:[
    {q:`Double n par O(n^2) kitna badha (mere timing)?`, a:`**Lagbhag 4-5 guna (24 se 119 se 399 ms); ek run, verify karo.**`},
    {q:`O(n) wale tez tareeke ki keemat?`, a:`**Extra memory (set); tradeoff bolo.**`}],
  recap:`Master analogy, diagram, pseudocode, complexity timing, caveat, Big-O matlab, space, edge cases, bolte raho, neat, nahi chalaya, galtiyan.`,
  can:[`Whiteboard par diagram aur complexity bol sakte ho.`, `Timing aur Big-O ka fark samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
