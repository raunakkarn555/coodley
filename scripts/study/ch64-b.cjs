// Stage 4.5 · Chapter c4-5-1 Problem-Solving Framework · topics 4-7
const NOTE = 'Numbers asli g++ 13.3 -O2 (2-core sandbox) par chale; ginti pakki hai, ms numbers aapki machine par alag aayenge. Interview ki salah mera tareeka hai, naapi hui cheez nahi.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'mic', title:'Think aloud — narrate your thought process throughout',
  hook:`Think aloud = **jo dimaag me chal raha use bolte jaana**: kya samjha, kaunsa raasta soch rahe, kyon chhod diya. Interviewer sirf final code nahi, **aapki soch** dekhna chahta hai. **Dhyan do:** ye page **salah** hai; maine isko naapa nahi, aur "kitne log isse selected hue" jaisa koi aankda mere paas nahi. Neeche ek **Two Sum ki narration ka namuna** hai jisme numbers asli run ke hain (**n = 1 lakh: brute 4273.0 ms, hash 18.8 ms, sort + do pointers 8.2 ms; teeno 3000 random cases par barabar**).`,
  points:[
    `**Kyon bolein:** **chup rehkar likhne par interviewer ko pata nahi chalta ki aap atke ho ya soch rahe ho.** **Bolne par wo hint de sakta.**`,
    `**Kya bolein:** **(1) sawal apne shabdon me, (2) example, (3) brute idea, (4) kaha dikkat, (5) behtar idea, (6) trade-off, (7) code likhte waqt kya kar rahe.**`,
    `**Namuna (Two Sum), step 1:** **"Mujhe do alag index chahiye jinka jod target ho. Kya negative aur duplicates ho sakte? Kya hamesha ek jawab hai?"**`,
    `**Namuna, step 2 (brute):** **"Saari jodiyan dekh sakta hoon, O(n^2). n = 1 lakh par ye bhaari hoga."** **(Asli: maine n = 1 lakh par ye 4273.0 ms chalaya.)**`,
    `**Namuna, step 3 (behtar):** **"Har x ke liye target - x pehle dekha ya nahi, hash set se. O(n) time, O(n) space."** **(Asli: 18.8 ms.)**`,
    `**Namuna, step 4 (vikalp):** **"Ya sort karke do pointers: O(n log n) time, kam extra space."** **(Asli: 8.2 ms; n = 10 lakh par hash 377.0 ms, sort + pointers 98.6 ms.)**`,
    `**Atak jaao to:** **"Main yahan atka hoon: ... Kya main brute ko optimize karne ka tareeka sochun?" Chup mat raho.**`,
    `**Galti pakdo to:** **seedha bolo "ye galat hai kyunki ..., sudharta hoon".** **Chhupane se behtar.**`,
    `**Sahi hone ka saboot:** **teeno tareeke 3000 random cases par barabar nikle (asli, 0 mismatch); interview me aap example haath se chalakar bata sakte.**`,
    `**Sanyam:** **har chhoti baat mat bolo; soch ke mod-point bolo.** **Typing karte waqt bhi ek line me batao ki kya likh rahe.**`,
    `**Practice:** **akele hote hue bhi zor se bolkar sawal hal karo; shuru me ajeeb lagta, par aadat padti.**`,
    `**Galtiyan:** (1) **Poora samay chup.** (2) **Sirf code padhkar bolna (line-by-line), soch nahi.** (3) **Galat idea par ad jaana.** (4) **Interviewer ke hint ko andekha karna.** (5) **Itna bolna ki code likhne ka samay na bache.** (6) **Memorize kiya hua script bolna.**`
  ],
  code:{demo:false, src:`// Namuna narration (Two Sum). Numbers asli g++ 13.3 -O2 run se:
// brute n=1e5: 4273.0 ms | hash 18.8 ms | sort+2ptr 8.2 ms ; n=1e6: hash 377.0 ms | sort+2ptr 98.6 ms ; teeno 3000 par barabar
//
// "Brute: har jodi, O(n^2)  ->  n=1e5 par bhaari.
//  Hash set: har x par T-x dekho, O(n) time O(n) space.
//  Sort + do pointers: O(n log n), kam extra memory.
//  Main hash se shuru karta hoon; pehle example [2,7,11,15], T=9 par chalakar dikhata hoon."`, note:NOTE},
  mistakes:[
    `**Poora samay chup rehkar likhna.** Interviewer ko pata hi nahi chalta ki aap atke hain ya soch rahe hain.`,
    `**Code ki har line padhna par soch na batana.** Kya aur kyon batao, sirf kya nahi.`],
  quiz:[
    {q:`Think aloud me kya bolein?`, a:`**Sawal, example, brute idea, dikkat, behtar idea, trade-off, aur code me kya kar rahe.**`},
    {q:`Atak jao to?`, a:`**Bolo ki kahan atke ho aur kya soch rahe ho; chup mat raho.**`}],
  recap:`Kyon, kya bolein, namuna step 1-4, atak jao, galti pakdo, saboot, sanyam, practice, galtiyan.`,
  can:[`Sawal hal karte waqt soch zor se bol sakte ho.`, `Brute se behtar tareeke tak ki narration de sakte ho.`]},

