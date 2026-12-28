// Stage 9.2 · Chapter c9-2-2 Embeddings & Vector Databases · topics 0-4
const NOTE = 'Asli maine (Python 3.13, numpy 2.5.3, scikit-learn 1.9.1, ek VM par, ek run): similarity ka chhota hisaab (cosine, dot, euclid), mere banaye 100 FAQ entries (khud likhe templates se, 7 near-duplicate roop har entry ke) par apna BM25, TF-IDF cosine aur LSA (TruncatedSVD, sirf 100 docs par seekha; ye neural embedding model NAHI hai), 12 sawalon par recall; numpy me flat (brute-force) search ka waqt (10k x 384, 100k x 384, 1M x 64); apna IVF (KMeans se 100 lists) mere banaye clustered nakli vectors par recall aur scan; metadata filter ka post vs pre; README (30654 chars) par chunking ke 5 tareeke; ek nakli fact ka chunk beech me kat jaana; token estimate aur batch ginti. Mere bug/mixed: koi asli embedding model nahi chala (na API na sentence-transformers), isliye "semantic" ka asli faayda (alag shabd, wahi matlab) yahan dikha hi nahi: mere 12 sawalon me se 0 me keyword overlap shunya tha, aur LSA sirf 100 docs ke apne shabdon se seekhta hai; recall BM25 9/12, TF-IDF 10/12, LSA(20) 10/12 me farq 12 sawalon par shor jaisa hai; FAQ corpus template se bana hai (near-duplicate) isliye aasaan; IVF ka 99 se 100 pratishat recall mere clustered nakli data ka hai, asli embeddings par kam hoga; flat search ke timing ek run ke hain; HNSW maine banaya hi nahi (sirf theory); re-ranking ka demo kuch nahi dikha paya (first stage aur BM25 dono ne same top5 diye), isliye koi asar ka daawa nahi; pgvector, Chroma, Pinecone, Qdrant, Weaviate koi bhi nahi chalaya (psql hai par pgvector extension nahi); embedding ki kimat placeholder. Nahi chalaya: asli embedding API ya model, vector database, HNSW, cross-encoder re-ranker, asli notes par search page, real judge. Vendor ke naam, dimensions, pricing aur indexes ke parameters verify karo.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'compass', title:'What embeddings are — text as vectors capturing meaning',
  hook:`Dhyaan: maine koi asli embedding model nahi chalaya. **Mere paas sirf LSA (ek purana, simple tareeka, 100 docs par seekha) hai, jo neural embedding nahi hai. Usne 12 sawalon par dim 5 par 6/12, dim 10 par 9/12, dim 20 par 10/12 sahi pehla result diya. Asli embedding models ka behaviour aur dimensions verify karo.**`,
  points:[
    `**Embedding kya hai:** text ko numbers ki list (vector) me badalna, jahan milte-julte matlab wale text paas-paas aate hain. Jaise map par shehar: paas wale paas.`,
    `**Dimension:** list ki lambai (kuch sau se kuch hazaar, model par nirbhar; verify karo).`,
    `**Kyun kaam ka:** "paisa wapas" aur "refund" alag shabd par milta matlab; keyword search ise chook sakta hai (page 4).`,
    `**Kaun banata hai:** ek embedding model; use text do, vector milta hai. Mera LSA bhi vector banata hai par bahut kamzor.`,
    `**Mera LSA (asli):** TF-IDF par TruncatedSVD, 100 FAQ docs par. dim 5: recall@1 6/12; dim 10: 9/12; dim 20: 10/12.`,
    `**Seekha:** dimension bahut kam to matlab ka bhed nahi rakh paata; badhane se sudhar, par ek had tak (mera data chhota).`,
    `**Mera bug/seema:** mere sawalon me keyword overlap hamesha tha (zero overlap wale 0), isliye LSA ka asli faayda dikha hi nahi.`,
    `**Ek hi model:** doc aur sawal dono ek hi model se embed karo, warna vectors ka matlab mel nahi khayega.`,
    `**Vector se text nahi:** vector se mool text wapas nahi aata; text alag store karo.`,
    `**Model badla to sab dobara:** naya embedding model aaye to purane sab vectors dobara banane padte hain (theory).`,
    `**Sirf text nahi:** images aur audio ke bhi embeddings (theory, verify karo).`,
    `**Judge:** mere sklearn aur numpy ke runs; asli embedding nahi.`
  ],
  code:{demo:false,src:`# mera LSA (neural embedding nahi)
tf = TfidfVectorizer().fit(docs)
svd = TruncatedSVD(20).fit(tf.transform(docs))
E = svd.transform(tf.transform(docs))          # har doc ka vector
E /= np.linalg.norm(E, axis=1, keepdims=True)  # lambai 1
qv = svd.transform(tf.transform([query])); qv /= np.linalg.norm(qv)
best = np.argsort(-(E @ qv.T).ravel())[:3]`,note:NOTE},
  mistakes:[`Alag embedding models ke vectors ko ek saath milana.`,`Sirf vector rakhna aur mool text store na karna.`],
  quiz:[{q:'Mere LSA ne dim 20 par recall@1?',a:'10/12.'},{q:'Embedding ka idea ek line me?',a:'Matlab ke hisaab se paas-paas aane wale numbers ki list.'}],
  recap:`Embedding text ko vector banata hai; milta matlab paas; ek hi model, text alag.`,
  can:[`Embedding samjha sakta/sakti hoon.`,`LSA aur asli embedding ka farq bata sakta/sakti hoon.`] },
{ i:1, icon:'ruler', title:'Similarity metrics — cosine similarity, dot product, Euclidean',
  hook:`**Vectors a=(3,4), b=(6,8) (same disha, b do guna lamba): cosine 1.0, dot 50, euclid 5.0; a aur c=(4,3): cosine 0.96, dot 24, euclid 1.414. 1000 random vectors (alag lambai) par cosine vs dot ke top10 me sirf 2 mile, cosine vs euclid me 1. Lambai 1 karne (normalise) ke baad teeno ka top10 same. Mera numpy run.**`,
  points:[
    `**Cosine similarity:** do vectors ke beech ke kon ka cos; disha ki tulna, lambai nahi. 1 = ek disha.`,
    `**Dot product:** guna karke jodna; disha aur lambai dono ka asar.`,
    `**Euclidean:** seedhi doori; chhoti = paas.`,
    `**Mera udaharan (asli):** a, b: cosine 1.0 par dot 50 aur euclid 5.0; a, c: cosine 0.96, dot 24, euclid 1.414. Yaani cosine kehta hai a-b sabse milte; euclid kehta hai a-c paas.`,
    `**Lambai ka asar (asli):** alag lambai ke 1000 vectors par cosine aur dot ke top10 me 2 common; cosine aur euclid me 1.`,
    `**Normalise ke baad (asli):** teeno ka top10 bilkul same: aur normalised vectors par dot = cosine, aur euclid ka kram wahi.`,
    `**Isliye aam rasta:** vectors ko lambai 1 karke store karo aur dot se dhoondho (tez), par model ke docs dekho (verify karo).`,
    `**Konsa chuno:** wahi jo embedding model ke saath prashikshit ya sujhaya gaya ho (docs, verify karo).`,
    `**Seema:** cosine 0.96 ka matlab "96% sahi" nahi; sirf ek kram aur doori ka naap.`,
    `**Threshold:** "kitna mila to relevant" model aur data par nirbhar; apne data se tay karo.`,
    `**Zero vector:** lambai 0 hone par cosine par divide by zero; dhyaan.`,
    `**Judge:** mere numpy runs.`
  ],
  code:{demo:false,src:`def cos(a, b): return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
a, b, c = np.array([3., 4.]), np.array([6., 8.]), np.array([4., 3.])
cos(a, b), a @ b, np.linalg.norm(a - b)     # 1.0, 50.0, 5.0
cos(a, c), a @ c, np.linalg.norm(a - c)     # 0.96, 24.0, 1.414`,note:NOTE},
  mistakes:[`Alag lambai ke vectors par dot ko cosine samajhna.`,`Cosine score ko pratishat sahi maan lena.`],
  quiz:[{q:'Normalise ke baad teeno metric ke top10?',a:'Same (mere run me).'},{q:'a aur b me cosine?',a:'1.0 (same disha).'}],
  recap:`Cosine disha, dot disha aur lambai, euclid doori; normalise karo to ranking same.`,
  can:[`Teeno metric nikal sakta/sakti hoon.`,`Normalise ka faayda bata sakta/sakti hoon.`] },
{ i:2, icon:'package', title:'Generating embeddings via API, batching and cost',
  hook:`Dhyaan: maine koi embedding API nahi chalayi; keemat aur limits vendor ke docs se dekho (verify karo). **Mere 100 FAQ entries ka token estimate 1888 (chars/4). Ek-ek call par 100 calls, 32 ke batch me 4 calls. Placeholder 0.02 units per 1M par kul 0.0000378 units; ye sirf arithmetic hai.**`,
  points:[
    `**API ka dhancha (theory, verify karo):** POST me text ya text ki list, jawab me vectors ki list.`,
    `**Batching:** ek call me kai texts bhejna. 100 entries 32 ke batch me 4 calls (ek-ek me 100).`,
    `**Kyun:** kam network round trips, kam overhead; par batch ki limit hoti hai (tokens ya items; verify karo).`,
    `**Mera token estimate (asli, andaza):** 100 FAQ = 1888 tokens (chars/4).`,
    `**Kharcha (placeholder):** 0.02 units per 1M tokens par 0.0000378 units. Asli keemat vendor ke hisaab se alag (verify karo).`,
    `**Seekha:** embedding aam taur par chat generation se sasta hota hai, par badi sankhya me jodta hai (andaza, verify karo).`,
    `**Ek baar banao:** docs ke embeddings store karo; har sawal par sirf query embed karo.`,
    `**Cache:** wahi text dobara aaye to vector dobara mat banao (text ka hash key).`,
    `**Retry aur rate limit:** pichhle chapter ka backoff yahan bhi.`,
    `**Lambi text:** model ki token seema; chunk karo (page 8).`,
    `**Dimension aur storage:** 384 dim float32 ek vector 1536 bytes; 100k vectors 154 MB (mera numpy run).`,
    `**Judge:** mera arithmetic; asli API nahi chalayi.`
  ],
  code:{demo:false,src:`async function embedAll(texts, size = 32) {
  const out = [];
  for (let i = 0; i < texts.length; i += size) {
    const r = await embedApi(texts.slice(i, i + size));     // ek call me 32
    out.push(...r);
  }
  return out;
}`,note:NOTE},
  mistakes:[`Har baar poore docs dobara embed karna.`,`Batch ki seema na jaanchna.`],
  quiz:[{q:'100 entries 32 ke batch me kitni calls?',a:'4.'},{q:'100k vectors 384 dim float32 ka memory (mera run)?',a:'Lagbhag 154 MB.'}],
  recap:`Embeddings batch me banao, store karo, cache karo; keemat docs se dekho.`,
  can:[`Batching likh sakta/sakti hoon.`,`Storage estimate nikal sakta/sakti hoon.`] },
{ i:3, icon:'search', title:'Semantic search vs keyword search (BM25)',
  hook:`Dhyaan: asli embedding model nahi, isliye semantic ka asli faayda maine nahi dikhaya. **Mere 100 FAQ aur 12 sawalon par recall@1: BM25 9/12, TF-IDF cosine 10/12, LSA(20) 10/12; recall@3: 10, 11, 11. 12 sawalon par ye farq shor jaisa hai. Mere sawalon me keyword overlap hamesha tha (zero wale 0), isliye keyword ko haraana mushkil tha.**`,
  points:[
    `**Keyword search:** wahi shabd dhoondhna jo sawal me hain. Tez, samajhne layak.`,
    `**BM25:** keyword scoring ka mashhoor tareeka: shabd kitna rare (idf), doc me kitni baar, doc kitna lamba. Maine apna likha.`,
    `**Semantic search:** matlab se: sawal ko vector bana kar paas ke docs.`,
    `**Mera run (asli):** recall@1 BM25 9/12, TF-IDF 10/12, LSA(20) 10/12; recall@3 10/11/11.`,
    `**Seekha:** teeno paas-paas; 12 sawal bahut kam. Koi jeet ghoshit nahi.`,
    `**Mera bug/seema:** FAQ corpus template se bana, har entry ke 7 near-duplicate; aur sawalon me overlap hamesha. Isliye aasaan.`,
    `**Keyword kab behtar:** naam, code, ID, exact shabd (jaise "ERR_404").`,
    `**Semantic kab behtar (theory, verify karo):** alag shabd, wahi matlab ("paisa wapas" vs "refund").`,
    `**Hybrid:** dono ko jod do (scores milao). Aam rasta; maine nahi chalaya.`,
    `**Mistake:** semantic par sab chhod dena; kabhi exact shabd chook jaata hai.`,
    `**Naap:** apne sawalon ka set bana kar recall dekho (pichhle chapter ka regression idea).`,
    `**Judge:** mere sklearn aur apna BM25; asli embedding nahi.`
  ],
  code:{demo:false,src:`def bm25(q, k1=1.5, b=0.75):
    s = np.zeros(N)
    for w in tok(q):
        idf = math.log(1 + (N - df[w] + 0.5) / (df[w] + 0.5))
        for j, d in enumerate(D):
            f = d.count(w)
            if f: s[j] += idf * f * (k1 + 1) / (f + k1 * (1 - b + b * len(d) / avg))
    return s`,note:NOTE},
  mistakes:[`12 sawal par jeet-haar ka faisla.`,`Exact ID ke liye sirf semantic search.`],
  quiz:[{q:'Mere run me BM25 recall@1?',a:'9/12.'},{q:'Hybrid search kya?',a:'Keyword aur semantic scores ko jodna.'}],
  recap:`Keyword shabd dhoondhta hai, semantic matlab; dono ko apne data par naapo.`,
  can:[`BM25 samjha sakta/sakti hoon.`,`Hybrid ka karan bata sakta/sakti hoon.`] },
{ i:4, icon:'cube', title:'Vector databases — pgvector, Pinecone, Qdrant, Chroma, Weaviate',
  hook:`Dhyaan: maine in paanchon me se koi bhi nahi chalaya (psql is VM me hai par pgvector extension nahi); naam, features aur keematein verify karo. **Maine numpy me flat (brute-force) search naapa: 10k x 384 par 1.4 ms, 100k x 384 par 13.4 ms (154 MB), 1M x 64 par 27.0 ms (256 MB), ek run. Isse samajh aata hai ki chhote data par database ki zaroorat kam hai.**`,
  points:[
    `**Vector database kya hai:** vectors store karke "sabse paas wale k" jaldi dhoondhne wala system, aksar metadata ke saath.`,
    `**Naam (theory, verify karo):** pgvector (Postgres ka extension), Pinecone (managed service), Qdrant, Weaviate, Chroma (open source options).`,
    `**pgvector ka faayda (theory):** purana Postgres hi; ek hi jagah data aur vectors, transactions. Nuksaan: bahut bade scale par alag tuning.`,
    `**Managed:** server sambhalne ka bojh kam, par vendor, paisa, data kahan jaata hai.`,
    `**Chroma:** chhote projects aur seekhne ke liye aasaan (theory, verify karo).`,
    `**Mera flat run (asli):** 10k x 384: 1.4 ms; 100k x 384: 13.4 ms; 1M x 64: 27.0 ms; memory 15, 154, 256 MB.`,
    `**Seekha:** lakh vectors tak numpy brute force bhi chal jaata hai (meri machine par, ek run); isliye pehle zaroorat dekho.`,
    `**Kab database:** data badhta, kai users, persistent, filter, update ya delete chahiye.`,
    `**Chunav ke sawal:** data ka size, filter ki zaroorat, apna server ya managed, team ko kya aata hai, kharcha.`,
    `**Maine nahi kiya:** koi bhi vector database install ya chalana.`,
    `**Benchmark apna:** apne data aur filter par naapo; vendor ke benchmark par akele bharosa mat karo.`,
    `**Judge:** mere numpy ke timing; koi DB nahi.`
  ],
  code:{demo:false,src:`-- pgvector ka sketch (maine chalaya nahi)
CREATE EXTENSION vector;
CREATE TABLE faq (id serial PRIMARY KEY, body text, embedding vector(384));
SELECT id, body FROM faq ORDER BY embedding <=> '[...]' LIMIT 5;   -- <=> cosine doori`,note:NOTE},
  mistakes:[`Chhote data par bhi bhaari vector database lagana.`,`Vendor ke benchmark ko apna maan lena.`],
  quiz:[{q:'Mere run me 100k x 384 flat search?',a:'Lagbhag 13.4 ms.'},{q:'pgvector kya hai?',a:'Postgres ka vector extension.'}],
  recap:`Vector DB paas ke vectors jaldi dhoondta hai; pehle zaroorat dekho, apna naap lo.`,
  can:[`Vector DB ke chunav ke sawal bata sakta/sakti hoon.`,`Flat search ki seema samajh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
