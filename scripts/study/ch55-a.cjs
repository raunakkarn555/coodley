// Stage 4.3 · Chapter c4-3-5 Trees & BST · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti/height pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'binary-tree-node-val-left-right-height-depth-levels-leaf-nodes', icon:'braces', title:'Binary tree — Node (val, left, right), height, depth, levels, leaf nodes',
  hook:`Tree = **khaandan ka vansh-vriksh:** **ek jad (root), har node ke zyada se zyada do bachche (left, right).** Asli me **perfect tree height 20: nodes 10,48,575 (= 2^20 - 1), leaves 5,24,288**; **random order me daale 10 lakh keys ka tree height sirf ~51**; aur **sorted order me daalne par 5000 keys ka height 5000 (linked list jaisa).**`,
  points:[
    `**Node:** [[struct Node { int val; Node* left; Node* right; };]] **Har node ke do pointer (nullptr = bachcha nahi).** **Tree = sirf root ka pata.**`,
    `**Shabdavali:** **root (sabse upar, koi parent nahi); parent/child; leaf (bina bachche ka); internal node (kam se kam ek bachcha); subtree (kisi node se neeche ka poora tree); sibling (ek parent ke bachche).**`,
    `**Depth (kisi node ki):** **root se us tak ke edges ki ginti (root ki depth 0).** **Level = depth (ya depth + 1, sawal padho).**`,
    `**Height:** **kisi node se sabse door ke leaf tak edges.** **Tree ka height = root ki height.** **Do ginti-rivaaz: edges se (ek node ka height 0) ya nodes se (ek node ka height 1).** **Asli sample (1,(2,(4,5)),3): nodes-me height 3, edges me 2, leaves 3, n = 5.**`,
    `**Height formula:** [[height(t) = t ? 1 + max(height(t->left), height(t->right)) : 0]] **(nodes-me ginti).** **O(n) time, O(h) stack.**`,
    `**Kul nodes ki seema:** **height h (nodes me) ka binary tree: kam se kam h node, zyada se zyada 2^h - 1.** **Asli perfect: h=10: 1,023; h=16: 65,535; h=20: 10,48,575 (sab 2^h - 1).** **h=20 ke perfect me leaves 5,24,288 (= 2^(h-1)).**`,
    `**Height n aur h ka rishta:** **balanced tree: h ~ log2 n.** **Skewed tree: h = n.** **Isiliye height hi tree ki "kaam ki tezi" tay karta (search/insert O(h)).**`,
    `**Asli: random order me daale tree ka height:** **n=1000: avg 21.9 (max 24), log2 n = 10.0.** **n=1,00,000: avg 40.8 (max 46), log2 n = 16.6.** **n=10 lakh: avg 50.7 (max 52), log2 n = 19.9.** **Yaani random insert se height ~2.5 x log2 n, badhta dheere.**`,
    `**Sorted order me daalne par (asli):** **n=5000 sorted insert: height 5000 (poora ek taraf).** **BST ka sabse bura haal; balanced tree (AVL/Red-Black) isi se bachate.**`,
    `**Tree memory me:** **pointer wale node (har node bikhra) ya array me (heap jaisa: index i ke bachche 2i, 2i+1).** **Complete tree ke liye array saaf.**`,
    `**Tree kyon:** **hierarchy (file system, HTML DOM, organization), tez search (BST), prefix (trie), priority (heap), expression, decision, parse tree.**`,
    `**Galtiyan:** (1) **Height ko edges ya nodes me ginne ka rivaaz sawal se na milana.** (2) **Khali tree ka height (0 ya -1, tay karo).** (3) **Random order se bane tree ko hamesha balanced maanna (sorted input par chain).** (4) **Leaf aur internal node ki paribhasha galat.** (5) **Level ko 0 ya 1 se shuru ka dhyan na rakhna.** (6) **Parent pointer ke bina parent dhoondna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// sample 1,(2,(4,5)),3 : height(nodes)=3 edges=2 leaves=3 n=5
// perfect h=10/16/20 : nodes 1023 / 65535 / 1048575 (=2^h-1) ; leaves h=20: 524288
// random insertion BST: n=1000 avg h 21.9 (max 24) ; n=1e5 avg 40.8 (max 46) ; n=1e6 avg 50.7 (max 52)
// sorted insertion n=5000 : height 5000

struct Node { int val; Node *left = nullptr, *right = nullptr; Node(int v) : val(v) {} };
int height(Node* t) { return t ? 1 + max(height(t->left), height(t->right)) : 0; }
int countNodes(Node* t) { return t ? 1 + countNodes(t->left) + countNodes(t->right) : 0; }`, note:NOTE},
  mistakes:[
    `**Height ko edges aur nodes me ghalat-malat karna.** Ek hi node ka height nodes-me 1, edges-me 0; asli sample (5 node) me nodes-me 3 aur edges-me 2 tha. Sawal ka rivaaz padho.`,
    `**Random order se bane BST ko hamesha balanced maanna.** Sorted input par asli me 5000 keys ka height 5000 aaya.`],
  quiz:[
    {q:`Height h (nodes me) ke binary tree me nodes ki seema?`, a:`**Kam se kam h, zyada se zyada 2^h - 1** (perfect). Asli h=20 par 10,48,575.`},
    {q:`Tree ka height search ki tezi kyon tay karta?`, a:`**Search/insert root se ek raaste par chalte hain: O(h).** Balanced h ~ log n, skewed h = n.`}],
  recap:`Node, shabdavali, depth, height, formula, nodes ki seema, height vs n, asli random height, sorted insert, memory, kyon tree, galtiyan.`,
  can:[`Binary tree ke node, height, depth aur leaf ki paribhasha bata sakte ho.`, `Height ka n se rishta asli ginti ke saath samjha sakte ho.`]},

