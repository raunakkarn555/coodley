// Stage 9.1 · Chapter c9-1-1 How LLMs Work (Developer View) · topics 9-11
const NOTE = 'Asli maine (Ubuntu 24.04 VM, Python 3.13, numpy 2.5.3; SAB KUCH TOY hai, mere khud ke chhote programs): count-based bigram language model (60 sentences, vocab 30) aur numpy me SGD se train hua neural bigram (loss 3.396 se 1.115, 300 epoch), temperature/greedy sampling, "capital of" facts par fluent-par-galat bayan (T=1 par 551 well-formed me 467 galat = 84.8%), confidence se abstain ka asar, retrieval-style lookup; bytes-level BPE tokenizer shuru se (300 merges) jo is repo ke README, ek code file, ek Hindi paragraph aur ek English line par chalaya; fixed logits par temperature, top-k, top-p, 20000 samples, seed, float32 sum ka order; chat me history dobara bhejne se input token growth (30 turn: 102150 input vs 4500 output); numpy me attention ka n x n score matrix (n=8192 par 268 MB, 142 ms ek run); image patches (224x224 par 196) aur audio frames (10 s par 998); placeholder-unit cost aur caching ka arithmetic; fake 50 ms calls par concurrency 1/5/10/50 (5.02/1.01/0.50/0.10 s); n-gram capacity (train vs held-out perplexity). Mere bug/mixed: pehle mera checker adhoore sentences ("the capital of germany") ko bhi galat gin raha tha (91.4% dikha), theek karke 84.8% (sirf poore sentences par); confidence-threshold ne capital sentences ko saaf kar diya par sach nahi banaya, kyunki toy model ki probability sach nahi, token frequency batati hai; neural bigram ka loss 1.115 count-based 0.971 se kharab raha (poora converge nahi); mere BPE ke token counts kisi asli model ke counts nahi hain (README 15961, code 8929, Hindi 283 english-only merges par = bytes, 122 jab Hindi 8 baar repeat karke sikhaya jo nakli overfit hai); prices ke numbers placeholder units hain, kisi vendor ke nahi; latency numbers meri banayi hui hain; float32 sum ka farq ek chhota demo hai, asli GPU non-determinism nahi. Nahi chalaya: koi asli LLM ya API call (na key, na network), asli tokenizers (tiktoken, Hugging Face), transformers/torch, GPU, asli model ke size/benchmark/pricing/context limits (ye sab verify karo), RLHF/fine-tuning, asli image/PDF/audio model, asli prompt caching. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:9, icon:'clipboard', title:'Practice: use a tokenizer tool to count tokens of your README, a code file and a Hindi paragraph',
  hook:`Dhyaan: asli judge ya asli tokenizer tool maine nahi chalaya (tiktoken aur Hugging Face tak pahunch nahi). **Isliye is practice me mera khud ka BPE (300 merges) istemal hua. README 30654 chars, 15961 tokens; code file 17005 chars, 8929 tokens; English line 110 chars, 55 tokens; Hindi paragraph 109 chars (283 bytes), 283 tokens (English-only merges) ya 122 (Hindi ko training me dene par, nakli overfit). Tum apne model ke asli tool par dobara ginna.**`,
  points:[
    `**Kaam:** teen cheezon ka token count nikalo: apna README, ek code file, ek Hindi paragraph. Phir chars, bytes aur tokens ki tulna karo.`,
    `**Tool:** apne model vendor ka tokenizer page ya library (verify karo). Maine koi asli tool nahi chalaya.`,
    `**Mera BPE (asli, 300 merges):** README 30654 chars se 15961 tokens (0.52/char).`,
    `**Code (asli):** 17005 chars (17015 bytes) se 8929 tokens (0.53/char).`,
    `**Hindi (asli):** 109 chars, 283 bytes, 23 shabd; English-only merges par 283 tokens (2.60/char), yaani har byte alag.`,
    `**Hindi training ke baad (asli):** 122 tokens (1.12/char), par Hindi 8 baar repeat karke sikhayi; ye overfit hai, asli numbers nahi.`,
    `**chars/4 nuskha:** README par 7664 tokens kehta hai, mera BPE 15961 de raha hai. Mera BPE sirf 300 merges ka, asli tokenizer ke merges bahut zyada; isliye asli ginti kam hogi. Nuskha Hindi par bahut galat.`,
    `**Seekha:** 1 token ~ 4 chars sirf English text ka andaza hai; Hindi aur code par apna count karo.`,
    `**Tum kya karo:** teeno files dalo, token count likho, aur har ek ka tokens/char nikalo. Sabse zyada kiska?`,
    `**Check:** decode(encode(x)) == x.`,
    `**Kharcha:** token count x rate (page 8), par apne vendor ki rate lo.`,
    `**Judge:** asli judge nahi chalaya; ye mere BPE ke numbers hain.`
  ],
  code:{demo:false,src:`# practice: apne tool ke saath
for name, text in [('readme', readme), ('code', code), ('hindi', hindi)]:
    n = len(tokenizer.encode(text))          # apne vendor ka tokenizer
    print(name, len(text), len(text.encode('utf-8')), n, round(n / len(text), 2))`,note:NOTE},
  mistakes:[`Hindi ya code par chars/4 lagana.`,`Ek tokenizer ki ginti dusre model par maan lena.`],
  quiz:[{q:'Mere BPE par README ke tokens?',a:'15961 (30654 chars).'},{q:'chars/4 kab bharose ka nahi?',a:'Hindi ya code par; andaza hi hai.'}],
  recap:`Tokens apne model ke tool se gino; Hindi aur code par chars/4 bharosemand nahi.`,
  can:[`Tokens/char nikal sakta/sakti hoon.`,`Hindi ke zyada tokens ka karan bata sakta/sakti hoon.`] },
{ i:10, icon:'mic', title:'Interview: Explain tokens, context window and temperature to a non-technical person',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Udaharan mere toy se: Hindi paragraph 109 akshar par 283 tokens (mere BPE par), 30 turn chat me 102150 input tokens, aur T=0.2 par sabse upar wale ki probability 0.981 jabki T=2 par 0.404.**`,
  points:[
    `**Interview me kya dekhte hain:** kya tum bina jargon ke saaf samjha sakte ho.`,
    `**Token (mera tareeka):** "model shabd nahi, chhote tukde padhta hai, jaise tum kirane ki list me aam cheezon ke chhote naam likho. Hindi ke tukde aksar zyada hote hain."`,
    `**Mera data:** Hindi paragraph 109 akshar par 283 tokens mere toy BPE par; asli tool par ginna.`,
    `**Context window (mera tareeka):** "model ke saamne ek meez hai jisme bas itna saaman aa sakta hai. Chat lambi hui to purani cheezein girane padte hain."`,
    `**Kharcha (asli, meri maani hui lambai):** har baar poori baatcheet dobara bheji jaati hai; 30 turn me 102150 input aur 4500 output tokens.`,
    `**Temperature (mera tareeka):** "ek dial: kam par model sabse pakka jawab deta hai, zyada par alag-alag aur kabhi ajeeb jawab."`,
    `**Mera data (asli):** T=0.2 par top token 0.981, T=1 par 0.578, T=2 par 0.404.`,
    `**Analogy chuno:** chai wale bhaiya ka udaharan: pakka order ya "kuch bhi bana do".`,
    `**Pitfall:** zyada technical mat bano; "softmax" jaisa shabd mat bolo jab tak pucha na jaye.`,
    `**Ek line me:** tokens = tukde, context = meez, temperature = dial.`,
    `**Follow-up taiyar rakho:** "temperature 0 par hamesha same?" Jawab: aam taur par, par pakka nahi (page 6).`,
    `**Judge:** mera tareeka hai; kisi interviewer ya rubric par naapa nahi.`
  ],
  code:{demo:false,src:`Token       = text ka chhota tukda (shabd ka hissa)
Context     = ek baar me model jitna dekh sakta hai
Temperature = kam: pakka jawab, zyada: alag aur random
Udaharan: 109 akshar Hindi = 283 tokens (mera toy)`,note:NOTE},
  mistakes:[`Jargon se shuru karna.`,`Token ko shabd bata dena.`],
  quiz:[{q:'Context window ko ek line me?',a:'Model ek baar me jitna dekh sakta hai ki seema.'},{q:'Kam temperature ka asar?',a:'Zyada pakka, kam random jawab.'}],
  recap:`Tokens tukde, context meez, temperature dial: seedhi bhasha me.`,
  can:[`Teeno ko analogy se samjha sakta/sakti hoon.`,`Follow-up sawal ke liye taiyar hoon.`] },
{ i:11, icon:'help', title:'Interview: Why do LLMs hallucinate and what can an application do about it?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Toy data: poore capital sentences 551 me 467 (84.8%) galat par fluent; confidence seema 0.1 par capital sentences 0 bache, sach nahi bane; table lookup se 0 galat par language model nahi.**`,
  points:[
    `**Sawal ka dhaancha:** karan pehle, phir application ke upay.`,
    `**Karan (mera tareeka):** "model agla sambhav token chunta hai, sach nahi; training me jo pattern dekha wahi dohrata hai."`,
    `**Data (asli, toy):** 2000 samples me 551 poore capital sentences, 467 galat (84.8%).`,
    `**Karan 2 (theory, verify karo):** training data me kami, purani jaankari, saaf na hone par andaza.`,
    `**Upay 1:** grounding (RAG): asli documents prompt me do aur unhi se jawab maango.`,
    `**Upay 2:** sources dikhao aur citation check karo.`,
    `**Upay 3:** "pata nahi" ka raasta; structured output aur validator.`,
    `**Upay 4:** kam temperature, par ye akela kaafi nahi (mera toy greedy me bhi ek hi jawab dohrata hai).`,
    `**Nakli upay ka sabak (asli):** token probability par rokne se capital sentences khatam ho gaye, sach nahi bane; confidence = sach nahi.`,
    `**Upay 5:** zaroori jawab par insaan ki jaanch aur tests (page 6 ki non-determinism yaad rakho).`,
    `**Pitfall:** "hallucination poori tarah hata denge" mat bolo; kam hoti hai, khatam nahi.`,
    `**Judge:** mera tareeka; toy numbers, asli LLM nahi.`
  ],
  code:{demo:false,src:`Jawab dene se pehle:
1. sawal ka sahi data/document dhoondo (retrieval)
2. prompt: "sirf is data se jawab do, nahi mile to I do not know"
3. jawab ke baad: source ya validator se jaancho
4. zaroori ho to insaan dekhe`,note:NOTE},
  mistakes:[`Kehna ki temperature 0 se hallucination khatam.`,`Model ki confidence ko sach maan lena.`],
  quiz:[{q:'Hallucination ka mool karan?',a:'Model sach nahi, sambhav agla token chunta hai.'},{q:'Ek application upay?',a:'Grounding: asli documents se jawab (RAG).'}],
  recap:`Karan: sambhav token, sach nahi; upay: grounding, sources, validation, insaan.`,
  can:[`Karan aur upay saaf bata sakta/sakti hoon.`,`Limit bhi maan sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
