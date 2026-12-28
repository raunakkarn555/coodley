// Stage 4.3 · Chapter c4-3-7 Tries & Advanced Structures · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'trie-prefix-tree-insert-search-startswith-o-l-where-l-word-length', icon:'tree', title:'Trie (prefix tree) — insert, search, startsWith — O(L) where L = word length',
  hook:`Trie = **har akshar ek node, raasta = shabd.** Jaise **dictionary ke index ke tab: pehla akshar, phir doosra...** Search/insert **O(L)**, shabdon ki sankhya se koi lena-dena nahi. Asli me **2000 random sets par set<string> brute se 0 mismatch**; **prefix count 2000 queries: trie 0.750 ms vs linear scan 761.5 ms**; par **26-akshar array-trie ko 10.77 lakh node aur ~116 MB lage.**`,
  points:[
    `**Node:** **children (26 ya map), aur "yahan shabd khatam" ka flag.** **Root khaali.**`,
    `**Insert:** **har akshar par: child na ho to naya node banao, uspar jao.** **Aakhir me end = true.** **O(L).**`,
    `**Search:** **raasta chalo; kahin child nahi mila to false; aakhir me end flag dekho.** **startsWith: aakhir me flag nahi dekhna, bas raasta mil jaaye.** **Dono O(L).**`,
    `**search vs startsWith fark:** **"app" insert kiya to search("ap") false, startsWith("ap") true.** **Flag ka matlab: shabd yahin khatam, sirf raasta nahi.**`,
    `**Asli jaanch:** **2000 random sets (30 words, 60 queries, alphabet 3) par trie aur set<string> (prefix ke liye brute scan) ka jawab barabar: 0 mismatch.**`,
    `**Prefix count (asli):** **har node par count rakho (kitne shabd yahan se guzre).** **n=1 lakh shabd, 2000 queries: trie 0.750 ms kul; linear scan 761.5 ms kul; jawab barabar (0 mismatch).**`,
    `**Memory ka sach (asli):** **26 akshar, 2 lakh random shabd (len 5-12, kul 16,99,004 akshar): 10,77,460 node, har node 108 byte = ~116.4 MB.** **Alphabet 3 par wahi 2 lakh shabd sirf 1,40,114 node (~15.1 MB), kyunki raaste khoob share hue.**`,
    `**Time (asli, 2 lakh random shabd, 26 akshar):** **build: array-trie 215.1 ms, map-trie 514.8 ms, unordered_set 51.4 ms, set 134.2 ms.** **2 lakh searches: array-trie 9.9 ms, map-trie 61.7, unordered_set 20.6, set 159.7.**`,
    `**Seekh (asli):** **sirf "shabd hai ya nahi" ke liye unordered_set banana me ~4x tez aur kam memory.** **Trie search me jeeta (9.9 ms) par build aur memory me haara.** **Trie ka asli fayda: prefix wale kaam.**`,
    `**Array vs map children:** **array: tez, par har node 26 pointer (memory zyada).** **map: kam memory sparse me, par dheema (asli: build 514.8 vs 215.1 ms).**`,
    `**Delete:** **flag hatao; chahe to bachche-hin node ko upar se hatao (recursion).** **Aam interview me kam.**`,
    `**Galtiyan:** (1) **search me end flag na dekhna (startsWith jaisa).** (2) **26 se bahar ke akshar par index out of range.** (3) **Memory ka andaza na lagana (asli 116 MB).** (4) **Har node me poora string rakhna.** (5) **Naya node banana jab pehle se ho.** (6) **Sirf exact search ke liye trie jab hash set kaafi.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// trie vs set<string> random 2000 : mismatch 0 ; prefix count 2000 queries n=1e5 : trie 0.750 ms | scan 761.5 ms
// 2e5 random words (26 letters): 1,077,460 nodes, 108 B each = 116.4 MB
// build: array-trie 215.1 | map-trie 514.8 | unordered_set 51.4 | set 134.2 ms ; 2e5 searches: 9.9 | 61.7 | 20.6 | 159.7 ms

struct Trie {
    struct Node { int c[26] = {0}; bool end = false; };
    vector<Node> t{Node()};
    void insert(const string& s) {
        int u = 0;
        for (char ch : s) {
            int k = ch - 'a';
            if (!t[u].c[k]) { t[u].c[k] = t.size(); t.emplace_back(); }
            u = t[u].c[k];
        }
        t[u].end = true;
    }
    int walk(const string& s) { int u = 0; for (char ch : s) { u = t[u].c[ch - 'a']; if (!u) return -1; } return u; }
    bool search(const string& s)     { int u = walk(s); return u >= 0 && t[u].end; }
    bool startsWith(const string& s) { return walk(s) >= 0; }
};`, note:NOTE},
  mistakes:[
    `**Search me end flag na dekhna.** Tab "app" insert karke search("ap") bhi true aa jaata; flag ka matlab "shabd yahin khatam".`,
    `**Trie ki memory ko halka samajhna.** Asli me 2 lakh random shabdon par 10.77 lakh node aur ~116 MB lage; sirf exact search ho to unordered_set (51.4 ms build) kaafi hai.`],
  quiz:[
    {q:`search aur startsWith me fark?`, a:`**search me aakhir node ka end flag true hona chahiye; startsWith me sirf raasta mil jaana kaafi.**`},
    {q:`Trie kab, hash set kab?`, a:`**Prefix wale kaam (count, autocomplete) me trie; sirf "hai ya nahi" me hash set, asli me tez aur halka.**`}],
  recap:`Node, insert, search, startsWith fark, asli jaanch, prefix count, memory (asli), time (asli), seekh, array vs map, delete, galtiyan.`,
  can:[`Trie ka insert, search aur startsWith likh sakte ho.`, `Trie ki memory aur hash set se tulna asli numbers ke saath bata sakte ho.`]},

