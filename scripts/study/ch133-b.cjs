// Stage 9.4 · Chapter c9-4-1 End-to-End AI Feature Project · topics 5-9
const NOTE = 'Asli maine (Node 22, node:sqlite (experimental), zod, ek run, sab 127.0.0.1 par): is tracker ke 1743 syllabus topics par apna BM25 (Study Buddy ka retrieval), mera apna MOCK LLM (fixed template jawab, koi asli model nahi), ek chhota backend (auth 401, zod input jaanch 400, per-user limit 5 per second par 429, in-memory queue concurrency 2: 6 jobs x 100 ms = 302 ms, SSE stream: pehla chunk 3 ms par aur poora 306 ms), SQLite me 400 nakli rows (maine random se banayi) par kharcha, feedback, latency ke queries, exact-match cache ka hit rate (mere Zipf jaisa skew par 94%), retention delete (400 se 160 rows), budget alert ka logic, env var na ho to fail-fast (exit 1), quiz JSON ka validate aur ek retry (mock ne pehli baar galat diya), resume schema ki range jaanch (score 11 reject), aur weak topics ki SQLite table. Mere bug/mixed: koi asli LLM, resume parsing, frontend UI (loading, regenerate, copy, thumbs), real auth (token sirf do hard-coded), deployment, monitoring tool, DPDP ka kanooni salah nahi hua; "AI" mera mock hai, isliye quiz aur explain ki quality kuch nahi batati; retrieval ka top1 "Container registries" aaya jabki sabse achha intro topic "What Docker solves" top3 me teesra tha (mixed); kharcha ke numbers placeholder units hain (rate maine tay kiye) aur sirf relative; 400 rows aur feedback maine random se banaye, asli users nahi; cache ka 94% mere bane skew ka nateeja hai, asli traffic ka nahi; budget ka 0.16 aur alert ka 0.988 mere chune hue arbitrary numbers hain, sirf logic dikhata hai; limiter aur queue ek process ki memory me hain; Project (production-grade) aur case study sirf dhancha, maine poora project nahi banaya. Nahi chalaya: asli LLM ya API, streaming UI, asli auth, queue system (Redis, BullMQ), deploy, secrets manager, DPDP Act ka kanooni mat, case study ka asli content, real judge. DPDP aur tools ki details verify karo, ye kanooni salah nahi hai. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'package', title:'Data layer — store prompts, outputs, feedback, costs',
  hook:`Dhyaan: ye data maine khud banaya. **SQLite (node:sqlite) me 400 NAKLI rows (mere LCG random se): kharcha user ke hisaab se (placeholder units x1000) u1 149.137, u2 146.244, u3 114.259, u4 133.612; feedback up/down/none 40/24/336; latency p50/p95 623/1046 ms. Asli users ya asli model ka kuch nahi.**`,
  points:[
    `**Kya store karein:** user, din, prompt ka hash (poora prompt nahi, privacy), tokens in/out, kharcha, latency, feedback, waqt.`,
    `**Kyun store:** kharcha dekhne, galtiyan khojne, eval set banane aur sudhar naapne ke liye.`,
    `**Mera table (asli):** req(user, day, qhash, tin, tout, cost, ms, fb, ts), SQLite me.`,
    `**Kharcha query (nakli data par):** user ke hisaab se sum: u1 149.137, u2 146.244, u3 114.259, u4 133.612 (placeholder units x1000).`,
    `**Feedback query:** up 40, down 24, none 336; yani 84% ne kuch nahi bola (mere random). Asli me bhi aksar kam log feedback dete.`,
    `**Latency:** p50 623 ms, p95 1046 ms (nakli). Average se zyada percentile kaam ki.`,
    `**Poora text store karna:** debug ke liye kaam ka par privacy ka jokhim; page 8.`,
    `**Index:** user aur day par, nahi to dashboard dheema.`,
    `**Schema badle:** migration.`,
    `**Eval set:** thumbs down wale examples se naye test.`,
    `**Mera sach:** 400 rows nakli, numbers sirf query dikhate.`,
    `**Judge:** mera ek run.`
  ],
  code:{demo:false,src:`CREATE TABLE req(user TEXT, day INT, qhash TEXT, tin INT, tout INT, cost REAL, ms INT, fb INT, ts INT);
SELECT user, SUM(cost) FROM req GROUP BY user;
SELECT fb, COUNT(*) FROM req GROUP BY fb;`,note:NOTE},
  mistakes:[`Sab kuch bina soche store karna (privacy).`,`Sirf average latency dekhna.`],
  quiz:[{q:'Mere nakli data me feedback up/down/none?',a:'40/24/336.'},{q:'Prompt ka hash kyun?',a:'Poora text na rakhna, privacy ke liye.'}],
  recap:`Hash, tokens, kharcha, latency, feedback store karo; poora text soch kar.`,
  can:[`Request table design kar sakta/sakti hoon.`,`Kharcha aur feedback query likh sakta/sakti hoon.`] },
{ i:6, icon:'zap', title:'Caching and cost optimisation',
  hook:`**Mere exact-match cache ka asli run: 1000 requests, 60 alag sawal, mere Zipf jaisa skew par 940 hit = 94%. Ye 94% mere bane skew ka nateeja hai, asli traffic ka nahi. Pichhle chapter me 100 requests par 93 aaya tha (wahi sach, wahi seema).**`,
  points:[
    `**Cache kya:** same sawal par model ko dobara na bulana; jawab yaad rakho.`,
    `**Mera run (asli):** 1000 requests, 60 alag sawal, 940 hit = 94%.`,
    `**Seema:** 94% isliye kyunki maine kuch sawal bahut baar bheje (skew). Asli users ke sawal zyada alag, hit dar kam.`,
    `**Exact match:** sirf bilkul wahi sawal; thoda alag likha to miss. Semantic cache (embedding se milte sawal, theory) nazdeek par galat jawab ka jokhim.`,
    `**Key:** normalize (chhota, extra space hata) phir hash; model aur prompt version bhi key me.`,
    `**Expiry (TTL):** purana jawab kab tak, aur data badle to hatao.`,
    `**Kharcha ghatane ke tareeke:** chhota model jahan chale, prompt chhota, max tokens seema, cache, aur batch.`,
    `**Naapo pehle:** kharcha kahan jata (page 6 ki table), phir optimise.`,
    `**Personal jawab cache na karo:** user ka data doosre ko na mile.`,
    `**Kharcha vs quality:** sasta model ka eval chalao (pichhle chapter).`,
    `**Mera sach:** hit rate mera skew, kharcha units placeholder.`,
    `**Judge:** mera ek run.`
  ],
  code:{demo:false,src:`const key = h(model + '|' + promptVersion + '|' + normalize(q));
if (cache.has(key)) return cache.get(key);
const a = await llm(q); cache.set(key, a); return a;`,note:NOTE},
  mistakes:[`Mere jaise skewed hit rate ko asli maan lena.`,`Personal jawab cache karna.`],
  quiz:[{q:'Mere run me hit rate kitna aur kyun?',a:'94%, mere skewed sawal vitaran ki wajah se.'},{q:'Cache key me kya?',a:'Model, prompt version, normalize kiya sawal.'}],
  recap:`Cache, chhota model, chhota prompt; naapo pehle, aur hit rate par andhaa bharosa mat karo.`,
  can:[`Cache key design kar sakta/sakti hoon.`,`Hit rate ki seema bata sakta/sakti hoon.`] },
{ i:7, icon:'shield', title:'Privacy and compliance — consent, data retention, India DPDP Act basics',
  hook:`Dhyaan: ye kanooni salah nahi hai; DPDP Act ki details verify karo. **Asli run: mere retention niyam (day 8 se purani rows hatao) ne 400 se 160 rows chhodi. Baaki (consent, DPDP) theory hai.**`,
  points:[
    `**Personal data:** naam, email, phone, resume ka text; ye model aur logs me chale jate.`,
    `**Consent:** user ko saaf batao kya data jayega, kyun, aur uski haan lo (theory).`,
    `**Retention (asli):** purana data hatao; mere niyam day<8 delete: 400 se 160 rows.`,
    `**DPDP Act (India, theory, verify karo):** personal data par niyam, jaise consent, purpose, user ke adhikar; sahi details kanooni sroton se dekho, kisi vakil se poochho.`,
    `**Minimise:** sirf zaroori data lo.`,
    `**Model vendor:** vendor ko data bhejna, uski shartein padho (verify karo).`,
    `**PII hatao:** logs me email, phone mask (pichhle chapter ka regex).`,
    `**Delete request:** user kahe to uska data hatane ka raasta.`,
    `**Access:** kaun dekh sakta hai; seema.`,
    `**Resume jaise:** bahut personal; sambhal kar.`,
    `**Mera sach:** kanooni anupalan nahi jaancha.`,
    `**Judge:** sirf retention ka ek run.`
  ],
  code:{demo:false,src:`DELETE FROM req WHERE day < 8;   -- 400 rows -> 160 rows
-- logs me: email/phone ko [MASKED]`,note:NOTE},
  mistakes:[`Bina consent ke data vendor ko bhejna.`,`Data hamesha ke liye rakhna.`],
  quiz:[{q:'Mere retention run ka nateeja?',a:'400 se 160 rows.'},{q:'Kya ye kanooni salah hai?',a:'Nahi; verify karo, vakil se poochho.'}],
  recap:`Consent, minimum data, retention, aur kanooni baat verify karo.`,
  can:[`Retention niyam likh sakta/sakti hoon.`,`Privacy ke mool sawal pehchan sakta/sakti hoon.`] },
{ i:8, icon:'monitor', title:'Deployment — env vars, secrets, monitoring, budget alerts',
  hook:`Dhyaan: maine kuch deploy nahi kiya. **Asli run: env var LLM_KEY na ho to process exit 1 "FATAL: LLM_KEY missing"; key ho to exit 0 "started". Budget alert ka logic: 80% par chala (cum 0.988 units vs 0.16 x1000 budget, mere chune hue placeholder numbers).**`,
  points:[
    `**Env vars:** key aur settings code me nahi, environment me.`,
    `**Fail fast (asli):** key na ho to start par hi band, exit 1; chalte chalte gadbad se behtar.`,
    `**Secrets:** git me kabhi nahi; hosting ka secrets manager (theory).`,
    `**Monitoring:** errors, latency, kharcha; kuch tool (maine nahi chalaya).`,
    `**Budget alert (asli logic):** 80% par chetavani; mere numbers arbitrary, sirf logic.`,
    `**Hard limit:** budget par roko, nahi to bill bada.`,
    `**Health check:** ek endpoint jo batata zinda hai.`,
    `**Rollback:** naya version bura ho to purana.`,
    `**Staging:** pehle test jagah par.`,
    `**Key rotate:** leak ho to badlo.`,
    `**Mera sach:** deploy, monitoring tool nahi chalaye.`,
    `**Judge:** mera ek run.`
  ],
  code:{demo:false,src:`if (!process.env.LLM_KEY) { console.error('FATAL: LLM_KEY missing'); process.exit(1); }
if (spent >= 0.8 * budget) alert('budget 80%');`,note:NOTE},
  mistakes:[`Key code me likh dena.`,`Budget alert na lagana.`],
  quiz:[{q:'Key na ho to mera program kya karta?',a:'Exit 1 "FATAL: LLM_KEY missing".'},{q:'Secrets kahan?',a:'Env ya secrets manager me, git me nahi.'}],
  recap:`Env vars, fail-fast, secrets, monitoring, budget alerts.`,
  can:[`Fail-fast check likh sakta/sakti hoon.`,`Budget alert ka logic bata sakta/sakti hoon.`] },
{ i:9, icon:'trend', title:'Launch and iterate — logs, user feedback, weekly eval run',
  hook:`**Pichhle chapter ke asli run: eval script ka CI check 1.00 par exit 0, 0.60 par exit 1 (mera threshold). Launch ke baad ka tareeka: logs dekho, thumbs down padho, weekly eval chalao. Maine koi asli launch nahi kiya.**`,
  points:[
    `**Chhota launch:** kuch users ko pehle.`,
    `**Logs padho:** thumbs down wale jawab.`,
    `**Feedback loop:** kharab jawab, eval set me, fix, dobara naapo.`,
    `**Weekly eval (asli):** eval set chalao; 1.00 par exit 0, 0.60 par exit 1 (mera threshold).`,
    `**Ek badlav ek baar:** prompt, model badle to eval pehle.`,
    `**Metric trend:** thumbs-up dar, kharcha, latency, hafte-dar-hafte.`,
    `**Naya model aaye:** eval se tulna.`,
    `**Seema:** eval set chhota ho to shor.`,
    `**Release notes:** kya badla likho.`,
    `**Rollback taiyar.**`,
    `**Mera sach:** asli launch nahi.`,
    `**Judge:** mere eval run.`
  ],
  code:{demo:false,src:`// weekly
node eval.js --set eval.json --min 0.8   // exit 1 agar score kam`,note:NOTE},
  mistakes:[`Launch ke baad logs na dekhna.`,`Bina eval ke prompt badalna.`],
  quiz:[{q:'Mere CI eval 0.60 par kya hua?',a:'Exit 1.'},{q:'Weekly eval kyun?',a:'Gunvatta girne par jaldi pata chale.'}],
  recap:`Chhota launch, logs, feedback, weekly eval.`,
  can:[`Iterate loop bata sakta/sakti hoon.`,`Eval ko CI me laga sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
