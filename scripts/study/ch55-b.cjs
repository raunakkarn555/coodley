// Stage 4.3 · Chapter c4-3-5 Trees & BST · topics 3-5
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:3, slug:'recursive-tree-problems-trust-the-recursive-contract', icon:'cube', title:'Recursive tree problems — trust the recursive contract',
  hook:`Tree ke zyadatar sawal **ek hi soch se**: **"maan lo mera function bachchon ke liye sahi chalta hai (contract). Mujhe sirf root par jodna hai."** Jaise **company ka CEO: manager apna kaam kar dete, CEO sirf unke jawab jodta.** Asli me **same-tree, clone, invert (do baar = wapas), mirror, depth: 2000 random tree par 0 mismatch.**`,
  points:[
    `**Recursive contract:** **f(t) ka matlab pehle tay karo (jaise "t ka height").** **Maan lo f(t->left) aur f(t->right) sahi hain.** **Bas t par kya jodna hai wo likho.** **Base case: null.**`,
    `**Teen sawal har baar poochho:** **(1) base case (null par kya?) (2) bachchon se kya milta? (3) mere paas jodkar kya lautaun?**`,
    `**Max Depth:** [[return t ? 1 + max(depth(t->left), depth(t->right)) : 0;]] **Bachchon ka depth maan lo; mujhe +1.**`,
    `**Same Tree:** [[if (!a && !b) return true; if (!a || !b || a->val != b->val) return false; return same(a->left, b->left) && same(a->right, b->right);]] **Dono null: sahi; ek null: galat; value alag: galat; warna dono taraf same.**`,
    `**Invert Tree:** **left aur right swap, phir dono bachchon ko invert.** [[swap(t->left, t->right); invert(t->left); invert(t->right);]]`,
    `**Symmetric (mirror):** **mirror(a, b): a->left se b->right aur a->right se b->left.** **Tree symmetric = mirror(root->left, root->right).**`,
    `**Asli jaanch:** **2000 random tree (n 1..12) par: same(root, clone) = true; invert do baar = original; invert ka mirror(root, inverted) = true; recursive depth BFS ke levels se barabar.** **Kul mismatch 0.**`,
    `**Return value ya global:** **"sirf ek jawab upar bhejna" (height) aur "global jawab jo raaste me update" (diameter) alag.** **Dono pattern aage ke page me.**`,
    `**Top-down vs bottom-up:** **top-down: parent se jaankari neeche (jaise min/max bounds, path sum ka bacha hissa).** **bottom-up: bachchon se jawab upar (height).** **Sahi soch = sawal pe nirbhar.**`,
    `**Complexity:** **zyadatar O(n) time (har node ek baar), O(h) stack.** **Gehre tree par recursion ki seema (asli: 8 MB par -O2 me 10 lakh chain par segfault).**`,
    `**Debug ki chaal:** **chhote tree (3-5 node) par haath se chalao; base case aur ek node, do node ke case dekho.**`,
    `**Galtiyan:** (1) **Contract tay na karna (function kya lautata).** (2) **Base case me null ki jagah galat value (min/max me).** (3) **Dono bachchon ko dekhna bhool jaana.** (4) **Kaam bachchon ke andar karna jo parent ka tha.** (5) **Global variable ko reset na karna.** (6) **Value tulna me pointer tulna (ya ulta).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; random 2000 trees (n 1..12): same/clone, invert twice, mirror, depth vs BFS -> 0 mismatches
int  depth(Node* t) { return t ? 1 + max(depth(t->left), depth(t->right)) : 0; }
bool same(Node* a, Node* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return same(a->left, b->left) && same(a->right, b->right);
}
Node* invert(Node* t) { if (!t) return t; swap(t->left, t->right); invert(t->left); invert(t->right); return t; }
bool mirror(Node* a, Node* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return mirror(a->left, b->right) && mirror(a->right, b->left);
}`, note:NOTE},
  mistakes:[
    `**Function ka contract tay kiye bina likhna shuru kar dena.** Pehle likho "f(t) kya lautata hai"; phir bachchon par bharosa karo aur sirf root ka kaam likho.`,
    `**Same Tree me ek taraf null aur doosri non-null ka case chhodna.** (!a || !b) wala check na ho to null->val par crash aata.`],
  quiz:[
    {q:`Recursive contract ka matlab?`, a:`**Maan lo f bachchon par sahi chalta hai; root par sirf unke jawab jodo; base case null.**`},
    {q:`Same Tree ke teen check?`, a:`**Dono null: sahi; ek null ya value alag: galat; warna left-left aur right-right same.**`}],
  recap:`Contract, teen sawal, max depth, same tree, invert, symmetric, asli jaanch, return vs global, top-down/bottom-up, complexity, debug, galtiyan.`,
  can:[`Tree ke sawal ko recursive contract se soch kar likh sakte ho.`, `Same, invert, mirror aur depth likh sakte ho.`]},