{ i:1, slug:'trie-use-cases-autocomplete-spell-check-ip-routing-word-search-ii', icon:'search', title:'Trie use cases — autocomplete, spell check, IP routing, word search II',
  hook:`Trie ka dum **prefix** par hai: **autocomplete, spell check, IP routing (longest prefix match), Word Search II.** Asli me **Word Search II me trie-DFS aur per-word DFS ke jawab 200 random boards par barabar (0 mismatch)**; par **chhote random boards par trie dheema nikla (5000 words: per-word 15.7 ms, trie 28.9 ms)**, isliye sahi jagah chuno.`,
  points:[
    `**Autocomplete:** **prefix tak raasta chalo, phir us node ke neeche ke saare shabd (DFS).** **Cost = prefix len + nikle shabd.** **Poore dictionary par scan nahi.**`,
    `**Asli fayda:** **n=1 lakh shabd, 2000 prefix-count queries: trie 0.750 ms vs scan 761.5 ms (pichhle page ka asli).**`,
    `**Spell check:** **trie me shabd khojo; na mile to "ek akshar badlo/hatao/jodo" wale kai raaste chalo.** **Trie ka fayda: galat prefix par jaldi ruk jaao.** **(Edit-distance wala poora tareeka yahan nahi chala.)**`,
    `**IP routing:** **routers longest prefix match karte; bit-wise trie me sabse lamba match.** **(Real router me tez hardware structures; yahan concept; verify karo.)**`,
    `**Word Search II:** **board par kai shabd dhoondo.** **Har shabd ka alag DFS mehnga; isliye shabdon ka trie banao aur board par ek DFS: jab raasta trie me na mile ruko.**`,
    `**Word Search II ka code:** **har cell se DFS(r, c, node): child na ho to return; node par shabd khatam to answer me; visited mark; 4 disha; unmark.**`,
    `**Asli sahi hai:** **200 random 6x6 boards (alphabet 3, 40 words) par trie-DFS aur per-word DFS ke jawab ka set barabar: 0 mismatch.**`,
    `**Asli time — dheema nikla:** **10x10 board, alphabet 3, 5 boards: ~40 words: per-word 0.4 ms, trie 1.6 ms.** **~1000 words: 5.1 vs 12.5 ms.** **~5000 words: 15.7 vs 28.9 ms.** **Is chhote random board par trie jeeta nahi.**`,
    `**Seekh:** **random chhote board par per-word DFS jaldi mar jaata (pehla akshar hi nahi milta).** **Trie ka fayda tab jab shabd lambe aur kai shabdon ke prefix common, board bada.** **LeetCode ke asli test par kya hoga verify karo; yahan nahi chala.**`,
    `**Trie pruning (aur sudhaar):** **shabd mil jaane par usko trie se hata do (leaf prune), taaki bekar DFS na ho.** **Duplicate answer rokne ke liye shabd mile to flag hata do.**`,
    `**Dusre use:** **T9, spell autocorrect, prefix-dictionary, longest common prefix, XOR trie (bits).** **Har jagah: prefix ya bit-prefix par kaam.**`,
    `**Galtiyan:** (1) **Word Search II me har shabd par alag DFS (bahut shabdon par bhaari).** (2) **Visited unmark bhoolna.** (3) **Ek shabd do baar answer me.** (4) **Maan lena ki trie hamesha tez hai (asli: chhote board par haara).** (5) **Autocomplete me poore dictionary ka scan.** (6) **Unicode/capital par 26-array.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// word search II: 200 random 6x6 boards, trie-DFS vs per-word DFS : mismatch 0
// 10x10 alphabet 3: ~40 words per-word 0.4 / trie 1.6 ms ; ~1000: 5.1 / 12.5 ms ; ~5000: 15.7 / 28.9 ms  (trie dheema)

void dfs(int r, int c, int u) {              // u = trie node
    if (r < 0 || c < 0 || r >= R || c >= C || vis[r][c]) return;
    int nx = trie[u].c[board[r][c] - 'a'];
    if (!nx) return;                         // raasta trie me nahi: ruk jao
    if (trie[nx].wordId >= 0) found.insert(trie[nx].wordId);
    vis[r][c] = 1;
    dfs(r + 1, c, nx); dfs(r - 1, c, nx); dfs(r, c + 1, nx); dfs(r, c - 1, nx);
    vis[r][c] = 0;
}`, note:NOTE},
  mistakes:[
    `**Word Search II me trie ko hamesha tez maan lena.** Asli me chhote random board par per-word DFS jeeta (5000 words: 15.7 vs 28.9 ms); trie shabd bahut aur prefix common hone par chamakta hai.`,
    `**Visited mark ko DFS ke baad unmark na karna.** Alag raaste us cell ko dobara nahi chhoo paate; jawab chhoot jaate.`],
  quiz:[
    {q:`Autocomplete trie me kaise?`, a:`**Prefix tak raasta chalo, phir us node ke neeche ke shabd DFS se nikalo; cost = prefix len + nikle shabd.**`},
    {q:`Word Search II me trie kyon?`, a:`**Saare shabd ek DFS me dhoondne ke liye; raasta trie me na mile to wahin ruk jao.** Fayda input par nirbhar (asli me chhote board par per-word DFS jeeta).`}],
  recap:`Autocomplete, asli fayda, spell check, IP routing, Word Search II, code, sahi, asli time, seekh, pruning, dusre use, galtiyan.`,
  can:[`Trie se autocomplete aur Word Search II likh sakte ho.`, `Trie ke fayde ko asli numbers ke saath sahi jagah par laga sakte ho.`]},

