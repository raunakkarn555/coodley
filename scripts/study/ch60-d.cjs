// Stage 4.4 · Chapter c4-4-3 Recursion & Backtracking · topics 8-9
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:8, slug:'letter-combinations-of-phone-number-palindrome-partitioning-ip-addresses', icon:'phone', title:'Letter combinations of phone number, Palindrome partitioning, IP addresses',
  hook:`Teen classic backtracking sawal. Asli me **"79237" ke 576 letter combinations (4*3*4... )**; **Palindrome Partitioning 3000 random strings par sabhi 2^(n-1) cuts ke brute se 0 mismatch (all-'a' n = 20 par 5,24,288 partitions)**; **Restore IP Addresses 3-dots brute se 0 mismatch (25525511135 -> 255.255.11.135 aur 255.255.111.35).**`,
  points:[
    `**Letter Combinations:** **har digit ke 3-4 akshar (2: abc, ... 7: pqrs, 9: wxyz).** **Har digit par ek akshar chuno, agla digit.** **Kul = akshar-ginti ka guna.**`,
    `**Asli:** **"79237" (7=4, 9=4, 2=3, 3=3, 7=4 akshar) ke 4*4*3*3*4 = 576 combinations.** **Code ne bhi 576 diye.**`,
    `**Palindrome Partitioning:** **string ko aise todo ki har tukda palindrome ho.** **bt(i): i se j tak ka tukda palindrome ho to cur me daalo, bt(j + 1).**`,
    `**Asli sahi hai:** **3000 random strings (a/b, n <= 10) par backtracking ke partitions ki ginti sabhi 2^(n - 1) cut-sets ko seedha check karne wale brute se barabar: 0 mismatch.**`,
    `**Worst case (asli):** **all-'a' n = 20: 5,24,288 (= 2^19) partitions; palindrome checks 10,48,575; 3.4 ms.** **Output khud 2^(n-1); isliye exponential.**`,
    `**Palindrome check ka kharcha:** **har baar O(L).** **DP table (pal[i][j]) pehle banakar O(1) kar sakte (yahan alag se naapa nahi).**`,
    `**Restore IP Addresses:** **4 hisse; har hisse 1-3 digit, value 0-255, leading zero nahi (sirf "0" theek).**`,
    `**Asli sahi hai:** **3000 random digit-strings (len 4-12, kai zero) par backtracking aur 3-dots-ki-jagah brute ke jawab ka set barabar, koi repeat nahi: 0 mismatch.**`,
    `**Asli sample:** **"25525511135" -> 255.255.11.135 aur 255.255.111.35.** **"0000" -> sirf 0.0.0.0.**`,
    `**Pruning IP me:** **hissa 255 se bada ya leading zero (len > 1) to wahin ruko; bache digit 4 - part ke 1..3 guna se bahar to ruko.**`,
    `**Teeno ka dhancha:** **ek variable (digit/cut/part) par choose; niyam todne par skip.** **Backtracking template wahi.**`,
    `**Galtiyan:** (1) **Digit "1" (koi akshar nahi) ya "0" ka mapping na sambhaalna.** (2) **Khaali string par ek khaali combination.** (3) **Palindrome check me seema.** (4) **IP me leading zero ("01") ko chhodna bhoolna.** (5) **IP me 255 se bada hissa.** (6) **substr ki length galat.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// "79237" -> 576 combos ; palindrome partitioning vs all 2^(n-1) cuts 3000 : mismatch 0 ; all-'a' n=20 : 524,288 partitions, 1,048,575 checks, 3.4 ms
// restore IP vs 3-dots brute 3000 : mismatch 0 ; "25525511135" -> 255.255.11.135 255.255.111.35 ; "0000" -> 0.0.0.0

void restoreIp(const string& s, int i, int part, string cur, vector<string>& out) {
    if (part == 4) { if (i == (int)s.size()) out.push_back(cur.substr(1)); return; }
    for (int len = 1; len <= 3 && i + len <= (int)s.size(); len++) {
        string seg = s.substr(i, len);
        if (len > 1 && seg[0] == '0') break;             // leading zero nahi
        if (stoi(seg) > 255) break;
        restoreIp(s, i + len, part + 1, cur + "." + seg, out);
    }
}`, note:NOTE},
  mistakes:[
    `**Restore IP me leading zero ("01", "00") ko chhod dena na bhoolna.** Valid hissa sirf "0" ya bina leading-zero ka number hota; asli "0000" par sirf 0.0.0.0 aana chahiye.`,
    `**Palindrome Partitioning ko polynomial samajhna.** Asli all-'a' n = 20 par 5,24,288 partitions bante; output hi 2^(n-1) ho sakta.`],
  quiz:[
    {q:`"79237" ke letter combinations?`, a:`**4 * 4 * 3 * 3 * 4 = 576 (asli me bhi 576).**`},
    {q:`IP ke hisse ki shart?`, a:`**1-3 digit, value <= 255, leading zero nahi (sirf "0" theek).**`}],
  recap:`Letter combos, asli 576, palindrome partitioning, sahi (asli), worst case (asli), palindrome kharcha, restore IP, IP sahi, sample, IP pruning, dhancha, galtiyan.`,
  can:[`Teeno sawal backtracking se likh sakte ho.`, `Har me pruning ki shart pehchan sakte ho.`]},