{ i:5, icon:'bug', title:'Test your code — trace through your example, then edge cases',
  hook:`Code likhne ke baad **khud test karo**: pehle diye hue example par **haath se trace** (har variable ki value likhkar), phir edge cases par. Isse interviewer ke bolne se pehle galti pakdi jaati. Asli me **Kadane ka galat version (best = 0 se shuru) classic example [-2,1,-3,4,-1,2,1,-5,4] par sahi (6) deta**; yaani **sirf diya hua example trace karna kaafi nahi**; **3000 random arrays me 312 par galat nikla, wahi jo poore negative the**; aur wahi sahi version brute se 0 mismatch.`,
  points:[
    `**Trace ka matlab:** **ek chhota example lo; code ki har line par variables ki value ek table me likho.**`,
    `**Namuna trace (sahi Kadane) [-2, 1, -3, 4]:** **-2: cur = -2, best = -2.** **1: cur = max(1, -1) = 1, best = 1.** **-3: cur = max(-3, -2) = -2, best = 1.** **4: cur = max(4, 2) = 4, best = 4.** **Jawab 4.**`,
    `**Galat version ka asli nateeja:** **best = 0 se shuru; classic example par jawab 6, sahi 6 se barabar.** **Yaani trace me pakda nahi jaata.**`,
    `**Edge case chalao:** **khali, ek element, sab negative, sab barabar, bahut bada.** **Galat Kadane [-3, -1] par 0 deta, sahi -1.**`,
    `**Asli (random):** **3000 random arrays (n 1-8, -6..6) par galat version 312 par galat; wo 312 sab sab-negative arrays the; sahi version brute se 0 mismatch.**`,
    `**Seekh:** **trace + edge cases dono; ek bina doosre ke adhoora.**`,
    `**Off-by-one pakadne ke liye:** **chhote size (n = 0, 1, 2) par trace.**`,
    `**Overflow ka test:** **2,000,000,000 + 2,000,000,000 jaisa input (asli: long long me 4,000,000,000, int me nahi samata).**`,
    `**Apne mann ke bheetar brute rakho:** **ghar par practice me brute se random compare karo (maine yahi kiya); interview me chhote example haath se.**`,
    `**Interview me:** **trace bolkar karo: "idhar cur = 4 hai kyunki ..." (think aloud se judta).**`,
    `**Galtiyan:** (1) **Sirf diye example par bharosa (asli 312/3000 galat).** (2) **Trace me code ki jagah apni soch padhna (jo likha wo nahi).** (3) **Edge case chhod dena.** (4) **Bina chalaye "sahi hai" bolna.** (5) **Bahut bade example se trace.** (6) **Bug mile to dobara poora trace na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// kadane (best=0 init): classic example -> 6 (same as correct 6) ; 3000 random: wrong in 312 (all-negative arrays)
// correct version vs brute 3000 : mismatch 0

// trace [-2, 1, -3, 4] (sahi version):
//  x    cur   best
// -2    -2    -2
//  1     1     1
// -3    -2     1
//  4     4     4      -> 4
// edge: [-3, -1] -> sahi -1 (galat version 0 deta)`, note:NOTE},
  mistakes:[
    `**Sirf diye hue example ko trace karke bas kar dena.** Asli me galat Kadane us example par sahi tha, par 312/3000 random arrays par galat.`,
    `**Trace me jo code likha hai wo nahi, jo soch raha hai wo chalana.** Variables ki value likhkar line-by-line chalao.`],
  quiz:[
    {q:`Trace kaise karein?`, a:`**Chhota example lekar har line par variables ki value table me likho.**`},
    {q:`Kadane ka kaunsa edge case galat version pakadta?`, a:`**Sab-negative array, jaise [-3, -1].**`}],
  recap:`Trace matlab, namuna trace, galat version (asli), edge case, random (asli), seekh, off-by-one, overflow, brute, interview me, galtiyan.`,
  can:[`Apne code ko haath se trace kar sakte ho.`, `Edge case se galti pakad sakte ho.`]},

