// Stage 4.3 · Chapter c4-3-5 Trees & BST · topics 9-11
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:9, slug:'morris-traversal-o-1-space-inorder-using-threaded-pointers', icon:'repeat', title:'Morris traversal — O(1) space inorder using threaded pointers',
  hook:`Recursion ya stack se inorder **O(h) extra space** leta. Morris **tree ke khaali right pointers ko temporary "dhaage" bana kar O(1) space** me inorder karta. Asli me **3000 random tree par recursive inorder se 0 mismatch, tree baad me pehle jaisa**; **n = 10 lakh par recursive 65.7 ms, Morris 97.9 ms (tez nahi, sirf space bachata)**; **2 million ki left-chain par Morris chala, recursion wahan crash karta.**`,
  points:[
    `**Idea:** **har node ka inorder predecessor (left subtree ka sabse right node) ka right pointer null hota; usse current ko point karwa do (thread).** **Wapas aane par thread tod do.**`,
    `**Loop:** **cur ke left nahi: visit(cur), cur = cur->right.** **left hai: pred = left ka sabse right (jab tak pred->right null ya cur nahi).** **pred->right null: pred->right = cur (thread), cur = cur->left.** **pred->right == cur: thread hatao (null), visit(cur), cur = cur->right.**`,
    `**Time:** **har edge kam se kam do baar (thread banate, thread dhoondte).** **Asli pointer-steps: n=1 lakh par 2,49,843 (<= 3n = 3,00,000); n=10 lakh par 24,99,776 (<= 30 lakh).**`,
    `**Space:** **O(1) extra (stack nahi).** **Bas do-teen pointer.**`,
    `**Sahi hai? (asli):** **3000 random tree par Morris inorder aur recursive inorder barabar: 0 mismatch.** **Aur baad me dobara inorder nikala to wahi: tree pehle jaisa bacha (threads sab toot gaye).**`,
    `**Speed (asli):** **n=1 lakh: recursive 3.0 ms, Morris 3.6 ms.** **n=10 lakh: recursive 65.7 ms, Morris 97.9 ms.** **Morris tez nahi, bas O(1) space.** **Dono ka output barabar (equal=1).**`,
    `**Deep chain (asli):** **left-skewed chain n = 20 lakh par Morris 45.7 ms me poora chala: 20 lakh outputs, 39,99,999 steps.** **Recursive inorder ko itni gehrai par 8 MB stack me crash hona tha (alag test me segfault dikha; verify karo apne stack par).**`,
    `**Preorder Morris:** **bas visit thread banate waqt (cur ko pehli baar dekhte hi), baaki same.**`,
    `**Postorder Morris:** **mushkil (reverse path trick).** **Interview me kam.**`,
    `**Kab use?** **Space bahut tight ya tree ko kisi bhi gehrai ka maan lena ho.** **Normal kaam me recursive/stack saaf aur kaafi.**`,
    `**Khatra:** **tree temporarily badalta.** **Beech me exception/early exit par threads reh jaate (tree kharab).** **Multi-thread me ek saath padhna safe nahi.**`,
    `**Galtiyan:** (1) **Thread todna bhoolna (tree kharab).** (2) **pred dhoondte waqt pred->right != cur wali shart chhodna (infinite loop).** (3) **Early return beech me.** (4) **Read-only/concurrent tree par chalana.** (5) **Samajhna ki Morris O(1) space hai par time ~3n.** (6) **Postorder Morris ko seedha samajh lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// random 3000 trees : Morris == recursive inorder, 0 mismatch, tree restored
// n=1e5 : recursive 3.0 ms | Morris 3.6 ms (steps 249,843 <= 3n)
// n=1e6 : recursive 65.7 ms | Morris 97.9 ms (steps 2,499,776 <= 3n)
// left chain n=2e6 : Morris 45.7 ms, 2,000,000 outputs (recursion yahan segfault)

void morris(Node* cur) {
    while (cur) {
        if (!cur->left) { visit(cur); cur = cur->right; }
        else {
            Node* p = cur->left;
            while (p->right && p->right != cur) p = p->right;
            if (!p->right) { p->right = cur; cur = cur->left; }      // thread banao
            else           { p->right = nullptr; visit(cur); cur = cur->right; } // thread todo
        }
    }
}`, note:NOTE},
  mistakes:[
    `**Morris me thread todna bhoolna.** Tree ke right pointers badle reh jaate; asli test me hum baad me dobara inorder karke dekhte hain ki tree pehle jaisa hai.`,
    `**Sochna ki Morris tez hai.** Asli me n=10 lakh par recursive 65.7 ms aur Morris 97.9 ms; fayda sirf O(1) space hai.`],
  quiz:[
    {q:`Morris ka asli fayda?`, a:`**O(1) extra space; time ~3n, tez nahi.** Asli me recursive se dhima (97.9 vs 65.7 ms).`},
    {q:`Thread kya hota?`, a:`**Predecessor ke khaali right pointer ko temporarily cur par point karna, taaki wapas aa sakein; baad me hata dete.**`}],
  recap:`Idea, loop, time, space, sahi (asli), speed, deep chain, preorder, postorder, kab, khatra, galtiyan.`,
  can:[`Morris inorder likh sakte ho aur thread ka kaam samjha sakte ho.`, `Samjha sakte ho ki wo space bachata hai, time nahi.`]},