{ i:1, slug:'tree-traversals-inorder-left-root-right-preorder-root-left-right-postorder-left-right-root', icon:'repeat', title:'Tree traversals — inorder (left-root-right), preorder (root-left-right), postorder (left-right-root)',
  hook:`Tree ke saare nodes ko **teen kramon me ghoomna**, bas **"root ko kab chhoo"** ka farak: **pehle (preorder), beech me (inorder), baad me (postorder).** Asli me **10,48,575 nodes ke perfect tree par inorder: recursive 8.0 ms, iterative 5.9 ms, aur BST ka inorder sorted nikla.** Sample (1,(2,(4,5)),3): **inorder 4 2 5 1 3; preorder 1 2 4 5 3; postorder 4 5 2 3 1.**`,
  points:[
    `**Teen DFS kram:** **inorder: L, root, R.** **preorder: root, L, R.** **postorder: L, R, root.** **Teeno me left hamesha right se pehle.**`,
    `**Recursive code (teeno ek jaise):** [[void in(Node* t) { if (!t) return; in(t->left); visit(t); in(t->right); }]] **visit ki jagah badalne se kram badalta.**`,
    `**Asli sample (1 ki left 2 (jiske 4, 5), right 3):** **inorder: 4 2 5 1 3.** **preorder: 1 2 4 5 3.** **postorder: 4 5 2 3 1.** **Iterative version teeno ke barabar (match = 1 1 1).**`,
    `**Kaun kab kaam ka:** **inorder: BST me sorted kram.** **preorder: tree ki copy/serialize (root pehle).** **postorder: delete (bachche pehle), expression evaluate, size/height nikalna.**`,
    `**Asli: BST ka inorder sorted:** **perfect tree (keys 0..n-1 inorder me daale) par inorder output sorted = true (n = 10,48,575).** **200000 random-insert BST par bhi sorted.**`,
    `**Iterative inorder (stack):** [[while (cur || !st.empty()) { while (cur) { st.push(cur); cur = cur->left; } cur = st.top(); st.pop(); visit(cur); cur = cur->right; }]] **Left ki chain stack me, pop par visit, phir right.**`,
    `**Iterative preorder:** **stack me root; pop, visit, phir right push, left push (taaki left pehle).**`,
    `**Iterative postorder (aasaan chaal):** **root-right-left (preorder jaisa par left/right ulta) nikaalo, phir poori list ulta kar do.**`,
    `**Asli time (perfect 10,48,575 nodes):** **inorder recursive 8.0 ms; iterative 5.9 ms; preorder 5.5 ms; postorder 6.8 ms.** **Sabhi O(n).**`,
    `**Stack ka kharcha:** **recursive me call stack O(h).** **Asli (8 MB stack): sidhi chain jaise tree (height n) par -O0 me n=1,50,000 tak chala, 2,00,000 par segfault; -O2 me 5,00,000 chala, 10,00,000 par segfault.** **Gehre tree par iterative stack (heap par) ya Morris (agle pages).**`,
    `**Do traversal se tree wapas banana:** **preorder + inorder (ya postorder + inorder) milkar tree ek hi banta (distinct values par).** **Sirf preorder se nahi (agle serialize page me asli ulajhan).**`,
    `**DFS vs BFS:** **ye teeno DFS (gehraai pehle).** **BFS = level-order (agla page).**`,
    `**Galtiyan:** (1) **Kram ka confusion (root kab).** (2) **Base case (null) bhoolna.** (3) **Iterative inorder me cur = cur->right bhoolna.** (4) **Preorder iterative me left pehle push (kram ulta).** (5) **Gehre skewed tree par recursion (segfault).** (6) **Visit ki jagah bhaari kaam karke traversal ko dheema karna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 1,(2,(4,5)),3 : inorder 4 2 5 1 3 ; preorder 1 2 4 5 3 ; postorder 4 5 2 3 1 ; iterative = recursive
// perfect tree n=1,048,575 : inorder recursive 8.0 ms ; iterative 5.9 ms ; preorder 5.5 ms ; postorder 6.8 ms ; inorder sorted = true
// skewed chain recursion (8 MB stack): -O0 150000 ok / 200000 segfault ; -O2 500000 ok / 1000000 segfault

void inorder(Node* t, vector<int>& o)  { if (!t) return; inorder(t->left, o); o.push_back(t->val); inorder(t->right, o); }
void preorder(Node* t, vector<int>& o) { if (!t) return; o.push_back(t->val); preorder(t->left, o); preorder(t->right, o); }
void postorder(Node* t, vector<int>& o){ if (!t) return; postorder(t->left, o); postorder(t->right, o); o.push_back(t->val); }

vector<int> inorderIter(Node* cur) {
    vector<int> o; vector<Node*> st;
    while (cur || !st.empty()) {
        while (cur) { st.push_back(cur); cur = cur->left; }
        cur = st.back(); st.pop_back(); o.push_back(cur->val); cur = cur->right;
    }
    return o;
}`, note:NOTE},
  mistakes:[
    `**Teeno kramon me root kab chhoona hai, ye gadbad karna.** Inorder me beech me (L, root, R), preorder me pehle, postorder me aakhir me; sample (1,(2,(4,5)),3) se haath se jaancho.`,
    `**Bahut gehre (skewed) tree par recursive traversal.** Asli me 8 MB stack par 10 lakh gehre chain par -O2 me bhi segfault aaya; iterative stack ya Morris lo.`],
  quiz:[
    {q:`BST ka inorder kaisa nikalta?`, a:`**Sorted (badhta) kram.** Asli 10,48,575 nodes aur 2 lakh random BST dono par sorted.`},
    {q:`Postorder iterative ki aasaan chaal?`, a:`**Root-right-left (preorder jaisa, left/right ulta) nikaalo aur list ulta kar do.**`}],
  recap:`Teen kram, recursive code, asli sample, kaun kab kaam, BST sorted, iterative inorder, preorder, postorder, asli time, stack kharcha, tree wapas banana, DFS vs BFS, galtiyan.`,
  can:[`Teeno traversal recursive aur iterative likh sakte ho.`, `Har traversal ka upyog bata sakte ho.`]},

