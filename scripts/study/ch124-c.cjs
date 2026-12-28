// Stage 8.3 · Chapter c8-3-3 Classic LLD Problems — Part 3 (Practice Set) · topics 10-13
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, git 2.43 sirf local bare repo (GitHub par kuch push nahi), mermaid-cli mmdc; sab chhote programs mere likhe): Library (limit 3, 14 din, fine 2/din fake clock, reservation queue, unpaid fine block), Food delivery dispatch (nearest idle partner, order state machine, waiting queue, 4 orders 1 partner 2000 trials), ride-sharing surge ratio (cap 3), Notification (template {var}, missing var error, exponential retry 100/200/400 ms fake clock), Rate limiter (fixed window, sliding log, sliding counter, token bucket; boundary burst test; 8 threads cap 100), ATM dispenser Chain of Responsibility (greedy vs notes {4,3} amount 6, DP), Shopping cart (paise, discount order, clamp, tax floor, last item 2 buyers 2000 trials), Logger (levels, appenders, broken appender, 8 threads x 5000 file lines), Tiny URL (base62, truncated MD5 collisions 20 bit: 170 vs andaza 191; 28 bit: 2 vs 1), KV TTL (lazy expiry), Chat (group, offline queue, DELIVERED/READ, 8 senders x 2000 seq), aur local git repo me 8 problems + README + UML PNG + run_all.sh: clone se dobara chalane par 8/8 PASS. Mere bug/mixed: ATM chain me stock ghatana maine likha hi nahi (2700 ke baad bhi 500 ka stock 5 dikha, ye mera bug) aur fail par rollback nahi; ride sharing me sirf surge aur rematch ka chhota hissa chalaya, all-reject wali line hardcoded print thi (koi claim nahi); sliding-counter ne boundary burst me 6 allowed kiye (5 limit; approximation); per-user limiters ka koi cleanup nahi (200000 limiters memory me rehte hain); KV me lazy expiry: bina padhe entries memory me rehti hain; UML class diagram me members ek line me chipke aur interface stereotype "<>" jaisa dikha (pehle jaisi meri mermaid syntax ki galti, dikhne wali PNG maine kholkar dekhi); run_all.sh me PASS ka matlab sirf exit code 0 hai, mere programs assert nahi karte (print karte hain), isliye ye asli test suite nahi; mere files ghane (dense) hain, clean code ka udaharan nahi. Nahi chalaya: Postgres/Redis, asli SMS/email provider, asli payment, GitHub (kisi real repo par push, PR, Actions), distributed rate limiter, WebSocket chat, file/database persistence for URL shortener, asli 45-minute paper design, asli interview aur judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clock', title:'Practice: design any 3 problems above on paper in 45 minutes each',
  hook:`Practice page; asli judge nahi chalaya aur 45 minute ka asli timed attempt maine nahi kiya. **Is page me tareeka hai: 45 minute ko kadmon me baanto, aur is chapter ke mere Java runs se dekho ki har problem me kaunsa edge case ya concurrency sawal aata hai (Parking: double booking 664/2000 toy; LRU: bina lock 5 me 3 runs corrupt; Rate limiter: fixed window ne boundary par 10 allow kiye).**`,
  points:[
    `**Goal:** koi bhi 3 problem (is chapter ki list se) kagaz par 45-45 minute me design karo, bina code chalaye.`,
    `**Meri time-baant (meri rai, naapi nahi):** 5 min requirements aur scope, 5 min entities, 10 min classes aur relationships, 10 min patterns aur ek main flow, 10 min concurrency aur edge cases, 5 min extensions aur bacha hua.`,
    `**Pehle poochho:** kya scope me hai, kya nahi; maine har page par "out of scope" likha tha.`,
    `**Kagaz par kya banega:** class boxes (naam, 2-3 main methods), relationships ke teer, ek sequence ka chhota sketch. Mermaid ya UML tool zaroori nahi.`,
    `**Edge cases ki list rakho:** har problem me 3 se 5 (full lot, cap 0, galat transition, boundary minute, same user do baar).`,
    `**Concurrency ek line me:** kaunsa check-then-act race hai aur kaunsa lock/CAS lagega. Mere runs: parking slot, BookMyShow seat, chat sequence number, last item stock.`,
    `**Pattern jahan dard ho:** Strategy (parking allocation, pricing, discount), State (order, ATM, vending), Chain (ATM dispenser), Observer (notification); har cheez par nahi.`,
    `**Self-check:** kagaz ke diagram ko baad me code se milao (pichhle chapter ka trace-match tareeka).`,
    `**Teen problem ka mera sujhav:** ek resource-booking (Parking ya BookMyShow), ek data-structure (LRU ya Rate limiter), ek workflow (Food delivery ya ATM).`,
    `**Time par dhyaan:** 45 minute asli interview ka andaza hai (company par nirbhar, verify karo); maine apna timed run nahi kiya.`,
    `**Review:** baad me dekho kya chhoota: scope, edge case ya concurrency; wahi agle attempt ka focus.`,
    `**Judge:** asli judge nahi chala; ye tareeka mera hai, naapa hua nahi.`
  ],
  code:{demo:false,src:`45 minute (mera andaza):
 0-5   requirements + scope
 5-10  entities
10-20  classes + relationships
20-30  patterns + main flow
30-40  concurrency + edge cases
40-45  extensions + review`,note:NOTE},
  mistakes:[`Seedha code ya diagram se shuru kar dena, requirements ke bina.`,`Concurrency aur edge cases ko aakhir tak chhodna.`],
  quiz:[{q:'Sabse pehle kya karna chahiye?',a:'Requirements aur scope poochhna.'},{q:'Teen problem chunne me kya dhyaan rakhein?',a:'Alag-alag kism: booking, data structure aur workflow.'}],
  recap:`45 minute ko kadmon me baanto; requirements, classes, patterns, concurrency aur edge cases.`,
  can:[`45 minute ka design plan bana sakta/sakti hoon.`,`Teen alag kism ki problem chun sakta/sakti hoon.`] },
{ i:11, icon:'branch', title:'Build: code your favourite design from this list and push it to GitHub with a README and UML',
  hook:`Build page; asli judge nahi chalaya. **Maine apne local sandbox me ek git repo banaya: README, .gitignore, problems/, docs/parking.mmd aur mermaid se render hui PNG (maine image kholkar dekhi), phir local bare repo par push kiya (GitHub par kuch push nahi kiya). Clone karke dobara chalaya to 8/8 problems exit code 0. UML me members ek line me chipke aur interface "<>" jaisa dikha, meri mermaid syntax ki galti.**`,
  points:[
    `**Goal:** ek design chuno, code likho, README aur UML ke saath repo me daalo.`,
    `**Repo ka dhaancha (asli):** README.md, .gitignore (*.class, *.log), problems/NN-naam/ (code + chhota README), docs/ (UML), run_all.sh.`,
    `**Mera run (asli):** git init, add, commit (21 files), push local bare repo par; git ls-remote me main aur HEAD wahi commit; clone karke bash run_all.sh: pass=8 fail=0.`,
    `**GitHub par push (nahi kiya):** yahan sandbox me maine kisi asli GitHub repo par push, PR ya Action nahi chalaya. Tum apne account par: git remote add origin <apna-url>; git push -u origin main.`,
    `**README me kya:** project kya hai, kaise chalaye (ek command), design ke faisle, kya nahi banaya, UML ka link.`,
    `**UML (asli):** mermaid classDiagram se parking.mmd -> parking.png (mmdc, 2.7 s). PNG dekhi: composition aur arrows theek, par members ek line me chipke aur <<interface>> "<>" dikha.`,
    `**Fix:** har member alag line par likho aur stereotype alag line par; maine ye dobara nahi kiya.`,
    `**.gitignore (asli):** compiled .class aur logs bahar; commit me 21 files, sab source/doc.`,
    `**run_all.sh ki seema (asli):** PASS ka matlab sirf exit code 0; mere programs assert nahi karte, sirf print karte hain. Ye asli test suite nahi; ek throwing main exit code 1 deta hai (maine check kiya).`,
    `**Commit message:** chhota aur saaf, ek line ka maqsad.`,
    `**Khud badhao:** JUnit tests, GitHub Actions (CI) me javac aur test, LICENSE, issue template. Maine Actions nahi chalaye.`,
    `**Judge:** asli judge nahi chala; git 2.43 aur mmdc par mere local runs.`
  ],
  code:{demo:false,src:`git init
git add -A && git commit -m "LLD portfolio: problems, README, UML"
git remote add origin <apna-repo-url>     # apna account; maine GitHub par push nahi kiya
git push -u origin main
bash run_all.sh                            # compile + run har problem (exit code)`,note:NOTE},
  mistakes:[`README ke bina repo daal dena.`,`Bina assert ke "PASS" ko test samajhna.`],
  quiz:[{q:'Mere run_all.sh ka PASS kya batata hai?',a:'Sirf ye ki program exit code 0 se khatam hua; assert nahi hain.'},{q:'Clone karke chalane ka maqsad?',a:'Dekhna ki repo apne aap me poora aur reproducible hai.'}],
  recap:`Repo me README, UML, run script aur .gitignore; push apne account par tum karo.`,
  can:[`README aur UML wala repo bana sakta/sakti hoon.`,`Clone se repo ko verify kar sakta/sakti hoon.`] },
{ i:12, icon:'layers', title:'Project: LLD Portfolio Repo — 8 problems with class diagrams, tests and short write-ups',
  hook:`Project page; asli judge nahi chalaya. **Maine sandbox me 8 problems ka repo banaya (Parking, LRU, Tic-Tac-Toe + Snake-Ladder, Splitwise, BookMyShow, Elevator, Notification + Rate limiter, Chat): har ek ka alag folder, README aur ek run_all.sh. 8/8 exit code 0, clone se bhi. Kamiyan: sirf ek class diagram (Parking), asli asserted tests nahi, mere files dense. Ye ek achhe portfolio ka poora udaharan nahi, sirf dhaancha.**`,
  points:[
    `**Goal:** 8 problems ka ek repo jo interviewer 10 minute me parakh sake.`,
    `**Meri 8 (asli):** 01 Parking Lot, 02 LRU Cache, 03 Tic-Tac-Toe aur Snake-Ladder, 04 Splitwise, 05 BookMyShow, 06 Elevator, 07 Notification aur Rate limiter, 08 Chat.`,
    `**Har folder me:** source, README (kaise chalaye, design ke faisle), UML, aur test.`,
    `**Mera sach (asli):** maine sirf Parking ka class diagram banaya; baaki 7 ke diagram nahi.`,
    `**Tests (asli):** mere programs print karte hain aur kuch me random/differential checks hain (LRU: 50098 comparisons, Tic-Tac-Toe: 20000 games), par repo me unit-test framework ya asserts nahi. Ye kami hai.`,
    `**Run (asli):** run_all.sh har problem compile + run karta hai, 8/8 exit code 0, 16 second ke aas-paas (ek run).`,
    `**Write-up ka dhaancha:** problem, requirements/scope, classes, patterns kyun, concurrency/edge cases, kya nahi banaya, seekha.`,
    `**Sach likho:** meri tarah "kya nahi chalaya" ki list; interviewer ko imaandari pasand aati hai (meri rai).`,
    `**JUnit jodo (theory, maine nahi chalaya):** har problem ke 3-5 test; CI me chalao.`,
    `**Code safai:** mere files dense one-liners me hain, clean code ka udaharan nahi; portfolio me chhoti methods, achhe naam, ek class ek file rakho.`,
    `**Pin karo:** GitHub par README me 8 problems ki table aur link; apne account par tum karoge, maine nahi kiya.`,
    `**Judge:** asli judge nahi chala; ye dhaancha mera hai.`
  ],
  code:{demo:false,src:`lld-portfolio/
  README.md             # 8 problems ki table
  run_all.sh            # compile + run
  problems/
    01-parking-lot/{Park.java, README.md}
    02-lru-cache/ ...
  docs/parking.mmd, parking.png`,note:NOTE},
  mistakes:[`Bina tests aur diagram ke sirf code daal dena.`,`Dense, copy-paste jaisa code portfolio me rakhna.`],
  quiz:[{q:'Mere repo ki sabse badi kami?',a:'Sirf ek UML diagram aur asserted tests nahi.'},{q:'Write-up me kya zaroor likhein?',a:'Kya banaya, kya nahi, kyun, aur kya seekha.'}],
  recap:`Portfolio repo: 8 problems, README, UML, tests aur imaandari se "kya nahi banaya".`,
  can:[`Portfolio repo ka dhaancha bana sakta/sakti hoon.`,`Kamiyan pehchaan kar sudhaar sakta/sakti hoon.`] },
{ i:13, icon:'help', title:'Interview: Pick one system you built and explain how you would redesign it with design patterns',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere asli udaaharan is course ke runs se: v134 ka god OrderService (42 dense lines, 8 zimmedariyan) jo 19 types me tootkar wahi output deta raha (6 scenarios), parking ka Strategy allocation, ATM ka Chain of Responsibility, aur Notification registry. Dhyaan: maine koi asli production system nahi banaya; ye sab mere chhote practice programs hain.**`,
  points:[
    `**Sawal ka maqsad:** dekhna ki tum apne kaam ko samajhte ho, dard pehchante ho aur pattern bina zabardasti ke lagate ho.`,
    `**Mera ek line ka dhaancha:** "pehle ye tha, ye dard tha, is pattern se ye badla, ye nuksaan hua."`,
    `**Udaharan 1 (asli, mera practice):** god OrderService me 8 zimmedariyan; split karke 19 types, output same 6 scenarios me; par SENIOR discount badalne me changed lines 3 vs 1 (benefit measure nahi hua).`,
    `**Udaharan 2 (asli):** Parking me allocation aur pricing ko Strategy: Nearest vs FirstFit, Hourly vs Tiered (180 min par car 50 vs 60).`,
    `**Udaharan 3 (asli):** ATM dispenser me Chain of Responsibility; greedy {4,3} amount 6 par fail, DP ne theek kiya; mera bug stock na ghatana.`,
    `**Udaharan 4 (asli):** Notification me registry factory: naya channel bina factory edit ke.`,
    `**Apna asli system lo:** agar tumne kuch banaya hai to wahi; maine sirf practice programs banaye, isliye main unhi ka zikr karta hoon.`,
    `**Dard pehle:** "if-else ka dher", "naya type jodna mushkil", "test nahi ho pata" jaise sanket batao; pattern ka naam baad me.`,
    `**Trade-off batao:** zyada classes, kai jagah ghoomna; chhote kaam par over-engineering.`,
    `**Kya nahi badalta:** agar system chhota aur sthir hai to redesign hi zaroori nahi; ye bolna ek achha jawab hai (meri rai).`,
    `**Follow-up:** kaise napoge ki behtar hua? Mera sach: maine lines aur testability dekhi; speed ya bug-rate nahi naapa.`,
    `**Judge:** interview ka koi asli maap nahi; ye mera tareeka hai aur mere practice runs par aadharit.`
  ],
  code:{demo:false,src:`Bolne ka dhaancha:
1. System kya karta tha     2. Dard (if-else, coupling, test)
3. Pattern aur kyun         4. Kya badla (naapa hua ya nahi)
5. Nuksaan / trade-off      6. Agla kadam`,note:NOTE},
  mistakes:[`Pattern ka naam pehle, dard baad me.`,`Aisa daava jo naapa nahi gaya (jaise "10x tez ho gaya").`],
  quiz:[{q:'Redesign ka jawab kis kram me dein?',a:'Pehle dard, phir pattern, phir badlaav aur trade-off.'},{q:'Agar system chhota aur sthir ho?',a:'Redesign na karna bhi sahi jawab ho sakta hai.'}],
  recap:`Dard, pattern, badlaav, trade-off; naapa hua aur imaandar bolo.`,
  can:[`Apne system ka redesign samjha sakta/sakti hoon.`,`Trade-off aur naap ki seema bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