{ i:6, icon:'timer', title:'Communicate complexity — always state time and space at the end',
  hook:`Code ke baad **time aur space complexity bolo**, kyon aur kis cheez ke baare me (n kya hai). Asli me maine **doubling test** chalaya: **O(n^2) loop n = 2000, 4000, 8000 par 3.36, 13.35, 54.66 ms (har baar ~4x)**; **sort n = 10 lakh, 20 lakh, 40 lakh par 104.2, 218.9, 410.2 ms (~2x)**; **linear sum 0.80, 1.93, 3.03 ms**. Ye dikhata ki **n do guna karne par time kitna badhta, wahi Big-O ka matlab.**`,
  points:[
    `**Kya bolein:** **"Time O(n log n) (sort ke karan), space O(n) (naya array)", aur n kya hai ye bhi.**`,
    `**Doubling se samjho:** **n do guna karne par time ~2x to linear, ~4x to O(n^2).**`,
    `**Asli (O(n^2)):** **do loop, n = 2000: 3.36 ms, n = 4000: 13.35 ms, n = 8000: 54.66 ms (1999000, 7998000, 31996000 jodiyan).** **Har baar ~4x.**`,
    `**Asli (sort):** **n = 10,00,000: 104.2 ms; 20,00,000: 218.9 ms; 40,00,000: 410.2 ms.** **~2x (n log n me thoda zyada).**`,
    `**Asli (linear):** **ek loop me sum: 0.80, 1.93, 3.03 ms (n 10 lakh, 20 lakh, 40 lakh).** **Chhote time par noise zyada.**`,
    `**Space bolna:** **extra memory (input ke alawa) kitni: O(1), O(n), O(depth).** **Recursion ka stack bhi ginti me.**`,
    `**Udaharan:** **Two Sum hash: time O(n), space O(n).** **Sort + do pointers: time O(n log n); main ne copy sort ki, isliye extra space O(n) (in-place sort par O(1) extra, sort ka apna stack alag).**`,
    `**Average aur worst case:** **hash O(1) average, worst me kharab; quicksort average O(n log n), worst O(n^2).** **Jo lagu ho wo bolo.**`,
    `**Constant ko bhulo mat:** **Big-O chhupata hai ki hash ka constant bada hota (asli: n = 10 lakh par hash 377.0 ms, sort + pointers 98.6 ms Two Sum me).**`,
    `**Interviewer ke sawal:** **"Aur behtar ho sakta?" ke liye taiyaar raho: kaunsa trade-off.**`,
    `**Galtiyan:** (1) **Complexity bolna hi bhool jaana.** (2) **Space ko ignore karna.** (3) **n ka matlab na batana (do inputs ho to m aur n).** (4) **Recursion stack ginti me na lena.** (5) **Sirf average bolna jab worst case maayne rakhe.** (6) **Big-O ko asli speed samajhna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (doubling)
// O(n^2) double loop: n=2000 3.36 ms | 4000 13.35 ms | 8000 54.66 ms   (~4x per doubling)
// sort: n=1e6 104.2 ms | 2e6 218.9 ms | 4e6 410.2 ms                    (~2x)
// linear sum: 0.80 ms | 1.93 ms | 3.03 ms

// bolne ka saancha:
// "Time O(n log n) kyunki sort; space O(n) kyunki copy.  n = array ki length."`, note:NOTE},
  mistakes:[
    `**Space complexity bolna bhool jaana.** Hash wale tareeke me O(n) extra space hoti hai; ye trade-off ka hissa hai.`,
    `**Big-O ko asli speed maan lena.** Asli me Two Sum n = 10 lakh par O(n) hash 377.0 ms aur O(n log n) sort + pointers 98.6 ms.`],
  quiz:[
    {q:`n do guna karne par O(n^2) ka time?`, a:`**~4x (asli 3.36 se 13.35 se 54.66 ms).**`},
    {q:`Complexity me kya bolein?`, a:`**Time aur space, aur n ka matlab.**`}],
  recap:`Kya bolein, doubling, O(n^2) (asli), sort (asli), linear (asli), space, udaharan, average/worst, constant, interviewer ke sawal, galtiyan.`,
  can:[`Code ki time aur space complexity bol sakte ho.`, `Doubling se complexity ka andaza laga sakte ho.`]},

