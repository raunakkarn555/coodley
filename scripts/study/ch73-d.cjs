// Stage 4.6 · Chapter c4-6-8 Intervals & Monotonic Stack/Queue · topics 12-13 (interview)
const NOTE = 'Ye interview-advice "mera tareeka" hai, naapi hui cheez nahi; interviewer ki pasand alag ho sakti. Numbers asli g++ 13.3 -O2 run ke hain, ms aapki machine par alag aayenge. "andaza" wale numbers scale kiye hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'mic', title:'Interview: Explain how the monotonic stack finds the next greater element in O(n)',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **stack me un indexes ko rakho jinhe agla bada abhi nahi mila; naya element aate hi jo chhote hain unhe pop karo, unka agla bada wahi naya element. Har index ek baar push, ek baar pop, isliye O(n).** Asli: **brute se 3000 par 0 mismatch**; **n = 1 crore random par 86.2 ms, 1 crore push aur 99,99,991 pop**; **ghatte array par n = 1 lakh me stack 0.26 ms, brute 1330.8 ms.**`,
  points:[
    `**Jawab ka dhaancha:** **(1) sawal, (2) brute ka daam, (3) stack idea, (4) ek chhota example, (5) O(n) ka saboot, (6) edge cases.**`,
    `**Brute ka daam:** **har i par aage scan; worst O(n^2). Asli: ghatte array n = 1 lakh par 1330.8 ms.**`,
    `**Stack ka matlab:** **stack me wo indexes jinka agla bada abhi nahi mila; upar se neeche tak values badhti (neeche bada, upar chhota).**`,
    `**Example par:** **a = 2, 1, 5: 2 push, 1 push, 5 aaya to 1 aur 2 pop; dono ka agla bada 5.**`,
    `**Saboot:** **har index ek baar push, kam se kam ek baar pop; kul kaam <= 2n.** Asli: n = 1 crore par push 1 crore, pop 99,99,991.`,
    `**Verify kaise:** **chhote random cases par brute se milaya (asli: next greater aur next smaller 3000 par 0 mismatch).**`,
    `**Speed (asli):** **n = 1 crore random par 86.2 ms; ghatte array par n = 1 lakh me 0.26 ms.**`,
    `**Edge cases:** **barabar values (strict ya non-strict), jo bache stack me (-1), circular (do round), khaali array.**`,
    `**Vistaar:** **Daily Temperatures, Stock Span, Largest Rectangle, Sum of Subarray Minimums sab isi idea ke roop.**`,
    `**Mera tareeka:** **pehle brute ka dard dikhana, phir stack, phir saboot, phir ek vistaar ka naam.** 3-4 minute me.`,
    `**Galtiyan:** (1) **Saboot ke bina "O(n)" bolna (andar while hai).** (2) **Index aur value ko milana.** (3) **Barabar values par chup rehna.** (4) **Circular ka zikr na karna.** (5) **Sirf code, shabd nahi.** (6) **Bina asli test ke "sahi hai" kehna.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// next greater vs brute 3000 : 0 ; n=1e7: 86.2 ms (pushes 1e7, pops 9,999,991) ; decreasing n=1e5: stack 0.26 ms vs brute 1330.8 ms
vector<int> ng(n, -1), st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && a[st.back()] < a[i]) { ng[st.back()] = i; st.pop_back(); }
    st.push_back(i);
}`, note:NOTE},
  mistakes:[
    `**"O(n)" bolna par saboot na dena.** while ke andar while jaisa lagta; kul push/pop 2n kehna zaroori.`,
    `**Barabar values par chup rehna.** Interviewer yahi poochhta.`],
  quiz:[
    {q:`Stack O(n) kyun?`, a:`**Har index ek baar push, ek baar pop.**`},
    {q:`Stack me kya rakhte?`, a:`**Indexes jinka agla bada abhi nahi mila.**`}],
  recap:`Dhaancha, brute, matlab, example, saboot, verify, speed, edge cases, vistaar, mera tareeka, galtiyan.`,
  can:[`Next greater ka O(n) saboot de sakte ho.`, `Edge cases bata sakte ho.`]},

{ i:13, icon:'mic', title:'Interview: Merge overlapping intervals and discuss complexity',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **start se sort, phir ek pass: overlap ho to ant ko max se badhao, warna naya interval. Time O(n log n) (sort), extra jagah O(n).** Asli: **merge brute se 3000 par 0 mismatch**; **max ke bina likhne par 3000 me 1388 galat**; **n = 10 lakh par sort 68.4 ms, pass 9.9 ms, pehle se sorted par kul 23.5 ms.**`,
  points:[
    `**Sawal saaf karo:** **closed ya half-open? touching (1, 2) aur (2, 3) jodne hain? input sorted hai?**`,
    `**Tareeka:** **start se sort; result ke aakhri se naya overlap kare to ant = max(dono ant), warna naya interval.**`,
    `**Time:** **O(n log n) sort ka daam; pass O(n).** Asli: sort 68.4 ms, pass 9.9 ms (n = 10 lakh).`,
    `**Jagah:** **output ke liye O(n), ya jagah par badal sakte; sort ki jagah alag.**`,
    `**Pehle se sorted ho to:** **sort hata do, O(n).** Asli: sorted par kul 23.5 ms (maine sort phir bhi chalaya).`,
    `**Verify kaise:** **chhote random cases par har-point wale brute se milaya (asli: 3000, 0 mismatch).**`,
    `**Ant ko max kyun:** **bade interval ke andar chhota aaye, tab bhi sahi ant.** Bina max 3000 me 1388 galat.`,
    `**Touching par:** **LeetCode me jodte; isliye <=; interviewer se poochho.**`,
    `**Vistaar ke naam:** **Insert Interval O(n) (sorted maanke), Intersections do pointer se, Meeting Rooms II heap se.**`,
    `**Mera tareeka:** **sawal saaf, example, sort, ek pass, time/jagah, phir edge cases (khaali, ek interval, sab overlap).**`,
    `**Galtiyan:** (1) **Max na lena.** (2) **Sort bhoolna.** (3) **Touching par bina poochhe karna.** (4) **Time sirf O(n) bolna.** (5) **Bade coordinates par int overflow.** (6) **Bina example ke seedha code.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// merge vs brute 3000 : 0 ; bug (end = x.second) 1388/3000 wrong ; n=1e6: sort 68.4 ms, pass 9.9 ms ; already sorted 23.5 ms
sort(v.begin(), v.end());
vector<pair<int,int>> r;
for (auto& x : v) {
    if (!r.empty() && x.first <= r.back().second) r.back().second = max(r.back().second, x.second);
    else r.push_back(x);
}`, note:NOTE},
  mistakes:[
    `**Time sirf O(n) bolna.** Sort ke karan O(n log n).`,
    `**Touching par bina poochhe faisla.** Closed me jodte, half-open me nahi.`],
  quiz:[
    {q:`Merge ka time?`, a:`**O(n log n), sort ke karan.**`},
    {q:`Ant ko max kyun?`, a:`**Bade interval ke andar chhota aa sakta.**`}],
  recap:`Sawal saaf, tareeka, time, jagah, sorted, verify, max kyun, touching, vistaar, mera tareeka, galtiyan.`,
  can:[`Merge Intervals ki complexity samjha sakte ho.`, `Edge cases bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
