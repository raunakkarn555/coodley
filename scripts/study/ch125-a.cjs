// Stage 9.1 · Chapter c9-1-1 How LLMs Work (Developer View) · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, Python 3.13, numpy 2.5.3; SAB KUCH TOY hai, mere khud ke chhote programs): count-based bigram language model (60 sentences, vocab 30) aur numpy me SGD se train hua neural bigram (loss 3.396 se 1.115, 300 epoch), temperature/greedy sampling, "capital of" facts par fluent-par-galat bayan (T=1 par 551 well-formed me 467 galat = 84.8%), confidence se abstain ka asar, retrieval-style lookup; bytes-level BPE tokenizer shuru se (300 merges) jo is repo ke README, ek code file, ek Hindi paragraph aur ek English line par chalaya; fixed logits par temperature, top-k, top-p, 20000 samples, seed, float32 sum ka order; chat me history dobara bhejne se input token growth (30 turn: 102150 input vs 4500 output); numpy me attention ka n x n score matrix (n=8192 par 268 MB, 142 ms ek run); image patches (224x224 par 196) aur audio frames (10 s par 998); placeholder-unit cost aur caching ka arithmetic; fake 50 ms calls par concurrency 1/5/10/50 (5.02/1.01/0.50/0.10 s); n-gram capacity (train vs held-out perplexity). Mere bug/mixed: pehle mera checker adhoore sentences ("the capital of germany") ko bhi galat gin raha tha (91.4% dikha), theek karke 84.8% (sirf poore sentences par); confidence-threshold ne capital sentences ko saaf kar diya par sach nahi banaya, kyunki toy model ki probability sach nahi, token frequency batati hai; neural bigram ka loss 1.115 count-based 0.971 se kharab raha (poora converge nahi); mere BPE ke token counts kisi asli model ke counts nahi hain (README 15961, code 8929, Hindi 283 english-only merges par = bytes, 122 jab Hindi 8 baar repeat karke sikhaya jo nakli overfit hai); prices ke numbers placeholder units hain, kisi vendor ke nahi; latency numbers meri banayi hui hain; float32 sum ka farq ek chhota demo hai, asli GPU non-determinism nahi. Nahi chalaya: koi asli LLM ya API call (na key, na network), asli tokenizers (tiktoken, Hugging Face), transformers/torch, GPU, asli model ke size/benchmark/pricing/context limits (ye sab verify karo), RLHF/fine-tuning, asli image/PDF/audio model, asli prompt caching. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'cpu', title:'What an LLM is — next-token prediction, training vs inference',
  hook:`Dhyaan: maine koi asli LLM nahi chalaya; ye page mere chhote toy model par hai. **Maine ek count-based bigram model (60 sentences, 30 tokens) aur ek numpy me SGD se train hua neural bigram banaya. Training se loss 3.396 se 1.115 hua (300 epoch); count-based ka 0.971. Training = weights seekhna; inference = seekhe hue weights se agla token chunna. Asli LLM me bhi yahi do ghar hain, par bahut bade scale par (verify karo).**`,
  points:[
    `**LLM kya hai (simple):** ek model jo text ka agla hissa (token) anumaan karta hai, baar-baar. Jaise phone ka keyboard suggestion, par bahut zyada seekha hua.`,
    `**Next-token prediction:** diye hue tokens ke baad har sambhav agle token ki probability nikalna, phir ek chunna.`,
    `**Mera toy (asli):** bigram yaani sirf pichhla ek token dekhta hai. 'capital' ke baad 'of' ki probability 1.0; 'is' ke baad 'the' 0.83.`,
    `**Training (asli):** neural bigram me E (embedding) aur W weights random se shuru. Loss 3.396 (lagbhag uniform: ln 30 = 3.40), SGD se 300 epoch baad 1.115.`,
    `**Loss kya hai:** sahi agle token par model ki probability ka -log. Kam loss = behtar anumaan.`,
    `**Inference (asli):** training ke baad weights fix; ek prompt diya, probability nikali, ek token chuna (greedy ya random), dohrao.`,
    `**Training aur inference ka kharcha:** training ek baar bahut mehnga (asli LLM me data aur GPU, mere toy me kuch second); inference har call par thoda (verify karo asli scale).`,
    `**Toy ka sach (asli):** count-based ne 0.971 loss diya aur mera neural 1.115; neural poora converge nahi hua. Dono toy hain; asli LLM transformer hai (agle pages ki taiyari).`,
    `**Jaanta nahi, andaza lagata hai:** model facts store nahi karta, patterns seekhta hai; isliye hallucination (page 5).`,
    `**Weights = parameters:** mere toy me E (30x8) aur W (8x30) = 480 numbers; asli LLM ke arabon parameters hote hain (verify karo).`,
    `**Pre-training aur fine-tuning (theory, verify karo):** pehle bahut text par agla token seekhna, phir instructions aur sahi tareeke par kasna. Maine inme se kuch nahi chalaya.`,
    `**Judge:** Python 3.13 + numpy ke mere toy runs, ek run; asli LLM ya API nahi.`
  ],
  code:{demo:false,src:`# toy neural bigram (mera): logits = E[a] @ W, loss = cross-entropy
p = softmax(E[X] @ W)
g = p.copy(); g[range(len(Y)), Y] -= 1; g /= len(Y)
W -= lr * (E[X].T @ g)            # training
# inference: sirf aage ki ganna
probs = softmax(E[tok] @ W); nxt = sample(probs)`,note:NOTE},
  mistakes:[`LLM ko sach ka database samajhna.`,`Training aur inference ko ek hi cheez maan lena.`],
  quiz:[{q:'Mere toy me training se loss kitna ghata?',a:'3.396 se 1.115.'},{q:'Inference me weights badalte hain?',a:'Nahi, sirf agla token chunne ke liye istemal hote hain.'}],
  recap:`LLM agle token ka anumaan lagata hai; training me seekhta hai, inference me chunta hai.`,
  can:[`Training aur inference ka farq bata sakta/sakti hoon.`,`Next-token prediction samjha sakta/sakti hoon.`] },
{ i:1, icon:'hash', title:'Tokens and tokenization — why cost and limits are in tokens',
  hook:`Dhyaan: ye mera khud ka byte-level BPE hai, kisi asli model ka tokenizer nahi. **Maine shuru se BPE banaya (300 merges) aur is repo ke README, ek code file, ek Hindi paragraph aur ek English line par chalaya. English-only merges par Hindi paragraph (109 characters, 283 bytes) 283 tokens bana (har byte alag), jabki 110-character English line sirf 55. Hindi ko training me dene par 122. Asli tokenizer ki ginti alag hogi; verify karo.**`,
  points:[
    `**Token kya hai:** model ke liye text ka ek tukda (shabd, shabd ka hissa ya akshar). Model akshar nahi, token ids dekhta hai.`,
    `**Kyun tokens me:** pura shabd-kosh bahut bada ho jaata; akshar-akshar bahut lamba. Beech ka raasta: aam hisse ek token.`,
    `**BPE (byte-pair encoding):** sabse zyada saath aane wale do tukde jod do, dohrao (mera 300 merges ka code).`,
    `**Mere merges (asli):** English-only training par pehle merges "  ", "e ", "re", "in", "er", ", " jaise aam tukde the.`,
    `**Ginti (asli, mera BPE):** README 30654 characters se 15961 tokens (0.52 token/char); code file 17005 chars se 8929 (0.53); English line 110 chars se 55.`,
    `**chars/4 ka nuskha:** README par 7664, code par 4251, jabki mere BPE ne 15961 aur 8929 diye (mera BPE kamzor, sirf 300 merges). Nuskha asli tokenizer par bhi sirf andaza hai; verify karo.`,
    `**Hindi ka jhatka (asli):** Devanagari ka har akshar UTF-8 me 3 byte (mera check: a ke 1, Devanagari ke 3, emoji ke 4). English-only merges par 109 chars ke 283 tokens.`,
    `**Hindi ko seekhne par (asli):** Hindi text 8 baar repeat karke training me diya to 122 tokens; ye nakli overfit hai, asli tokenizer me bhi Hindi aksar zyada tokens leti hai par kitni, ye verify karo.`,
    `**Isse paisa aur limit:** kharcha aur context limit tokens me hoti hai, shabd ya akshar me nahi.`,
    `**Decode ka check (asli):** har text par encode phir decode: asli text wapas mila (assert pass).`,
    `**Sahi tool (theory):** apne model ka asli tokenizer ya API ka token-counter istemal karo; maine koi asli tokenizer nahi chalaya.`,
    `**Judge:** Python 3.13 ka mera toy BPE; ek run.`
  ],
  code:{demo:false,src:`def encode(text, merges):
    s = list(text.encode('utf-8'))             # bytes se shuru
    for a, b, nid in merges:                    # sikhe hue merges lagao
        out = []; i = 0
        while i < len(s):
            if i < len(s) - 1 and s[i] == a and s[i+1] == b: out.append(nid); i += 2
            else: out.append(s[i]); i += 1
        s = out
    return s`,note:NOTE},
  mistakes:[`Token ko shabd samajhna.`,`Hindi ya code ke tokens ko English jaisa maan lena.`],
  quiz:[{q:'Mere toy me Hindi paragraph English-only merges par kitne tokens?',a:'283 (har byte alag).'},{q:'Devanagari ke ek akshar ke UTF-8 bytes?',a:'3.'}],
  recap:`Token text ke tukde hain; cost aur limit tokens me; Hindi aur code ka count alag ho sakta hai.`,
  can:[`BPE ka idea samjha sakta/sakti hoon.`,`Tokens aur bytes ka farq bata sakta/sakti hoon.`] },
{ i:2, icon:'scroll', title:'Context window and why long chats get expensive',
  hook:`Dhyaan: numbers meri maani hui chat par hain, kisi asli model ke nahi. **Maine hisaab lagaya: system prompt 300 token, har user message 60, har reply 150. 30 turn tak har call me poori history dobara bhejne se kul input 102150 tokens aur kul output 4500 (input/output 22.7). Single-turn x 30 se 9.5 guna. Numpy me attention ka n x n score matrix: n=8192 par 268 MB aur ek q@k.T 142 ms (ek run).**`,
  points:[
    `**Context window:** model ek call me kitne tokens (input + output) ek saath dekh sakta hai ki seema. Limit model ke hisaab se alag (verify karo).`,
    `**Model ko yaad nahi rehta:** chat me har naye turn par poori purani baatcheet dobara bhejni padti hai (page 6).`,
    `**Mera hisaab (asli, meri maani hui lambai):** turn 1 par input 360, turn 10 par 2250, turn 30 par 6450.`,
    `**Kul input (asli):** 30 turn me 102150 tokens; output sirf 4500. Input output ka 22.7 guna.`,
    `**Quadratic jaisa badhna:** har turn history lambi, to kul input turn ginti ke varg jaisa badhta hai: 30 turn ka kul 9.5 guna "30 baar akela turn" se.`,
    `**Attention ka n x n (asli, numpy):** n tokens ka score matrix n x n. n=512 par 1.0 MB, 2048 par 16.8 MB, 8192 par 268.4 MB; q@k.T 1, 9, 142 ms (ek run).`,
    `**Seekha:** double tokens = chaar guna matrix. Isliye lambi context mehngi aur dheemi (asli models me tarkeebein hain; verify karo).`,
    `**Lost in the middle (theory, verify karo):** bahut lambi context me beech ki baatein kabhi-kabhi chhoot jaati hain; maine ye nahi naapa.`,
    `**Kam kaise karein:** purani baatcheet ka summary, sirf kaam ki history, retrieval se zaroori hissa (RAG, agle stages).`,
    `**Context bharne par:** limit paar karne par error ya purana hissa kaatna padta hai; app me pehle se gino.`,
    `**Output bhi context me ginta hai:** lamba reply bhi limit khata hai.`,
    `**Judge:** Python 3.13 + numpy ke mere arithmetic aur timing; ek run.`
  ],
  code:{demo:false,src:`hist = sysp                      # 300
for turn in range(1, 31):
    inp = hist + user            # is call ka input (poori history + naya sawal)
    total_in += inp; total_out += reply
    hist = inp + reply
# turn 30: total_in = 102150, total_out = 4500`,note:NOTE},
  mistakes:[`Har turn par poori history bhejte rehna bina summary ke.`,`Output ko context ginti me na lena.`],
  quiz:[{q:'30 turn me mera kul input?',a:'102150 tokens (output 4500).'},{q:'Attention ka score matrix kaisa badhta hai?',a:'n x n: double tokens par chaar guna.'}],
  recap:`Context window seema hai; lambi chat me history dobara bhejne se input tezi se badhta hai.`,
  can:[`Chat ka token growth hisaab laga sakta/sakti hoon.`,`Lambi context ke upay bata sakta/sakti hoon.`] },
{ i:3, icon:'sliders', title:'Temperature, top-p and other sampling settings',
  hook:`**Maine fixed logits (4.0, 3.2, 2.5, 1.0, -1.0, -3.0) par softmax chalaya. T=0.2 par sabse upar wale ki probability 0.981 (entropy 0.14 bit); T=1.0 par 0.578 (1.53 bit); T=2.0 par 0.404 (2.05 bit). 20000 samples me rare tail (banana + xylophone): T=0.5 par 0.01%, T=1 par 0.50%, T=2 par 4.69%, T=1 + top-p 0.9 par 0.00%. Same seed par same output, alag seed par alag.**`,
  points:[
    `**Logits se probability:** model har token ka ek score (logit) deta hai; softmax use probability banata hai.`,
    `**Temperature:** logits ko T se baant ke softmax. Chhota T = tez, ek taraf jhukav; bada T = chapta, zyada random. Jaise dial: 0 ke paas pakka, upar jaane par jua.`,
    `**Asli run:** T=0.2: (0.981, 0.018, 0.001, ...); T=1: (0.578, 0.260, 0.129, ...); T=2: (0.404, 0.270, 0.191, ...).`,
    `**Entropy (asli):** T=0.2 par 0.14 bit, T=0.5 par 0.89, T=1 par 1.53, T=2 par 2.05. Zyada entropy = zyada anischit.`,
    `**T=0:** zero se baantna sambhav nahi; isliye ise greedy (argmax) maante hain.`,
    `**Top-k (asli):** sirf k sabse oonche token rakho, baaki hatao, phir dobara normalise. k=2: (0.69, 0.31, 0, ...).`,
    `**Top-p (nucleus) (asli):** sabse oonche tokens ko tab tak lo jab tak jod p ho. p=0.9 par 3 token bache; p=0.5 par 1.`,
    `**Rare tail (asli, 20000 samples):** T=0.5 par banana+xylophone 0.01%; T=1 par 0.50%; T=2 par 4.69%; T=1 aur top-p 0.9 par 0.00%. Top-p bekaar tokens kaat deta hai.`,
    `**Seed (asli):** same seed (7) par do baar same 8 tokens; seed 8 par alag. Kai APIs seed deti hain (verify karo).`,
    `**Kab kya (meri rai):** code ya extraction me kam T; kahani ya brainstorming me zyada. Naapa nahi, sirf toy par.`,
    `**Doosre settings (theory, verify karo):** max tokens, stop sequences, frequency/presence penalty; maine inhe nahi chalaya.`,
    `**Judge:** numpy ke mere toy logits par; asli model ka behaviour alag ho sakta hai.`
  ],
  code:{demo:false,src:`def softmax(z, T=1.0): z = z / T; z = z - z.max(); e = np.exp(z); return e / e.sum()
def top_p(p, pp):
    o = np.argsort(-p); c = np.cumsum(p[o]); n = int(np.searchsorted(c, pp) + 1)
    q = np.zeros_like(p); q[o[:n]] = p[o[:n]]; return q / q.sum()`,note:NOTE},
  mistakes:[`T ko 0 par seedha softmax me daalna.`,`Temperature aur top-p ek saath bina soche badalna.`],
  quiz:[{q:'T=0.2 par sabse upar wale token ki probability mere run me?',a:'0.981.'},{q:'Top-p ka kaam?',a:'Sirf upar ke tokens ka samooh rakhna jinka jod p ho.'}],
  recap:`Temperature randomness badhata-ghatata hai; top-k aur top-p bekaar tokens kaat dete hain.`,
  can:[`Temperature aur top-p samjha sakta/sakti hoon.`,`Softmax with T likh sakta/sakti hoon.`] },
{ i:4, icon:'layers', title:'Model families and trade-offs — large vs small, open vs closed, speed vs quality',
  hook:`Dhyaan: maine koi asli model, benchmark ya size nahi chalaya; model ke naam, size, price aur quality sab verify karo. **Mera sirf chhota toy: n-gram "context" badhane par perplexity ghatti par overfit bhi hua. Held-out perplexity: unigram 25.3, bigram (kam smoothing) 54.8, bigram (smoothing 0.1) 8.3, trigram (smoothing 0.1) 8.0. Matlab bada model hamesha behtar nahi; data aur smoothing bhi matter karte hain.**`,
  points:[
    `**Axes (theory):** size (chhota ya bada), open weights ya closed API, speed, quality, kharcha, context limit.`,
    `**Bada vs chhota (theory, verify karo):** bada aam taur par behtar samajh par dheema aur mehnga; chhota tez aur sasta. Kaam par nirbhar.`,
    `**Open vs closed:** open weights khud chala sakte ho (apni machine, privacy); closed API (vendor ke servers). Dono ke apne faayde-nuksaan.`,
    `**Mera toy (asli):** unigram (koi context nahi) train perplexity 18.8, held-out 25.4.`,
    `**Context badhao (asli):** bigram, kam smoothing: train 3.31 par held-out 54.79 (overfit); smoothing 0.1 par 4.09 aur 8.31.`,
    `**Trigram (asli):** smoothing 0.1 par train 3.33, held-out 8.00; kam smoothing par 2.13 aur 17.08.`,
    `**Seekha:** zyada capacity train par behtar, par naye data par kharab ho sakti hai; regularization (smoothing) zaroori. Asli LLM par ye seedha lagu nahi, sirf idea.`,
    `**Kaam ke hisaab se chuno (meri rai):** classification ya extraction ke liye chhota kaafi ho sakta hai; mushkil reasoning ke liye bada. Apne data par parkho.`,
    `**Latency aur cost:** chhota model sasta aur tez; maine asli numbers nahi naape.`,
    `**Privacy:** data kahan jaata hai: vendor ke server ya apni machine. Niyam aur policy apni dekho.`,
    `**Naam aur version badalte rehte hain:** isliye specific model naam is page par nahi, docs se dekho.`,
    `**Judge:** mera toy n-gram experiment; asli model comparison nahi.`
  ],
  code:{demo:false,src:`Chunav ka sawal (meri rai):
kaam kitna mushkil?   -> chhota/tez  ya  bada/behtar
data bahar bhej sakte? -> closed API  ya  open weights (apni machine)
latency/cost seema?    -> chhota model, caching, batching
Hamesha apne data par chhota test karke dekho.`,note:NOTE},
  mistakes:[`Sabse bada model har kaam ke liye lena.`,`Bina apne data par test kiye model chun lena.`],
  quiz:[{q:'Mere toy me bigram kam smoothing par kya hua?',a:'Train 3.31 par held-out 54.79: overfit.'},{q:'Open weights ka ek faayda?',a:'Apni machine par chala sakte ho (privacy, control).'}],
  recap:`Model chunna size, open/closed, speed aur quality ka trade-off hai; apne kaam par parkho.`,
  can:[`Model chunne ke axes bata sakta/sakti hoon.`,`Overfitting ka chhota udaharan samjha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));
