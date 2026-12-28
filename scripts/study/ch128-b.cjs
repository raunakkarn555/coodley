// Stage 9.2 · Chapter c9-2-2 Embeddings & Vector Databases · topics 5-8
const NOTE = 'Asli maine (Python 3.13, numpy 2.5.3, scikit-learn 1.9.1, ek VM par, ek run): similarity ka chhota hisaab (cosine, dot, euclid), mere banaye 100 FAQ entries (khud likhe templates se, 7 near-duplicate roop har entry ke) par apna BM25, TF-IDF cosine aur LSA (TruncatedSVD, sirf 100 docs par seekha; ye neural embedding model NAHI hai), 12 sawalon par recall; numpy me flat (brute-force) search ka waqt (10k x 384, 100k x 384, 1M x 64); apna IVF (KMeans se 100 lists) mere banaye clustered nakli vectors par recall aur scan; metadata filter ka post vs pre; README (30654 chars) par chunking ke 5 tareeke; ek nakli fact ka chunk beech me kat jaana; token estimate aur batch ginti. Mere bug/mixed: koi asli embedding model nahi chala (na API na sentence-transformers), isliye "semantic" ka asli faayda (alag shabd, wahi matlab) yahan dikha hi nahi: mere 12 sawalon me se 0 me keyword overlap shunya tha, aur LSA sirf 100 docs ke apne shabdon se seekhta hai; recall BM25 9/12, TF-IDF 10/12, LSA(20) 10/12 me farq 12 sawalon par shor jaisa hai; FAQ corpus template se bana hai (near-duplicate) isliye aasaan; IVF ka 99 se 100 pratishat recall mere clustered nakli data ka hai, asli embeddings par kam hoga; flat search ke timing ek run ke hain; HNSW maine banaya hi nahi (sirf theory); re-ranking ka demo kuch nahi dikha paya (first stage aur BM25 dono ne same top5 diye), isliye koi asar ka daawa nahi; pgvector, Chroma, Pinecone, Qdrant, Weaviate koi bhi nahi chalaya (psql hai par pgvector extension nahi); embedding ki kimat placeholder. Nahi chalaya: asli embedding API ya model, vector database, HNSW, cross-encoder re-ranker, asli notes par search page, real judge. Vendor ke naam, dimensions, pricing aur indexes ke parameters verify karo.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'layers', title:'Indexing — flat, HNSW, IVF and approximate nearest neighbour',
  hook:`Dhyaan: HNSW maine banaya hi nahi (sirf theory); IVF mera apna, mere banaye clustered nakli vectors par. **100k x 64 vectors par flat search 3.3 ms/query. Mere IVF (100 lists) me nprobe 1 par recall@10 99.0% aur sirf 1233 vectors scan (0.2 ms); nprobe 5 par 100%, 4364 scan, 0.7 ms. Ye mera clustered nakli data hai, asli embeddings par recall kam hoga.**`,
  points:[
    `**Flat (brute force):** har vector se tulna; hamesha sahi, par data badhne par dheema.`,
    `**ANN (approximate nearest neighbour):** thoda sahi-pan chhod kar bahut tez; "lagbhag sabse paas wale" milte hain.`,
    `**IVF:** vectors ko kuch samooh (lists) me baanto; sawal ke sabse paas ke kuch samooh hi dekho. Jaise shehar ke sirf paas ke mohalle dekhna.`,
    `**Mera IVF (asli):** KMeans se 100 lists; nprobe = kitne samooh dekhe.`,
    `**Nateeje (asli, mera nakli data):** nprobe 1: recall 99.0%, 1233 scan, 0.2 ms; 2: 99.0%, 1863; 5: 100%, 4364, 0.7 ms; 10: 100%, 8855, 1.4 ms; 30: 100%, 29220, 4.8 ms. Flat: 3.3 ms.`,
    `**Seekha:** nprobe badhao to recall aur waqt dono badhte hain; yahi trade-off.`,
    `**Mera bug/seema:** data maine 200 saaf clusters se banaya, isliye recall oonchi; asli embeddings par kam hogi. Aur 100k par flat bhi tez hai.`,
    `**HNSW (theory, verify karo):** vectors ka layered graph; upar se neeche chalte hue paas wale tak. Aksar tez aur sahi, par memory zyada. Maine banaya nahi.`,
    `**Parameters (theory):** HNSW me jaise M aur ef; IVF me lists aur nprobe. Naam aur matlab apne DB ke docs se.`,
    `**Recall naapo:** flat ko "sach" maan kar ANN ka recall@k; apne data par.`,
    `**Build ka kharcha:** index banane me waqt aur memory.`,
    `**Judge:** mera numpy aur sklearn ka IVF; HNSW nahi.`
  ],
  code:{demo:false,src:`km = KMeans(100, n_init=1).fit(V_sample)
lists = [np.where(km.predict(V) == c)[0] for c in range(100)]
def search(q, nprobe=5, k=10):
    cs = np.argsort(-(km.cluster_centers_ @ q))[:nprobe]      # sabse paas ke samooh
    cand = np.concatenate([lists[c] for c in cs])
    return cand[np.argsort(-(V[cand] @ q))[:k]]`,note:NOTE},
  mistakes:[`ANN ko hamesha sahi maan lena.`,`Recall naape bina index chun lena.`],
  quiz:[{q:'Mere IVF me nprobe 1 par recall@10?',a:'99.0% (mera clustered nakli data).'},{q:'nprobe badhane par?',a:'Recall aur waqt dono badhte hain.'}],
  recap:`Flat sahi par dheema; IVF aur HNSW tez par approximate: recall aur waqt ka trade-off.`,
  can:[`IVF ka idea samjha sakta/sakti hoon.`,`Recall naapna jaanta/jaanti hoon.`] },
{ i:6, icon:'filter', title:'Metadata filtering and namespaces',
  hook:`**100k vectors, 50 tenants (har ek ~2% rows). Tenant 7 ka filter: pehle top10 nikal kar baad me filter (post-filter) se 0 results mile; filter pehle (pre-filter) se 10; post-filter ko top1000 over-fetch karke 10 mile. Mera nakli data, ek query, numpy run.**`,
  points:[
    `**Metadata:** vector ke saath jude fields: tenant, bhasha, tarikh, category.`,
    `**Filter kyun:** user sirf apna data dekhe (security), ya sirf 2024 ke docs.`,
    `**Post-filter:** pehle paas ke top k, phir filter. Mere run me 0 results kyunki top10 me tenant 7 koi nahi tha.`,
    `**Pre-filter (asli):** pehle filter, phir bachi rows me search; 10 results mile.`,
    `**Over-fetch (asli):** post-filter ke liye top1000 liya to 10 mile; par kitna over-fetch karein, anischit.`,
    `**Seekha:** jab filter bahut chhota hissa chhode, post-filter khali ya kam results de sakta hai.`,
    `**Namespace (theory, verify karo):** ek alag dabba ek tenant ya category ke liye; filter ki jagah saaf ilaka. Naam vendor par.`,
    `**Security:** tenant ka filter server par lagao, client ke bheje par nahi; maine sirf search dikhayi, auth nahi.`,
    `**Index ke saath:** filter ke saath ANN index ka kaam alag-alag DB me alag hota hai (theory, verify karo).`,
    `**Metadata index:** jin fields par filter, un par index.`,
    `**Mera test:** ek tenant, ek query; sab kuch nakli.`,
    `**Judge:** mere numpy; koi vector DB nahi.`
  ],
  code:{demo:false,src:`s = Vn @ q
post = [i for i in np.argsort(-s)[:10] if meta[i] == 7]          # 0 results mile
idx = np.where(meta == 7)[0]
pre = idx[np.argsort(-s[idx])[:10]]                              # 10 results`,note:NOTE},
  mistakes:[`Tenant ka filter client par chhod dena.`,`Post-filter se poore k results ki ummeed.`],
  quiz:[{q:'Mere run me post-filter ne kitne results diye?',a:'0 (pre-filter ne 10).'},{q:'Namespace ka kaam?',a:'Alag tenant ya category ka alag ilaka.'}],
  recap:`Pre-filter poore results deta hai; post-filter khali ho sakta hai; tenant filter server par.`,
  can:[`Pre aur post filter ka farq bata sakta/sakti hoon.`,`Tenant security ka tareeka bata sakta/sakti hoon.`] },
{ i:7, icon:'scroll', title:'Chunking strategies — fixed size, overlap, by heading, by sentence',
  hook:`**Is repo ka README (30654 chars): fixed 200 par 154 chunks; 200 + overlap 40 par 192 (1.25x chars); 500 par 62; 500 + overlap 100 par 77; 1000 + 200 par 39. Heading se 28 chunks (min 40, median 641, max 6143 chars). Sentence se 153, median 139, max 4675. Ek nakli fact "Refund 7 din me aata hai" 100-char chunks par overlap 0 me beech se kat gaya; overlap 30 par poora mila.**`,
  points:[
    `**Chunking kyun:** lambe doc ko chhote tukdon me baantna, taaki search aur model ke context me wahi hissa aaye jo kaam ka hai.`,
    `**Fixed size:** har N characters ya tokens ka tukda. Aasaan, par shabd ya vaakya beech me kat sakta hai.`,
    `**Mera run (asli, README 30654 chars):** 200 par 154 chunks; 500 par 62; overlap 0.`,
    `**Overlap:** agle chunk me pichhle ka kuch hissa. 200 + 40: 192 chunks aur 1.25x chars (store aur embed ka kharcha badha).`,
    `**Kata fact (asli, nakli):** 100-char chunks, fact beech me: overlap 0 par poora kisi chunk me nahi mila; overlap 30 par mila.`,
    `**Heading se:** doc ki sarchna ke hisaab se. Mere README par 28 chunks, par sizes bahut alag: 40 se 6143 chars (median 641).`,
    `**Sentence se:** 153 vaakya, median 139; par ek lamba hissa 4675 chars (shayad code ya table, andaza).`,
    `**Seekha:** koi ek tareeka sabke liye nahi; heading + size ki upari seema milakar bhi sochte hain (theory).`,
    `**Metadata:** chunk ke saath doc ka naam, heading, page; jawab me source dikhane ke kaam.`,
    `**Chunk chhota:** saaf par context kam; **bada:** context zyada par dhundhla (page 13).`,
    `**Tokens me naapo:** characters ke bajay tokens me size rakho (page 2 ka sabak, chars/4 andaza).`,
    `**Judge:** mere Python runs; retrieval quality nahi naapi.`
  ],
  code:{demo:false,src:`def fixed(t, size, ov):
    return [t[i:i + size] for i in range(0, len(t), size - ov)]
heads = re.split(r'\\n(?=#{1,3} )', text)             # heading se
sents = re.split(r'(?<=[.!?])\\s+', text)             # vaakya se`,note:NOTE},
  mistakes:[`Overlap ke bina fixed size aur fact beech se kat jaana.`,`Heading chunks ka size dekhna bhool jaana.`],
  quiz:[{q:'Mere README par 500 chars (overlap 0) ke kitne chunks?',a:'62.'},{q:'Overlap ka kharcha?',a:'Zyada chars: 200 par 40 overlap 1.25x.'}],
  recap:`Fixed, heading, sentence: sab ke apne fayde-nuksaan; overlap fact bachata par kharcha badhata.`,
  can:[`Teen tarah se chunk kar sakta/sakti hoon.`,`Overlap ka trade-off bata sakta/sakti hoon.`] },
{ i:8, icon:'trend', title:'Re-ranking retrieved results',
  hook:`Dhyaan: maine koi asli re-ranker (cross-encoder) nahi chalaya. **Mera toy demo kuch nahi dikha paya: "order radd karna hai" par first stage aur BM25 dono ne same top5 diye (sab refund/cancel). Is wajah se maine re-ranking ke asar ka koi daawa nahi kiya.**`,
  points:[
    `**Do charan:** pehle tez vector search se 50 jaise candidates, phir ek dheemi par behtar jaanch se unka kram badlo.`,
    `**Kyun:** vector search tez par motaa; kai baar top me galat aa jaate hain.`,
    `**Re-ranker (theory, verify karo):** ek model jo sawal aur ek ek candidate ko saath padh kar score deta hai (cross-encoder). Dheema isliye sirf thode candidates par.`,
    `**Mera demo (asli):** first stage top5 aur BM25 se re-rank dono ('refund/cancel' x5); koi farq nahi.`,
    `**Seekha:** mera corpus aur sawal aise the ki dono ek jaise nikle; demo bekaar nikla.`,
    `**Kharcha:** har candidate par ek model call (ya local model); candidates kam rakho.`,
    `**Delay:** re-rank se request lambi; user ke saamne jaldi chahiye to naapo.`,
    `**Doosre tareeke (theory):** hybrid score, metadata se boost, "freshness".`,
    `**Naap:** re-rank se pehle aur baad ka recall ya MRR apne sawal-set par (page 4 ki tarah).`,
    `**Kab chhodo:** agar baseline pehle hi sahi hai to re-rank mat jodo.`,
    `**Maine nahi kiya:** koi asli re-ranker ya naap.`,
    `**Judge:** mera toy; koi re-ranker nahi.`
  ],
  code:{demo:false,src:`const cands = await vectorSearch(query, 50);          // tez, motaa
const scored = await Promise.all(cands.map(async c => ({ c, s: await rerank(query, c.text) })));
const top = scored.sort((a, b) => b.s - a.s).slice(0, 5);   // dheema, behtar`,note:NOTE},
  mistakes:[`Bina naape re-rank jod dena.`,`Sau candidates par dheema re-ranker chalana.`],
  quiz:[{q:'Mere toy re-rank demo ka nateeja?',a:'Koi farq nahi; kuch nahi dikha.'},{q:'Re-ranker sirf thode candidates par kyun?',a:'Wo dheema aur mehnga hota hai.'}],
  recap:`Re-rank tez search ke candidates ko dheeme par behtar tareeke se dobara kramabaddh karta hai; naapo.`,
  can:[`Do-charan search samjha sakta/sakti hoon.`,`Re-rank kab nahi, bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
