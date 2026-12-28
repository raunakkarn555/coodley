// Stage 4.3 · Chapter c4-3-5 Trees & BST · topics 6-8
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:6, slug:'bst-search-o-log-n-insert-o-log-n-delete-find-inorder-successor-in-order-gives-sorted-output', icon:'trend', title:'BST — search O(log n), insert O(log n), delete (find inorder successor), in-order gives sorted output',
  hook:`BST = **binary tree jisme har node ke left me chhote, right me bade.** Jaise **dictionary: beech se kholkar left/right chhodte jao.** Asli me **random order ke 10 lakh keys par height 52, average search 22.33 tulna (log2 n = 19.9)**; **sorted order daalne par 4000 keys me height 4000, avg search 2000.5**; **insert/delete 3000x60 random ops par std::set se 0 mismatch.**`,
  points:[
    `**BST niyam:** **har node X ke liye: left subtree ke sab < X, right subtree ke sab > X.** **(Duplicate ka niyam tay karo: yahan strict, duplicate nahi.)** **Yeh poore subtree par, sirf seedhe bachche par nahi.**`,
    `**Search:** [[while (t) { if (v == t->val) return true; t = v < t->val ? t->left : t->right; }]] **Har kadam aadha hissa chhodna.** **O(h).**`,
    `**Asli search (random insert):** **n=1000: height 19, avg 11.46 tulna (log2 n = 10.0).** **n=1,00,000: height 39, avg 21.70 (16.6).** **n=10 lakh: height 52, avg 22.33 (19.9).** **Yaani ~log n ke kareeb, sirf thoda zyada.**`,
    `**Insert:** **search jaisa chalo; jahan null mile wahan naya node.** **O(h).** **Duplicate par kuch nahi (ya niyam ke hisaab se).**`,
    `**Sorted order me insert (asli):** **n=4000 sorted: height 4000, kul insert tulna 79,98,000, avg search 2000.5 (linked list jaisa O(n)).** **Isliye input shuffle ya self-balancing tree (AVL, Red-Black).**`,
    `**Delete ke teen case:** **(1) leaf: seedha hatao.** **(2) ek bachcha: bachche ko uski jagah lagao.** **(3) do bachche: right subtree ka sabse chhota (inorder successor) dhoondo, uski value yahan copy, phir successor ko hatao.**`,
    `**Asli delete demo (keys 5,3,8,2,4,7,9):** **leaf 2 hataya: 3 4 5 7 8 9.** **ek-bachcha wala 3 hataya: 4 5 7 8 9.** **do-bachche wala root 5 hataya: naya root 7 (successor), inorder 4 7 8 9.**`,
    `**Successor/predecessor:** **successor = sabse chhota jo x se bada.** **Asli (20,10,30,5,15,25,35,12,18): 15 -> 18; 18 -> 20; 35 -> kuch nahi; 5 -> 10.**`,
    `**Inorder sorted deta hai (asli):** **2,00,000 random-insert BST ka inorder sorted = true.** **Isliye BST = "dynamic sorted array" (insert/delete bhi O(log n)).**`,
    `**Jaanch (asli):** **3000 random sequences (60 ops: insert/delete) par apne BST ka inorder std::set se har kadam par barabar: 0 mismatch.**`,
    `**Asli time (n = 10 lakh random keys, bina balance ke apna BST vs std::set (red-black)):** **apna insert 813 ms, find 535 ms; std::set insert 593 ms, find 728 ms.** **Random data par seedha BST bhi competitive, par worst case (sorted) me kharab.** **Dhyan: std::set balanced hai isliye worst case bhi O(log n).**`,
    `**Galtiyan:** (1) **Sirf seedhe bachche se niyam jaanchna (poora subtree chahiye; agle page).** (2) **Delete me do-bachche wale case me galat successor (right ka sabse chhota, left ka sabse bada = predecessor bhi chalta).** (3) **Delete ke baad parent ka pointer update na karna.** (4) **Sorted input par bina balance ke BST.** (5) **Duplicate ka niyam tay na karna.** (6) **Memory free bhoolna (C++).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// random insert : n=1000 h=19 avg cmp 11.46 | n=1e5 h=39 avg 21.70 | n=1e6 h=52 avg 22.33
// sorted insert n=4000 : height 4000, avg search 2000.5
// delete demo (5,3,8,2,4,7,9): leaf 2 -> 3 4 5 7 8 9 ; one-child 3 -> 4 5 7 8 9 ; two-child root 5 -> root 7, 4 7 8 9
// BST vs std::set random 3000x60 ops: 0 mismatch ; n=1e6 : my BST insert 813 ms find 535 ms | std::set 593 / 728 ms

Node* del(Node* t, int v) {
    if (!t) return nullptr;
    if (v < t->val) t->left = del(t->left, v);
    else if (v > t->val) t->right = del(t->right, v);
    else {
        if (!t->left)  { Node* r = t->right; delete t; return r; }
        if (!t->right) { Node* l = t->left;  delete t; return l; }
        Node* s = t->right; while (s->left) s = s->left;   // inorder successor
        t->val = s->val; t->right = del(t->right, s->val);
    }
    return t;
}`, note:NOTE},
  mistakes:[
    `**Sorted ya lagbhag-sorted input par seedha BST banana.** Asli me 4000 sorted keys par height 4000 aur average search 2000.5 tulna; shuffle karo ya AVL/Red-Black (std::set) lo.`,
    `**Do-bachche wale node ke delete me successor ko hatana bhool jaana.** Value copy karke right subtree se wahi successor node bhi hatana padta, warna duplicate bach jaata.`],
  quiz:[
    {q:`BST me delete ke teen case?`, a:`**Leaf: hatao. Ek bachcha: uski jagah bachcha. Do bachche: inorder successor ki value copy, phir successor hatao.**`},
    {q:`BST ka worst case kab?`, a:`**Sorted input: tree chain ban jaata, height n, operations O(n).** Asli 4000 keys par avg search 2000.5.`}],
  recap:`BST niyam, search, asli search, insert, sorted insert, delete ke case, asli delete, successor, inorder sorted, jaanch, asli time vs std::set, galtiyan.`,
  can:[`BST ka search, insert aur delete (3 case) likh sakte ho.`, `Sorted input par BST ke bigadne ka karan asli ginti ke saath bata sakte ho.`]},

