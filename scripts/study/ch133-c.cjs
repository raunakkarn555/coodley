// Stage 9.4 · Chapter c9-4-1 End-to-End AI Feature Project · topics 10-15
const NOTE = 'Asli maine (Node 22, node:sqlite (experimental), zod, ek run, sab 127.0.0.1 par): is tracker ke 1743 syllabus topics par apna BM25 (Study Buddy ka retrieval), mera apna MOCK LLM (fixed template jawab, koi asli model nahi), ek chhota backend (auth 401, zod input jaanch 400, per-user limit 5 per second par 429, in-memory queue concurrency 2: 6 jobs x 100 ms = 302 ms, SSE stream: pehla chunk 3 ms par aur poora 306 ms), SQLite me 400 nakli rows (maine random se banayi) par kharcha, feedback, latency ke queries, exact-match cache ka hit rate (mere Zipf jaisa skew par 94%), retention delete (400 se 160 rows), budget alert ka logic, env var na ho to fail-fast (exit 1), quiz JSON ka validate aur ek retry (mock ne pehli baar galat diya), resume schema ki range jaanch (score 11 reject), aur weak topics ki SQLite table. Mere bug/mixed: koi asli LLM, resume parsing, frontend UI (loading, regenerate, copy, thumbs), real auth (token sirf do hard-coded), deployment, monitoring tool, DPDP ka kanooni salah nahi hua; "AI" mera mock hai, isliye quiz aur explain ki quality kuch nahi batati; retrieval ka top1 "Container registries" aaya jabki sabse achha intro topic "What Docker solves" top3 me teesra tha (mixed); kharcha ke numbers placeholder units hain (rate maine tay kiye) aur sirf relative; 400 rows aur feedback maine random se banaye, asli users nahi; cache ka 94% mere bane skew ka nateeja hai, asli traffic ka nahi; budget ka 0.16 aur alert ka 0.988 mere chune hue arbitrary numbers hain, sirf logic dikhata hai; limiter aur queue ek process ki memory me hain; Project (production-grade) aur case study sirf dhancha, maine poora project nahi banaya. Nahi chalaya: asli LLM ya API, streaming UI, asli auth, queue system (Redis, BullMQ), deploy, secrets manager, DPDP Act ka kanooni mat, case study ka asli content, real judge. DPDP aur tools ki details verify karo, ye kanooni salah nahi hai. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clipboard', title:'Build: AI Resume Reviewer — upload a resume, get structured feedback and scores via JSON schema',
  hook:`Dhyaan: maine upload ya PDF parsing nahi banaya, na asli model. **Asli run: resume feedback ka schema (overall 0 se 10, sections list) ne ek valid sample par true diya aur score 11 par false (reject).**`,
  points:[
    `**Kaam:** resume ka text lo, model se score aur sujhav JSON me lo.`,
    `**Schema (asli):** overall 0 se 10, sections ki list (naam, score, sujhav).`,
    `**Validate (asli):** valid sample true; score 11 false.`,
    `**Kyun schema:** UI ko pakka format chahiye; galat output pakda jaye.`,
    `**Retry:** invalid par ek baar dobara (page 12 jaisa).`,
    `**Upload:** PDF se text nikalna alag kaam (maine nahi chalaya).`,
    `**Privacy:** resume bahut personal; retention aur consent (page 8).`,
    `**Bias ka jokhim:** model naam, college se pakshpaat kar sakta; eval me dekho (theory).`,
    `**Seema dikhao:** "sujhav hai, faisla nahi".`,
    `**Eval:** kuch resumes par haath se jaanchna.`,
    `**Mera sach:** model, upload, UI nahi.`,
    `**Judge:** sirf schema check.`
  ],
  code:{demo:false,src:`const Review = z.object({
  overall: z.number().min(0).max(10),
  sections: z.array(z.object({ name: z.string(), score: z.number().min(0).max(10), tips: z.array(z.string()) }))
});
Review.safeParse(out);`,note:NOTE},
  mistakes:[`Model ke score ko final faisla maan lena.`,`Resume ka data bina consent ke bhejna.`],
  quiz:[{q:'Score 11 par schema ne kya kiya?',a:'Reject (false).'},{q:'Resume feature me bada jokhim?',a:'Privacy aur pakshpaat.'}],
  recap:`Schema se structured feedback, validate, aur privacy ka dhyaan.`,
  can:[`Review ka schema likh sakta/sakti hoon.`,`Jokhim bata sakta/sakti hoon.`] },
{ i:11, icon:'cap', title:'Build: AI Study Buddy for this tracker — explain a topic, generate quiz questions and save weak topics',
  hook:`**Teen asli tukde, mere mock par: (1) BM25 se tracker ke 1743 topics me "docker container kya hota hai" ka top3; (2) quiz JSON zod se validate, pehla output galat to ek retry, 2 tries me 2 sawal; (3) weak topics SQLite upsert: Docker volumes 3, SQL joins 2, CSS grid 1. Model mera mock hai.**`,
  points:[
    `**Idea:** user ka sawal, tracker ke topics se jawab, quiz, aur kamzor topics yaad.`,
    `**Retrieval (asli):** BM25, top3: Container registries (14.9), Docker Compose (13.6), What Docker solves (8.0); mixed, intro teesra.`,
    `**Explain:** top topics ko prompt me context, model samjhaye (mock).`,
    `**Quiz (asli):** model se JSON; zod jaanch; pehla galat, retry par theek; tries 2, sawal 2.`,
    `**Weak topics (asli):** SQLite on conflict do update; Docker volumes 3, SQL joins 2, CSS grid 1.`,
    `**Kaise use:** jo topic zyada galat, usse dobara.`,
    `**Seema:** mock se quality ka daawa nahi.`,
    `**Sahi jawab ki jaanch:** model ke quiz ka answer galat ho sakta; ek sahi-jawab jaanch.`,
    `**Sroton dikhao:** kaun sa topic se jawab (RAG jaisa).`,
    `**Eval:** 20 sawal haath se.`,
    `**Privacy:** user ki seekhne ki history bhi data.`,
    `**Mera sach:** ek hi run, mock.`
  ],
  code:{demo:false,src:`INSERT INTO weak(topic, n) VALUES (?, 1)
ON CONFLICT(topic) DO UPDATE SET n = n + 1;`,note:NOTE},
  mistakes:[`Model ke quiz ka answer bina jaanche dena.`,`Sroton na dikhana.`],
  quiz:[{q:'Mere retrieval ka top1?',a:'Container registries (14.9); intro topic teesra.'},{q:'Weak topic update kaise?',a:'SQLite upsert (on conflict do update).'}],
  recap:`Retrieval, explain, quiz validate, aur weak topics upsert.`,
  can:[`Study Buddy ke tukde bata sakta/sakti hoon.`,`Upsert likh sakta/sakti hoon.`] },
{ i:12, icon:'layers', title:'Project: Production-grade AI feature — auth, streaming UI, RAG or tool calling, evals, cost dashboard, deployed',
  hook:`Dhyaan: ye poora project maine NAHI banaya. **Ye is chapter ke asli tukdon se bana checklist hai: auth (401 sahi), validation, rate limit (429), queue, stream (3 ms vs 306 ms), SQLite kharcha, cache, retention, fail-fast, eval CI. Sab mock aur nakli data par.**`,
  points:[
    `**Project ka lakshya:** ek asli AI feature, jisme neeche ke saare hisse ho.`,
    `**Auth:** sach auth (mera sirf token map).`,
    `**Streaming UI:** asli frontend (maine nahi banaya).`,
    `**RAG ya tool calling:** pichhle chapter ke tareeke.`,
    `**Evals:** eval set aur CI (asli run: 1.00 exit 0, 0.60 exit 1).`,
    `**Cost dashboard:** SQLite se query (page 6), chart.`,
    `**Deploy:** env, secrets, alert (page 9).`,
    `**Privacy:** retention, consent (page 8).`,
    `**Cache aur queue:** page 7 aur 4.`,
    `**Order:** pehle spec, phir script, backend, UI, eval, deploy.`,
    `**Chhota shuru:** ek feature, ek user group.`,
    `**Mera sach:** ye sirf checklist hai.`
  ],
  code:{demo:false,src:`Checklist
[ ] spec ek page   [ ] prototype script   [ ] auth + validation + rate limit
[ ] streaming UI   [ ] RAG ya tools        [ ] eval set + CI
[ ] kharcha table  [ ] cache               [ ] retention + consent
[ ] env + alerts   [ ] deploy              [ ] case study`,note:NOTE},
  mistakes:[`Sab ek saath banane ki koshish.`,`Eval aur kharcha baad ke liye chhodna.`],
  quiz:[{q:'Project me kaun se hisse?',a:'Auth, streaming UI, RAG/tools, evals, cost dashboard, deploy.'},{q:'Kya maine ye banaya?',a:'Nahi; sirf checklist.'}],
  recap:`Production project = chhote hisse jo jude hue; checklist se banao.`,
  can:[`Project ka plan bana sakta/sakti hoon.`,`Hisse sahi order me laga sakta/sakti hoon.`] },
{ i:13, icon:'scroll', title:'Writing the case study — problem, architecture, evals, cost, lessons learned',
  hook:`**Case study ka dhancha: problem, architecture, evals, cost, lessons. Isme sirf wahi likho jo tumne naapa. Maine koi asli project nahi banaya, isliye neeche sirf template hai, content nahi.**`,
  points:[
    `**Kyun likho:** interviewer ya client ko tumhara kaam ek page me dikhe.`,
    `**Problem:** kaun, kya takleef, kyun AI.`,
    `**Architecture:** ek chhota diagram, hisse aur kyun.`,
    `**Evals:** eval set kitna, score kitna, kaise naapa.`,
    `**Cost:** per request kharcha aur kaise ghataya (asli numbers).`,
    `**Lessons:** kya galat gaya, kya badla.`,
    `**Ghalti bhi likho:** imaandari se bharosa.`,
    `**Numbers asli ho:** na naape ho to mat likho.`,
    `**Demo link ya video.**`,
    `**Chhota rakho:** ek do page.`,
    `**Mera sach:** template, content nahi.`,
    `**Judge:** mera dhancha.`
  ],
  code:{demo:false,src:`Case study
1. Problem   2. Architecture (diagram)   3. Evals (set, score)
4. Cost (per request)   5. Lessons (kya galat gaya)`,note:NOTE},
  mistakes:[`Bina naape numbers likhna.`,`Sirf safalta dikhana.`],
  quiz:[{q:'Case study ke paanch hisse?',a:'Problem, architecture, evals, cost, lessons.'},{q:'Numbers kaise?',a:'Sirf jo asli me naape.'}],
  recap:`Problem se lessons tak, asli numbers aur imaandari.`,
  can:[`Case study likh sakta/sakti hoon.`,`Asli aur andaza me fark rakh sakta/sakti hoon.`] },
{ i:14, icon:'users', title:'Interview: Walk me through an AI feature you built, its architecture and how you measured quality',
  hook:`**Mera tareeka, naapi hui cheez nahi. Jawab ka dhancha: problem, architecture, quality kaise naapi, kharcha, seekh. Udaharan mere chhote mock project ka: 401, 400, 429 sahi; eval CI 1.00 par exit 0, 0.60 par exit 1. Ye asli users ke nahi.**`,
  points:[
    `**Dhancha:** problem, spec, architecture, quality, kharcha, seekh.`,
    `**Problem:** ek vaakya me, user kaun.`,
    `**Architecture:** frontend, backend (validate, auth, limit), model, data, cache.`,
    `**Quality kaise naapi:** eval set, metric, CI gate; mera udaharan 1.00 exit 0, 0.60 exit 1.`,
    `**Feedback:** thumbs aur logs se naye test.`,
    `**Kharcha aur latency:** p95, cache.`,
    `**Galtiyan batao:** maine sirf mock par chalaya, ye bhi saaf kehna.`,
    `**Trade-off:** chhota vs bada model.`,
    `**Seema:** kya nahi kiya.`,
    `**Numbers:** sirf wahi jo naape.`,
    `**Mera tareeka:** ye mera tareeka hai.`,
    `**Judge:** mera dhancha.`
  ],
  code:{demo:false,src:`Jawab ka dhancha (2-3 minute)
problem -> architecture -> quality (eval, metric) -> kharcha/latency -> seekh/seema`,note:NOTE},
  mistakes:[`Sirf tools ke naam ginna.`,`Quality naapi hi nahi to batana.`],
  quiz:[{q:'Quality ka jawab kisse?',a:'Eval set, metric aur CI gate se.'},{q:'Imaandari kaise?',a:'Seema aur galtiyan saaf bolna.'}],
  recap:`Problem, architecture, quality, kharcha, seekh; asli numbers.`,
  can:[`AI feature ka walkthrough de sakta/sakti hoon.`,`Quality ka jawab de sakta/sakti hoon.`] },
{ i:15, icon:'zap', title:'Interview: How do you control cost and latency in an LLM application?',
  hook:`**Mera tareeka, naapi hui cheez nahi. Mere mock numbers: stream me pehla chunk 3 ms vs poora 306 ms, queue se 6 jobs 302 ms (serial ~600), cache hit 94% (mere skew par, asli nahi), latency p50/p95 623/1046 ms (nakli). Sirf dikhane ke liye.**`,
  points:[
    `**Pehle naapo:** kharcha aur latency (p50, p95) per request.`,
    `**Kharcha ghatao:** chhota model, chhota prompt, max tokens, cache, batch.`,
    `**Latency ghatao:** streaming (3 ms vs 306 ms mere mock me), parallel kaam (302 vs ~600), cache.`,
    `**Cache ki seema:** 94% mera skew; asli kam.`,
    `**Seema lagao:** rate limit, per-user budget, alert.`,
    `**Quality na girao:** sasta model eval se jaancho.`,
    `**Trade-off:** kharcha, latency, quality teeno.`,
    `**p95 dekho:** average chupata hai.`,
    `**Retries ka kharcha.**`,
    `**Mera tareeka:** pehle naapna, phir badalna.`,
    `**Numbers:** mere mock ke, asli nahi.`,
    `**Judge:** mera dhancha.`
  ],
  code:{demo:false,src:`Jawab: naapo (p50/p95, cost/req) -> bade kharch dhoondo -> cache, chhota model, chhota prompt, stream, parallel -> eval se quality jaancho -> budget alert`,note:NOTE},
  mistakes:[`Bina naape optimise karna.`,`Quality jaanche bina sasta model lagana.`],
  quiz:[{q:'Latency kam karne ka ek tareeka?',a:'Streaming, parallel kaam ya cache.'},{q:'Cost kam karne par quality?',a:'Eval se jaancho.'}],
  recap:`Naapo, bade kharch dhoondo, cache aur chhota model, eval se jaancho.`,
  can:[`Cost aur latency ke tareeke bata sakta/sakti hoon.`,`Trade-off samjha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