{ i:2, slug:'level-order-traversal-bfs-with-queue-each-level-in-separate-list', icon:'ffwd', title:'Level-order traversal — BFS with queue, each level in separate list',
  hook:`Level-order = **tree ko tal-tal (level-by-level) padhna: pehle root, phir uske bachche, phir unke bachche.** **Queue** se. Asli me **10 lakh keys ke random BST me 51 level, sabse chauda level 79,647 nodes, kul 10,00,000 visit, 19.4 ms**; aur **level ki ginti = height (51 = 51).** Sample (3,(9),(20,(15),(7))): **[3] [9,20] [15,7].**`,
  points:[
    `**Idea:** **queue me root; jab tak queue khali nahi: ek node nikaalo, visit, uske bachche (left, right) push.** **Isse paas wale pehle, door wale baad me.**`,
    `**Har level alag list me:** [[while (!q.empty()) { int s = q.size(); for (int i = 0; i < s; i++) { ... } }]] **Level shuru hote waqt queue ka size s save karo, bas utne node us level ke.** **s ko loop me badalte q.size() se mat lo.**`,
    `**Asli sample (3, left 9, right 20 (jiske 15, 7)):** **levels [3] [9,20] [15,7].**`,
    `**Asli bada test (random BST, n = 10 lakh):** **levels 51, sabse chauda level (max width) 79,647 nodes, kul visit 10,00,000, 19.4 ms.** **Height bhi 51 (levels = height).**`,
    `**Complexity:** **time O(n); space O(w), w = sabse chauda level.** **Balanced/perfect tree me aakhri level ~ n/2 node: queue ~ n/2.** **DFS ka stack O(h), BFS ka queue O(w): dono alag.**`,
    `**Right side view (har level ka aakhri node):** **asli sample: 3 20 7.**`,
    `**Zigzag level order:** **odd levels list ulta.** **Asli sample: [3] [20,9] [15,7].**`,
    `**Level se ginti:** **levels ki ginti = height; max-width, minimum depth (pehla leaf jisme koi bachcha nahi, BFS me pehla level jahan mile).** **Min depth me BFS jaldi ruk sakta (DFS poora).**`,
    `**Kab BFS:** **"sabse paas wala", "level ke hisaab se", "sabse chhota raasta (unweighted)", min depth, connect next pointers.**`,
    `**Tree me visited ki zaroorat nahi:** **tree me cycle nahi (graph me visited chahiye).**`,
    `**Null bachche push na karo (aam tareeka):** **if (c->left) push.** **Serialize me null bhi push (aage ke page).**`,
    `**Galtiyan:** (1) **Level ka size loop ke andar badalte q.size() se lena.** (2) **Khali tree (root null) par q.push(null) aur crash.** (3) **Queue ki jagah stack (DFS ban jaata).** (4) **Bade tree me w bada ho sakta hai (memory).** (5) **Level 0/1 indexing.** (6) **Zigzag me bahari queue ka kram badal dena (sirf output list ulta karo).**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// 3,(9),(20,(15),(7)) : [3] [9,20] [15,7] ; right view 3 20 7 ; zigzag [3] [20,9] [15,7]
// random BST n=1e6 : levels 51, max width 79,647, visited 1,000,000, 19.4 ms ; height 51 = levels 51

vector<vector<int>> levelOrder(Node* root) {
    vector<vector<int>> out; if (!root) return out;
    queue<Node*> q; q.push(root);
    while (!q.empty()) {
        int s = q.size(); out.emplace_back();
        for (int i = 0; i < s; i++) {
            Node* c = q.front(); q.pop();
            out.back().push_back(c->val);
            if (c->left) q.push(c->left);
            if (c->right) q.push(c->right);
        }
    }
    return out;
}`, note:NOTE},
  mistakes:[
    `**Level ke loop me q.size() ko har iteration par dobara padhna.** Andar push se size badalta, level mil jaate; shuru me int s = q.size() save karo.`,
    `**Level-order ke liye queue ki jagah stack lagana.** Tab traversal DFS ban jaata; BFS ke liye queue (FIFO) chahiye.`],
  quiz:[
    {q:`Level-order ki space complexity?`, a:`**O(w), w = sabse chauda level** (queue). Asli random BST (10 lakh) me w = 79,647.`},
    {q:`Level ka size kaise tay karte?`, a:`**Level shuru hote waqt s = q.size() save karo; utne node nikaalo.**`}],
  recap:`Idea, har level alag, asli sample, asli bada test, complexity, right view, zigzag, level se ginti, kab BFS, visited, null, galtiyan.`,
  can:[`Level-order (har level alag list) likh sakte ho.`, `Right view aur zigzag banane ka tareeka bata sakte ho.`]},
];