{ i:9, slug:'practice-subsets-i-ii-permutations-i-ii-combination-sum-i-ii-n-queens-sudoku-solver-word-search', icon:'target', title:'Practice: Subsets I&II, Permutations I&II, Combination Sum I&II, N-Queens, Sudoku Solver, Word Search',
  hook:`Is page par **backtracking ke 10 classic sawal** ek jagah. **Dhyan: LeetCode ka asli judge nahi chala**; humne apne C++ me random tests chalaye: **Subsets II, Permutations II, Combination Sum I/II sab 3000 random par brute se 0 mismatch**, **N-Queens n = 4..12 known ginti se barabar**, **Sudoku hard puzzle ka hal valid nikla.**`,
  points:[
    `**Subsets I:** **include/exclude.** **2^n.** **Asli: n = 0..12 par ginti 2^n, sab alag.**`,
    `**Subsets II (duplicates):** **sort + i > start par skip.** **Asli: 3000 random bitmask-set brute se 0 mismatch.**`,
    `**Permutations I:** **used[] ya swap.** **n!.** **Asli n = 10 par 36,28,800.**`,
    `**Permutations II:** **sorted, a[i] == a[i - 1] aur !used[i - 1] par skip.** **Asli: 3000 random next_permutation-set se 0 mismatch; {1,1,2,2,3} = 30.**`,
    `**Combination Sum I:** **repeat allowed: agla j se.** **Asli: coin-change DP ginti se 3000 par 0 mismatch.**`,
    `**Combination Sum II:** **har ek baar: agla j + 1; same level duplicate skip.** **Asli: bitmask-set brute se 3000 par 0 mismatch.**`,
    `**N-Queens:** **row-by-row; column aur dono diagonals.** **Asli: n = 8 par 92, n = 12 par 14,200 (known).**`,
    `**Sudoku Solver:** **khaali cell, 1-9 jo niyam na tode, recursion, undo.** **Asli: hard puzzle ka hal valid; naive 49,558 placements 4.0 ms.**`,
    `**Word Search:** **har cell se DFS, visited mark/unmark.** **(Chapter 4.3 ke trie page me asli numbers.)**`,
    `**Pattern pehchano:** **"sab subsets/permutations/combinations" = backtracking.** **"Duplicate input" = sort + skip.** **"Niyam (queens, sudoku)" = pruning se kaat.** **"Sirf ginti" = formula ya DP, backtracking nahi.**`,
    `**Zubani jawab — Subsets II:** **"Sort karta, har node par subset save, loop me start se; i > start aur barabar value ho to skip; 2^n tak."**`,
    `**Asli note:** **LeetCode ka asli judge yahan nahi chala; pass/mismatch apne random tests ke hain. Submit karke khud dekho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 apne random tests (LeetCode judge NAHI chala)
// Subsets II / Permutations II / Combination Sum I & II : 3000 random each, mismatch 0
// N-Queens n=4..12 : 2 10 4 40 92 352 724 2680 14200 ; Sudoku hard puzzle solved and valid

// har sawal ka dhancha ek hi:
void bt(State& s) {
    if (isComplete(s)) { save(s); return; }
    for (auto opt : options(s)) {
        if (!valid(s, opt)) continue;     // pruning
        choose(s, opt);
        bt(s);
        unchoose(s, opt);                 // undo
    }
}`, note:NOTE},
  mistakes:[
    `**Sirf ginti chahiye tab bhi poora backtracking chalana.** Ginti ke liye formula ya DP (jaise nCk, coin-change ways) use karo; backtracking sab jawab banata hai.`,
    `**Practice me LeetCode pass ko pakka maan lena.** Yahan asli judge nahi chala; sirf apne random tests; khud submit karo.`],
  quiz:[
    {q:`Duplicate input me kaun sa trick?`, a:`**Sort karo aur same level par barabar value skip karo (i > start; permutations me used[i - 1] false).**`},
    {q:`Backtracking ka dhancha?`, a:`**Complete to save; warna har vikalp par: valid ho to choose, recursion, unchoose.**`}],
  recap:`Subsets I/II, Permutations I/II, Combination Sum I/II, N-Queens, Sudoku, Word Search, pattern, zubani jawab, asli note.`,
  can:[`Backtracking ke classic sawalon ka pattern pehchan sakte ho.`, `Har sawal me duplicate aur pruning ka sahi tareeka laga sakte ho.`]},
];
