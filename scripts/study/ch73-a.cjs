// Stage 4.6 · Chapter c4-6-8 Intervals & Monotonic Stack/Queue · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'ruler', title:'Interval basics — overlap condition and sorting by start',
  hook:`**Interval** matlab ek shuru aur ek ant (jaise meeting 10 se 11). Do intervals **overlap** kab karte? Aur sorting se kaam kaise aasan hota? **Closed intervals (dono sire shamil):** a ke shuru <= b ka ant aur b ka shuru <= a ka ant. Asli: **ye shart har point wale brute se 3000 par 0 mismatch**; par **closed par seedha strict < laga do to 3000 me 482 cases (jahan sire chhoote) alag jawab.**`,
  points:[
    `**Interval:** **ek (start, end) jodi. Closed ho to dono sire shamil; half-open ho to start shamil, end nahi.**`,
    `**Overlap ki shart (closed):** **a.start <= b.end aur b.start <= a.end.** Ek hi shart me do taraf ki jaanch.`,
    `**Sahi (asli):** **0 se 10 ke random intervals par 3000 cases me ye shart har point jaanchne wale brute se barabar: 0 mismatch.**`,
    `**Sire chhoote (touching):** **(1, 2) aur (2, 3) closed me overlap (point 2 saajha), half-open me nahi.** Pehle sawal padho, kaun sa maana gaya.`,
    `**Galat shart ka asar (asli):** **closed par strict < lagane se 3000 me 482 cases alag jawab.**`,
    `**Half-open ki shart:** **a.start < b.end aur b.start < a.end.** Meri jaanch: 3000 (khaali nahi wale) par brute se 0 mismatch.`,
    `**Sort by start kyun:** **sorted hone par ek interval ko sirf pichhle se milana; door wale ko dekhne ki zaroorat nahi.**`,
    `**Sort by end kab:** **greedy sawal (jaise sabse zyada non-overlapping) me end se sort.** Aage practice page par.`,
    `**Time:** **sort O(n log n); uske baad ek pass O(n).** Zyadatar sawal ka asli daam sort.`,
    `**Ek aur cheez:** **interval ke ant se pehle shuru ho (start > end) to input galat; pehle check.**`,
    `**Galtiyan:** (1) **Closed aur half-open ko mila dena.** (2) **Sirf ek taraf ki shart (a.start <= b.end) se overlap maan lena.** (3) **Sort ke bina seedha merge.** (4) **Sort by start jahan end chahiye.** (5) **Comparator me ghatav (overflow).** (6) **Sirf example par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: closed overlap vs point brute 3000 : 0 mismatch ; strict < on closed differs in 482/3000
bool overlapClosed(pair<int,int> a, pair<int,int> b) { return a.first <= b.second && b.first <= a.second; }
bool overlapHalfOpen(pair<int,int> a, pair<int,int> b) { return a.first < b.second && b.first < a.second; }
sort(v.begin(), v.end());                                    // by start (then end)`, note:NOTE},
  mistakes:[
    `**Closed aur half-open ka farak bhoolna.** Sire chhoone wale cases me jawab badal jaata (3000 me 482).`,
    `**Sirf ek shart se overlap maan lena.** Dono sharten chahiye.`],
  quiz:[
    {q:`Closed intervals ka overlap?`, a:`**a.start <= b.end aur b.start <= a.end.**`},
    {q:`Sort by start kyun?`, a:`**Pichhle se hi milana padta, door wale nahi dekhne.**`}],
  recap:`Interval, shart, sahi, sire, galat asar, half-open, sort by start, sort by end, time, check, galtiyan.`,
  can:[`Overlap ki shart likh sakte ho.`, `Closed aur half-open ka farak pehchante ho.`]},

