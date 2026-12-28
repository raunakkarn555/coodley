// Stage 4.4 · Chapter c4-4-1 Sorting Algorithms · topic 9 (interview)
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:9, slug:'interview-when-would-you-use-merge-sort-over-quick-sort', icon:'message', title:'Interview: When would you use merge sort over quick sort?',
  hook:`Interview ka classic sawal. Jawab ka dhancha: **stability, worst case, memory, data ki kism.** Asli me **std::sort (quick-type) n = 10 lakh par 70.6 ms, std::stable_sort (merge-type) 89.5 ms**; **1000 items (keys 0-4) par std::sort ne 551 barabar-key jodi ulti kar di, stable_sort ne 0**; aur **sorted input par pehla-pivot quick: 19,99,90,000 tulna, merge sirf n log n.**`,
  points:[
    `**Chhota jawab (zubani):** **"Jab stability chahiye, worst case O(n log n) pakka chahiye, ya data linked list/disk par ho, to merge sort. Array me average speed aur kam memory chahiye to quick sort."**`,
    `**1. Stability:** **merge stable (barabar par left pehle).** **Quick unstable.** **Asli: 1000 items, keys 0-4: std::sort ke baad 551 barabar-key jodi ulti; std::stable_sort ke baad 0.**`,
    `**2. Worst case:** **merge hamesha O(n log n).** **Quick bure pivot par O(n²) (asli sorted par pehla pivot: 19,99,90,000 tulna, depth 19,999).** **Random pivot isse bachata par guarantee nahi, sirf expected.**`,
    `**3. Memory:** **merge ko O(n) extra (arrays par).** **Quick in-place (O(log n) stack).** **Memory tight to quick/heap.**`,
    `**4. Speed (asli, n = 10 lakh random ints):** **std::sort 70.6 ms; std::stable_sort 89.5 ms.** **Pichhle numbers: apna merge 104.7 ms, apna quick 94.4 ms.** **Quick-type kuch tez, par fark chhota.**`,
    `**5. Linked list:** **merge sort natural: random access nahi chahiye; O(1) extra (pointer jodna).** **Quick me partition aur pivot mushkil.**`,
    `**6. External sort (disk):** **bade data ko chunks me sort, phir K-way merge (heaps chapter).** **Merge ka hi roop.**`,
    `**7. Parallelism:** **merge ke dono hisse bilkul alag: aasaan parallel.** **(Yahan parallel nahi chalaya; concept.)**`,
    `**8. Cache:** **quick sequential access par cache-friendly.** **Merge bhi sequential par temp ka kharcha.** **Asli: std::sort aage.**`,
    `**9. Duplicate:** **quick me 3-way partition lagana padta (asli 2-way par 19,99,90,000 tulna sab barabar par).** **Merge par asar nahi.**`,
    `**Kab quick:** **array, memory tight, stability nahi chahiye, average speed.** **Kab merge:** **stable chahiye (multi-key sort), linked list, external, guarantee.**`,
    `**Yaad rakho (library):** **C++ std::sort ya Python sorted (stable Timsort) me kya hai, ye library version par nirbhar; verify karo.** **Asli numbers me std::sort stable nahi nikla.**`,
    `**Galtiyan (jawab me):** (1) **Sirf "quick tez hai" bolna.** (2) **Merge ke O(n) memory ka zikr na karna.** (3) **Quick ke worst case ko chhupana.** (4) **Stability ka matlab na samjhana.** (5) **Linked list ka case bhool jaana.** (6) **Library ke behavior ko pakka bata dena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// n=1000 keys 0..4 : std::sort out-of-order equal pairs = 551 | std::stable_sort = 0
// n=1e6 ints : std::sort 70.6 ms | std::stable_sort 89.5 ms
// sorted n=20000, first-pivot quick : 199,990,000 compares, depth 19,999 ; merge : ~n log2 n

// multi-key sort: pehle marks, phir naam se stable rakhna
stable_sort(v.begin(), v.end(), [](auto& a, auto& b) { return a.marks < b.marks; });`, note:NOTE},
  mistakes:[
    `**Interview me sirf "quick sort tez hai" kehna.** Stability, worst case aur memory ki baat bhi bolo; asli me std::sort ne 551 barabar-key jodi ulti kar di jabki stable_sort ne 0.`,
    `**Library ke sort ko stable maan lena.** Asli me C++ std::sort stable nahi nikla; stable chahiye to stable_sort ya Python sorted.`],
  quiz:[
    {q:`Merge sort quick se kab behtar?`, a:`**Stability chahiye, worst-case guarantee chahiye, linked list ya external (disk) sort ho.**`},
    {q:`Quick sort kab behtar?`, a:`**Array par, memory tight (in-place), stability na chahiye, average speed.**`}],
  recap:`Zubani jawab, stability (asli), worst case, memory, speed, linked list, external, parallel, cache, duplicate, kab quick/merge, library, galtiyan.`,
  can:[`Merge vs quick ka jawab stability, worst case aur memory ke saath de sakte ho.`, `Asli numbers dekar apni baat ko sabit kar sakte ho.`]},
];
