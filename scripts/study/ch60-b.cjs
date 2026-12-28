// Stage 4.4 · Chapter c4-4-3 Recursion & Backtracking · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'backtracking-template-choose-explore-unchoose-undo', icon:'undo', title:'Backtracking template — choose, explore, unchoose (undo)',
  hook:`Backtracking = **ek vikalp chuno, aage explore karo, phir chuna hua WAPAS hatao (undo) aur agla vikalp aazmao.** Jaise **bhool-bhulaiya: galat gali se wapas aao.** Asli me **subsets me unchoose (pop_back) bhoolne par {1,2,3} ke output ki lambaiyan 0 1 2 3 4 5 6 7 aayi (sahi: 0 1 1 2 1 2 2 3).**`,
  points:[
    `**Teen kadam:** **choose (cur me daalo), explore (recursion), unchoose (cur se nikaalo).** **Unchoose isliye ki agle vikalp ke liye state saaf ho.**`,
    `**Template:** [[void bt(state) { if (done) { save; return; } for (option : options) { choose; bt(next); unchoose; } }]]`,
    `**State kya hota:** **abhi tak ka chuna hua (cur), aur kitna baaki (index/remaining).** **Ek hi cur vector sab calls me share hota.**`,
    `**Asli bug demo:** **subsets of {1,2,3} me pop_back bhoolne par cur badhta hi gaya.** **Saved outputs ki lambaiyan: 0 1 2 3 4 5 6 7 (sahi: 0 1 1 2 1 2 2 3).**`,
    `**Save karte waqt copy:** **cur ko seedha out me push_back karne se copy banti (C++ vector).** **Java me new ArrayList(cur) zaroori (reference).** **(Java yahan nahi chala; verify karo.)**`,
    `**Base case:** **jab ek poora jawab ban gaya (size == k, index == n, sum == target).**`,
    `**Pruning:** **jab pata chal jaaye ki is raaste se jawab nahi milega to wahin ruk jao.** **Backtracking ki asli taqat (aage ke pages me asli numbers).**`,
    `**Brute force se fark:** **brute force sab banakar baad me check; backtracking beech raaste me hi galat raasta chhod deta.**`,
    `**Tree roop:** **har level par ek faisla; patte = poore jawab.** **Subsets: 2^n patte; permutations: n!.**`,
    `**Complexity:** **jawab ki sankhya x har jawab ka kaam.** **Subsets O(n * 2^n), permutations O(n * n!).**`,
    `**Visited array vs swap:** **permutations me used[] ya swap; dono "choose/unchoose" hi hain.**`,
    `**Galtiyan:** (1) **Unchoose bhoolna (asli: outputs bigad gaye).** (2) **cur ko bina copy kiye save karna (Java/Python).** (3) **Base case me return bhoolna.** (4) **Pruning shart galat (jawab chhoot jaate).** (5) **Global state reset na karna.** (6) **Loop ki seema (start index) galat se duplicate jawab.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// subsets of {1,2,3} with pop_back forgotten : output sizes 0 1 2 3 4 5 6 7 (sahi: 0 1 1 2 1 2 2 3)

void bt(vector<int>& a, int i, vector<int>& cur, vector<vector<int>>& out) {
    if (i == (int)a.size()) { out.push_back(cur); return; }   // poora jawab: copy save
    bt(a, i + 1, cur, out);              // a[i] mat lo
    cur.push_back(a[i]);                 // choose
    bt(a, i + 1, cur, out);              // explore
    cur.pop_back();                      // unchoose (zaroori)
}`, note:NOTE},
  mistakes:[
    `**Unchoose (pop_back) bhool jaana.** Asli me subsets ke outputs ki lambaiyan 0 1 2 3 4 5 6 7 aayi jabki sahi 0 1 1 2 1 2 2 3 thi.`,
    `**Java/Python me cur ko bina copy kiye result me daalna.** Wahi list baad me badalti rehti aur saare jawab ek jaise ho jaate; copy banao.`],
  quiz:[
    {q:`Backtracking ke teen kadam?`, a:`**Choose, explore (recursion), unchoose (undo).**`},
    {q:`Unchoose kyon?`, a:`**Taaki agle vikalp ke liye state saaf rahe; bhoolne par asli bug: outputs bigad gaye.**`}],
  recap:`Teen kadam, template, state, asli bug, save copy, base case, pruning, brute se fark, tree, complexity, visited/swap, galtiyan.`,
  can:[`Backtracking ka choose-explore-unchoose template likh sakte ho.`, `Unchoose bhoolne ka asar asli demo se samjha sakte ho.`]},

