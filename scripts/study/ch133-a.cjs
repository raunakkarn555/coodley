// Stage 9.4 · Chapter c9-4-1 End-to-End AI Feature Project · topics 0-4
const NOTE = 'Asli maine (Node 22, node:sqlite (experimental), zod, ek run, sab 127.0.0.1 par): is tracker ke 1743 syllabus topics par apna BM25 (Study Buddy ka retrieval), mera apna MOCK LLM (fixed template jawab, koi asli model nahi), ek chhota backend (auth 401, zod input jaanch 400, per-user limit 5 per second par 429, in-memory queue concurrency 2: 6 jobs x 100 ms = 302 ms, SSE stream: pehla chunk 3 ms par aur poora 306 ms), SQLite me 400 nakli rows (maine random se banayi) par kharcha, feedback, latency ke queries, exact-match cache ka hit rate (mere Zipf jaisa skew par 94%), retention delete (400 se 160 rows), budget alert ka logic, env var na ho to fail-fast (exit 1), quiz JSON ka validate aur ek retry (mock ne pehli baar galat diya), resume schema ki range jaanch (score 11 reject), aur weak topics ki SQLite table. Mere bug/mixed: koi asli LLM, resume parsing, frontend UI (loading, regenerate, copy, thumbs), real auth (token sirf do hard-coded), deployment, monitoring tool, DPDP ka kanooni salah nahi hua; "AI" mera mock hai, isliye quiz aur explain ki quality kuch nahi batati; retrieval ka top1 "Container registries" aaya jabki sabse achha intro topic "What Docker solves" top3 me teesra tha (mixed); kharcha ke numbers placeholder units hain (rate maine tay kiye) aur sirf relative; 400 rows aur feedback maine random se banaye, asli users nahi; cache ka 94% mere bane skew ka nateeja hai, asli traffic ka nahi; budget ka 0.16 aur alert ka 0.988 mere chune hue arbitrary numbers hain, sirf logic dikhata hai; limiter aur queue ek process ki memory me hain; Project (production-grade) aur case study sirf dhancha, maine poora project nahi banaya. Nahi chalaya: asli LLM ya API, streaming UI, asli auth, queue system (Redis, BullMQ), deploy, secrets manager, DPDP Act ka kanooni mat, case study ka asli content, real judge. DPDP aur tools ki details verify karo, ye kanooni salah nahi hai. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'target', title:'Choose the problem — pick a feature with clear user value',
  hook:`Dhyaan: maine koi asli user research ya AI feature nahi banaya; ye meri rai hai. **Is chapter ke numbers mere chhote local project ("Study Buddy") ke hain: is tracker ke 1743 topics par apna search, ek mock LLM, aur SQLite. Isme AI mera mock hai, isliye quality par koi daawa nahi.**`,
  points:[
    `**Pehle problem, phir AI:** user ki kaun si takleef hai? AI sirf ek tareeka hai, lakshya nahi.`,
    `**Acchi problem:** baar-baar hoti ho, language ya text se judi ho, aur 90% sahi bhi kaam aa jaye ya galti pakdi ja sake.`,
    `**Buri problem:** jahan ek galti ka nuksaan bada ho (paisa, sehat) aur jaanch mushkil.`,
    `**Udaharan (is chapter ke):** resume ka feedback, tracker ke topic samjhana aur quiz banana.`,
    `**Kyun theek:** galti pakadi ja sakti (user padhta hai), aur feedback ke saath sudhar sakte hain.`,
    `**Kaun use karega:** ek asli insaan sochkar naam likho, "sab" nahi.`,
    `**Poochho:** bina AI ke kya hota? Agar simple tareeka kaam kare to wahi.`,
    `**Safalta kaise naapein:** page 2 ka metric.`,
    `**Seemaayein:** data kahan se, privacy (page 8), kharcha (page 7).`,
    `**Chhota shuru:** ek kaam, ek user-type.`,
    `**Mera sach:** maine kisi user se baat nahi ki; ye project sirf seekhne ke liye.`,
    `**Judge:** meri rai.`
  ],
  code:{demo:false,src:`Problem ka checklist:
1. kis user ko, kitni baar, kya takleef?
2. bina AI ka tareeka kya hai?
3. galti hui to nuksaan kitna, kaun pakdega?
4. safalta ka naap kya?`,note:NOTE},
  mistakes:[`Pehle AI tay karke phir problem dhoondhna.`,`Aisi problem chunna jahan ek galti bhaari ho.`],
  quiz:[{q:'AI feature ke liye pehle kya?',a:'Saaf user problem.'},{q:'Acchi AI problem ki ek nishani?',a:'Galti pakadi ja sake aur 90% sahi bhi kaam aaye.'}],
  recap:`Problem pehle, AI baad me; galti pakadne layak aur chhota daayra chuno.`,
  can:[`Problem ka checklist bana sakta/sakti hoon.`,`Jokhim wali problem pehchan sakta/sakti hoon.`] },
{ i:1, icon:'scroll', title:'Write a one-page spec — input, output, success metric, failure behaviour',
  hook:`**Spec me metric aur failure behaviour pehle likhna: mere Study Buddy ke liye maine input (sawal, 3 se 300 characters; zod se jaancha: "a" par 400), output (explain text ya quiz JSON), failure (quiz JSON galat to ek retry; phir saaf error) tay kiya. Maine koi asli metric naapa nahi.**`,
  points:[
    `**Ek page kyun:** kaam shuru karne se pehle sab ek hi jagah likha ho taaki team aur tum ek dhyan me raho.`,
    `**Input:** kya aayega, kitna lamba, kaun si bhasha. Mera: sawal, 3 se 300 characters (asli test: "a" par 400).`,
    `**Output:** kya jayega, kis format me. Mera: explain ka text; quiz ka JSON (questions list, 4 options, answer 0-3).`,
    `**Success metric:** kaise pata chale kaam kiya: jaise "quiz ke sahi format ki dar", "thumbs up dar", "eval set accuracy". Mera: abhi koi asli naap nahi.`,
    `**Failure behaviour:** galti ya na-pata hone par kya: retry, "pata nahi" ya insaan ko saunpna. Mera: ek retry (asli test: pehla galat, doosra theek).`,
    `**Seemaayein:** latency, kharcha per request, privacy.`,
    `**Kya nahi karega:** saaf likho (jaise sehat salah nahi).`,
    `**Eval set:** 20-30 examples pehle se (pichhle chapter).`,
    `**Rollout:** kaun se users, kab.`,
    `**Spec badle to:** version, kyun badla likho.`,
    `**Mera sach:** metric maine naapa nahi, sirf likha.`,
    `**Judge:** mera dhancha.`
  ],
  code:{demo:false,src:`Spec (ek page)
Input:    question 3..300 chars, Hindi/English
Output:   { explanation } ya { questions:[{q, options[4], answer 0..3}] }
Metric:   quiz JSON valid-rate, thumbs-up rate, eval accuracy
Failure:  invalid JSON -> 1 retry -> saaf error; na-pata -> "pata nahi"`,note:NOTE},
  mistakes:[`Metric tay kiye bina feature banana.`,`Failure behaviour na likhna.`],
  quiz:[{q:'Spec ke chaar hisse?',a:'Input, output, success metric, failure behaviour.'},{q:'Mere quiz failure ka niyam?',a:'Ek retry, phir saaf error.'}],
  recap:`Spec: input, output, metric, failure behaviour; ek page me.`,
  can:[`Ek-page spec likh sakta/sakti hoon.`,`Failure behaviour tay kar sakta/sakti hoon.`] },
{ i:2, icon:'code', title:'Prototype in a notebook or script before building UI',
  hook:`**Mere prototype script ne "docker container kya hota hai" par syllabus se top 3 topics nikale: "Container registries — Docker Hub, GHCR..." (14.9), "Docker Compose — multi-container apps..." (13.6), "What Docker solves — works on my machine..." (8.0). Mixed: sabse achha intro topic teesre par aaya. Mera mock LLM aur BM25.**`,
  points:[
    `**Pehle script:** UI se pehle ek chhota script jo sawal par pura kaam kare. Tez badlo, tez seekho.`,
    `**Mera prototype (asli):** sawal, BM25 se top 3 syllabus topics, mock LLM ka jawab.`,
    `**Nateeja (asli, mixed):** top1 "Container registries" (14.9), top2 "Docker Compose" (13.6), top3 "What Docker solves" (8.0); sabse achha intro topic teesra.`,
    `**Seekha:** prototype me hi dikh gaya ki sirf title par BM25 se sabse relevant upar nahi aata; chunk ya title me aur text jodna padega.`,
    `**Notebook ya script:** jo aasaan lage; nateeje dekhna aasaan ho.`,
    `**Asli data se:** 10 sawal asli likho, nateeje padho.`,
    `**Mock vs asli model:** shuru me mock se dhancha, phir asli model; mera sirf mock.`,
    `**Log karo:** prompt aur output save, taaki dekho kya badla.`,
    `**Kharcha dekho:** tokens estimate (chars/4 andaza).`,
    `**Kab UI:** jab script ka nateeja bharosemand ho.`,
    `**Seema:** prototype ko production maan lena.`,
    `**Judge:** mera ek run.`
  ],
  code:{demo:false,src:`const hits = top('docker container kya hota hai', 3);
const answer = mockLLM('Samjhao: ' + hits.map(h => h.title).join('; '));
console.log(hits.map(h => h.title + ' [' + h.score + ']'), answer);`,note:NOTE},
  mistakes:[`UI banane me pehle hi mahine laga dena.`,`Prototype ke ek sawal ke nateeje par bharosa.`],
  quiz:[{q:'Mere prototype me top1 kya tha?',a:'Container registries (14.9), jabki intro topic teesra.'},{q:'Pehle script kyun?',a:'Tez seekhne ke liye, UI se pehle.'}],
  recap:`Pehle script me kaam chalao aur nateeje padho; UI baad me.`,
  can:[`Prototype script bana sakta/sakti hoon.`,`Nateeje se kamzori pehchan sakta/sakti hoon.`] },
{ i:3, icon:'layers', title:'Backend design — API route, validation, auth, rate limit, queue for slow jobs',
  hook:`**Mere chhote backend par: bina token 401, chhota sawal ("a") 400, theek 200; ek user ki 7 turant requests par statuses 200,200,200,200,200,429,429 (limit 5 per second, meri chuni); queue (concurrency 2) me 6 jobs x 100 ms ne 302 ms liye (serial ~600). Auth sirf do hard-coded tokens; limiter aur queue ek process ki memory me.**`,
  points:[
    `**API route:** ek endpoint ek kaam: /api/explain, /api/quiz.`,
    `**Validation (asli):** zod se input; "a" par 400, theek par 200.`,
    `**Auth (asli, nakli):** bina token 401. Mera sirf do hard-coded tokens; asli me proper auth (session ya token ka provider).`,
    `**Rate limit (asli):** user ki 7 turant requests par 200 x5 phir 429 x2; mera 5 per second.`,
    `**Queue (asli):** 6 jobs x 100 ms concurrency 2 par 302 ms; max 2 saath. Dheeme kaam queue me, user ko status milta.`,
    `**Mera seema:** limiter aur queue ek process ki memory me; restart par ya kai servers par nahi chalega (Redis jaisa saajha, theory).`,
    `**Slow job ka tareeka:** job id lauto, user status poochhe (polling) ya stream.`,
    `**Timeouts aur retries:** model call ke liye (pehle chapter).`,
    `**Error ka format:** saaf aur chhota; andar ki baat nahi.`,
    `**Key server par:** model ki key frontend me kabhi nahi.`,
    `**Logging:** request id.`,
    `**Judge:** mere local run.`
  ],
  code:{demo:false,src:`app.post('/api/explain', async (req, res) => {
  const user = authenticate(req);          if (!user) return res.status(401).end();
  if (!limiter.allow(user.id))             return res.status(429).end();
  const input = Req.safeParse(req.body);   if (!input.success) return res.status(400).end();
  res.json({ text: await llm(input.data.question) });
});`,note:NOTE},
  mistakes:[`Validation ya auth bhoolna.`,`Slow kaam ko request me hi rok kar rakhna.`],
  quiz:[{q:'Mere limiter ne 7 requests me kitni roki?',a:'2 (429).'},{q:'Slow jobs ke liye kya?',a:'Queue aur status.'}],
  recap:`Backend: validate, auth, rate limit, aur slow kaam queue me.`,
  can:[`Backend ke parte bata sakta/sakti hoon.`,`Queue ka faayda samjha sakta/sakti hoon.`] },
{ i:4, icon:'monitor', title:'Frontend UX — loading states, streaming, regenerate, copy, feedback buttons',
  hook:`Dhyaan: maine koi UI nahi banayi; sirf stream ka waqt naapa. **Mere mock stream me pehla chunk 3 ms par aaya aur poora 306 ms me (15 tokens, 20 ms har ek). Isliye UX ke liye streaming: user ko pehla shabd turant dikhta, poore 306 ms intezaar nahi.**`,
  points:[
    `**Loading state:** jawab aane tak spinner ya skeleton, taaki user ko pata chale kaam chal raha.`,
    `**Streaming (asli, mock):** pehla chunk 3 ms, poora 306 ms (15 tokens, 20 ms har ek). Pehla shabd jaldi dikhta.`,
    `**Stop button:** streaming ruk sake (AbortController, pehle chapter ka).`,
    `**Regenerate:** dobara jawab; kharcha aur naya jawab alag dikhana.`,
    `**Copy:** jawab ek click me copy.`,
    `**Feedback buttons:** thumbs up/down, aur chhota kaaran (optional); data layer me (page 6).`,
    `**Error state:** saaf message, retry button.`,
    `**Seema dikhao:** "AI galat ho sakta hai"; zaroori jankari verify.`,
    `**Escape:** model ka text HTML na ban jaye (React text ko escape karta hai).`,
    `**Mobile par:** chhoti screen me bhi.`,
    `**Mera sach:** ye sab maine nahi banaya; sirf stream timing.`,
    `**Judge:** mera ek mock stream run.`
  ],
  code:{demo:false,src:`// React: stream ke tukde jodo
setMsgs(m => m.map((x, i) => i === m.length - 1 ? { ...x, text: x.text + delta } : x));
// thumbs: await fetch('/api/feedback', { method: 'POST', body: JSON.stringify({ id, value: 1 }) });`,note:NOTE},
  mistakes:[`Bina loading state ke chhodna.`,`Model ke output ko seedha HTML me daalna.`],
  quiz:[{q:'Mere mock me pehla chunk kitne ms par?',a:'3 ms (poora 306 ms).'},{q:'Feedback buttons kyun?',a:'Quality data ikattha karne ke liye.'}],
  recap:`UX: loading, streaming, stop, regenerate, copy, feedback; seema bhi dikhao.`,
  can:[`AI UX ke tatv bata sakta/sakti hoon.`,`Streaming ka faayda samjha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