{ i:7, icon:'message', title:'Interview: Walk me through your approach to a problem you have not seen before.',
  hook:`Ye **interview** ka reading-page hai: "ek naya sawal jo pehle nahi dekha, uska approach batao." Jawab ka dhancha: **UMPIRE ke kadam, brute pehle, pattern pehchano, edge cases, think aloud, test, complexity.** Ek sawal par chalaya: **Longest Consecutive Sequence** (unsorted array me sabse lambi lagatar sequence). Asli: **brute, hash-set, sort teeno 3000 random cases par barabar (0 mismatch)**; **n = 10 lakh par hash-set 301.3 ms, sort 101.7 ms.** Ye ek **tayyari ka khaka** hai; asli interview ka sawal aur interviewer alag honge, kisi result ki guarantee nahi.`,
  points:[
    `**Pehle sunna:** **sawal ko doharao aur example do: "[100, 4, 200, 1, 3, 2] me 1, 2, 3, 4 lagatar, lambai 4."**`,
    `**Poochho:** **"duplicates ho sakte? negative? khali array? n kitna bada?"** **(Edge cases page.)**`,
    `**Brute bolo:** **har number se aage ginte jaao (x, x + 1, x + 2 ... maujood?).** **Jaanch me wahi sequence baar-baar ginti, isliye dheema (sabse lambi lagatar sequence ho to O(n^2) tak).**`,
    `**Pattern socho:** **"lagatar" aur "unsorted": sort ya hash-set.**`,
    `**Behtar 1 (sort):** **sort karo, duplicates hatao, lagatar run ginte jao.** **O(n log n) time.**`,
    `**Behtar 2 (hash-set):** **set me sab daalo; sirf wahi x se gino jiska x - 1 set me na ho (run ka shuru).** **Har element ek baar run me aata, O(n) average.**`,
    `**Asli sahi (3000 random, n <= 12, values -6..12):** **brute, hash-set aur sort teeno ka jawab barabar: 0 mismatch.**`,
    `**Asli time (n = 10 lakh, values 0 se 30 lakh ke andar, jawab 11):** **hash-set 301.3 ms; sort + unique + run 101.7 ms.** **Interview me bolo ki Big-O me hash behtar, par practice me sort bhi tez nikal sakta.**`,
    `**Trade-off bolo:** **hash-set O(n) extra space; sort ko kam extra space (in-place) par O(n log n).**`,
    `**Test aur complexity:** **example trace; [], [5], sab barabar, negative; phir "time O(n) average (hash) ya O(n log n) (sort), space O(n)".**`,
    `**Galtiyan:** (1) **Seedha code.** (2) **Hash-set me har element se ginti (O(n^2) ban jaata).** (3) **Duplicates sort ke baad na hatana (run gadbad).** (4) **Edge case na pucha.** (5) **Complexity na batayi.** (6) **Sochna ki ye jawab hi asli interview me aayega (aap ka sawal alag hoga).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (interview ka khaka; asli sawal alag ho sakta)
// longest consecutive: brute / hash / sort agree 3000 : mismatch 0
// n=1e6 (values < 3e6): hash-set 301.3 ms (len 11) | sort 101.7 ms (len 11)

int longestConsecutive(const vector<int>& a) {
    unordered_set<int> S(a.begin(), a.end());
    int best = 0;
    for (int x : S) if (!S.count(x - 1)) {         // run ka shuru
        int y = x; while (S.count(y + 1)) y++;
        best = max(best, y - x + 1);
    }
    return best;
}`, note:NOTE},
  mistakes:[
    `**Naye sawal par seedha code likhna.** Pehle example, edge cases, brute, phir behtar; chhe kadam ka dhancha.`,
    `**Hash-set me har element se aage ginti karna.** Sirf run ke shuru (x - 1 set me na ho) se ginti karo; warna O(n^2).`],
  quiz:[
    {q:`Naye sawal ka pehla kadam?`, a:`**Sawal samjho: doharao, example hal karo, edge cases pucho.**`},
    {q:`Longest Consecutive me hash-set ki chaal?`, a:`**Sirf wahi x se ginti jiska x - 1 set me nahi.**`}],
  recap:`Sunna, poochho, brute, pattern, sort, hash-set, sahi (asli), asli time, trade-off, test aur complexity, galtiyan.`,
  can:[`Naye sawal par tareeke se jawab de sakte ho.`, `Longest Consecutive Sequence tino tareeke se hal kar sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