{ i:4, slug:'subsets-power-set-2-subsets-include-exclude-each-element', icon:'layers', title:'Subsets — power set — 2ⁿ subsets — include/exclude each element',
  hook:`n elements ke subsets = **2^n** (har element ya lo ya chhodo). Asli me **n = 0..12 par ginti 2^n aur sab alag**; **n = 24 par bitmask loop 30.7 ms, recursion 116.5 ms (sirf ginti)**; aur **Subsets II (duplicate wale) 3000 random par bitmask-set brute se 0 mismatch.**`,
  points:[
    `**Include/exclude:** **har element par do vikalp: lo ya na lo.** **n elements: 2 x 2 x ... = 2^n.**`,
    `**Recursion:** **bt(i): i == n to save; warna bt(i + 1) (na lo), phir push, bt(i + 1), pop (lo).**`,
    `**Doosra tareeka (loop se):** **har node par out me cur save, phir i se aage ke elements me se ek ek chuno.** **Subsets II me yahi kaam aata.**`,
    `**Asli sahi hai:** **n = 0..12 par subsets ki ginti 2^n aur sab ke sab alag (set se jaanch): 0 bad.**`,
    `**Bitmask tareeka:** **0 se 2^n - 1; bit i on to element i lo.** **Iterative, saaf.**`,
    `**Asli time (sirf ginti, store nahi):** **n = 20: 2^20 = 10,48,576 subsets; bitmask 1.7 ms, recursion 7.6 ms.** **n = 24: 1,67,77,216; bitmask 30.7 ms, recursion 116.5 ms.**`,
    `**Seekh:** **bitmask ~4x tez (function call kharcha nahi), par recursion pruning ke saath lachila (agle pages).** **n ~ 20-25 se upar 2^n ka matlab nahi.**`,
    `**Subsets II (duplicate):** **sort karo; loop me i > start aur a[i] == a[i - 1] par skip.** **Same level par barabar value dobara nahi.**`,
    `**Asli sahi hai (Subsets II):** **3000 random (n 0-7, values 0-3) par sort+skip aur bitmask-set brute ke jawab ka set barabar, koi repeat nahi: 0 mismatch.**`,
    `**Skip ki shart kyon i > start:** **i == start par pehli baar le rahe; usse pichhla element upar ke level ne chuna.** **i > start par sirf same level ka dohrav roka jaata.**`,
    `**Memory:** **saare subsets store karna O(n * 2^n).** **Sirf ginna ho to store mat karo.**`,
    `**Galtiyan:** (1) **Duplicate me skip i > 0 rakhna (galat jawab chhoot jaate).** (2) **Sort bhoolna (skip kaam nahi karta).** (3) **Unchoose bhoolna.** (4) **Khaali subset ko na gina.** (5) **n bahut bada (2^n).** (6) **cur ko bina copy save karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=0..12 count == 2^n and distinct : bad 0 ; Subsets II vs bitmask-set brute 3000 : mismatch 0
// n=20 : bitmask 1.7 ms | recursion 7.6 ms ; n=24 : 30.7 ms | 116.5 ms (count only)

void subsetsII(vector<int>& a, int start, vector<int>& cur, vector<vector<int>>& out) {   // a sorted
    out.push_back(cur);                                   // har node ek subset
    for (int i = start; i < (int)a.size(); i++) {
        if (i > start && a[i] == a[i - 1]) continue;      // same level ka dohrav skip
        cur.push_back(a[i]);
        subsetsII(a, i + 1, cur, out);
        cur.pop_back();
    }
}`, note:NOTE},
  mistakes:[
    `**Subsets II me skip shart i > 0 rakhna.** i > start hona chahiye; i > 0 se aise subsets bhi chhoot jaate jisme barabar values saath leni hain.`,
    `**Sort kiye bina duplicate skip lagana.** Barabar values paas-paas nahi hongi to a[i] == a[i - 1] kaam nahi karta.`],
  quiz:[
    {q:`n elements ke kitne subsets?`, a:`**2^n (har element lo ya chhodo).**`},
    {q:`Subsets II me duplicate kaise rokein?`, a:`**Sort karo; loop me i > start aur a[i] == a[i - 1] par skip.**`}],
  recap:`Include/exclude, recursion, loop tareeka, sahi (asli), bitmask, asli time, seekh, Subsets II, Subsets II sahi, skip shart, memory, galtiyan.`,
  can:[`Subsets (aur duplicate wale) backtracking se likh sakte ho.`, `Bitmask aur recursion me asli numbers se chunav kar sakte ho.`]},