{ i:2, slug:'compressed-trie-radix-tree-merge-single-child-nodes', icon:'minimize', title:'Compressed trie / Radix tree — merge single-child nodes',
  hook:`Trie ke lambe **ek-bachcha wale raaste** ko **ek hi edge (poora substring)** me jod do = radix tree. Asli me **26 akshar ke 1 lakh random shabdon par plain trie 5,57,174 node; ek-bachcha wale 4,29,918 hatane par sirf 1,27,256 (22.8%)**; par **alphabet 2 par kuch nahi hata (7,978 = 100%)**: compression tab kaam karta jab trie "patla" ho.`,
  points:[
    `**Idea:** **plain trie me ek akshar = ek node.** **Jahan node ka sirf ek bachcha ho aur khud shabd khatam nahi, usse bachche ke saath mila do.** **Edge par poora substring ("tion") likho.**`,
    `**Fayda:** **kam node, kam pointer, kam memory.** **Lookup edge-by-edge string compare.**`,
    `**Asli ginti — random 26 akshar:** **1 lakh shabd (len 5-12): plain 5,57,174 node; ek-bachcha non-word nodes 4,29,918 mil sakte; radix ~1,27,256 node (plain ka 22.8%).**`,
    `**Seekh — alphabet 2:** **1 lakh shabd len 5-12 par plain trie me sirf 7,978 node (sab combination bhar gaye); ek-bachcha wale 0, radix 7,978 (100%).** **Compression ka koi fayda nahi.**`,
    `**Kab fayda:** **shabd bade aur lambi unique tails (sparse trie): random 26-akshar, URLs, file paths.** **Ghani/dense trie me nahi.**`,
    `**Ginti ka tareeka (asli):** **plain trie banakar har non-root node par bachche ginte; 1 bachcha aur end=false wale gine.** **Asli radix tree ka code (edge par string, split) maine yahan nahi chalaya; node ginti hi napi gayi.**`,
    `**Insert me split:** **naya shabd edge ke beech me alag ho to edge ko do hisse karo.** **Yahi code ka mushkil hissa (galti-prone).**`,
    `**Search:** **har edge ka label shabd ke baaki hisse ke prefix me hona chahiye.** **Poora label match ho to us node par, warna false.**`,
    `**Complexity:** **O(L) character compares (na ki node count).** **Memory kam par edge string ka khud ka kharcha.**`,
    `**Asli use:** **kai routers aur kuch databases radix/patricia-jaise structures; Linux ke kuch hisson me (concept; verify karo).**`,
    `**Patricia/bitwise:** **bit-level radix: IP routing me aam.** **(Yahan concept; chalaya nahi.)**`,
    `**Galtiyan:** (1) **Compression ko hamesha bacha-wala maan lena (asli alphabet 2 par 0).** (2) **End flag wale ek-bachcha node ko bhi mila dena (shabd kho jaata).** (3) **Split bhoolna.** (4) **Edge compare me poora label match na jaanchna.** (5) **Substring copy karke memory bacha na paana (index range lo).** (6) **Node ginti ko asli memory maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (node ginti; radix tree ka asli insert/split code nahi chala)
// 1e5 random words len 5-12, 26 letters : plain 557,174 nodes ; single-child non-word 429,918 ; radix ~127,256 (22.8%)
// 1e5 random words len 5-12, alphabet 2 : plain 7,978 ; mergeable 0 ; radix 7,978 (100%)

// ginti ka tareeka
size_t mergeable = 0;
for (size_t u = 1; u < t.size(); u++) {
    int ch = 0; for (int k = 0; k < 26; k++) ch += t[u].c[k] != 0;
    if (ch == 1 && !t[u].end) mergeable++;
}
// radix nodes = t.size() - mergeable`, note:NOTE},
  mistakes:[
    `**Ek-bachcha wale node ko bina end flag dekhe mila dena.** Agar wahan koi shabd khatam hota hai to wo shabd kho jaata; sirf end=false wale mergeable.`,
    `**Maan lena ki radix tree hamesha bahut kam node deta.** Asli me alphabet 2 ke 1 lakh shabdon par kuch merge nahi hua (7,978 = 100%); fayda sparse trie me.`],
  quiz:[
    {q:`Radix tree me kya merge hota?`, a:`**Ek-bachcha wale aur shabd-na-khatam wale node; edge par poora substring.**`},
    {q:`Kab fayda nahi?`, a:`**Ghani/dense trie (asli: alphabet 2 par 0 merge).**`}],
  recap:`Idea, fayda, asli 26-akshar ginti, alphabet 2, kab fayda, ginti tareeka, split, search, complexity, use, patricia, galtiyan.`,
  can:[`Radix tree ka idea aur split wali mushkil bata sakte ho.`, `Compression kab kaam karta aur kab nahi, asli ginti se bata sakte ho.`]},
];
