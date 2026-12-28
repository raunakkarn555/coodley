// Stage 9.2 · Chapter c9-2-3 RAG — Retrieval Augmented Generation · topics 0-5
const NOTE = 'Asli maine (Python 3.13, numpy, scikit-learn, reportlab, pypdf, pdftotext, ek run): is tracker ke syllabus ke 1743 topics ko corpus banaya (1338 ke study-page link hain), apna BM25 aur TF-IDF; mere likhe 20 sawalon par recall (BM25 aur TF-IDF @1 19/20, @3 20/20, hybrid RRF 19, 20, 20); no-answer threshold (in-scope top BM25 score 6.5 se 23.7, median 12.3; out-of-scope 0 se 8.4, median 6.2; threshold 10 par 17/20 in-scope bache aur 0/10 out-of-scope galat jawab; threshold 5 par 6/10 out-of-scope jawab); follow-up sawal ("aur uska fayda kya hai?") akela vs pichhle sawal ke saath; citation checker mere 3 nakli jawabon par; prompt ka token estimate (195, chars/4); reportlab se banaye 2-page PDF ko pdftotext aur pypdf se padhna; chhota HTML loader; re-ingest (purane chunks hatao) vs naive append (4 stale chunks, "5 din" ab bhi milta hai); per-user ACL (bina filter bob ko top5 me 3 alice ke docs). Mere bug/mixed: koi asli LLM nahi chala, isliye "answer" sirf nikale hue titles aur links hain (extractive) ya mere likhe nakli jawab; mere 20 sawal syllabus ke shabdon ko dekh kar likhe the, isliye bahut aasaan, recall ceiling par (19/20, 20/20) aur hybrid ya multi-query se koi faayda nahi dikha; syllabus ke topic titles chhote hain, asli lambe documents nahi; in-scope aur out-of-scope sawal sirf 20 aur 10 hain aur 10 wala threshold mere in sawalon par chuna gaya (overfit); mere ek scratch line ne pehle script crash kiya (bekaar line hata di); ACL me alice/bob maine zaboorat se baante (even/odd), asli auth nahi; frameworks (LangChain, LlamaIndex) install nahi the, nahi chalaye; 108 lines ka script experiments ke saath hai, asli RAG app nahi. Nahi chalaya: asli LLM ya embedding model, vector database, asli "chat with docs" upload page, asli Ask my Syllabus bot (LLM wala), LangChain/LlamaIndex, Notion ya Google Drive loaders, real judge. Vendor aur framework ke details verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'bulb', title:'Why RAG — fresh private data without retraining',
  hook:`Dhyaan: maine koi asli LLM nahi chalaya. **Maine is tracker ke 1743 syllabus topics par ek chhota search banaya (BM25): 20 sawalon me se 19 par pehla result sahi chapter ka, aur top 3 me 20/20. Ye sawal maine syllabus ke shabd dekh kar likhe, isliye aasaan; ye sirf dikhata hai ki jawab ke liye pehle sahi jaankari dhoondhna kaam karta hai.**`,
  points:[
    `**Problem:** LLM ko tumhari private ya taaza jaankari nahi pata (pichhle chapter ka knowledge cutoff aur hallucination).`,
    `**RAG (retrieval-augmented generation):** pehle apne documents me se kaam ka hissa dhoondho, phir wahi hissa prompt me dekar model se jawab likhwao.`,
    `**Analogy:** open-book exam: model ko kitab ke sahi panne pehle dikha do.`,
    `**Retraining se behtar kab:** jaankari roz badalti ho, private ho, aur tumhe source dikhana ho.`,
    `**Mera chhota nateeja (asli):** 1743 topics ka corpus; BM25 recall@1 19/20, @3 20/20 (mere 20 sawal).`,
    `**Mera bug/seema:** sawal syllabus ke shabdon se likhe, isliye ceiling; asli documents lambe aur ganda text hote hain.`,
    `**Faayde:** update aasaan (document badlo, model nahi), source dikha sakte ho, private data model me train nahi hota.`,
    `**Kharcha:** har call me retrieved text input me jaata hai (pichhle chapters ka context cost).`,
    `**Seema:** retrieval galat ho to model galat context par jawab dega; model ab bhi galat bol sakta hai (page 4 aur 5).`,
    `**Retrieval kaam ka kaun:** keyword (BM25), vector (embeddings), ya dono (pichhla chapter).`,
    `**RAG nahi chahiye:** jab jaankari chhoti ho aur seedhe prompt me aa jaye.`,
    `**Judge:** mere Python runs; koi LLM nahi.`
  ],
  code:{demo:false,src:`# RAG ka dhancha (model wala hissa maine nahi chalaya)
hits = retrieve(question, k=3)                       # apne docs se
prompt = build_prompt(question, hits)                # context + sawal
answer = await llm(prompt)                           # model ka kaam`,note:NOTE},
  mistakes:[`Maan lena ki RAG ke baad model galat nahi bolega.`,`Chhoti jaankari ke liye bhi poora pipeline banana.`],
  quiz:[{q:'RAG ka ek line me matlab?',a:'Pehle apne docs se sahi hissa dhoondho, phir model se jawab likhwao.'},{q:'Mere BM25 ka recall@3?',a:'20/20 (aasaan sawal).'}],
  recap:`RAG: model ko jawab se pehle sahi jaankari dikhao; update aasaan, source dikhta.`,
  can:[`RAG ka karan bata sakta/sakti hoon.`,`Uski seema bata sakta/sakti hoon.`] },
{ i:1, icon:'branch', title:'RAG pipeline — ingest, chunk, embed, store, retrieve, prompt, answer',
  hook:`Dhyaan: poora pipeline LLM ke saath maine nahi chalaya. **Chalaye hue tukde: documents padhna, chunking, retrieval (BM25, TF-IDF), prompt banana (5 results ka prompt 780 chars, estimate 195 tokens), aur citation jaanch. Embed aur answer ka hissa (asli model) nahi chala.**`,
  points:[
    `**Do hisse:** ingest (ek baar ya jab doc badle) aur query (har sawal par).`,
    `**Ingest:** load, chunk, embed, store (pichhle chapter ke chunking aur embeddings pages).`,
    `**Query:** sawal, retrieve k chunks, prompt banao, model se jawab, source dikhao.`,
    `**Mera retrieval (asli):** 1743 syllabus topics par BM25 aur TF-IDF; pehle ki tarah recall@1 19/20.`,
    `**Prompt (asli):** nirdesh + (1) se (5) numbered context + sawal; 780 chars, andaza 195 tokens.`,
    `**Seekha:** k badhane se prompt bada, kharcha badhta; k chhota rakho aur naapo.`,
    `**Citation:** har chunk ko number do taaki jawab me (1) jaise cite ho (page 4).`,
    `**Ingest ko alag chalao:** background job, taaki sawal ke waqt dheema na ho.`,
    `**Metadata save karo:** doc ka naam, page, URL, version (page 8).`,
    `**Har charan test:** retrieval ka recall alag, model ka jawab alag; galat jawab kahan se (page 16).`,
    `**Maine nahi kiya:** embed ya model wale charan.`,
    `**Judge:** mere tukde; poora pipeline nahi.`
  ],
  code:{demo:false,src:`async function answer(q) {
  const hits = await retrieve(q, 5);                                  // chunks + metadata
  const ctx = hits.map((h, i) => '[' + (i + 1) + '] ' + h.text).join('\\n');
  const prompt = 'Sirf context se jawab do aur [n] se cite karo.\\n' + ctx + '\\nSawal: ' + q;
  return { text: await llm(prompt), sources: hits.map(h => h.meta) };
}`,note:NOTE},
  mistakes:[`Ingest aur query ko ek hi step me jodna.`,`Metadata (source) store na karna.`],
  quiz:[{q:'RAG ke do hisse?',a:'Ingest (ek baar) aur query (har sawal par).'},{q:'Mere 5-result prompt ka estimate?',a:'Lagbhag 195 tokens.'}],
  recap:`Pipeline: ingest (load, chunk, embed, store) aur query (retrieve, prompt, answer, source).`,
  can:[`Pipeline ke charan bata sakta/sakti hoon.`,`Har charan alag test karna jaanta/jaanti hoon.`] },
{ i:2, icon:'scroll', title:'Document loaders — PDF, HTML, Markdown, Notion, Google Drive',
  hook:`Dhyaan: Notion aur Google Drive loaders maine nahi chalaye. **Maine reportlab se 2-page PDF banaya: pdftotext ne 2 pages, 107 chars; pypdf ne 2 pages, 106 chars; dono me "Refund 7 din" mila. Ek chhote HTML loader ne nav aur script hata kar "Refund 7 din me paisa wapas." nikala. Ye saaf, chhoti test files hain; asli PDF (scan, tables) mushkil hote hain.**`,
  points:[
    `**Loader:** alag-alag source se saaf text (aur metadata) nikalne wala code.`,
    `**PDF (asli):** pdftotext aur pypdf dono se text mila; 2 pages, 107 aur 106 chars. Mera PDF saaf, bina scan ke.`,
    `**Scanned PDF (theory, verify karo):** text nahi hota, OCR chahiye; maine nahi chalaya.`,
    `**Tables aur columns (theory):** text ka kram bigad sakta hai; apne PDF par dekho.`,
    `**HTML (asli):** nav aur script hatana zaroori; mere chhote parser se sirf body ka text mila.`,
    `**Markdown:** headings se chunk karne me aasaan (pichhle chapter ka heading chunking page).`,
    `**Notion aur Google Drive (theory, verify karo):** API se, auth ke saath; apne naam aur limits docs se. Maine nahi chalaye.`,
    `**Metadata:** source, page number, title, URL; baad me citation ke liye.`,
    `**Saaf karo:** header-footer, page numbers, baar-baar aane wala text hatao.`,
    `**Encoding:** Hindi text me UTF-8 ka dhyaan.`,
    `**Check:** nikale hue text ko khud padho; ganda text to jawab ganda.`,
    `**Judge:** mere chhote test; asli messy documents nahi.`
  ],
  code:{demo:false,src:`import subprocess
text = subprocess.run(['pdftotext', '-layout', 'f.pdf', '-'], capture_output=True, text=True).stdout
pages = text.split('\\f')            # har page ka text alag, citation ke liye`,note:NOTE},
  mistakes:[`PDF se nikala text bina padhe maan lena.`,`HTML ka nav aur footer bhi index kar dena.`],
  quiz:[{q:'Mere PDF test me dono tools ne kya paaya?',a:'2 pages aur "Refund 7 din" wala text.'},{q:'Scanned PDF ke liye?',a:'OCR chahiye.'}],
  recap:`Loader saaf text aur metadata nikalta hai; PDF, HTML saaf karo, aur khud jaanch lo.`,
  can:[`PDF aur HTML se text nikal sakta/sakti hoon.`,`Loader ki seema bata sakta/sakti hoon.`] },
{ i:3, icon:'quote', title:'Prompting with retrieved context and forcing citations',
  hook:`Dhyaan: model ne koi jawab nahi diya; ye mere likhe 3 NAKLI jawab hain jinpar maine ek citation checker chalaya. **"Docker ek container hai [1][2]." pass (3 chunks me 1, 2 hain); "Ye sach hai [7]." fail (7 retrieved me nahi); "Bina citation ka jawab." fail. Checker sirf yeh dekhta hai ki cite kiya hua number maujood hai; ye nahi ki jawab sach hai.**`,
  points:[
    `**Prompt ka dhancha:** nirdesh (sirf context se), numbered context, sawal. Pichhle chapter ka prompt anatomy yahan.`,
    `**Nirdesh:** "sirf neeche ke context se jawab do; na mile to pata nahi likho; har baat ke baad (n) se cite karo".`,
    `**Numbering:** har chunk (1), (2)... taaki model number se cite kare.`,
    `**Checker (asli, nakli jawabon par):** cite kiye numbers retrieved me hon aur kam se kam ek cite ho.`,
    `**Nateeja (asli):** 3 me se 1 pass; (7) aur bina cite wale fail.`,
    `**Seema:** cite sahi dikhna matlab sach nahi; model (1) likh kar bhi galat baat bol sakta hai. Source se milana alag kaam (theory; maine nahi naapa).`,
    `**User ko source dikhao:** (1) ko link ya doc naam se jodo.`,
    `**Context ke andar nirdesh:** retrieved text me chhupa nirdesh (injection, pichhle chapter ka page).`,
    `**Context kitna:** k badhane par prompt bada; mera 5-result prompt andaza 195 tokens.`,
    `**Order:** sabse relevant chunk pehle (ya aakhir me), beech me chhoot sakta hai (theory, verify karo).`,
    `**Format:** jawab aur sources alag fields me (JSON), taaki UI saaf dikhaye.`,
    `**Judge:** mera regex checker, nakli jawab; asli model nahi.`
  ],
  code:{demo:false,src:`const cites = a => new Set([...a.matchAll(/\\[(\\d+)\\]/g)].map(m => +m[1]));
function validCites(answer, nHits) {
  const c = cites(answer);
  return c.size > 0 && [...c].every(n => n >= 1 && n <= nHits);
}`,note:NOTE},
  mistakes:[`Cite ke number sahi dikhne ko sach ka sabut maan lena.`,`Retrieved text ko bharosemand maan lena.`],
  quiz:[{q:'Mere checker ne "[7]" wala jawab kyun rejected?',a:'7 retrieved chunks me nahi tha.'},{q:'Checker kya nahi jaanch pata?',a:'Ki jawab sach hai ya nahi.'}],
  recap:`Numbered context aur cite karne ka nirdesh; checker sirf maujoodgi jaanchta, sach nahi.`,
  can:[`RAG prompt likh sakta/sakti hoon.`,`Citation checker ki seema bata sakta/sakti hoon.`] },
{ i:4, icon:'ban', title:'Handling no-answer cases',
  hook:`Dhyaan: mere 20 in-scope aur 10 out-of-scope sawal sirf; threshold unhi par chuna (overfit). **BM25 ka sabse oonchha score: in-scope min 6.5, median 12.3, max 23.7; out-of-scope 0 se 8.4, median 6.2. Threshold 5: 20/20 bache par 6/10 out-of-scope par bhi jawab; threshold 10: 17/20 bache aur 0/10 galat; threshold 15: sirf 5/20 bache.**`,
  points:[
    `**No-answer case:** sawal aisa jiska jawab tumhare docs me hai hi nahi. Bot ko "pata nahi" kehna chahiye, andaza nahi.`,
    `**Retrieval score:** sabse achhe chunk ka score; kam ho to shaayad jawab nahi.`,
    `**Mera data (asli):** in-scope top score 6.5 se 23.7 (median 12.3); out-of-scope 0 se 8.4 (median 6.2).`,
    `**Threshold ka trade-off (asli):** 5: 20/20 sahi par 6/10 galat jawab; 10: 17/20 aur 0/10 galat; 15: 5/20 aur 0/10; 20: 2/20.`,
    `**Seekha:** koi threshold dono galtiyan nahi rokta; ek rokne par doosri badhti hai.`,
    `**Mera bug:** 10 maine apne 30 sawalon ko dekh kar chuna; naye sawalon par alag hoga. Aur BM25 ka score scale doosre tareeke (cosine) se alag.`,
    `**Prompt me bhi:** "context me na mile to 'pata nahi' likho"; model phir bhi andaza laga sakta hai.`,
    `**Dono jaanch:** retrieval threshold aur jawab me citation (page 4).`,
    `**User ko kya dikhao:** "mere docs me ye nahi mila" aur sujhao ki kya puchhein.`,
    `**Log karo:** no-answer ke sawal ikatthe karo; naye docs ki zaroorat dikhegi.`,
    `**Galat reject:** achha sawal "pata nahi" na ho; dono dar naapo.`,
    `**Judge:** mere 30 sawal, ek run.`
  ],
  code:{demo:false,src:`const top = hits[0];
if (!top || top.score < THRESHOLD) {
  return { text: 'Mere documents me iska jawab nahi mila.', sources: [] };
}`,note:NOTE},
  mistakes:[`Threshold ko ek baar me tay karke chhod dena.`,`Sirf prompt par bharosa ki model "pata nahi" bolega.`],
  quiz:[{q:'Mere threshold 10 par in-scope kitne bache?',a:'17/20 (out-of-scope 0/10 galat).'},{q:'Threshold ka trade-off?',a:'Galat jawab kam to sahi sawal bhi reject.'}],
  recap:`No-answer ke liye retrieval score threshold aur "pata nahi"; dono galtiyan naapo.`,
  can:[`Threshold ka trade-off bata sakta/sakti hoon.`,`No-answer UX soch sakta/sakti hoon.`] },
{ i:5, icon:'trend', title:'Improving retrieval — hybrid search, query rewriting, multi-query, re-rank',
  hook:`Dhyaan: mere sawal aasaan the, isliye koi sudhaar dikha hi nahi. **BM25 aur TF-IDF recall@1 19/20, @3 20/20; hybrid (reciprocal rank fusion) 19/20/20; ek multi-query demo me single aur multi dono recall@5 True. Ye sudhaar ka saboot nahi; ceiling effect. Asli sudhaar ke liye mushkil sawal chahiye.**`,
  points:[
    `**Hybrid:** keyword aur vector search dono chalao aur kram milao (reciprocal rank fusion: har list ke rank se 1/(60+rank) jodna).`,
    `**Mera run (asli, BM25 + TF-IDF):** hybrid recall@1/3/5 19, 20, 20; BM25 akela same. Koi faayda nahi dikha.`,
    `**Query rewriting:** sawal ko saaf likhna (model ya niyam se), jaise follow-up ko poora sawal banana (page 7).`,
    `**Multi-query:** ek sawal ke kai roop banakar sab ke results milana. Mera demo (mere haath ke rewrites, koi model nahi): single aur multi dono recall@5 True.`,
    `**Re-rank:** top candidates ko dheeme behtar tareeke se dobara kram (pichhle chapter ka page).`,
    `**Seekha:** pehle naapo ki kahan fail ho raha hai; phir upay chuno (page 16).`,
    `**Mera bug/seema:** sawal syllabus ke shabdon se likhe, isliye sab ek jaise; asli sudhaar nahi dikha sakta.`,
    `**Kab hybrid:** exact shabd aur matlab dono chahiye.`,
    `**Kab rewriting:** chhote, adhoore ya follow-up sawal.`,
    `**Kharcha:** multi-query aur re-rank me zyada calls aur delay.`,
    `**Metadata filter:** sahi category tak seemit karo (pichhle chapter ka filter).`,
    `**Judge:** mera chhota run; asli mushkil sawal nahi.`
  ],
  code:{demo:false,src:`def rrf(lists, k=60):
    sc = {}
    for l in lists:
        for r, i in enumerate(l): sc[i] = sc.get(i, 0) + 1 / (k + r + 1)
    return [i for i, _ in sorted(sc.items(), key=lambda x: -x[1])]`,note:NOTE},
  mistakes:[`Bina naape koi bhi sudhaar jod dena.`,`Aasaan sawalon par sudhaar ka daawa karna.`],
  quiz:[{q:'Mere hybrid ne BM25 se behtar diya?',a:'Nahi, same (sawal aasaan the).'},{q:'Multi-query kya?',a:'Ek sawal ke kai roop banakar sab ke results milana.'}],
  recap:`Hybrid, rewriting, multi-query, re-rank: pehle naapo ki kahan fail hota hai.`,
  can:[`RRF likh sakta/sakti hoon.`,`Sudhaar ka daawa naap kar karna jaanta/jaanti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
