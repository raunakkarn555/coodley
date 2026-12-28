// Stage 3.1 · Chapter c3-1-2 · topics 0-3
module.exports = [
{ i:0, slug:'inner-join-rows-matching-in-both-tables', icon:'link', title:'INNER JOIN — rows matching in BOTH tables',
  hook:`Data ek table me nahi, **kai tables me baanta** hota hai: **users alag, orders alag.** "**Asha ne kaunsa order kiya**" janne ke liye dono ko **ek common column se jodna** padta. **INNER JOIN** sabse seedha join: **sirf wahi rows jinka dono taraf match hai.** Jaise **shaadi ke card ki list aur gate par aaye mehmaano ki list**: dono me jinka naam hai, wahi **match.** Asli PostgreSQL par chala kar dekha.`,
  points:[
    `**Syntax:** [[select u.name, o.id from users u inner join orders o on o.user_id = u.id]]. **Teen cheez:** (1) **kaun si do tables**, (2) **kaunse column se jodna** ([[on ...]]), (3) **alias** ([[u]], [[o]]) taaki naam chhote rahein. **"inner" likhna zaruri nahi**, sirf [[join]] bhi wahi.`,
    `**Asli me 12 rows:** users 8, orders 12; **har order ka ek hi user**, isliye **12 rows**. **Om aur Sana ke koi order nahi**, isliye **unki rows inner join me gayab.** **Seedha niyam:** **INNER JOIN me match na ho to row nahi.**`,
    `**Chhota udaharan (a=1,2,3 aur b=2,3,4):** [[select a.id, v, w from a join b using (id)]] -> **sirf id 2 aur 3** (**2 rows**). **1 sirf a me, 4 sirf b me**, dono gaye. **Venn diagram:** **beech ka overlap.**`,
    `**ON vs USING:** **ON** me **shart khud likho** ([[on o.user_id = u.id]], **alag naam** bhi chalega). **USING (id)** tab jab **dono tables me column ka naam wahi** ho: **result me wo column ek hi baar** aata. **Asli me** [[using (id)]] ne **ek id column** di, jabki [[select *]] ke saath [[on]] me **do id columns.** **Dhyan:** [[select id ... on t1.id = t2.id]] -> **ERROR: column reference "id" is ambiguous**; **hamesha alias.column** likho.`,
    `**NATURAL JOIN se bacho:** ye **jo bhi naam wale columns dono me hon, unhi par** khud jod deta. **Asli me** t1 aur t2 me **id, name, created** teeno same naam the, to **natural join teeno par** juda aur **0 rows** aayi (name x aur y alag the). **Kal koi column add ho gaya** to **query chup-chaap badal jaati.** **Kabhi use mat karo.**`,
    `**Duplicate match ka ginti-khel:** d1 me **key 1 do baar**, d2 me **key 1 teen baar** -> **2 x 3 = 6 rows.** **Join ek-se-kai (one-to-many) me rows badhti hain.** **Asli me:** orders aur order_items join karke [[sum(o.amount)]] **8493** aaya jabki **asli total 3996** (order ki amount **uske items ki ginti jitni baar** jud gayi). **Ye "fan-out"** hai: **pehle aggregate, phir join** (pichhla GROUP BY topic).`,
    `**NULL se match nahi hota:** **NULL = NULL bhi true nahi** (unknown). **Asli me** dono table me ek ek NULL key thi, [[on n1.k = n2.k]] se **1 row** (sirf key 1), [[on n1.k is not distinct from n2.k]] se **2 rows** (NULL bhi mila). **Zyadatar achha ki NULL match na ho**; jab chahiye tab **IS NOT DISTINCT FROM.**`,
    `**Join kaise chalta (planner ke teen tareeke, jaan lo):** **Nested loop** (chhota ek taraf, doosre me **index se dhoondo**), **Hash join** (**ek table ki hash map**, doosri scan karke match; **bade, bina-index** ke kaam), **Merge join** (**dono sorted** ho to saath-saath chalao). **Asli me** [[explain]] ne users/orders par **Hash Join** dikhaya. **Aap likhte "kya chahiye", database tay karta "kaise".**`,
    `**FK par index (bada fark):** **500,000 orders aur 10,000 customers**, ek customer ke orders: [[... where c.id = 77]] **bina [[cust_id]] index ke ~16 ms** (**Parallel Seq Scan**, 249,976 rows har worker par chhodi), **index banane ke baad ~0.06 ms execution** (**Bitmap Index Scan**), dono me **47 rows.** **PostgreSQL FK column par index khud nahi banata**, **khud banao** (verify karo apne data par).`,
    `**Galtiyan:** (1) **ON likhna bhool jaana** (**cross join** ban jaata, aage). (2) **Galat column se jodna** (id = id). (3) **Ambiguous column.** (4) **NATURAL JOIN.** (5) **One-to-many join ke baad sum (fan-out).** (6) **FK par index na hona.** (7) **NULL key se match ki ummeed.** (8) **Jin rows ka match nahi unko bhi dikhana ho** to INNER nahi, **LEFT** (agla topic).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- a = 1,2,3 ; b = 2,3,4
select a.id, v, w from a join b using (id);                  --  2 a2 b2 | 3 a3 b3   (2 rows)

-- users x orders
select count(*) from users u join orders o on o.user_id = u.id;   --  12  (Om, Sana nahi)

-- ambiguous column
select id from t1 join t2 on t1.id = t2.id;
--  ERROR: column reference "id" is ambiguous

-- natural join (id, name, created teeno naam same) -> chup-chaap teeno par juda
select count(*) from t1 natural join t2;                     --  0

-- one-to-many ka fan-out
select sum(o.amount) from orders o join order_items i on i.order_id = o.id;       --  8493 (galat)
select sum(amount) from orders where id in (select order_id from order_items);    --  3996 (sahi)

-- NULL key
select count(*) from n1 join n2 on n1.k = n2.k;                       --  1
select count(*) from n1 join n2 on n1.k is not distinct from n2.k;    --  2

-- FK par index : 500k orders, 10k customers, ek customer
-- bina index : Parallel Seq Scan ~16 ms ; index ke baad : Bitmap Index Scan ~0.06 ms (47 rows)
create index on ord2 (cust_id);`, note:`Sab output asli PostgreSQL 16.15 par chale. Timing ek local run ka hai aur machine par nirbhar: apne data par EXPLAIN (ANALYZE) se verify karo.`},
  mistakes:[
    `**One-to-many join ke baad sum lagana.** Parent ki amount har bachche ke saath dohrai jaati hai (asli me 8493 vs 3996); pehle aggregate karo phir join.`,
    `**NATURAL JOIN use karna.** Naam wale sab columns par chup-chaap judta hai; naya column aate hi result badal jaata. ON ya USING me columns saaf likho.`],
  quiz:[
    {q:`INNER JOIN me match na hone wali row ka kya hota?`, a:`**Row result me aati hi nahi.** Asli me users 8, orders 12 par inner join ne 12 rows di; Om aur Sana (koi order nahi) gayab.`},
    {q:`Foreign key column par index kyu banate?`, a:`PostgreSQL FK par index **khud nahi banata.** Bina index ke join/lookup poori table scan karta (asli me ~16 ms), index ke baad Bitmap Index Scan (~0.06 ms). Verify karo apne data par.`}],
  recap:`INNER JOIN sirf dono taraf ke match. ON se shart, USING jab naam same. Alias aur ambiguous error. NATURAL JOIN avoid. One-to-many se rows badhti (fan-out). NULL match nahi, IS NOT DISTINCT FROM. Nested loop/hash/merge. FK par index.`,
  can:[`INNER JOIN ON/USING se likh kar ginti ka andaza laga sakte ho.`, `Fan-out aur FK index jaisi galtiyan pehchaan sakte ho.`]},

{ i:1, slug:'left-join-all-left-rows-matching-right-nulls', icon:'left', title:'LEFT JOIN — all left rows + matching right, NULLs for no match',
  hook:`Report me "**har user ke orders**" dikhani hai, **jinhone kuch kharida nahi unhe bhi**, "0 orders" ke saath. INNER JOIN unhe **ud** deta. **LEFT JOIN** **left (pehli) table ki har row** rakhta; **right me match na mile to wahan NULL.** Jaise **class register**: **har bachche ka naam hai**, jo test dene aaya uske number, **jo nahi aaya uske saamne khaali.** Pichhla interview topic isi ka chhota roop tha; yahan **poora.**`,
  points:[
    `**Syntax:** [[select u.name, o.id from users u left join orders o on o.user_id = u.id]]. **Left = [[from]] me pehle likhi table.** **Asli me 14 rows** (12 match + **Om** + **Sana**, jinki order columns **NULL**). **Ginti niyam:** **LEFT >= left table ki rows** aur **>= INNER.**`,
    `**Chhota udaharan:** a=1,2,3 aur b=2,3,4: [[a left join b using (id)]] -> **(1, a1, NULL), (2, a2, b2), (3, a3, b3).** **1 ka w khaali**, **b ka 4 gayab** (right me bachi, left me nahi).`,
    `**Anti-join (jinka kuch nahi):** [[left join ... where o.id is null]] -> **asli me Om, Sana.** **Right ki wo column** jo **kabhi NULL nahi hoti (primary key)** check karo. **Doosra roop** [[not exists (...)]], **teesra NOT IN (NULL jaal)** se bacho.`,
    `**Sabse bada jaal: WHERE vs ON.** [[left join orders o on o.user_id = u.id where o.status = 'paid']] -> **asli me 9 rows**: NULL wali rows **WHERE me gir gayin**, join **INNER ban gaya.** **Sahi:** [[left join orders o on o.user_id = u.id and o.status = 'paid']] -> **har user rahega**: **Asha 3, Kabir 3, Dev 1, Isha 1, Ravi 1, Meera 0, Om 0, Sana 0.** **Niyam:** **right table ki shart ON me**, **left table ki WHERE me.** **Chhote udaharan me** [[on a.id = b.id and b.w = 'b3']] se **3 rows**, [[where b.w = 'b3']] se **sirf 1.**`,
    `**count ka jaal:** left join ke baad [[count(*)]] **match na hone wali row ko bhi 1 ginta** (**Om = 1** asli me). **Sahi:** [[count(o.id)]] (**right ki column**, NULL nahi ginta) -> **Om = 0.** **Isi tarah** [[sum(o.amount)]] NULL deta, [[coalesce(sum(...), 0)]] lagao.`,
    `**Right ki kai matching rows:** **left ki ek row, right ki 3 matching** to **3 rows** (**left ki row dohrati**). **Report me "har user ek hi row"** chahiye to **right ko pehle aggregate** (CTE/subquery me user_id par group) phir **LEFT JOIN**, ya [[lateral]] (aage).`,
    `**Left join ke baad inner join ka jaal:** [[users left join orders ... join order_items ...]] -> **asli me 7 rows** (jinka order nahi unki row **doosre INNER JOIN ne phir mita di**), jabki [[... left join orders ... left join order_items ...]] -> **17 rows.** **Chain me aage bhi LEFT** rakho, agar left ki rows bachani hain.`,
    `**Kab LEFT, kab INNER:** **"jinka kuch bhi nahi usko bhi dikhao" / "missing dhoondo"** -> LEFT. **Sirf jinka match hai** -> INNER (**planner ko zyada azaadi**, aksar tez). **Zarurat na ho to LEFT mat lagao.**`,
    `**Galtiyan:** (1) **Right ki shart WHERE me** (LEFT -> INNER). (2) **count(*)** ki jagah count(right_col). (3) **Aggregate (SUM) ka NULL** na sambhalna. (4) **Left aur right table ulta likh dena.** (5) **Aage ek aur INNER JOIN** laga dena. (6) **One-to-many se left ki row dohrana** aur total phulna. (7) **NOT IN se anti-join** (NULL).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- a = 1,2,3 ; b = 2,3,4
select a.id, v, w from a left join b using (id) order by 1;
--  1 a1 NULL | 2 a2 b2 | 3 a3 b3

select count(*) from users u left join orders o on o.user_id = u.id;                -- 14
select u.name from users u left join orders o on o.user_id = u.id where o.id is null; -- Om, Sana (anti-join)

-- jaal : right ki shart WHERE me  -> LEFT INNER ban gaya
select count(*) from users u left join orders o on o.user_id = u.id where o.status = 'paid';        -- 9
-- sahi : shart ON me
select u.name, count(o.id) as paid
from users u left join orders o on o.user_id = u.id and o.status = 'paid'
group by u.id, u.name order by paid desc, u.name;      -- Asha 3, Kabir 3, Dev 1, Isha 1, Ravi 1, Meera 0, Om 0, Sana 0

-- chhote udaharan me ON vs WHERE
select count(*) from a left join b on a.id = b.id and b.w = 'b3';   -- 3
select count(*) from a left join b on a.id = b.id where b.w = 'b3'; -- 1

-- count(*) vs count(col) (Om ke liye 1 vs 0)
select u.name, count(*), count(o.id) from users u left join orders o on o.user_id = u.id where u.name = 'Om' group by u.name;

-- left ke baad inner = rows ud gayin
select count(*) from users u left join orders o on o.user_id = u.id join order_items i on i.order_id = o.id;                  -- 7
select count(*) from users u left join orders o on o.user_id = u.id left join order_items i on i.order_id = o.id;             -- 17`, note:`Sab aankde asli PostgreSQL 16.15 par chale (8 users, 12 orders, 7 order_items).`},
  mistakes:[
    `**Right table ki shart WHERE me likhna.** NULL wali rows hat jaati hain aur LEFT JOIN INNER ban jaata hai; shart ON me do.`,
    `**LEFT JOIN ke baad INNER JOIN jod dena.** Bachi hui rows doosra join mita deta (asli me 17 ki jagah 7); aage bhi LEFT rakho.`],
  quiz:[
    {q:`"Jinka koi order nahi" users kaise nikaalte?`, a:`**left join ... where o.id is null** ya **NOT EXISTS.** Asli me **Om aur Sana.** NOT IN NULL ki wajah se jaal.`},
    {q:`LEFT JOIN ke baad count(*) galat kyu?`, a:`Match na hone wali row bhi **1 ginti** me aati. **count(o.id)** lagao. Asli me Om ke liye count(*) = 1, count(o.id) = 0.`}],
  recap:`LEFT JOIN left ki sab rows, match na ho to right NULL. Asli me 14 rows. Anti-join where right_id is null. WHERE vs ON jaal (9 vs 12). count(col). Kai matching se dohrana. Left ke baad inner join se rows udti (7 vs 17). Zarurat par hi LEFT.`,
  can:[`LEFT JOIN se "0 orders wale bhi" report bana sakte ho.`, `WHERE/ON aur count ke jaal se bach kar anti-join likh sakte ho.`]},

{ i:2, slug:'right-join-prefer-left-join', icon:'right', title:'RIGHT JOIN — all right rows + matching left (prefer LEFT JOIN for clarity)',
  hook:`**RIGHT JOIN** bilkul **LEFT JOIN ka aaina (mirror)**: **right (baad me likhi) table ki saari rows**, left me match na ho to NULL. Phir zyadatar log use kyu nahi karte? **Kyunki table ki jagah badal do to wahi LEFT JOIN ban jaata**, aur **padhne me LEFT saaf.** Asli me dono chalaye aur **ek jaisa result** dekha.`,
  points:[
    `**Syntax:** [[select ... from a right join b on a.id = b.id]]. **Asli me** a=1,2,3 aur b=2,3,4: **(2,a2,b2), (3,a3,b3), (4,NULL,b4)** -> **3 rows**; **1 (sirf a me) gayab**, **4 (sirf b me) aaya.**`,
    `**LEFT ka aaina:** [[a right join b]] = [[b left join a]] (**dono ek hi jawab**). **Asli me** users/orders par [[orders o right join users u on ...]] aur [[users u left join orders o on ...]] **dono 14 rows.** **Ginti niyam:** **RIGHT >= right table ki rows.**`,
    `**Kyu LEFT hi likhein:** (1) **Hum upar se neeche aur left se right padhte**, "**main table pehle, extra baad me**" **natural lagta.** (2) **Chain me** ([[a right join b right join c]]) **dimaag ulta chalana padta.** (3) **Team ka standard** ek hi ho to bug kam. **Isliye** ki **"left join ki jagah table badal do."**`,
    `**Phir right join kab dikhta:** (1) **Kisi ka likha purana code** padhna. (2) **ORM/query builder** kabhi kabhi right join banata. (3) **Chain me kisi ek ko "main" rakhna jab pehle se likha** ho (**mushkil se**). **Seekhna zaruri, likhna kam.**`,
    `**Anti-join right ke liye:** [[b right join a ... where a.id is null]] **b ki wo rows jinka a me match nahi**; **sidha** [[b left join a ... where a.id is null]] likho. **Asli me** b me sirf **4** a me nahi.`,
    `**ON vs WHERE yahan bhi:** **right join me "left" table ki shart ON me**, **right table ki WHERE me** (LEFT ka ulta!). **Isi ulte-pan se bhoolein hoti**, aur isi liye **LEFT hi likhne** ka niyam.`,
    `**Mental trick:** jis table ki **saari rows chahiye** use **FROM me pehle** rakho aur **LEFT JOIN** likho. **Right join aane par table ki jagah badal do.**`,
    `**Galtiyan:** (1) **Right aur left ko ulta samajhna.** (2) **Chain me right join aur left join mila dena.** (3) **WHERE me galat taraf ki shart** (INNER ban jaana). (4) **Poori team me ek ya doosra standard na rakhna.** (5) **Right join jab sirf naya table add karna ho** (**left join ya inner**). (6) **Ginti ka andaza galat.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- a = 1,2,3 ; b = 2,3,4
select b.id, v, w from a right join b on a.id = b.id order by 1;
--  2 a2 b2 | 3 a3 b3 | 4 NULL b4

-- wahi jawab LEFT se (table badal do)
select b.id, v, w from b left join a on a.id = b.id order by 1;

-- users/orders par dono 14 rows
select count(*) from orders o right join users u on o.user_id = u.id;    -- 14
select count(*) from users u left join orders o on o.user_id = u.id;     -- 14`, note:`Sab output asli PostgreSQL 16.15 par chale.`},
  mistakes:[
    `**Right aur left ko ulta samajh lena.** Right ka matlab baad me likhi table ki saari rows; confusion se bachne ko LEFT likho aur table ki jagah badlo.`,
    `**Ek hi query me kai direction ke join mila dena.** Padhna kathin aur bug ke chance; ek hi direction (LEFT) rakho.`],
  quiz:[
    {q:`a RIGHT JOIN b aur b LEFT JOIN a me fark?`, a:`**Result wahi** (sirf columns ka order alag). Asli me users/orders par dono se **14 rows** aayi.`},
    {q:`Right join kam kyu likhte?`, a:`**LEFT** saaf padhta (main table pehle), chain me ulta nahi chalna padta; table badalkar wahi kaam ho jaata.`}],
  recap:`RIGHT JOIN = right table ki saari rows + left match ya NULL. a right join b = b left join a. LEFT hi likho, padhne me saaf. Right join padhna aana chahiye. ON/WHERE me ulta dhyan.`,
  can:[`RIGHT JOIN padh kar uska LEFT JOIN version likh sakte ho.`, `Team me ek direction (LEFT) ka standard rakhne ki wajah samjha sakte ho.`]},

{ i:3, slug:'full-outer-join-all-rows-from-both-tables', icon:'swap', title:'FULL OUTER JOIN — all rows from both tables, NULLs for no match',
  hook:`INNER = sirf match. LEFT = left ke sab. RIGHT = right ke sab. **FULL OUTER JOIN = dono taraf ke sab**, jahan match nahi wahan **dusri taraf NULL.** **Do list ko "reconcile" (milaana)** karna ho, jaise **bank statement vs apna ledger**: **kaunsi entry dono me, kaunsi sirf bank me, kaunsi sirf ledger me.** Asli me chalaya.`,
  points:[
    `**Syntax:** [[select coalesce(a.id, b.id) as id, v, w from a full join b on a.id = b.id]]. **Asli me** a=1,2,3 aur b=2,3,4 -> **4 rows**: **(1, a1, NULL), (2, a2, b2), (3, a3, b3), (4, NULL, b4).** **Dono taraf ki id alag** columns me, isliye [[coalesce(a.id, b.id)]] se **ek id**.`,
    `**Kab kaam ka:** **do sources ka milaan** (**bank vs ledger**, **kal ka data vs aaj ka data**, **do database ka sync check**), **"kya kuch dono me chhoot gaya"**. **Roz ka kaam kam**, par jahan chahiye wahan **koi aur cheez nahi** chalti.`,
    `**Sirf ek taraf wali rows (diff):** [[where a.id is null or b.id is null]] -> **asli me id 1 (sirf a me) aur id 4 (sirf b me)** (2 rows). **Isse do table ka "diff"** nikalta. **Teen bhaag:** **sirf-a**, **sirf-b**, **dono**; [[case when a.id is null then 'sirf b' when b.id is null then 'sirf a' else 'dono' end]] se label do.`,
    `**Ginti:** **FULL >= LEFT, RIGHT, INNER sabse.** **Asli me** inner 2, left 3, right 3, full 4. **Formula:** **full = inner + sirf-left + sirf-right.**`,
    `**Merge join / hash ki shart:** PostgreSQL me **FULL JOIN sirf "merge-able" ya "hash-able" equality shart** par chalta; **asli me** [[on a.id > b.id]] par **ERROR: FULL JOIN is only supported with merge-joinable or hash-joinable join conditions.** Isliye **= wali shart** rakho.`,
    `**ON vs WHERE:** FULL me bhi **shart WHERE me** daalne se **NULL wali rows gir** jaati (**jaal**). **Dono taraf ki shart ON me** ya **diff ke liye jaan-boojh kar WHERE me** (**is null**).`,
    `**Alternative:** **UNION ALL** se bhi diff bana sakte: [[(left anti-join) union all (right anti-join)]], par **FULL JOIN chhota aur saaf.** **NOT EXISTS + UNION** purane tareeke me.`,
    `**Performance:** dono table **poori scan** (hash/merge), **bade tables par bhaari**; **pehle chhota karo** (date range / WHERE andar subquery me) phir full join.`,
    `**Galtiyan:** (1) **id ke liye coalesce na lagana** (NULL aane se confusion). (2) **WHERE me galat shart** se NULL rows ud jaana. (3) **FULL ko LEFT jaisa maan lena.** (4) **Non-equality par FULL.** (5) **Bahut bade tables par bina chhante.** (6) **Diff me sirf ek taraf dekhna.** (7) **Roz ka kaam samajh kar zyada use.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- a = 1,2,3 ; b = 2,3,4
select coalesce(a.id, b.id) as id, v, w from a full join b on a.id = b.id order by 1;
--  1 a1 NULL | 2 a2 b2 | 3 a3 b3 | 4 NULL b4     (4 rows)

-- diff : sirf ek taraf wali rows
select coalesce(a.id, b.id) as id, v, w,
       case when a.id is null then 'sirf b' when b.id is null then 'sirf a' else 'dono' end as where_found
from a full join b on a.id = b.id
where a.id is null or b.id is null order by 1;       --  1 sirf a | 4 sirf b`, note:`Output asli PostgreSQL 16.15 par chala. Non-equality shart par FULL JOIN ka error bhi asli me aaya.`},
  mistakes:[
    `**FULL JOIN me id ke liye coalesce na lagana.** Ek taraf NULL aati hai, isliye coalesce(a.id, b.id) se ek id banao.`,
    `**FULL JOIN me WHERE me shart daalkar NULL rows mita dena.** Diff ke liye is null shart jaan-boojh kar WHERE me; baaki shartein ON me.`],
  quiz:[
    {q:`FULL OUTER JOIN kab kaam ka?`, a:`**Do sources milaane** (bank vs ledger): kaunsi entry dono me, kaunsi sirf ek me. Asli me a aur b par **4 rows**, sirf-ek-taraf wali **1 aur 4**.`},
    {q:`FULL JOIN ke result ki rows ki ginti ka formula?`, a:`**inner + sirf-left + sirf-right.** Asli me 2 + 1 + 1 = 4.`}],
  recap:`FULL OUTER JOIN dono taraf ki saari rows, na-milne par NULL. coalesce se ek id. Diff ke liye where a.id is null or b.id is null. Ginti inner + sirf-left + sirf-right. Equality shart. Bade table par pehle chhanto.`,
  can:[`FULL OUTER JOIN se do tables ka diff/reconciliation nikaal sakte ho.`, `Inner/left/right/full ki ginti ka rishta samjha sakte ho.`]},
];