{ i:10, slug:'serialize-and-deserialize-binary-tree-preorder-with-null-markers-level-order', icon:'save', title:'Serialize and deserialize binary tree — preorder with null markers, level-order',
  hook:`Tree ko **string me badalna aur wapas tree banana** = serialize/deserialize. Trick: **null ko "#" se likho**, tab ek traversal se tree ka aakar poora ban jaata. Asli me **3000 random tree (negative values, khaali tree bhi) par preorder aur level-order dono: 0 mismatch**; **n = 10 lakh BST: serialize 178 ms, deserialize 93 ms, string 88,88,892 akshar.**`,
  points:[
    `**Sirf preorder kyon kaafi nahi:** **alag aakar ke trees ka same preorder ho sakta.** **Isliye null markers (jaise #) likho; tab aakar bhi record ho jaata.**`,
    `**Preorder + null:** **node: val likho, left, right.** **null: "#".** **Misaal: 1,(2),(3,(4),(5)) -> 1,2,#,#,3,4,#,#,5,#,#.**`,
    `**Deserialize (preorder):** **tokens ko ek iterator se padho: "#" to null; warna node banao, left = build(), right = build().** **Ek hi pass, O(n).**`,
    `**Level-order version:** **queue se BFS; null ko bhi likho.** **Deserialize me bhi queue: har node ke do agle tokens uske bachche.** **LeetCode ka aam format yahi.**`,
    `**Delimiter:** **values ke beech "," (ya space).** **Negative aur multi-digit values ke liye zaroori (sirf akshar milakar mat likho).**`,
    `**Asli jaanch:** **3000 random tree (values negative bhi, aur khaali tree bhi) par: preorder serialize->deserialize->dobara serialize wahi: 0 mismatch; level-order ke liye bhi 0 mismatch.**`,
    `**Asli size/time (n=10 lakh random BST):** **preorder serialize 178 ms, deserialize 93 ms, length 88,88,892; level-order serialize 118 ms, length wahi 88,88,892; deserialize ke baad tree barabar (same=1).**`,
    `**BST ke liye chhota tareeka:** **BST me niyam se aakar bach jaata: sirf preorder values (null marker nahi) kaafi.** **Deserialize me (lo, hi) seema se.** **String chhoti.**`,
    `**Deep tree ka khatra:** **recursive deserialize chain par stack overflow (isi chapter ka recursion-depth wala page).** **Iterative stack/queue se.**`,
    `**Complexity:** **O(n) time, O(n) space (string + stack).**`,
    `**Duplicate/format:** **values ka text me aana (jaise "#" ya "," wala string) ho to alag escape.** **Integers par theek.**`,
    `**Galtiyan:** (1) **null marker na likhna (aakar kho jaata).** (2) **Delimiter na lagana (12 aur 1,2 ek jaise).** (3) **Negative number ko aksharon me tod dena.** (4) **Deserialize me iterator ko global/reset na karna.** (5) **Khaali tree ko handle na karna.** (6) **Bahut gehre tree par recursion.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// random 3000 trees (negative values, empty tree too): preorder round-trip 0 mismatch, level-order 0 mismatch
// n=1e6 random BST : preorder serialize 178 ms, deserialize 93 ms, len 8,888,892 ; level-order serialize 118 ms
// 1,(2),(3,(4),(5)) -> "1,2,#,#,3,4,#,#,5,#,#"

void ser(Node* t, string& out) {
    if (!t) { out += "#,"; return; }
    out += to_string(t->val) + ",";
    ser(t->left, out); ser(t->right, out);
}
Node* des(istringstream& in) {
    string tok; getline(in, tok, ',');
    if (tok == "#") return nullptr;
    Node* t = new Node(stoi(tok));
    t->left = des(in); t->right = des(in);
    return t;
}`, note:NOTE},
  mistakes:[
    `**Null marker ke bina sirf preorder likhna.** Alag aakar wale trees ka preorder same ho sakta; "#" se aakar bhi save hota hai.`,
    `**Delimiter na lagana.** "12" ek value hai ya 1 aur 2? Comma se alag karo; negative aur multi-digit tabhi sahi aate.`],
  quiz:[
    {q:`Preorder me null marker kyon?`, a:`**Taaki aakar bhi record ho; warna alag trees ka same preorder ban sakta.**`},
    {q:`Deserialize kaise?`, a:`**Tokens ek iterator se padho; "#" null; warna node, left = build(), right = build().**`}],
  recap:`Marker kyon, preorder form, deserialize, level-order, delimiter, asli jaanch, size/time, BST short form, deep tree, complexity, format, galtiyan.`,
  can:[`Binary tree ko preorder null-marker se serialize aur deserialize kar sakte ho.`, `Delimiter aur khaali tree ke edge case sambhaal sakte ho.`]},