{ i:1, icon:'layers', title:'Merge intervals',
  hook:`**Merge Intervals:** overlapping intervals ko jod do. **Idea:** start se sort karo; pichhla ant naye ke start se bada ya barabar ho to ant ko **max** se badhao, warna naya interval. Asli: **merge har-point wale brute se 3000 par 0 mismatch**; **meri ek galti (ant ko max ke bajaye naye ka ant) 3000 me 1388 galat**; **n = 10 lakh par sort 68.4 ms, merge pass sirf 9.9 ms.**`,
  points:[
    `**Idea:** **start se sort; result me aakhri interval se naya milta ho to uska ant badhao, warna naya jodo.**`,
    `**Merge ka kadam:** **aakhri.ant = max(aakhri.ant, naya.ant).** Bade interval ke andar chhota aa jaye, tab bhi sahi.`,
    `**Sahi (asli):** **0 se 12 ke random intervals (n <= 8) par 3000 cases me merge ek-ek point (doguni coordinate se) jodne wale brute se barabar: 0 mismatch.**`,
    `**Meri galti (asli):** **ant = naya.ant (max ke bina) likhne par 3000 me 1388 galat.** Jaise (1, 10) ke baad (2, 3).`,
    `**Touching:** **(1, 2) aur (2, 3) jodne hain? LeetCode me haan, isliye <=.** Alag chahiye to <.`,
    `**Speed (asli):** **n = 10 lakh intervals: sort 68.4 ms, merge pass 9.9 ms, natija 6,06,449 intervals.**`,
    `**Seekh:** **sort hi daam ka bada hissa (68.4 vs 9.9 ms).** Input pehle se sorted ho to sort ki zaroorat kam.`,
    `**Sorted input par (asli):** **wahi 10 lakh sorted par kul 23.5 ms (sort ka kaam bhi).**`,
    `**Memory:** **result alag vector; ya jagah par badal sakte (in-place).** Mera code alag vector.`,
    `**Time:** **O(n log n) sort + O(n) pass; extra O(n).**`,
    `**Galtiyan:** (1) **max ke bina ant badalna.** (2) **Sort na karna.** (3) **Touching par galat <.** (4) **Original input badal dena jab dobara chahiye.** (5) **Khaali list.** (6) **Int overflow bade coordinates par.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: merge vs brute 3000 : 0 ; bug (end = x.second) 1388/3000 wrong ; n=1e6: sort 68.4 ms, pass 9.9 ms
vector<pair<int,int>> mergeI(vector<pair<int,int>> v) {
    sort(v.begin(), v.end());
    vector<pair<int,int>> r;
    for (auto& x : v) {
        if (!r.empty() && x.first <= r.back().second) r.back().second = max(r.back().second, x.second);
        else r.push_back(x);
    }
    return r;
}`, note:NOTE},
  mistakes:[
    `**Ant ko max ke bina badalna.** Asli run me 3000 me 1388 galat.`,
    `**Sort bhoolna.** Aage ke interval pehle ke saath na mil paate.`],
  quiz:[
    {q:`Merge ka kadam?`, a:`**aakhri.ant = max(aakhri.ant, naya.ant).**`},
    {q:`Merge ka asli daam kahan?`, a:`**Sort me (68.4 ms vs 9.9 ms pass).**`}],
  recap:`Idea, kadam, sahi, galti, touching, speed, seekh, sorted, memory, time, galtiyan.`,
  can:[`Merge Intervals likh sakte ho.`, `Max wali galti pehchante ho.`]},

{ i:2, icon:'columns', title:'Insert interval and interval intersections',
  hook:`**Insert Interval:** sorted, na-overlap intervals me ek naya daalo aur jahan overlap ho jodo, **O(n)** me. **Intersections:** do sorted lists ke saajhe tukde, **do pointer** se. Asli: **insert (linear) "daalo + merge" wale tareeke se 3000 par 0 mismatch**; **intersections (do pointer) har jode ko aazmane wale brute se 3000 par 0**; **n = m = 10 lakh par intersections 9.6 ms.**`,
  points:[
    `**Insert Interval ka dhaancha:** **teen hisse: (1) jo naye se poori tarah pehle, (2) jo naye se overlap, (3) jo poori tarah baad me.**`,
    `**Hissa 1:** **jab tak i.ant < naya.start, result me daalo.**`,
    `**Hissa 2:** **jab tak i.start <= naya.ant, naya = (min start, max ant), aage.**`,
    `**Hissa 3:** **bacha hua sab jod do.** Naya (jura hua) hissa 2 ke baad daalna.`,
    `**Sahi (asli):** **0 se 12, n <= 6 par 3000 cases me linear insert "list me daalkar poora merge" ke barabar: 0 mismatch.**`,
    `**Intersections:** **do sorted na-overlap lists A aur B; do pointer p, q.**`,
    `**Kadam:** **lo = max(starts), hi = min(ends); lo <= hi to saajha tukda. Jiska ant chhota use aage badhao.**`,
    `**Sahi (asli):** **3000 cases me do pointer ka natija sab jodi aazmane wale brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = m = 10 lakh par intersections 9.6 ms, 10 lakh natije.**`,
    `**Time:** **Insert O(n); intersections O(n + m).** Dono me list pehle se sorted maani gayi.`,
    `**Galtiyan:** (1) **Hissa 2 me min/max bhoolna.** (2) **Naya ko hissa 2 ke baad na jodna.** (3) **Intersections me galat list ka pointer badhana.** (4) **lo <= hi ki jagah lo < hi (touching chhutna).** (5) **Sorted maanna jab nahi hai.** (6) **Khaali list.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: insert vs insert+merge 3000 : 0 ; intersections vs all pairs 3000 : 0 ; n=m=1e6: 9.6 ms
size_t p = 0, q = 0;
while (p < A.size() && q < B.size()) {
    int lo = max(A[p].first, B[q].first), hi = min(A[p].second, B[q].second);
    if (lo <= hi) res.push_back({lo, hi});
    if (A[p].second < B[q].second) p++; else q++;      // jiska ant chhota, use aage
}`, note:NOTE},
  mistakes:[
    `**Intersections me jiska ant bada use aage badhana.** Chhota ant wala aage badhana hai.`,
    `**Insert me naya ko hissa 2 ke baad na jodna.** Natija me naya gayab.`],
  quiz:[
    {q:`Insert Interval ke teen hisse?`, a:`**Pehle ke, overlap ke (jodo), baad ke.**`},
    {q:`Intersections me kise aage badhate?`, a:`**Jiska ant chhota.**`}],
  recap:`Dhaancha, hissa 1, hissa 2, hissa 3, sahi, intersections, kadam, sahi, speed, time, galtiyan.`,
  can:[`Insert Interval O(n) me kar sakte ho.`, `Do pointer se intersections nikal sakte ho.`]},