{ i:4, slug:'tree-height-path-sum-root-to-leaf-any-path-diameter-lca', icon:'target', title:'Tree height, path sum (root-to-leaf, any path), diameter, LCA',
  hook:`Chaar mashhoor tree sawal, **ek hi bottom-up soch se:** **height, path sum (root se leaf tak, aur kisi bhi do node ke beech), diameter (sabse lamba raasta), LCA (sabse neeche ka saajha purkha).** Asli me **1500 random tree par diameter, path sum, max path sum aur LCA, sab brute se 0 mismatch.** LCA sample (5,1) = 3; (5,4) = 5.`,
  points:[
    `**Height:** **1 + max(left height, right height).** **(Pichhle page.)**`,
    `**Path sum (root-to-leaf, target):** [[if (!t->left && !t->right) return t->val == rem; return hp(t->left, rem - t->val) || hp(t->right, rem - t->val);]] **Top-down: bacha hua target neeche bhejo; leaf par tulna.** **Dhyan: leaf wahi jiske dono bachche null (ek hi bachcha wale node leaf nahi).**`,
    `**Asli jaanch:** **1500 random tree (negative values bhi) par root-to-leaf path sum ka haan/nahi, har raasta ginkar milaye hue jawab se barabar: 0 mismatch.**`,
    `**Max path sum (kisi bhi do node ke beech):** **bottom-up: har node par "yahan se ek taraf neeche jaata sabse achha raasta" lautao (max(0, ...) se negative chhodo), aur global jawab = val + left_gain + right_gain.**`,
    `**Max path sum ka code:** [[int a = max(0, mp(t->left)), b = max(0, mp(t->right)); best = max(best, t->val + a + b); return t->val + max(a, b);]] **Upar ek hi taraf (ek raasta), jawab me dono taraf (kinka mod).**`,
    `**Asli jaanch:** **1500 random tree par max path sum har do node ke beech brute (sab raaste) se barabar: 0 mismatch.**`,
    `**Diameter (sabse lamba raasta, edges):** **har node par: left height + right height (ye wo node "mod" ho to raasta).** **global best update; return 1 + max(L, R).**`,
    `**Asli sample (3,(5,(6),(2,(7),(4))),(1,(0),(8))):** **diameter (edges) 5.** **1500 random tree par diameter har-do-node-ki-doori (BFS) se barabar: 0 mismatch.**`,
    `**Diameter root se hokar guzre ye zaroori nahi:** **isliye har node par check.**`,
    `**LCA (Lowest Common Ancestor, binary tree):** [[if (!t || t == p || t == q) return t; L = lca(t->left); R = lca(t->right); if (L && R) return t; return L ? L : R;]] **Dono taraf mile to yahi LCA; ek hi taraf to wahi.** **O(n), O(h).**`,
    `**Asli LCA sample (3,(5,(6),(2,(7),(4))),(1,(0),(8))):** **(5, 1) = 3; (5, 4) = 5 (node khud apna purkha ho sakta).** **1500 random tree par root-se-raaste milakar nikale LCA se barabar: 0 mismatch.**`,
    `**BST me LCA aasaan:** **dono keys chhoti to left, dono badi to right, warna yahi.** **(Practice page.)**`,
    `**Galtiyan:** (1) **Path sum me ek-bachche wale node ko leaf maan lena.** (2) **Max path sum me negative gain ko na hatana (max(0, ...)).** (3) **Return ek taraf, jawab dono taraf wali baat ulajhana.** (4) **Diameter ko sirf root se ginna.** (5) **LCA me node ka khud ancestor hone ka case.** (6) **Edges aur nodes me diameter ginti.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 ; random 1500 trees vs brute: diameter, root-to-leaf path sum, max path sum, LCA -> 0 mismatches
// tree 3,(5,(6),(2,(7),(4))),(1,(0),(8)) : diameter(edges)=5 ; LCA(5,1)=3 ; LCA(5,4)=5

int best = 0;
int diam(Node* t) { if (!t) return 0; int L = diam(t->left), R = diam(t->right); best = max(best, L + R); return 1 + max(L, R); }

int mx = INT_MIN;
int maxGain(Node* t) {
    if (!t) return 0;
    int a = max(0, maxGain(t->left)), b = max(0, maxGain(t->right));
    mx = max(mx, t->val + a + b);          // yahan "mod" wala raasta
    return t->val + max(a, b);             // upar ek hi taraf
}
Node* lca(Node* t, Node* p, Node* q) {
    if (!t || t == p || t == q) return t;
    Node *L = lca(t->left, p, q), *R = lca(t->right, p, q);
    if (L && R) return t;
    return L ? L : R;
}`, note:NOTE},
  mistakes:[
    `**Max path sum me negative gain ko jodna.** max(0, gain) se chhodo; warna ek bura bachcha poora raasta bigaad deta.`,
    `**Path sum me ek hi bachche wale node ko leaf maan lena.** Leaf wo jiske dono bachche null hon; warna galat jawab milta.`],
  quiz:[
    {q:`Diameter nikaalne ka bottom-up tareeka?`, a:`**Har node par L + R se global best update, aur 1 + max(L, R) lautao.** Root se hokar guzre ye zaroori nahi.`},
    {q:`LCA binary tree me kaise?`, a:`**t null ya p/q ho to t; dono taraf se mile to t, warna jis taraf mila.** Asli (5,1) = 3, (5,4) = 5.`}],
  recap:`Height, path sum, asli jaanch, max path sum, code, asli jaanch, diameter, sample, root se zaroori nahi, LCA, asli LCA, BST LCA, galtiyan.`,
  can:[`Path sum, max path sum, diameter aur LCA recursive likh sakte ho.`, `Return aur global jawab ka farak samjha sakte ho.`]},