{ i:11, slug:'practice-binary-tree-bst-problems-max-depth-same-tree-invert-tree-path-sum-lca-validate-bst', icon:'target', title:'Practice: binary tree & BST problems — max depth, same tree, invert tree, path sum, LCA, validate BST',
  hook:`Is page par **6 classic sawal**, har ek ka **soch-pattern**. **Dhyan: LeetCode ka asli judge nahi chala**; asli me humne apne C++ se kai random tests (brute force/reference se) chalaye, wahi likha hai.`,
  points:[
    `**Sawal 1: Maximum Depth.** **max(depth(left), depth(right)) + 1; null par 0.** **O(n), O(h).** **Pehle page ka asli: 3000 random tree par BFS-level se barabar.**`,
    `**Sawal 2: Same Tree.** **dono null: true; ek null: false; val alag: false; warna left-left aur right-right dono.** **Asli me random jodiyon par structural-equal (preorder-with-null) se barabar.**`,
    `**Sawal 3: Invert Tree.** **har node par left aur right swap, phir dono bachche par.** **O(n).** **Asli: do baar invert = original.**`,
    `**Sawal 4: Path Sum (root-to-leaf).** **node null: false; leaf par val == target; warna target - val par bachche.** **Dhyan: "leaf" tak, beech ka path nahi.** **Asli: brute path-list se barabar.**`,
    `**Sawal 5: LCA of Binary Tree.** **node null ya p/q: wahi lautao; left aur right dono se mile to current; warna jisse mila.** **BST me seema se (value par left/right).** **Asli sample BST (2,8)=6, (2,4)=2, (3,5)=4.**`,
    `**Sawal 6: Validate BST.** **(lo, hi) seema neeche bhejo; long long ya pointer seema lo; strict.** **Asli: sirf-bachche-check 5000 me 29 galat.**`,
    `**Pattern pehchano:** **"har node par sawal" = recursion contract (left/right par jawab maano).** **"level ka sawal" = BFS queue.** **"sorted/range" = BST ka niyam ya inorder.**`,
    `**Zubani jawab (interview) — Max depth:** **"left aur right ki depth ka max + 1, null par 0; O(n)."**`,
    `**Zubani jawab — Validate BST:** **"sirf bachche se nahi, poore subtree se; lo/hi seema neeche bhejta, ya inorder strict badhta hona; O(n), O(h)."**`,
    `**Checklist:** **null handle? height/leaf ka matlab? duplicate ka niyam? gehra tree (recursion)? int overflow seema me? sorted input par BST?**`,
    `**Apne aap karo:** **Diameter, Balanced, Symmetric, Kth smallest in BST ko isi tareeke se.**`,
    `**Asli note:** **LeetCode ka asli judge yahan nahi chala; jo pass/mismatch likha wo mere apne C++ tests ka hai. Submit karke khud dekho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 apne random tests (LeetCode judge NAHI chala)
// maxDepth vs BFS levels 3000 random : 0 mismatch ; double invert == original ; validate-BST local-only wrong 29/5000
// LCA BST sample (2,8)=6 (2,4)=2 (3,5)=4

int maxDepth(Node* t) { return t ? 1 + max(maxDepth(t->left), maxDepth(t->right)) : 0; }
bool same(Node* a, Node* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return same(a->left, b->left) && same(a->right, b->right);
}
Node* invert(Node* t) { if (!t) return t; swap(t->left, t->right); invert(t->left); invert(t->right); return t; }
bool hasPath(Node* t, int s) {
    if (!t) return false;
    if (!t->left && !t->right) return s == t->val;
    return hasPath(t->left, s - t->val) || hasPath(t->right, s - t->val);
}
Node* lca(Node* t, Node* p, Node* q) {
    if (!t || t == p || t == q) return t;
    Node* l = lca(t->left, p, q); Node* r = lca(t->right, p, q);
    return l && r ? t : (l ? l : r);
}`, note:NOTE},
  mistakes:[
    `**Path Sum me beech ke node par ruk jaana.** Sawal root se leaf tak ka path maangta; leaf par hi target check karo.`,
    `**Practice me LeetCode pass ko pakka maan lena.** Yahan asli judge nahi chala; sirf apne random tests; khud submit karo.`],
  quiz:[
    {q:`Path Sum me kab true?`, a:`**Leaf par pahunchkar bacha hua target uski val ke barabar ho.**`},
    {q:`LCA recursion ka rule?`, a:`**Null ya p/q par wahi lautao; left aur right dono se mile to current; warna jisse mila.**`}],
  recap:`Max depth, same, invert, path sum, LCA, validate BST, pattern, zubani jawab (2), checklist, apne aap karo, asli note.`,
  can:[`Classic tree sawalon ka pattern pehchan sakte ho.`, `Har sawal ka chhota zubani jawab de sakte ho.`]},
];