{ i:5, slug:'permutations-n-permutations-swap-at-each-position', icon:'shuffle', title:'Permutations — n! permutations — swap at each position',
  hook:`n alag elements ki **n!** permutations. Do tareeke: **swap-at-position** (index i par baaki me se ek laakar swap) aur **used[] array.** Asli me **n = 10 par 36,28,800 permutations: swap-recursion 28.5 ms, std::next_permutation 11.0 ms**; **Permutations II (duplicate) 3000 random par next_permutation set se 0 mismatch**; aur **{1,1,2,2,3} ki 30 permutations (5!/(2!2!1!) = 30).**`,
  points:[
    `**Swap tareeka:** **index i par j = i..n-1 me se har ek ko a[i] se swap, bt(i + 1), wapas swap.** **i == n par ek permutation.**`,
    `**used[] tareeka:** **cur me ek ek element daalo jo abhi tak use na hua; used[i] = true, recursion, false.** **Output kram sorted (agar input sorted).**`,
    `**Asli ginti:** **n = 8: 40,320 (n!).** **n = 10: 36,28,800.** **Teeno tareeke (swap, next_permutation, used[]) ki ginti barabar.**`,
    `**Asli time:** **n = 8: swap 0.3 ms, next_permutation 0.1 ms, used[] sab store karke 3.1 ms.** **n = 10: swap-recursion 28.5 ms; next_permutation 11.0 ms.**`,
    `**std::next_permutation:** **sorted se shuru karke lexicographic kram me agli; do-duplicate bhi sambhalta.** **Interview me khud likhne ko bola jaata.**`,
    `**Time:** **O(n * n!)** **(har permutation ka copy/kaam n).** **n = 12 se upar bahut bhaari (47.9 crore).**`,
    `**Permutations II (duplicate):** **sort; used[] ke saath: agar a[i] == a[i - 1] aur used[i - 1] false to skip.** **Isse barabar values ka ek hi kram aata.**`,
    `**Asli sahi hai:** **3000 random (n 0-6, values 0-2) par used[]-skip aur next_permutation ke set ka set barabar, koi repeat nahi: 0 mismatch.**`,
    `**Asli ginti formula:** **{1,1,2,2,3}: 30 permutations = 5! / (2! * 2! * 1!).**`,
    `**Swap me duplicate:** **swap tareeke me duplicate sambhalna mushkil (kram bigadta); Permutations II ke liye used[] saaf.**`,
    `**k-permutations:** **n me se k chunna aur kram: n! / (n - k)!.** **Recursion depth k par ruk.**`,
    `**Galtiyan:** (1) **Swap wapas karna bhoolna.** (2) **Duplicate me used[i - 1] ki shart ulti.** (3) **Sort bhoolna.** (4) **n bada (n!).** (5) **Result me cur ki copy na banana.** (6) **Permutations aur combinations ka ulajhna (kram matter karta).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=10 : n!=3,628,800 ; swap-recursion 28.5 ms | next_permutation 11.0 ms ; n=8 used[] storing all 40,320 : 3.1 ms
// Permutations II (sorted, used[] skip) vs next_permutation set 3000 : mismatch 0 ; {1,1,2,2,3} -> 30

void permute(vector<int>& a, vector<char>& used, vector<int>& cur, vector<vector<int>>& out) {   // a sorted
    if (cur.size() == a.size()) { out.push_back(cur); return; }
    for (int i = 0; i < (int)a.size(); i++) {
        if (used[i]) continue;
        if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;   // duplicate skip
        used[i] = 1; cur.push_back(a[i]);
        permute(a, used, cur, out);
        cur.pop_back(); used[i] = 0;
    }
}`, note:NOTE},
  mistakes:[
    `**Permutations II me used[i - 1] ki shart ulti lagana.** Sahi shart: a[i] == a[i - 1] aur used[i - 1] false; asli {1,1,2,2,3} par 30 permutations aani chahiye.`,
    `**Swap karke wapas swap na karna.** Array bigad jaata aur agle vikalp galat se shuru hote.`],
  quiz:[
    {q:`n alag elements ki permutations?`, a:`**n! (n = 10 par 36,28,800).**`},
    {q:`{1,1,2,2,3} ki kitni?`, a:`**5! / (2! * 2! * 1!) = 30 (asli me bhi 30 mili).**`}],
  recap:`Swap tareeka, used[], asli ginti, asli time, next_permutation, time, Permutations II, sahi (asli), formula, swap me duplicate, k-permutations, galtiyan.`,
  can:[`Permutations (aur duplicate wale) backtracking se likh sakte ho.`, `Duplicate me ginti ka formula bata sakte ho.`]},
];
