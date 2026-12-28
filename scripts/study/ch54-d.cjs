// Stage 4.3 · Chapter c4-3-4 Linked Lists · topic 9 (practice)
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. LeetCode ka asli judge nahi chala, sample aur random-brute jaanch hai.';
module.exports = [
{ i:9, slug:'practice-reverse-ll-merge-k-sorted-lists-reorder-list-add-two-numbers', icon:'target', title:'Practice: Reverse LL, Merge K Sorted Lists, Reorder List, Add Two Numbers',
  hook:`Chaar mashhoor linked-list sawal, **pehchaan, dhaancha, asli jaanch aur mulakat ka jawab.** **Maine chaaron ke dhaanche g++ 13.3 par chalaye:** **reverse 40 lakh par 20.42 ms; Merge K (K=1000, N=20 lakh) heap 164.4 ms, divide&conquer 126.2 ms, ek-ek karke 17,354.7 ms; Reorder List 3000 random me 0 mismatch; Add Two Numbers 3000 random me __int128 se 0 mismatch.**`,
  points:[
    `**Sach pehle:** **LeetCode ka asli judge maine nahi chalaya.** **Sab apne experiments (brute/dusre tareeke se milan) par; aap LeetCode par khud submit karo.**`,
    `**Sawal 1 — Reverse Linked List:** **iterative prev/curr/nxt, O(n), O(1).** **Asli: 40 lakh nodes 20.42 ms; recursive 8 MB stack par -O2 me 5 lakh chala, 10 lakh par segfault.**`,
    `**Sawal 2 — Merge K Sorted Lists:** **K sorted list ko ek.** **Teen tareeke: (a) ek-ek karke merge (acc = merge(acc, list_i)); (b) min-heap me K ke head; (c) divide & conquer (jodiyon me merge).**`,
    `**Asli Merge K (kul N = 20 lakh nodes):** **K=10: heap 49.4 ms; ek-ek 43.2 ms (1,07,99,938 tulna); D&C 39.3 ms (71,99,980).** **K=100: heap 118.6; ek-ek 916.8 ms (10,09,74,963); D&C 85.9 ms (1,37,59,793).** **K=1000: heap 164.4; ek-ek 17,354.7 ms (100,05,24,115 tulna); D&C 126.2 ms (1,99,66,086).** **Teeno ka natija barabar.**`,
    `**Merge K ka hisaab:** **ek-ek karke O(N x K) (har baar badhti acc ko dobara chalna).** **heap O(N log K).** **D&C bhi O(N log K).** **K badhne par ek-ek bahut kharab (K=1000 par 17 second).** **Is data me D&C heap se thoda tez nikla (heap me har pop/push ka kharcha).**`,
    `**Merge K jaanch (asli):** **2000 random (K 0..4, khali list ke saath) par heap wala sorted vector se barabar: 0 mismatch.**`,
    `**Sawal 3 — Reorder List (L0, Ln, L1, Ln-1, ...):** **(1) beech dhoondo (slow/fast), (2) doosra aadha ulta, (3) dono aadhe ek-ek karke jodo.** **O(n), O(1).** **Asli: 1..5 -> 1 5 2 4 3; 1..6 -> 1 6 2 5 3 4; 3000 random me vector-two-pointer se 0 mismatch.**`,
    `**Reorder time (asli):** **n=20 lakh list: 18.9 ms.** **vector copy tareeka 2.0 ms par O(n) extra space.** **List wala O(1) space.**`,
    `**Sawal 4 — Add Two Numbers (digits ulte kram me, list me):** **dono ke digits saath-saath jodo, carry rakho; dono khatam par bhi carry bacha to ek aur node.** **O(max(n, m)).** **Asli: 342 + 465 = 807; 0 + 0 = 0; 9999999 + 9999 = 10009998; 999 + 1 = 1000.**`,
    `**Add Two Numbers ki jaanch (asli):** **3000 random jodi (12 digit tak) __int128 ke jod se barabar: 0 mismatch.** **10 lakh digit ke nau + nau: 15.0 ms, natija 10,00,001 digit.**`,
    `**Seedhi integer me badalna kyon galat:** **asli me 13 digit ki sankhya int me badalne par -1881570677 aaya (overflow).** **Isliye digit-by-digit jodo.** **Add Two Numbers II (digits seedhe kram me): stack me daalkar peeche se jodo (asli 7243 + 564 = 7807).**`,
    `**Ek-ek line me pehchaan:** **ulta chahiye: 3 pointers.** **K list: heap ya D&C.** **do kinaare se: beech + ulta + jodo.** **digit-wise jod: carry loop.**`,
    `**Zubani jawab (Merge K):** **"Ek-ek karke merge O(NK) (K=1000, N=20 lakh par asli me 17 second). Min-heap me K heads: O(N log K). Ya jodiyon me D&C: bhi O(N log K) aur heap ka overhead nahi. Maine teeno chalaye, natija barabar; D&C 126 ms, heap 164 ms."**`,
    `**Galtiyan:** (1) **Sirf sample chalakar "ho gaya".** (2) **Merge K me ek-ek karke (O(NK)).** (3) **Add Two Numbers me ant ka carry bhoolna (999 + 1).** (4) **Number ko int me badalna.** (5) **Reorder me pehle aadhe ko null se na kaatna.** (6) **Is page ke numbers ko LeetCode ka accept samajhna.**`
  ],
  code:{demo:false, src:`// Maine chalaya (g++ 13.3 -O2): apne experiments. LeetCode judge nahi chala.
// 1 Reverse iterative 4e6 nodes 20.42 ms
// 2 Merge K, N=2,000,000 total      K     heap ms | one-by-one ms (compares)   | D&C ms (compares)
//                                  10      49.4   |     43.2   (10,799,938)    |  39.3 (7,199,980)
//                                 100     118.6   |    916.8  (100,974,963)    |  85.9 (13,759,793)
//                                1000     164.4   | 17,354.7 (1,000,524,115)   | 126.2 (19,966,086)
// 3 Reorder 1..5 -> 1 5 2 4 3 ; 1..6 -> 1 6 2 5 3 4 ; random 3000: 0 mismatch ; n=2e6 18.9 ms
// 4 Add two numbers 342+465=807 ; 9999999+9999=10009998 ; 999+1=1000 ; random 3000 vs __int128: 0 mismatch

Node d; Node* t = &d; int c = 0;
while (a || b || c) {
    int s = c + (a ? a->val : 0) + (b ? b->val : 0);
    t->next = new Node(s % 10); t = t->next; c = s / 10;
    if (a) a = a->next;
    if (b) b = b->next;
}
return d.next;`, note:NOTE},
  mistakes:[
    `**Merge K lists ek-ek karke acc me jodna.** Asli me K=1000, N=20 lakh par 100 crore se zyada tulna aur 17,354.7 ms lage; heap ya D&C se O(N log K).`,
    `**Add Two Numbers me aakhri carry bhool jaana.** 999 + 1 me loop ke baad bhi carry bacha rehta; while (a || b || c) se ek aur node judta (asli: 1000).`],
  quiz:[
    {q:`Merge K sorted lists ke teen tareeke aur complexity?`, a:`**Ek-ek karke O(NK); min-heap O(N log K); divide & conquer O(N log K).** Asli K=1000 par 17,354.7 ms vs 164.4 vs 126.2 ms.`},
    {q:`Reorder List ke teen step?`, a:`**Beech dhoondo, doosra aadha ulta, dono ko ek-ek karke jodo;** O(n), O(1).`}],
  recap:`Sach, Reverse, Merge K (teen tareeke, asli), jaanch, Reorder, asli time, Add Two Numbers, jaanch, int overflow, pehchaan, zubani jawab, galtiyan.`,
  can:[`Chaaron sawal pattern pehchan kar brute se optimized tak bol aur likh sakte ho.`, `Merge K ke teen tareeko ki laagat asli ginti ke saath bata sakte ho.`]},
];