{ i:5, slug:'balanced-tree-complete-tree-perfect-tree-full-tree-definitions', icon:'table', title:'Balanced tree, complete tree, perfect tree, full tree — definitions',
  hook:`Binary tree ke **chaar "shape" ke naam** aksar ulajhte hain: **full (har node ke 0 ya 2 bachche), complete (upar se bharte, neeche left se), perfect (har level poora), balanced (left-right height ka fark <= 1).** Asli me **n = 1..8 ke heap-shaped trees par chaaron ko check kiya, aur full binary tree me "leaves = internal + 1" 2000 random me 0 apwaad.**`,
  points:[
    `**Full (proper) binary tree:** **har node ke 0 ya 2 bachche (koi akela bachcha nahi).** **Siddhant (asli 2000 random full tree par jaancha): leaves = internal nodes + 1.**`,
    `**Perfect binary tree:** **har internal node ke do bachche, aur saare leaf ek hi level par.** **Nodes = 2^h - 1.** **Asli h = 10, 16, 20: 1,023 / 65,535 / 10,48,575.**`,
    `**Complete binary tree:** **sab level poore, sirf aakhri level adhura, aur usme nodes left se laga hua.** **Array me index i ke bachche 2i, 2i+1 (1-index): bina pointer.** **Heap yahi shape.**`,
    `**Balanced (height-balanced):** **har node par |left height - right height| <= 1.** **Height O(log n) pakki.** **AVL tree is shart ko banaye rakhta.**`,
    `**Asli table (heap-shaped, n nodes):** **n=1: complete, perfect, full, balanced sab haan.** **n=2: complete, balanced haan; perfect, full nahi.** **n=3: sab haan.** **n=4: complete, balanced; full nahi.** **n=5: complete, full, balanced; perfect nahi.** **n=7: sab haan.** **n=8: complete, balanced; perfect/full nahi.**`,
    `**Skewed (sab ek taraf) 5 node (asli):** **complete nahi, full nahi, balanced nahi, height 5.**`,
    `**Rishte:** **perfect => full, complete, balanced.** **complete aur full alag-alag (n=5 full bhi, n=4 nahi).** **complete => balanced (asli: sab heap-shaped balanced).** **balanced complete ho ye zaroori nahi.**`,
    `**Complete ka check (BFS):** **queue me null bhi daalo; ek baar null dikhne ke baad koi non-null mila to complete nahi.**`,
    `**Balanced ka check (bottom-up):** **height nikalte hue fark > 1 mile to flag.** **O(n).** **Har node par height alag nikalna O(n²) hota.**`,
    `**Height-balanced me kam se kam nodes (asli, h = 1..10):** **1, 2, 4, 7, 12, 20, 33, 54, 88, 143.** **N(h) = N(h-1) + N(h-2) + 1 (Fibonacci jaisa), isliye balanced tree ka height <= ~1.44 log2 n.**`,
    `**Kyon farq padta:** **balanced se search/insert O(log n) pakka.** **Random BST ka height asli me 51 (n = 10 lakh), par sorted insert me n.**`,
    `**Galtiyan:** (1) **Full aur complete ko ek maan lena.** (2) **Perfect ko complete ke barabar.** (3) **Balanced ke check me har node par height dobara nikalna (O(n²)).** (4) **"Complete" me left-se-bharna bhoolna.** (5) **Sab shape ke naam kitabon me alag-alag (kuch me "full" ka matlab perfect): sawal ki paribhasha padho.** (6) **Skewed ko balanced maanna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// heap-shaped n=1..8 : complete haan sabhi ; perfect n=1,3,7 ; full n=1,3,5,7 ; balanced sabhi
// skewed 5 : complete=0 full=0 balanced=0 height=5
// full binary tree random 2000 : leaves = internal + 1 -> 0 apwaad
// min nodes in height-balanced tree h=1..10 : 1 2 4 7 12 20 33 54 88 143

bool isComplete(Node* root) {
    queue<Node*> q; q.push(root); bool seenNull = false;
    while (!q.empty()) {
        Node* c = q.front(); q.pop();
        if (!c) { seenNull = true; continue; }
        if (seenNull) return false;
        q.push(c->left); q.push(c->right);
    }
    return true;
}
int check(Node* t, bool& ok) {              // balanced: bottom-up height
    if (!t) return 0;
    int a = check(t->left, ok), b = check(t->right, ok);
    if (abs(a - b) > 1) ok = false;
    return 1 + max(a, b);
}`, note:NOTE},
  mistakes:[
    `**Full aur complete ko ek hi cheez maan lena.** Asli me n=5 heap-shaped tree full bhi hai aur complete bhi, par n=4 complete hai aur full nahi.`,
    `**Balanced ke check me har node par height alag se nikalna.** O(n²) ho jaata; neeche se height lautate hue ek hi pass me check karo.`],
  quiz:[
    {q:`Perfect, complete, full me farq?`, a:`**Perfect: saare leaf ek level, 2^h - 1 node. Complete: level poore, aakhri left-se bhara. Full: har node ke 0 ya 2 bachche.**`},
    {q:`Balanced tree ki shart aur fayda?`, a:`**Har node par left-right height ka fark <= 1; height O(log n) pakka.**`}],
  recap:`Full, perfect, complete, balanced, asli table, skewed, rishte, complete ka check, balanced ka check, min nodes, kyon farq, galtiyan.`,
  can:[`Chaaron shape ki paribhasha aur unke rishte bata sakte ho.`, `Complete aur balanced ka check likh sakte ho.`]},
];