{ i:7, slug:'validate-bst-pass-min-max-bounds-down-recursion', icon:'shield', title:'Validate BST — pass min/max bounds down recursion',
  hook:`"Kya ye tree BST hai?" Sirf **bachche se tulna galat**; **poore subtree par shart** chahiye, isliye **neeche (lo, hi) seema bhejte hain.** Asli me **sirf-seedhe-bachche wala check 5000 random tree me 29 jagah galat**; aur **INT_MIN wale node par int-seema galat "invalid" bolta, long seema sahi.**`,
  points:[
    `**Galat soch:** **har node par sirf left->val < node < right->val dekhna.** **Misaal 5,(4),(6,(3),(7)): 3, 6 ke baayen me hai (3 < 6 theek), par 3 < 5 aur wo 5 ke right subtree me: galat BST.**`,
    `**Asli misaal:** **5,(4),(6,(3),(7)): bounds wala jawab "nahi" (sahi), local-check wala "haan" (galat).**`,
    `**Sahi: seema neeche bhejo:** [[bool ok(Node* t, long long lo, long long hi) { if (!t) return true; if (t->val <= lo || t->val >= hi) return false; return ok(t->left, lo, t->val) && ok(t->right, t->val, hi); }]] **Shuru me (-infinity, +infinity).**`,
    `**Seema kyon:** **left me jaate waqt upar ki seema (hi) ghatakar parent ki value ho jaati; right me jaate waqt neeche ki seema (lo) badhkar parent ki value.** **Isse poore subtree par shart lagti.**`,
    `**Asli jaanch:** **5000 random binary tree (values 0..8, depth <= 4, kai BST nahi) par: bounds version aur "inorder strict badhta?" wala alag test ka jawab barabar: 0 mismatch; local-check wala 29 jagah galat.**`,
    `**Asli sample (5,(1),(4,(3),(6))):** **dono tareeke "nahi" (is me 4, 5 ke right me aur 4 < 5 bachche par hi pakda jaata).**`,
    `**Alternative: inorder sorted?** **inorder nikaalo; strict badhta (a[i] > a[i-1]) ho to BST.** **O(n) time; ek pichhla value yaad rakhkar O(h) space.** **Dhyan: duplicate par strict.**`,
    `**Duplicate ka niyam (asli):** **2,(2) (left me barabar): strict bounds wala "nahi".** **Sawal ka niyam padho (kuch me <= left me allowed).**`,
    `**Edge: INT_MIN/INT_MAX values (asli):** **ek node INT_MIN: int seema (INT_MIN, INT_MAX) wale code ne "invalid" bola (galat); long long seema ya nullptr (min/max pointers) se sahi.**`,
    `**Seema ke badle pointer:** **lo, hi ko Node* (nullptr = koi seema nahi).** **Value-range par nirbhar nahi, overflow safe.**`,
    `**Complexity:** **O(n) time (har node ek baar), O(h) stack.**`,
    `**Galtiyan:** (1) **Sirf seedhe bachche se tulna (asli: 29/5000 galat).** (2) **int seema par INT_MIN/MAX wale node.** (3) **<= vs < (duplicate).** (4) **Seema ko dono taraf update na karna.** (5) **Inorder list me strict check bhoolna.** (6) **Global "pichhla" variable ko reset na karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 5,(4),(6,(3),(7)) : bounds -> nahi (sahi) ; local-child-only -> haan (galat)
// random 5000 trees : bounds vs inorder-strict : 0 mismatch ; local-only wrong 29
// single node INT_MIN : int bounds (INT_MIN, INT_MAX) -> invalid (galat) ; long long bounds -> valid
// 2,(2) duplicate : strict bounds -> nahi

bool ok(Node* t, long long lo, long long hi) {
    if (!t) return true;
    if (t->val <= lo || t->val >= hi) return false;
    return ok(t->left, lo, t->val) && ok(t->right, t->val, hi);
}
bool isValidBST(Node* root) { return ok(root, LLONG_MIN, LLONG_MAX); }`, note:NOTE},
  mistakes:[
    `**Validate BST me sirf seedhe bachche se tulna.** Asli me 5000 random tree par aisa version 29 jagah galat aaya; poore subtree ki seema (lo, hi) neeche bhejo.`,
    `**int seema (INT_MIN, INT_MAX) se check karna.** Node ki value hi INT_MIN ho to wo (<= lo) se "invalid" bol deta; long long seema ya nullptr seema lo.`],
  quiz:[
    {q:`Validate BST me seema kaise update hoti?`, a:`**Left me jaate hue hi = parent ki value; right me jaate hue lo = parent ki value.**`},
    {q:`Doosra tareeka?`, a:`**Inorder strict badhta hona chahiye (pichhla yaad rakho);** O(n), O(h).`}],
  recap:`Galat soch, misaal, seema wala code, seema kyon, jaanch, sample, inorder tareeka, duplicate, INT_MIN, pointer seema, complexity, galtiyan.`,
  can:[`Validate BST ko (lo, hi) seema ya inorder se sahi likh sakte ho.`, `Sirf-bachche-check kyon galat hai samjha sakte ho.`]},

