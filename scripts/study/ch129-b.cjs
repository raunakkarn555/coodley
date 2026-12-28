// Stage 9.2 · Chapter c9-2-3 RAG — Retrieval Augmented Generation · topics 6-9
const NOTE = 'Asli maine (Python 3.13, numpy, scikit-learn, reportlab, pypdf, pdftotext, ek run): is tracker ke syllabus ke 1743 topics ko corpus banaya (1338 ke study-page link hain), apna BM25 aur TF-IDF; mere likhe 20 sawalon par recall (BM25 aur TF-IDF @1 19/20, @3 20/20, hybrid RRF 19, 20, 20); no-answer threshold (in-scope top BM25 score 6.5 se 23.7, median 12.3; out-of-scope 0 se 8.4, median 6.2; threshold 10 par 17/20 in-scope bache aur 0/10 out-of-scope galat jawab; threshold 5 par 6/10 out-of-scope jawab); follow-up sawal ("aur uska fayda kya hai?") akela vs pichhle sawal ke saath; citation checker mere 3 nakli jawabon par; prompt ka token estimate (195, chars/4); reportlab se banaye 2-page PDF ko pdftotext aur pypdf se padhna; chhota HTML loader; re-ingest (purane chunks hatao) vs naive append (4 stale chunks, "5 din" ab bhi milta hai); per-user ACL (bina filter bob ko top5 me 3 alice ke docs). Mere bug/mixed: koi asli LLM nahi chala, isliye "answer" sirf nikale hue titles aur links hain (extractive) ya mere likhe nakli jawab; mere 20 sawal syllabus ke shabdon ko dekh kar likhe the, isliye bahut aasaan, recall ceiling par (19/20, 20/20) aur hybrid ya multi-query se koi faayda nahi dikha; syllabus ke topic titles chhote hain, asli lambe documents nahi; in-scope aur out-of-scope sawal sirf 20 aur 10 hain aur 10 wala threshold mere in sawalon par chuna gaya (overfit); mere ek scratch line ne pehle script crash kiya (bekaar line hata di); ACL me alice/bob maine zaboorat se baante (even/odd), asli auth nahi; frameworks (LangChain, LlamaIndex) install nahi the, nahi chalaye; 108 lines ka script experiments ke saath hai, asli RAG app nahi. Nahi chalaya: asli LLM ya embedding model, vector database, asli "chat with docs" upload page, asli Ask my Syllabus bot (LLM wala), LangChain/LlamaIndex, Notion ya Google Drive loaders, real judge. Vendor aur framework ke details verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'repeat', title:'Conversational RAG — history-aware retrieval',
  hook:`**Follow-up "aur uska fayda kya hai?" akela search karne par top1 aaya "HTML5 document structure" (galat; Docker@5 False). Pichhla sawal "docker container kya hota hai" ke saath joda to top1 "Container registries — Docker Hub, GHCR, AWS ECR" aur Docker@5 True. Mera BM25 run; sirf ek follow-up.**`,
  points:[
    `**Problem:** follow-up sawal ("aur uska fayda?") me "uska" kisi pichhli baat ka hai; akela search bekaar.`,
    `**Mera run (asli):** akela follow-up top1: HTML5 document structure; Docker@5 False.`,
    `**History jodkar (asli):** pichhla sawal + follow-up: top1 Container registries (Docker Hub...); Docker@5 True.`,
    `**Query rewriting (theory):** model se kehna ki history dekh kar sawal poora likho ("Docker container ka fayda kya hai?"). Maine koi model nahi chalaya; sirf joda.`,
    `**Seekha:** jodne se kaam chala par bhonda; lambi history se shor.`,
    `**Mera seema:** ek hi follow-up, ek run; kai tarah ke follow-up nahi dekhe.`,
    `**Kitni history:** aakhri 1-3 baatein; sab nahi (context kharcha).`,
    `**Do cheezein alag:** retrieval ke liye rewritten sawal, aur model ko jawab ke liye poori baatcheet.`,
    `**Topic badle:** ab naye sawal par purani history retrieval bigaad sakti hai; pehchano.`,
    `**State:** history store karna (pichhle chapter ka conversation state).`,
    `**Citation:** har turn par naye sources.`,
    `**Judge:** mera ek BM25 run.`
  ],
  code:{demo:false,src:`const standalone = await llm(
  'Chat history aur naye sawal se ek poora sawal likho:\\n' + lastTurns(history, 3) + '\\nSawal: ' + q);
const hits = await retrieve(standalone, 5);`,note:NOTE},
  mistakes:[`Follow-up ko seedha search karna.`,`Poori lambi history retrieval me jodna.`],
  quiz:[{q:'Mere akele follow-up search ka top1?',a:'HTML5 document structure (galat).'},{q:'Fix ka ek tareeka?',a:'History se sawal ko poora (standalone) banana.'}],
  recap:`Follow-up ke liye history dekh kar sawal poora karo, phir retrieve.`,
  can:[`Follow-up ki samasya bata sakta/sakti hoon.`,`Rewriting ka tareeka bata sakta/sakti hoon.`] },
{ i:7, icon:'rotate', title:'Updating and deleting documents, versioning embeddings',
  hook:`**Re-ingest me pehle us doc ke purane chunks hataye: v1 ke 4 chunks se v2 ke 2, store me 2 bache, stale 0. Bina hataye (naive append) 6 me se 4 stale v1 chunks rahe aur "5 din" ab bhi mil raha tha (purana jawab). Mere chhote in-memory store par.**`,
  points:[
    `**Docs badalte hain:** policy badli, page hata; index ko sync rakhna padta hai.`,
    `**Doc id:** har chunk ke saath doc id, taaki doc ke saare chunks dhoondh sako.`,
    `**Update (asli):** doc badle to pehle uske purane chunks hatao, phir naye daalo. v1 4 chunks, v2 2; stale 0.`,
    `**Galat tareeka (asli):** sirf naye jodna: 6 me 4 purane (stale); "5 din" wala purana jawab ab bhi retrievable.`,
    `**Hash:** chunk ka hash; jo badla nahi use dobara embed mat karo (kharcha bachta).`,
    `**Delete:** doc hataye to uske vectors bhi hatao, nahi to hataya hua text bhi jawab me aayega.`,
    `**Version:** har chunk par version, aur kaun sa embedding model (pichhle chapter ka embeddings page: model badla to sab dobara).`,
    `**Naya model:** naya index banao, tab switch karo; purana saath rakho jab tak pakka na ho.`,
    `**Audit:** kisne kab badla; kaun sa version ka jawab diya (log).`,
    `**Mera seema:** chhota in-memory dict, asli vector DB nahi.`,
    `**Test:** update ke baad purana sawal naya jawab de.`,
    `**Judge:** mere chhote runs.`
  ],
  code:{demo:false,src:`function ingest(docId, text, ver) {
  for (const k of [...store.keys()].filter(k => k.startsWith(docId + ':'))) store.delete(k);   // pehle purane hatao
  chunk(text).forEach((c, j) => store.set(docId + ':' + j, { text: c, ver, hash: md5(c) }));
}`,note:NOTE},
  mistakes:[`Update par purane chunks na hatana.`,`Embedding model badal kar naye aur purane vectors milana.`],
  quiz:[{q:'Naive append me kitne stale chunks bache?',a:'6 me se 4.'},{q:'Delete par kya bhoolna nahi?',a:'Uske vectors bhi hatana.'}],
  recap:`Update par purane chunks hatao, hash se bachao, version rakho, delete me vectors bhi.`,
  can:[`Update aur delete ka sahi tareeka bata sakta/sakti hoon.`,`Versioning ka karan bata sakta/sakti hoon.`] },
{ i:8, icon:'package', title:'Frameworks — LangChain, LlamaIndex vs plain code',
  hook:`Dhyaan: LangChain ya LlamaIndex install nahi the aur maine unhe chalaya nahi; unki baatein theory hain, verify karo. **Mera sab experiments ka plain Python script (loaders, BM25, TF-IDF, RRF, threshold, ACL, update) 108 lines ka tha. Ye asli app nahi, sirf dikhane ke liye ki chhota RAG simple code me ban jaata hai.**`,
  points:[
    `**Framework kya:** ready tukde (loaders, splitters, retrievers, chains) jo jode jaate hain.`,
    `**LangChain, LlamaIndex (theory, verify karo):** do mashhoor Python/JS libraries. Naam, API, version tezi se badalte hain.`,
    `**Faayde:** bahut loaders aur integrations, jaldi prototype.`,
    `**Nuksaan:** zyada abstraction, debug mushkil, versions badalte, ek chhoti baat ke liye bhaari dependency.`,
    `**Plain code:** tum har charan dekh sakte ho; sirf zaroori cheez.`,
    `**Mera sach (asli):** mere saare experiments 108 lines me (experiments ke saath); asli RAG app me error handling, auth, queue chahiye.`,
    `**Kab framework:** bahut sources ke loaders chahiye, ya team usi me kaam kar rahi.`,
    `**Kab plain:** chhota, seedha pipeline; seekhna ho ki andar kya ho raha hai.`,
    `**Mixed:** loaders framework se, baaki apna.`,
    `**Lock-in:** framework ke bahar nikalna mushkil na ho, data apne format me rakho.`,
    `**Maine nahi kiya:** koi framework install ya tulna.`,
    `**Judge:** mere script ki ginti; koi framework nahi.`
  ],
  code:{demo:false,src:`Chunav ka sawal (meri rai):
bahut sources ke loaders chahiye?   -> framework ke loaders
seedha chhota pipeline, debug aasaan? -> plain code
dono?                                -> loaders framework se, retrieve aur prompt apna`,note:NOTE},
  mistakes:[`Chhote kaam ke liye bhaari framework.`,`Framework ke version badalne par tests na rakhna.`],
  quiz:[{q:'Mera experiments wala script kitni lines ka?',a:'108.'},{q:'Framework ka ek nuksaan?',a:'Zyada abstraction, debug mushkil.'}],
  recap:`Framework jaldi deta par abstraction; chhote pipeline ke liye plain code bhi theek.`,
  can:[`Framework ya plain chun sakta/sakti hoon.`,`Dono ke trade-off bata sakta/sakti hoon.`] },
{ i:9, icon:'lock', title:'Security in RAG — per-user access control on documents',
  hook:`**Maine docs ko alice aur bob me baanta (even/odd id; asli auth nahi). Bina filter ke bob ka sawal chalaya to top5 me 3 alice ke docs aaye (bob ko dikh jaate). Retrieval se pehle sirf bob ke docs me filter kiya to top5 sab bob ke. Mera chhota BM25 test.**`,
  points:[
    `**Khatra:** user A ka private document user B ke jawab me aa jaye (retrieved chunk model ko jaata hai aur jawab me dikhta).`,
    `**Mera run (asli):** bina filter, bob ke sawal par top5 owners: bob, alice, alice, bob, alice; 3 alice ke docs dikhe.`,
    `**Pre-filter (asli):** retrieval se pehle owner = bob tak seemit karo; top5 sab bob ke.`,
    `**Post-filter ka jokhim:** top k ke baad hatao to k kam bache ya khali (pichhle chapter ka filter page).`,
    `**Filter server par:** user ki pehchaan auth se, client ke bheje owner field se nahi.`,
    `**Mera bug/seema:** alice aur bob maine even/odd se baante, asli auth ya groups nahi.`,
    `**Granularity:** doc, folder, team, ya role ke hisaab se ACL; metadata me store.`,
    `**Permissions badlen:** user ki access hati to index ka metadata bhi badlo (page 8).`,
    `**Sirf retrieval nahi:** logs, cache me bhi doosre user ka text na aaye (cache key me user).`,
    `**Injection:** retrieved doc me chhupa nirdesh (pichhle chapter ka prompt injection).`,
    `**Test:** do users banao, ek ke sawal par doosre ka text na aaye.`,
    `**Judge:** mera nakli test.`
  ],
  code:{demo:false,src:`const hits = await index.search(qv, { k: 5, filter: { owner: user.id } });   // user server se, filter pehle`,note:NOTE},
  mistakes:[`Retrieve karke baad me filter karna.`,`Client ke bheje user id par bharosa.`],
  quiz:[{q:'Bina filter ke bob ko top5 me kitne alice ke docs?',a:'3.'},{q:'Filter kahan lagaayein?',a:'Server par, retrieval se pehle.'}],
  recap:`Per-user ACL retrieval se pehle, server par; cache aur logs me bhi dhyaan.`,
  can:[`ACL leak samjha sakta/sakti hoon.`,`Test likh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