{ i:3, icon:'users', title:'Meeting rooms — sweep line and min-heap',
  hook:`**Meeting Rooms II:** ek saath chalne wali meetings ki sankhya = kam se kam kitne rooms. Do tareeke: **min-heap (sabse jaldi khatam hone wale ka ant)** aur **sweep line (start +1, end -1 ke events sort karke).** Asli: **dono tareeke har-point wale brute se 3000 par 0 mismatch (sweep me tie par pehle end)**; **par tie par pehle start rakha to 3000 me 1068 galat**; **n = 10 lakh par heap 83.9 ms, sweep 154.6 ms (alag random input).**`,
  points:[
    `**Sawal:** **meetings (start, end) half-open; ek saath kitni se zyada nahi chalti?**`,
    `**Min-heap tareeka:** **start se sort; heap me chal rahi meetings ke ant. Naye ka start <= heap ka sabse chhota ant to wo room khaali (pop), phir naya ant daalo.**`,
    `**Jawab:** **heap ka antim size.**`,
    `**Sahi (asli):** **n <= 8 par 3000 cases me heap ka size har point par ginne wale brute se barabar: 0 mismatch.**`,
    `**Sweep line:** **har meeting ke do events: (start, +1) aur (end, -1); sab sort; chalta jod ka max.**`,
    `**Tie ka niyam:** **same time par pehle -1 (end), phir +1 (start), kyunki meeting end hote hi room khaali.**`,
    `**Sahi (asli):** **end pehle wala sweep brute se 3000 par 0 mismatch.**`,
    `**Galat tie (asli):** **same time par pehle start rakha to 3000 me 1068 galat.** Is bug me pairs (1, 2) aur (2, 3) ek saath dikhte.`,
    `**Speed (asli):** **n = 10 lakh: heap 83.9 ms (20 rooms); sweep 154.6 ms (23 rooms); dono alag random input hain, seedhi tulna nahi.**`,
    `**Meeting Rooms I:** **sirf "koi do overlap karte?" sorted karke padosi jodi jaanch.** Aage practice page par.`,
    `**Galtiyan:** (1) **Tie par galat kram.** (2) **Sort ke bina heap.** (3) **Heap ko max-heap banana.** (4) **start <= top ki jagah start < top.** (5) **Closed aur half-open milana.** (6) **Alag-alag input ke ms ko seedhe tulna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: heap vs brute 3000 : 0 ; sweep (end first on tie) 0 ; sweep (start first on tie) 1068/3000 wrong
// n=1e6: heap 83.9 ms (20 rooms) ; sweep 154.6 ms (23 rooms) - alag random inputs
sort(v.begin(), v.end());
priority_queue<int, vector<int>, greater<int>> h;
for (auto& x : v) {
    if (!h.empty() && h.top() <= x.first) h.pop();
    h.push(x.second);
}
int rooms = h.size();`, note:NOTE},
  mistakes:[
    `**Sweep me tie par pehle start rakhna.** Asli run me 3000 me 1068 galat.`,
    `**Heap me start < top lagana.** Half-open me end par hi room khaali.`],
  quiz:[
    {q:`Sweep me tie par kya pehle?`, a:`**End (-1), phir start (+1).**`},
    {q:`Min-heap me kya rakhte?`, a:`**Chal rahi meetings ke ant.**`}],
  recap:`Sawal, heap, jawab, sahi, sweep, tie, sahi, galat tie, speed, Rooms I, galtiyan.`,
  can:[`Meeting Rooms II dono tareeke se kar sakte ho.`, `Tie ka niyam samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