{ i:8, slug:'bst-operations-kth-smallest-largest-floor-ceiling-rank-range-sum', icon:'sliders', title:'BST operations — kth smallest/largest, floor/ceiling, rank, range sum',
  hook:`BST sorted kram jaanta hai, isliye **kth chhota, floor, ceiling, rank, range sum** sab nikaal sakta. Asli me **2000 kth queries (n = 1,81,089): inorder rukte-rukte 4,703.6 ms vs har node me size rakhne par (rank-augmented) 0.870 ms**; **range [500000, 500100] ke liye sirf 47 node dekhe**; **floor/ceiling/rank 5000 random me sorted vector se 0 mismatch.**`,
  points:[
    `**Kth smallest (inorder rukkar):** **inorder me k-wala node.** **O(h + k).** **Ek query ke liye theek.** **Asli me 2000 queries (har k random, ~n/2 average) par 4,703.6 ms (n = 1,81,089).**`,
    `**Augmented BST (har node par subtree size):** **node ka left size ls.** **k == ls + 1: yahin; k <= ls: left; warna k -= ls + 1, right.** **O(h) per query.** **Asli: wahi 2000 queries 0.870 ms.** **Jawab sorted vector se barabar (match).**`,
    `**Size ka kharcha:** **har insert/delete par raaste ke nodes ka size update.** **Bahut kth/rank queries ho to fayda.**`,
    `**Kth largest:** **kth smallest (n - k + 1) ya ulta inorder (right, root, left).**`,
    `**Rank (x se chhote kitne):** [[while (c) { if (x <= c->val) c = c->left; else { r += 1 + size(c->left); c = c->right; } }]] **O(h).** **Asli 5000 random x par lower_bound se barabar: 0 mismatch.**`,
    `**Floor(x) (x ke barabar ya sabse bada chhota):** **search karte hue: agar c->val <= x to ummeedwar, right jao; warna left.** **Ceiling ulta.** **Asli 5000 random x (range ke bahar bhi) par sorted vector ke upper/lower_bound se 0/0 mismatch.**`,
    `**Range sum [lo, hi] (pruned DFS):** **c->val < lo: sirf right; c->val > hi: sirf left; warna dono + val.** **Asli 2000 random range par linear jod se barabar: 0 mismatch.**`,
    `**Pruning ka fayda (asli):** **n = 1,81,089 me range [500000, 500100] ke liye sirf 47 node visit (poore n nahi).** **O(h + output).**`,
    `**Successor/predecessor:** **floor/ceiling ke hi roop.** **Pichhle page me asli.**`,
    `**Self-balancing se:** **std::set me lower_bound/upper_bound (floor/ceiling), distance (rank) O(n) hota (order-statistic tree alag, GNU pb_ds me; docs).**`,
    `**Sorted array se tulna:** **sorted array me rank/kth O(1)/O(log n) par insert O(n).** **BST me insert + rank dono O(log n).** **Dynamic data par BST.**`,
    `**Galtiyan:** (1) **Har query par poora inorder (asli 4,703 ms).** (2) **Augmented size update bhoolna (insert/delete par).** (3) **k ko 0 ya 1-indexed me ulajhana.** (4) **Floor me barabar ko na pakadna.** (5) **Range sum me pruning na karna (O(n)).** (6) **Rank me <= vs < (x khud ginti me aaye ya nahi).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; n=181,089 distinct keys, 2000 random k queries
// kth smallest : inorder early-stop 4703.6 ms | size-augmented O(h) 0.870 ms | sorted-vector se match
// rank / floor / ceiling vs sorted vector random 5000 : 0 mismatch ; range sum pruned vs linear 2000 : 0 mismatch
// range [500000, 500100] : 47 nodes visited

int kth(Node* c, int k) {                 // size-augmented BST, 1-indexed
    while (c) {
        int ls = c->left ? c->left->sz : 0;
        if (k == ls + 1) return c->val;
        if (k <= ls) c = c->left; else { k -= ls + 1; c = c->right; }
    }
    return -1;
}
long long rangeSum(Node* c, long long lo, long long hi) {
    if (!c) return 0;
    if (c->val < lo) return rangeSum(c->right, lo, hi);
    if (c->val > hi) return rangeSum(c->left, lo, hi);
    return c->val + rangeSum(c->left, lo, hi) + rangeSum(c->right, lo, hi);
}`, note:NOTE},
  mistakes:[
    `**Har kth query par poora inorder chalana.** Asli me 2000 queries par 4,703.6 ms lage; size-augmented BST me 0.870 ms.`,
    `**Range sum me pruning na karna.** Bina c->val < lo / > hi check ke poora tree ghoomta; asli range [500000, 500100] par sirf 47 node chahiye the.`],
  quiz:[
    {q:`Kth smallest ko O(h) me kaise?`, a:`**Har node par subtree size rakho; ls = left size; k == ls+1 yahin, k <= ls left, warna k -= ls+1 right.** Asli 0.870 ms vs 4,703.6 ms.`},
    {q:`Floor aur ceiling kya?`, a:`**Floor(x): x ke barabar ya sabse bada chhota; ceiling(x): x ke barabar ya sabse chhota bada.** BST search me ummeedwar yaad rakhte hue nikalte.`}],
  recap:`Kth (inorder), augmented kth, size kharcha, kth largest, rank, floor/ceiling, range sum, pruning (asli), successor, std::set, sorted array se tulna, galtiyan.`,
  can:[`Kth smallest, rank, floor/ceiling aur range sum BST par likh sakte ho.`, `Subtree size jodkar kth ko O(h) me kar sakte ho.`]},
];
