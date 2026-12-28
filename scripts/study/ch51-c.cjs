// Stage 4.3 · Chapter c4-3-1 Arrays & Strings · topics 5-6
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chala, sample aur random-brute jaanch hai.';
module.exports = [
{ i:5, slug:'two-pointer-on-strings-reverse-words-valid-palindrome-ii', icon:'repeat', title:'Two-pointer on strings — reverse words, valid palindrome II',
  hook:`Two pointers ka **string roop**: **shabd ulta karna (reverse words)** aur **ek akshar hatakar palindrome (valid palindrome II).** Asli me **valid palindrome II: 5000 random jaanch me brute se 0 mismatch**, aur **sirf ek taraf ka akshar hatane wala "aadha" tareeka 480/5000 jagah galat.**`,
  points:[
    `**Reverse Words in a String:** **"  the sky   is blue " -> "blue is sky the" (aage-peeche ke aur beech ke bahut spaces hat jaate, ek space).** **Asli natija: [blue is sky the].**`,
    `**Tareeka 1 (asaan):** **shabd alag karo (stringstream / split), vector ko ulta karo, ek space se jodo.** **O(n) time, O(n) space.**`,
    `**Tareeka 2 (in-place, two pointers):** **(a) poori string ulta karo; (b) fir shabd-shabd karke har shabd ko seedha karo, aur saath me extra spaces hata kar sahi jagah (write pointer) likho.** **O(n) time, O(1) extra (mutable string me).** **Asli me dono tareeke ka natija barabar (match = 1).**`,
    `**Do pointers ka role:** **read pointer i shabd dhoondta, write pointer w saaf string banata (pichhle chapter ka slow/fast jaisa).** **Shabd ke bahar jaate hi (st, w) range reverse.**`,
    `**Python/Java me string immutable:** **in-place nahi (copy banti); C++ string mutable.** **Java me char array ya StringBuilder.**`,
    `**Valid Palindrome (I):** **sirf akshar/ank, case ignore, do pointers.** **O(n), O(1).** **Dhyan: isalnum, tolower.**`,
    `**Valid Palindrome II (ek akshar hata sakte ho):** **normal do pointers; pehla mismatch mile to dono ko try karo: s[l] hata ke (l+1..r) palindrome? ya s[r] hata ke (l..r-1)? koi bhi ek to haan.** **Asli: aba = haan, abca = haan, abc = nahi.**`,
    `**Sirf EK taraf try karna galat (asli):** **mismatch par sirf "baayen wala hatao" try karne wala version 5000 random jaanch me 480 me galat.** **Dono option zaroori.**`,
    `**Sahi hone ka saboot (asli):** **5000 random chhoti string (a, b, c, n <= 9): dono-option version brute (har ek akshar hata kar check) se 0 mismatch.**`,
    `**Complexity:** **O(n) time (mismatch ke baad sirf ek baar dono sub-range jaanchi jaati, har ek O(n)), O(1) space.** **Kul ~3n tak, phir bhi O(n).**`,
    `**Aur is pattern ke sawal:** **Reverse String, Reverse Words in String III (har shabd ke andar ulta), Valid Palindrome (I), Longest Palindromic Substring (expand), Remove Duplicates from String, Backspace String Compare (peeche se do pointer).**`,
    `**Edge cases:** **sirf spaces, shuru/ant me spaces, ek shabd, khali string, bahut saare spaces ke beech, ek akshar.**`,
    `**Galtiyan:** (1) **Shuru/ant ke spaces par extra space chhod dena.** (2) **Valid Palindrome II me sirf ek option try karna (480/5000 galat).** (3) **Sub-range check me galat range (l+1..r aur l..r-1).** (4) **Reverse words me shabd ke andar bhi ulta kar dena.** (5) **Case-sensitivity aur non-alnum ka dhyan na rakhna.** (6) **Immutable string wali language me "in-place" ka daawa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// "  the sky   is blue " -> [blue is sky the] ; in-place version bhi wahi (match)
// validPalindrome2: aba=true abca=true abc=false ; 5000 random: 0 mismatch vs brute
// sirf-ek-option wala version : 480 / 5000 galat

bool isp(const string& s, int l, int r) { while (l < r) { if (s[l++] != s[r--]) return false; } return true; }
bool validPalindromeII(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) return isp(s, l + 1, r) || isp(s, l, r - 1);
        l++; r--;
    }
    return true;
}

// reverse words in-place: poori string reverse, phir har shabd reverse + spaces saaf
reverse(t.begin(), t.end());
int n = t.size(), i = 0, w = 0;
while (i < n) {
    if (t[i] == ' ') { i++; continue; }
    if (w) t[w++] = ' ';
    int st = w;
    while (i < n && t[i] != ' ') t[w++] = t[i++];
    reverse(t.begin() + st, t.begin() + w);
}
t.resize(w);`, note:NOTE},
  mistakes:[
    `**Valid Palindrome II me mismatch par sirf ek taraf ka akshar hatakar dekhna.** Asli me aisa version 5000 me 480 jaanch me galat nikla; dono option (l+1..r aur l..r-1) try karo.`,
    `**Reverse Words me shuru/ant ke ya beech ke extra spaces chhod dena.** Write pointer se ek hi space rakho aur ant me resize karo.`],
  quiz:[
    {q:`Reverse Words in-place O(1) space kaise?`, a:`**Poori string ulta, phir har shabd ulta, saath me write pointer se extra spaces hatao.** O(n) time.`},
    {q:`Valid Palindrome II me mismatch par kya?`, a:`**Dono option check karo: s[l] hatao (l+1..r) ya s[r] hatao (l..r-1); koi ek palindrome ho to true.** Ek hi option par asli me 480/5000 galat.`}],
  recap:`Reverse words (asaan aur in-place), do pointers ka role, immutable string, valid palindrome I, II, ek option galat (asli), saboot, complexity, aur sawal, edge cases, galtiyan.`,
  can:[`Reverse Words in-place likh sakte ho.`, `Valid Palindrome II dono option ke saath sahi likh sakte ho.`]},

{ i:6, slug:'practice-rotate-image-spiral-matrix-word-search-jump-game-trapping-rain-water', icon:'target', title:'Practice: Rotate Image, Spiral Matrix, Word Search, Jump Game, Trapping Rain Water',
  hook:`Paanch mashhoor sawal, **pehchaan, dhaancha, asli jaanch aur mulakat ka jawab.** **Maine paanchon ko g++ 13.3 par sample aur brute se jaancha:** **rotate 3x3 sahi, spiral 2000 random me 0 galat, word search ABCCED/SEE haan, ABCB nahi, jump game greedy vs DP 5000 me 0 mismatch, rain water 6 aur 9.** **Aur ek dar wali baat: Word Search worst case 6x6 me 349 crore DFS calls.**`,
  points:[
    `**Sach pehle:** **LeetCode ka asli judge maine nahi chalaya.** **Sab sample aur apni random brute-jaanch par hai; aap LeetCode par khud submit karo.**`,
    `**Sawal 1 — Rotate Image:** **n x n ko 90° clockwise in-place.** **Transpose + har row reverse.** **O(n²), O(1).** **Asli: 3x3 (1..9) -> {7,4,1},{8,5,2},{9,6,3}; n=2000 par 5.11 ms.**`,
    `**Sawal 2 — Spiral Matrix:** **chaar seema (top, bottom, left, right) aur do "agar" check.** **O(mn).** **Asli: 3x4 -> 1 2 3 4 8 12 11 10 9 5 6 7; 2000 random aakaar me har cell ek baar.**`,
    `**Sawal 3 — Word Search:** **grid me shabd (4 dishaon me, ek cell ek baar).** **Backtracking DFS: cell ko mark (#), char milne par chaaron taraf, wapasi par restore.** **Asli (LeetCode sample): ABCCED haan, SEE haan, ABCB nahi.**`,
    `**Word Search ka darawna worst case (asli):** **sab 'A' ka grid aur shabd (n²-1) 'A' + 'B' (mil hi nahi sakta).** **4x4: 1,11,856 DFS calls; 5x5: 1,22,07,101; 6x6: 3,49,11,24,340 (349 crore).** **Yaani ~O(mn x 3^L) type, bahut tezi se badhta.** **Jab shabd mil jaata (5x5, A^24) to sirf 41 calls (dhyan: mila hua case sasta).**`,
    `**Word Search ke bachaav:** **shuru me akshar-ginti check (shabd ke akshar grid me hain?), kam aam akshar se shuru karna (shabd ulta), ya trie (kai shabd).** **Yeh pruning mulakat me bolo.** **(Is page me inka time asli nahi napa; verify karo.)**`,
    `**Sawal 4 — Jump Game:** **har index par a[i] tak jump; aakhir tak pahunch sakte?** **Greedy: far = sabse door pahunchne wala index; i > far to nahi.** **O(n), O(1).** **Asli: {2,3,1,1,4} haan; {3,2,1,0,4} nahi.**`,
    `**Jump Game ki jaanch (asli):** **greedy vs DP: 5000 random array (n <= 10, values 0..3) me 0 mismatch.** **n=10 lakh (sab 1): greedy 10,00,000 kadam, 1.81 ms.** **DP n=20,000 (bade jump) par 19,99,90,000 kadam, 86.7 ms (DP O(n x jump)).**`,
    `**Jump Game II (min jumps):** **"abhi ki seema (cur) aur sabse door (far)"; i == cur par jump++, cur = far.** **Asli {2,3,1,1,4}: 2 jumps.**`,
    `**Sawal 5 — Trapping Rain Water:** **har index par paani = min(left max, right max) - h[i].** **Do pointers: chhoti taraf se chalo, us taraf ka max yaad rakh ke paani jodo.** **O(n), O(1).** **Asli: {0,1,0,2,1,0,1,3,2,1,2,1}: 6; {4,2,0,3,2,5}: 9.**`,
    `**Rain water ke 4 tareeke (asli):** **brute O(n²), prefix/suffix max arrays O(n) space, two pointers O(1) space, monotonic stack.** **n=16000 (0..999): brute 25,60,16,000 ops, 158.7 ms; prefix 0.138 ms; two pointers 0.033 ms (15,999 kadam); stack 0.176 ms; sab ka paani 7,973,594 barabar.** **Random 5000 jaanch me 2ptr vs brute 0 mismatch.**`,
    `**Pehchaan ek-ek line me:** **matrix ghumana: transpose + reverse.** **Spiral: seemayein.** **Shabd grid me: DFS backtracking.** **"pahunch sakte?": greedy far.** **Paani: do pointers (ya stack).**`,
    `**Zubani jawab (Trapping Rain Water):** **"Brute har index par left/right max O(n²). Prefix aur suffix max arrays se O(n), par O(n) space. Do pointers: jis taraf ki deewar chhoti, usi taraf ka max us index ka bottleneck hai, isliye us taraf paani jodkar aage badho. O(n), O(1). n=16000 par 4 tareeke ka paani barabar, aur 5000 random par brute se milaya."**`,
    `**Galtiyan:** (1) **Sirf sample chalakar "ho gaya".** (2) **Word Search me cell restore na karna.** (3) **Jump Game me DP O(n²) likhna jab greedy kaafi.** (4) **Rain water me chhoti taraf ka max update na karna.** (5) **Spiral me ek row/column ka case chhodna.** (6) **Is page ke numbers ko LeetCode ka accept samajhna.**`
  ],
  code:{demo:false, src:`// Maine chalaya (g++ 13.3 -O2): sample + random brute-jaanch. LeetCode judge nahi chala.
// 1 Rotate Image 1..9 -> {7,4,1},{8,5,2},{9,6,3}
// 2 Spiral 3x4 -> 1 2 3 4 8 12 11 10 9 5 6 7 ; 2000 random: 0 failures
// 3 Word Search: ABCCED=1 SEE=1 ABCB=0
//   worst (sab 'A', shabd A^(n*n-1) + B): 4x4 111,856 ; 5x5 12,207,101 ; 6x6 3,491,124,340 DFS calls
// 4 Jump Game {2,3,1,1,4}=1 {3,2,1,0,4}=0 ; greedy vs DP random 5000: 0 mismatch
// 5 Rain water {0,1,0,2,1,0,1,3,2,1,2,1}=6 ; {4,2,0,3,2,5}=9 ; n=16000 : brute 158.7 ms, 2ptr 0.033 ms

bool dfs(int i, int j, int k) {
    if (k == (int)W.size()) return true;
    if (i < 0 || j < 0 || i >= R || j >= C || B[i][j] != W[k]) return false;
    char t = B[i][j]; B[i][j] = '#';
    bool f = dfs(i+1,j,k+1) || dfs(i-1,j,k+1) || dfs(i,j+1,k+1) || dfs(i,j-1,k+1);
    B[i][j] = t; return f;
}
int far = 0;                                   // jump game
for (int i = 0; i < n; i++) { if (i > far) return false; far = max(far, i + a[i]); }
int l = 0, r = n - 1, lm = 0, rm = 0, water = 0;   // rain water
while (l < r) {
    if (h[l] < h[r]) { lm = max(lm, h[l]); water += lm - h[l]; l++; }
    else             { rm = max(rm, h[r]); water += rm - h[r]; r--; }
}`, note:NOTE},
  mistakes:[
    `**Word Search me DFS ke baad cell ko restore na karna.** '#' mark wapas na hone par agle raaste galat dikhte; aur worst case (sab 'A') me 6x6 par 349 crore calls lagi, isliye pruning bhi bolo.`,
    `**Jump Game ko DP O(n x jump) se karna.** Asli me n=20,000 bade jump par 19,99,90,000 kadam (86.7 ms); greedy 10 lakh par 1.81 ms me.`],
  quiz:[
    {q:`Trapping Rain Water ka O(1) space tareeka?`, a:`**Do pointers: jis taraf ki deewar chhoti, us taraf ka max yaad rakh kar (max - h) jodo.** O(n), O(1); asli me n=16000 par 0.033 ms.`},
    {q:`Word Search ka worst case aur bachaav?`, a:`**Backtracking exponential (6x6 sab 'A' par 349 crore calls).** Bachaav: akshar-ginti pehle, kam aam akshar se shuru, trie (kai shabd).`}],
  recap:`Sach, rotate image, spiral, word search, worst case (asli), bachaav, jump game, jaanch, jump game II, rain water, 4 tareeke (asli), pehchaan, zubani jawab, galtiyan.`,
  can:[`Paanchon sawal pattern pehchan kar brute se optimized tak bol aur likh sakte ho.`, `Word Search ke exponential worst case aur pruning ko samjha sakte ho.`]},
];
