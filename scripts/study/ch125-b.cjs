// Stage 9.1 · Chapter c9-1-1 How LLMs Work (Developer View) · topics 5-8
const NOTE = 'Asli maine (Ubuntu 24.04 VM, Python 3.13, numpy 2.5.3; SAB KUCH TOY hai, mere khud ke chhote programs): count-based bigram language model (60 sentences, vocab 30) aur numpy me SGD se train hua neural bigram (loss 3.396 se 1.115, 300 epoch), temperature/greedy sampling, "capital of" facts par fluent-par-galat bayan (T=1 par 551 well-formed me 467 galat = 84.8%), confidence se abstain ka asar, retrieval-style lookup; bytes-level BPE tokenizer shuru se (300 merges) jo is repo ke README, ek code file, ek Hindi paragraph aur ek English line par chalaya; fixed logits par temperature, top-k, top-p, 20000 samples, seed, float32 sum ka order; chat me history dobara bhejne se input token growth (30 turn: 102150 input vs 4500 output); numpy me attention ka n x n score matrix (n=8192 par 268 MB, 142 ms ek run); image patches (224x224 par 196) aur audio frames (10 s par 998); placeholder-unit cost aur caching ka arithmetic; fake 50 ms calls par concurrency 1/5/10/50 (5.02/1.01/0.50/0.10 s); n-gram capacity (train vs held-out perplexity). Mere bug/mixed: pehle mera checker adhoore sentences ("the capital of germany") ko bhi galat gin raha tha (91.4% dikha), theek karke 84.8% (sirf poore sentences par); confidence-threshold ne capital sentences ko saaf kar diya par sach nahi banaya, kyunki toy model ki probability sach nahi, token frequency batati hai; neural bigram ka loss 1.115 count-based 0.971 se kharab raha (poora converge nahi); mere BPE ke token counts kisi asli model ke counts nahi hain (README 15961, code 8929, Hindi 283 english-only merges par = bytes, 122 jab Hindi 8 baar repeat karke sikhaya jo nakli overfit hai); prices ke numbers placeholder units hain, kisi vendor ke nahi; latency numbers meri banayi hui hain; float32 sum ka farq ek chhota demo hai, asli GPU non-determinism nahi. Nahi chalaya: koi asli LLM ya API call (na key, na network), asli tokenizers (tiktoken, Hugging Face), transformers/torch, GPU, asli model ke size/benchmark/pricing/context limits (ye sab verify karo), RLHF/fine-tuning, asli image/PDF/audio model, asli prompt caching. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'warn', title:'Hallucinations — why they happen and how to reduce them',
  hook:`Dhyaan: ye mera toy hai, asli LLM nahi. **Maine "X is the capital of Y" jaise 8 facts par bigram model train kiya aur T=1 par 2000 sentences nikale. Poore bane capital-sentences 551 the, unme 467 (84.8%) galat the (jaise tokyo is the capital of norway) par dikhne me fluent. Confidence se roka to capital sentences hi khatam ho gaye, sach nahi bane. Lookup table se 0 galat, par wo language model nahi.**`,
  points:[
    `**Hallucination:** model ka aisi baat bol dena jo sunne me pakki lage par galat ho.`,
    `**Kyun hota hai (simple):** model agla sambhav token chunta hai; sahi hone ki koi garanti nahi, sirf "kaisa lagta hai" seekhta hai.`,
    `**Mera toy (asli):** T=1, 2000 samples me 95.7% sentences training me nahi dikhe the.`,
    `**Fluent par galat (asli):** poore capital sentences 551, galat 467 (84.8%), sahi 84. Udaharan: lima is the capital of germany, tokyo is the capital of norway.`,
    `**Mera bug (asli):** pehle mera checker adhoore sentences ko bhi galat gin raha tha (91.4%); poore sentences tak seemit kiya to 84.8%.`,
    `**Greedy (T=0) par:** teeno baar "the capital of egypt" aaya; ek hi jawab dohrata hai, sach hone ka matlab nahi.`,
    `**Confidence se rokna (asli):** agar sabse kam token probability seema se neeche to mana karo. Seema 0: 100% jawab, 88.9% galat (n=848); 0.1: 20.1% jawab par capital sentence 0; 0.2 aur 0.3: 0% jawab.`,
    `**Seekha:** token probability sach nahi hai, ye is toy me frequency thi. Isse galat bayan nahi chhante, bas sab kat gaya.`,
    `**Grounding (asli):** asli table se dekh kar jawab: jaane hue sheharon par 0 galat (by construction). Madrid, Kabul par "I do not know". Ye lookup hai, language model nahi.`,
    `**Application kya kare (theory, verify karo):** apne data se jawab dalo (RAG), sources dikhao, structured output me check, kam T, "pata nahi" ka option, aur jaanch.`,
    `**Zimmedari:** zaroori jawab (paisa, sehat, kanoon) par insaan ya pakki jaanch.`,
    `**Judge:** mere toy par ek run; asli LLM ki hallucination dar naapi nahi.`
  ],
  code:{demo:false,src:`def grounded(city):
    table = {'paris': 'france', 'tokyo': 'japan'}      # asli data (mera chhota)
    return table.get(city, 'I do not know')
# model se pehle table dekho; table me nahi to saaf mana karo`,note:NOTE},
  mistakes:[`Model ke fluent jawab ko sach maan lena.`,`Model ki probability ko sach ka sabut samajhna.`],
  quiz:[{q:'Mere toy me poore capital sentences me galat kitne pratishat?',a:'84.8% (467 / 551).'},{q:'Grounding ka kya faayda?',a:'Jawab asli data se aata hai, andaza nahi.'}],
  recap:`Model sunne me theek par galat bol sakta hai; asli data, sources aur jaanch se kam karo.`,
  can:[`Hallucination ke karan bata sakta/sakti hoon.`,`Kam karne ke upay bata sakta/sakti hoon.`] },
{ i:6, icon:'clock', title:'Limits — knowledge cutoff, no memory between calls, non-determinism',
  hook:`Dhyaan: maine koi asli LLM ya API nahi chalaya. **Mere toy me: same seed par same output, alag seed par alag. float32 me wahi 100000 numbers alag order me jodne par -90.825134, -90.825073, -90.824219 aaye. Ye chhota demo hai ki parallel hardware par bhi tiny farq kyun aa sakta hai; asli GPU non-determinism maine nahi naapi. Cutoff aur memory ki baatein theory hain, verify karo.**`,
  points:[
    `**Knowledge cutoff (theory, verify karo):** model ne ek tarikh tak ka data dekha; uske baad ki khabar use nahi pata jab tak tum na do.`,
    `**Tareeka:** taaza jaankari prompt me do, ya search/retrieval se lao.`,
    `**Calls ke beech yaaddasht nahi:** har API call alag; pichhli baat model ko tabhi pata jab tum history phir bhejo (page 2).`,
    `**App ki memory:** chat apps history ya summary khud store karke bhejte hain; model ke andar nahi.`,
    `**Non-determinism:** same prompt par alag jawab ho sakte hain kyunki sampling random hai (page 3).`,
    `**Asli (mera toy):** seed 7 par do baar same 8 tokens, seed 8 par alag.`,
    `**Greedy me bhi farq (theory, verify karo):** kai APIs T=0 par bhi pakka same nahi dete. Ek karan: floating point jodna order par nirbhar.`,
    `**Mera chhota demo (asli):** float32, 100000 numbers, 3 order: -90.825134, -90.825073, -90.824219. Farq tiny par maujood.`,
    `**Seekha:** ye sirf math ka non-associative hona dikhata hai; asli model me kitna farq, maine nahi naapa.`,
    `**Application me:** tests me exact string match mat karo; structure, keywords ya score se jaancho.`,
    `**Version badalna:** model update par behaviour badal sakta hai; version pin karo aur regression test chalao.`,
    `**Judge:** numpy ke chhote runs; asli model nahi.`
  ],
  code:{demo:false,src:`import numpy as np
x = np.random.default_rng(0).normal(size=100000).astype(np.float32)
a = x.sum(); b = x[::-1].sum(); c = np.sort(x).sum()
print(a, b, c)     # chhote farq: order badla to float32 jod badla`,note:NOTE},
  mistakes:[`Maan lena ki model ko pichhli call yaad hai.`,`Exact string match se LLM ka test likhna.`],
  quiz:[{q:'Calls ke beech model ko history kaise milti hai?',a:'App history dobara bhejti hai.'},{q:'Mere float32 demo me kya dikha?',a:'Jodne ka order badalne par tiny farq.'}],
  recap:`Cutoff, no memory aur non-determinism: dhyaan me rakh kar app banao.`,
  can:[`Teeno limits bata sakta/sakti hoon.`,`Non-determinism ke liye test sochna aata hai.`] },
{ i:7, icon:'frame', title:'Multimodal models — images, PDFs, audio',
  hook:`Dhyaan: maine koi asli multimodal model nahi chalaya; ye sirf hisaab hai. **Image ko patches me kaatna: 224/16 se 196 patches, 384/16 se 576, 512/32 se 256. numpy patchify se 224x224x3 image (196, 768) ban gayi. Audio 10 second 16 kHz = 160000 samples, 25 ms window aur 10 ms hop par 998 frames.**`,
  points:[
    `**Multimodal:** model jo text ke alawa image, PDF ya audio bhi leta hai (kaun sa kitna, verify karo).`,
    `**Image (idea):** chhote tukdon (patches) me kaat kar har tukde ko token jaisa banate hain (ek tareeka; asli models alag ho sakte hain).`,
    `**Hisaab (asli):** 224/16 = 14, 14 x 14 = 196 patches; 384/16 = 24, 576; 512/32 = 16, 256.`,
    `**numpy (asli):** 224x224x3 image ko 16x16 patches me kaata to shape (196, 768): 16 x 16 x 3 = 768.`,
    `**Seekha:** bada ya saaf image zyada patches = zyada tokens = zyada kharcha (page 8). Asli ginti vendor ke docs me dekho.`,
    `**PDF (theory, verify karo):** text nikala ja sakta hai ya pages image banke jaate hain; scanned PDF me OCR ya vision chahiye.`,
    `**Audio (asli hisaab):** 10 s x 16000 = 160000 samples; 25 ms window = 400 samples, 10 ms hop = 160; (160000 - 400)/160 + 1 = 998 frames.`,
    `**Speech to text (theory):** audio ko pehle text me badalna ek raasta; seedha audio lene wale models bhi hote hain (verify karo).`,
    `**App me kya dhyaan:** file size limit, format, privacy (kisi ki photo ya kaagaz bhejna).`,
    `**Galtiyan:** model chhote ya dhundhle text ko galat padh sakta hai; zaroori cheez ko dobara check karo.`,
    `**Mera bhaag:** sirf arithmetic aur patchify; model nahi, na koi pixel samajhne ka test.`,
    `**Judge:** Python 3.13 + numpy; asli multimodal model nahi.`
  ],
  code:{demo:false,src:`import numpy as np
img = np.zeros((224, 224, 3), dtype=np.uint8)
p = img.reshape(14, 16, 14, 16, 3).transpose(0, 2, 1, 3, 4).reshape(196, 768)
print(p.shape)      # (196, 768)`,note:NOTE},
  mistakes:[`Maan lena ki image muft hai, uske bhi tokens lagte hain.`,`Scanned PDF ko seedha text maan lena.`],
  quiz:[{q:'224x224 image, 16x16 patches: kitne?',a:'196.'},{q:'10 s ka 16 kHz audio kitne samples?',a:'160000.'}],
  recap:`Image aur audio ko bhi tukdon me badla jaata hai; zyada size zyada tokens.`,
  can:[`Patch ginti nikal sakta/sakti hoon.`,`PDF aur audio ke app-side sawal pooch sakta/sakti hoon.`] },
{ i:8, icon:'zap', title:'Costs and latency — input vs output pricing, caching, batching',
  hook:`Dhyaan: sab keematein PLACEHOLDER units hain, kisi vendor ki nahi; latency model bhi meri banayi hui hai. **Placeholder: input 1, output 4, cached input 0.1 per 1M tokens. 30 turn chat (102150 input, 4500 output) bina cache 0.1202 units, cache ke saath (agar har baar prefix hit) 0.0301: 74.9% bachat. Nakli 100 calls x 50 ms ka asyncio simulation: concurrency 1 par 5.02 s, 5 par 1.01, 10 par 0.50, 50 par 0.10.**`,
  points:[
    `**Input vs output:** aksar output token input se mehnga hota hai (vendor ke docs dekho, verify karo). Maine apne chhote placeholders istemal kiye: 1 aur 4.`,
    `**Bill ka hisaab:** (input tokens x input rate) + (output tokens x output rate).`,
    `**Mera hisaab (asli):** 30 turn chat: 102150 input, 4500 output; bina cache 0.1202 units; input ka hissa 85%.`,
    `**Seekha:** lambi chat me input zyada hota hai (page 2), isliye kharcha input se aata hai, output se kam.`,
    `**Caching (theory, verify karo):** wahi pichhla hissa (prefix) dobara bhejne par kai vendors sasta lete hain.`,
    `**Mera cache hisaab (asli):** 100050 prefix tokens par 0.1 rate: 0.0301 units; 74.9% bachat. Ye maan kar ki har prefix hit hota hai; asli hit rate kam ho sakta hai.`,
    `**Latency model (meri banayi hui):** 0.4 s pehla token + 20 ms/token: 50 tokens 1.4 s, 200 tokens 4.4 s, 800 tokens 16.4 s. Naapi nahi.`,
    `**Seekha (andaza):** lamba reply dheema bhi; "chhota jawab" prompt kaam aata hai.`,
    `**Batching (theory):** bahut calls ek saath ya batch API se (sasti, dheemi; verify karo).`,
    `**Concurrency (asli, nakli sleep):** 100 calls x 50 ms: 1 par 5.02 s, 5 par 1.01, 10 par 0.50, 50 par 0.10. Asli API me rate limit aur retry bhi hote hain.`,
    `**Kharcha kam karne ke upay:** chhota model, chhota prompt, cache, summary, streaming se pehle token jaldi.`,
    `**Judge:** mera cost.py aur asyncio sleep; asli keemat ya latency nahi.`
  ],
  code:{demo:false,src:`P_IN, P_OUT, P_CACHED = 1.0, 4.0, 0.1        # PLACEHOLDER units per 1M tokens
no_cache = (102150 * P_IN + 4500 * P_OUT) / 1e6
cached   = (100050 * P_CACHED + 2100 * P_IN + 4500 * P_OUT) / 1e6
print(no_cache, cached)        # 0.1202 0.0301`,note:NOTE},
  mistakes:[`Sirf output tokens ginna aur input bhool jaana.`,`Cache hit maan kar kharcha tay karna.`],
  quiz:[{q:'Mere placeholder me cache se kitni bachat?',a:'74.9% (agar har prefix hit).'},{q:'Concurrency 50 par fake 100 calls me kitna waqt?',a:'0.10 s.'}],
  recap:`Kharcha input aur output dono; caching aur batching se kam, par asli keemat docs se dekho.`,
  can:[`Token cost ka hisaab laga sakta/sakti hoon.`,`Kharcha kam karne ke upay bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
