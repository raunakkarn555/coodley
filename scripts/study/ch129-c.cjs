// Stage 9.2 · Chapter c9-2-3 RAG — Retrieval Augmented Generation · topics 10-15
const NOTE = 'Asli maine (Python 3.13, numpy, scikit-learn, reportlab, pypdf, pdftotext, ek run): is tracker ke syllabus ke 1743 topics ko corpus banaya (1338 ke study-page link hain), apna BM25 aur TF-IDF; mere likhe 20 sawalon par recall (BM25 aur TF-IDF @1 19/20, @3 20/20, hybrid RRF 19, 20, 20); no-answer threshold (in-scope top BM25 score 6.5 se 23.7, median 12.3; out-of-scope 0 se 8.4, median 6.2; threshold 10 par 17/20 in-scope bache aur 0/10 out-of-scope galat jawab; threshold 5 par 6/10 out-of-scope jawab); follow-up sawal ("aur uska fayda kya hai?") akela vs pichhle sawal ke saath; citation checker mere 3 nakli jawabon par; prompt ka token estimate (195, chars/4); reportlab se banaye 2-page PDF ko pdftotext aur pypdf se padhna; chhota HTML loader; re-ingest (purane chunks hatao) vs naive append (4 stale chunks, "5 din" ab bhi milta hai); per-user ACL (bina filter bob ko top5 me 3 alice ke docs). Mere bug/mixed: koi asli LLM nahi chala, isliye "answer" sirf nikale hue titles aur links hain (extractive) ya mere likhe nakli jawab; mere 20 sawal syllabus ke shabdon ko dekh kar likhe the, isliye bahut aasaan, recall ceiling par (19/20, 20/20) aur hybrid ya multi-query se koi faayda nahi dikha; syllabus ke topic titles chhote hain, asli lambe documents nahi; in-scope aur out-of-scope sawal sirf 20 aur 10 hain aur 10 wala threshold mere in sawalon par chuna gaya (overfit); mere ek scratch line ne pehle script crash kiya (bekaar line hata di); ACL me alice/bob maine zaboorat se baante (even/odd), asli auth nahi; frameworks (LangChain, LlamaIndex) install nahi the, nahi chalaye; 108 lines ka script experiments ke saath hai, asli RAG app nahi. Nahi chalaya: asli LLM ya embedding model, vector database, asli "chat with docs" upload page, asli Ask my Syllabus bot (LLM wala), LangChain/LlamaIndex, Notion ya Google Drive loaders, real judge. Vendor aur framework ke details verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'clipboard', title:'Practice: build RAG over a PDF with Node.js or Python and show source citations',
  hook:`Dhyaan: asli judge nahi chala aur koi LLM nahi; jawab dene wala hissa maine nahi banaya. **Maine reportlab se 2-page PDF banaya, pdftotext se page-wise text nikala, aur shabd-overlap se page dhoondha: "refund kitne din me" par page 1, "warranty kitni" par page 2, "delivery kab hoti hai" par page 1. Teeno sahi page par, aur citation "page N" nikala. Ye bahut chhota aur saaf test hai.**`,
  points:[
    `**Kaam:** ek PDF se sawal ka jawab source (page number) ke saath dikhao.`,
    `**Mera chalaya hua (asli):** 2-page PDF (mere likhe 4 vaakya), pdftotext se page-wise text (page ko \\f par todkar).`,
    `**Retrieval (asli):** sawal aur page ke shabd-overlap; 3 sawal, teeno sahi page par.`,
    `**Mera bug/seema:** PDF saaf aur chhota; 4 vaakya me overlap tareeka kaam kar gaya. Asli PDF me chunking aur BM25 chahiye.`,
    `**Citation:** retrieved chunk ke saath page number metadata se; jawab ke neeche "Source: page 2".`,
    `**Steps:** PDF padho (page-wise), chunk (page ke andar), index, sawal, top 3, prompt, model, source dikhao.`,
    `**Model wala hissa (nahi chalaya):** prompt me chunks bhejna aur jawab lena tumhara kaam; mock server se test kar sakte ho (pichhle chapter ka).`,
    `**Check:** 10 sawal likho jinka page pata ho; sahi page mila ya nahi (recall).`,
    `**No-answer:** PDF me jo nahi, uspar "nahi mila" (page 5 ka threshold).`,
    `**Bade PDF:** chunk ke saath heading aur page; scanned ho to OCR.`,
    `**Seekha jo likhna:** kaun se sawal fail hue.`,
    `**Judge:** asli judge nahi chala.`
  ],
  code:{demo:false,src:`pages = text.split('\\f')                     # pdftotext se page-wise
def best_page(q):
    sc = [len(set(tok(q)) & set(tok(p))) for p in pages]
    return sc.index(max(sc)) + 1               # citation: page number`,note:NOTE},
  mistakes:[`Page number metadata na rakhna.`,`Ek saaf chhote PDF ke nateeje ko asli maan lena.`],
  quiz:[{q:'Mere 3 sawalon me sahi page kitni baar mila?',a:'Teeno baar.'},{q:'Citation me kya dikhaana?',a:'Source ka page number ya link.'}],
  recap:`PDF ko page-wise padho, retrieve karo, page number cite karo; model wala hissa tumhara.`,
  can:[`PDF RAG ka dhancha bana sakta/sakti hoon.`,`Citation metadata se de sakta/sakti hoon.`] },
{ i:11, icon:'layers', title:'Build: Chat with your docs — upload PDFs, chunk, embed into a vector DB and chat with citations',
  hook:`Dhyaan: maine upload page, vector DB ya chat nahi banaya. **Sirf tukde chalaye: PDF loader, chunking, BM25 retrieval, citation checker, update (purane chunks hatana), per-user filter, aur follow-up ko pichhle sawal ke saath jodna. Poora system jodna tumhara kaam.**`,
  points:[
    `**Kaam:** user PDFs upload kare, system chunk, embed, store kare, aur chat me jawab source ke saath de.`,
    `**Upload:** file type aur size seema server par jaancho; virus aur ganda text se savdhaan.`,
    `**Ingest job:** loader (page 3), chunk, embed (batch), store (doc id, user id, page, version).`,
    `**Chat:** history-aware retrieval (follow-up joda: top1 galat se sahi hua, mera ek run).`,
    `**Citation:** jawab ke saath sources; checker cite ki maujoodgi jaanche (mere 3 nakli jawab par 1 pass).`,
    `**Per-user:** filter server par; mera nakli test bob ko 3 alice ke docs dikhata tha bina filter.`,
    `**Update/delete:** purane chunks hatao (mera naive append 4 stale chunks chhodta tha).`,
    `**No-answer:** threshold (mere 10 par 17/20 bache, 0/10 galat; mere sawalon par chuna).`,
    `**Streaming:** jawab stream (pichhle chapter ka SSE page).`,
    `**Kharcha aur limit:** per-user rate limit aur quota (pichhle chapter ka proxy).`,
    `**Test:** do users, kuch PDFs, 10 sawal-jawab ka set.`,
    `**Judge:** koi poora system nahi; sirf tukde.`
  ],
  code:{demo:false,src:`Build ka dhancha (maine poora nahi banaya)
POST /api/docs        -> upload, ingest job (load, chunk, embed, store)
POST /api/chat        -> retrieve(user filter), prompt, stream, sources
DELETE /api/docs/:id  -> chunks aur vectors hatao`,note:NOTE},
  mistakes:[`Upload par size aur type ki seema na lagana.`,`Chat me user filter bhool jaana.`],
  quiz:[{q:'Upload ke baad pehla kaam?',a:'Ingest job: load, chunk, embed, store.'},{q:'Per-user filter kahan?',a:'Server par, retrieval se pehle.'}],
  recap:`Chat with docs: upload, ingest, user-filtered retrieval, citations, update aur delete.`,
  can:[`Architecture bata sakta/sakti hoon.`,`Tukde jod sakta/sakti hoon.`] },
{ i:12, icon:'map', title:'Project: Ask my Syllabus — RAG bot answering from this tracker\'s curriculum with links to topics',
  hook:`Dhyaan: LLM wala bot maine nahi banaya. **Corpus asli hai: is tracker ke 1743 syllabus topics (1338 ke study-page link). Mera extractive search (sirf topics aur links dikhata, jawab likhta nahi) 20 sawalon par BM25 recall@1 19/20, @3 20/20; out-of-scope 10 sawalon par threshold 10 par 0 galat jawab. Sawal syllabus ke shabdon se likhe, isliye aasaan.**`,
  points:[
    `**Kaam:** sawal par is tracker ke syllabus se sahi topic aur uska link dikhao.`,
    `**Corpus (asli):** 1743 topics; har ek ka text "title. Chapter: ... Stage: ..."; 1338 ke link /study/... paths.`,
    `**Retrieval (asli):** BM25, 20 sawal: recall@1 19/20, @3 20/20. Hybrid RRF same; koi faayda nahi.`,
    `**No-answer (asli):** out-of-scope 10 sawal (cricket, biryani...): threshold 10 par 0 galat jawab, par in-scope 17/20 hi bache.`,
    `**Extractive jawab:** bot sirf topic ka naam aur link deta hai: "Docker ke liye ye pages dekho".`,
    `**LLM jodna (nahi kiya):** top 3 topics prompt me daalo aur chhota jawab likhwao, citation links ke saath (page 4).`,
    `**Link sahi hone ki jaanch:** har cited URL syllabus me maujood ho (code se).`,
    `**Mera bug/seema:** sawal mere khud ke, aasaan; titles chhote hain, topic ka poora page text index nahi kiya.`,
    `**Zyada acha:** study pages ka text bhi index karo (chunk), taaki matlab wale sawal milen.`,
    `**Follow-up:** history se sawal poora karo.`,
    `**Hinglish sawal:** mere sawal Hinglish the aur titles English; shabd mile par pakka nahi.`,
    `**Judge:** mera extractive run; LLM nahi, asli judge nahi.`
  ],
  code:{demo:false,src:`const hits = bm25Search(question, docs).slice(0, 3);
if (!hits.length || hits[0].score < 10) return 'Syllabus me nahi mila.';
return hits.map(h => h.title + ' -> ' + h.url).join('\\n');   // extractive: sirf topic aur link`,note:NOTE},
  mistakes:[`Sirf topic titles index karke poore jawab ki ummeed.`,`Cited link ki maujoodgi na jaanchna.`],
  quiz:[{q:'Corpus me kitne topics aur kitnon ke link?',a:'1743 topics, 1338 ke link.'},{q:'Mera bot kya deta hai?',a:'Topic aur link (extractive), model ka jawab nahi.'}],
  recap:`Ask my Syllabus: syllabus par retrieval, threshold, aur link; LLM jodna agla kadam.`,
  can:[`Syllabus par search bana sakta/sakti hoon.`,`LLM kaise jodein, bata sakta/sakti hoon.`] },
{ i:13, icon:'mic', title:'Interview: Explain a RAG pipeline end to end',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mere chhote runs se: BM25 recall@1 19/20 (aasaan sawal), 5-result prompt andaza 195 tokens, no-answer threshold 10 par 17/20 in-scope aur 0/10 out-of-scope; asli LLM nahi chala.**`,
  points:[
    `**Ek line:** model ko jawab se pehle apne docs ka sahi hissa dikhana.`,
    `**Ingest:** load, saaf, chunk, embed, store with metadata (source, page, user, version).`,
    `**Query:** sawal (follow-up ho to poora karo), retrieve top k (hybrid), re-rank (optional), prompt banao.`,
    `**Generate:** model se sirf context se jawab aur (n) citation; na mile to "pata nahi".`,
    `**Source dikhao:** link ya page.`,
    `**Mera data (asli):** 19/20 recall@1, prompt 195 tokens, threshold 10: 17/20 aur 0/10.`,
    `**Security:** user ke hisaab se filter server par.`,
    `**Maintenance:** update par purane chunks hatao; model badle to naya index.`,
    `**Naap:** retrieval recall aur jawab ki quality alag.`,
    `**Seema:** retrieval galat to jawab galat; model abhi bhi galat bol sakta hai.`,
    `**Pitfall:** "RAG se hallucination khatam" kehna.`,
    `**Judge:** mera tareeka.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. ingest: load, chunk, embed, store + metadata
2. query: rewrite, retrieve (hybrid), re-rank
3. prompt: sirf context se, cite, na mile to pata nahi
4. source, user filter, update/delete, naap`,note:NOTE},
  mistakes:[`Sirf "vector search + LLM" bolna aur ingest ya security chhod dena.`,`Hallucination khatam ka daawa.`],
  quiz:[{q:'Ingest me kya store hota hai?',a:'Chunks, vectors aur metadata (source, page, user, version).'},{q:'RAG ki ek seema?',a:'Galat retrieval se galat jawab.'}],
  recap:`RAG: ingest, query, generate, source, security, maintenance, naap.`,
  can:[`End to end samjha sakta/sakti hoon.`,`Seema maan sakta/sakti hoon.`] },
{ i:14, icon:'swap', title:'Interview: RAG vs fine-tuning — when do you choose each?',
  hook:`Dhyaan: maine fine-tuning nahi chalayi; ye mera tareeka hai, naapi hui cheez nahi. **RAG ke mere chhote numbers: update par purane chunks hatane se stale 0 (naive me 4 of 6), BM25 recall@1 19/20 aasaan sawalon par.**`,
  points:[
    `**RAG:** jaankari prompt me aati hai; docs badlo to jawab badle; source dikha sakte ho.`,
    `**Fine-tuning:** model ke weights apne examples par dobara (theory, verify karo); style, format, tay kaam sikhane me.`,
    `**Jaankari ke liye:** aam taur par RAG; taaza, private, badalti, source chahiye.`,
    `**Mera data (asli):** update par purane chunks hatao: stale 0 (naive append: 4 of 6). Fine-tune me naya data dalna dobara training.`,
    `**Style ke liye:** tay lehja ya format bahut examples ke saath to fine-tuning (theory; maine nahi naapa).`,
    `**Kharcha:** RAG me har call me context (input tokens); fine-tuning me training aur version sambhalna.`,
    `**Control aur privacy:** RAG me docs apne paas, ACL laga sakte ho; fine-tuning me data training me jaata.`,
    `**Seekha:** dono saath bhi chal sakte hain.`,
    `**Pehle kya:** saaf prompt, phir RAG ya few-shot, aakhir me fine-tuning.`,
    `**Pitfall:** nayi jaankari ke liye fine-tuning par bharosa.`,
    `**Faisla:** apne sawal-set par naap.`,
    `**Judge:** mera tareeka; fine-tuning nahi chalayi.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. jaankari badalti/private/source chahiye -> RAG
2. tay style/format, bahut examples, bada volume -> fine-tuning
3. pehle prompt, phir RAG, aakhir me fine-tune; apne sawal-set se naapo`,note:NOTE},
  mistakes:[`Taaza jaankari ke liye fine-tuning.`,`Bina naape tay karna.`],
  quiz:[{q:'Taaza aur private jaankari ke liye?',a:'RAG.'},{q:'Fine-tuning kis kaam me behtar?',a:'Tay style ya format sikhane me.'}],
  recap:`Jaankari ke liye RAG, style ke liye fine-tuning; pehle prompt aur RAG, naap kar.`,
  can:[`Saaf chunav bata sakta/sakti hoon.`,`Dono ko jod sakta/sakti hoon.`] },
{ i:15, icon:'search', title:'Interview: Your RAG bot gives wrong answers — how do you debug it?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mere chhote debug udaharan: akele follow-up par top1 galat tha (HTML5), pichhla sawal jodne par sahi (Docker); naive append me stale chunk se "5 din" purana jawab; bina filter ke 3 doosre user ke docs. Teeno asli galat jawab ke alag-alag karan the.**`,
  points:[
    `**Pehla kadam:** ek galat jawab lo aur dekho kaun se chunks gaye. Retrieval ya generation?`,
    `**Retrieval galat:** sahi chunk top k me tha? Nahi to chunking, query, ya index (mera follow-up: akela sawal galat, history ke saath sahi).`,
    `**Stale data:** purana text index me hai? (mera naive append: 4 of 6 stale, "5 din" mil raha tha).`,
    `**Galat user ka data:** ACL filter (mera nakli test: 3 doosre user ke docs).`,
    `**Retrieval sahi, jawab galat:** prompt, model, context ka order ya conflicting chunks; citation jaanch.`,
    `**Chunking:** fact beech me kat gaya? (pichhle chapter ka kata fact).`,
    `**No-answer:** jawab hai hi nahi par bot ne andaza lagaya? threshold dekho.`,
    `**Sawal-set:** galat sawal ko regression set me jodo.`,
    `**Naapo:** retrieval recall alag aur jawab quality alag.`,
    `**Logs:** sawal, retrieved chunk ids, prompt, jawab sab log karo.`,
    `**Ek badlaav ek baar:** warna pata nahi chalega kisne sudhara.`,
    `**Judge:** mera tareeka; mere chhote udaharan.`
  ],
  code:{demo:false,src:`Debug ka kram:
1. galat jawab ke retrieved chunks dekho
2. sahi chunk tha? nahi -> chunking/query/index; haan -> prompt/model
3. stale ya galat user ka data? update/ACL
4. sawal regression set me jodo, ek-ek badlaav`,note:NOTE},
  mistakes:[`Seedha model ya prompt badalna bina retrieved chunks dekhe.`,`Ek saath kai badlaav karna.`],
  quiz:[{q:'Debug ka pehla kadam?',a:'Retrieved chunks dekhna: retrieval ya generation ki galti.'},{q:'Stale data ka asli udaharan?',a:'Naive append me purana "5 din" jawab.'}],
  recap:`Pehle retrieved chunks dekho; retrieval, stale data, ACL ya generation me se kaun, tay karo.`,
  can:[`Debug ka kram bata sakta/sakti hoon.`,`Regression set me jodna jaanta/jaanti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
