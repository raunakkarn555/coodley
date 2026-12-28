// Stage 3.1 · Chapter c3-1-1 · topics 12-14
module.exports = [
{ i:12, slug:'window-functions-over-partition-by-row-number-rank-lag-lead', icon:'layers', title:'Window functions — OVER(), PARTITION BY, ORDER BY, ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD(), SUM() OVER',
  hook:`GROUP BY ka dard: **dibba banaya to har dibbe ki ek hi row bachti**, asli rows gayab. Par kabhi kabhi **har order ki row bhi chahiye aur saath me "is user ka kul"**, "**kaunsa number ka order**", "**pichhla order kitne ka tha**". Ye **window function** karta hai: **rows jaisi ki taisi rakhta, aur ek "khidki" (window) se aas-paas ki rows dekh kar nayi column banata.** Interview aur analytics ka sabse mast hathiyar. Asli PostgreSQL par chala kar dekha.`,
  points:[
    `**Window function kya:** [[function() over (...)]]. **GROUP BY rows ko kuchal deta**, **window function rows rakhta** aur **har row ke saath ek nayi column** jodta. **Asli me:** [[sum(amount) over ()]] **har row ke saath poora total 11988** (12 rows, 12 baar wahi).`,
    `**OVER ke teen hisse:** [[over (partition by ... order by ... frame)]]. **PARTITION BY** = **dibbe** (har user alag, GROUP BY jaisa par rows bachi rehti). **ORDER BY** = **dibbe ke andar kram.** **Frame** = **kitni rows tak dekhna** (agle topic me). **Teeno optional**, khaali [[over ()]] = **poori table ek dibba.**`,
    `**ROW_NUMBER():** **1, 2, 3...** har dibbe me, **barabari par bhi alag number.** **Asli me** user 1 ke orders [[row_number() over (partition by user_id order by ordered_on, id)]] -> **rn 1, 2, 3**. **Kaam:** "**har user ka pehla/aakhri order**": window ko subquery me daalo aur [[where rn = 1]]. **Seedha [[where row_number() over (...) = 1]] error:** **asli me "window functions are not allowed in WHERE"** (window **WHERE ke baad** chalta).`,
    `**RANK vs DENSE_RANK vs ROW_NUMBER (barabari par):** amount **dhire se bada** order karke 12 orders par: **ROW_NUMBER 1 se 12** (alag-alag), **RANK 1,1,1,4,4,4,7,7,7,7,7,7** (**barabar ko same rank, phir chhalaang**, jaise **race me do ko gold to silver gayab**), **DENSE_RANK 1,1,1,2,2,2,3,3,3,3,3,3** (**bina chhalaang**). **Kaun:** **"top 3 distinct values"** -> dense_rank; **"saaf unique number"** -> row_number; **olympic jaisa** -> rank.`,
    `**SUM() OVER (running total):** [[sum(amount) over (partition by user_id order by ordered_on, id)]]. **Asli me:** user 1: **499, 1498, 1997**; user 4: **1999, 2998, 3497.** **ORDER BY aate hi default frame "shuruaat se abhi tak"** ban jaata, isliye **running total**. **Bina ORDER BY** [[sum() over (partition by user_id)]] = **dibbe ka poora total har row par.** **Dhyan:** **order me tie-breaker (id) do**, warna barabar tarikh par **dono ka sum ek saath** aa sakta (aage RANGE).`,
    `**LAG / LEAD (pichhli / agli row):** [[lag(amount) over (order by ordered_on, id)]], [[lead(amount) ...]]. **Asli me** order 2 ke saath **lag = 499** (pichhla), **lead = 499** (agla); **pehli row ka lag NULL.** **Default value:** [[lag(amount, 1, 0)]] (**do ka bhi offset**, teesra default). **Kaam:** **pichhle din se badlav** ([[amount - lag(amount) over (...)]], asli me amount ke fark **500, -500, 1500, -1500**), **session ke beech ka gap**, **"kab se status badla".**`,
    `**Top-N per group (sabse zyada poochha):** **har user ke sabse bade order:** [[select * from (select o.*, row_number() over (partition by user_id order by amount desc, id) rn from orders o) x where rn = 1]]. **Asli me har user ka ek order.** **Tie par kya chahiye** (sab barabar ya ek) ke hisaab se **row_number ya rank** chuno. **Purana tareeka** (correlated max subquery) **barabar par kai row** de sakta aur **dheema.**`,
    `**Naam wali window:** [[window w as (order by amount desc)]] aur [[over w]]. **Kai function ek hi window** use karein to **saaf** (asli me rank/dense_rank/row_number ek saath). **Window kab chalti:** **FROM -> WHERE -> GROUP BY -> HAVING -> WINDOW -> SELECT -> ORDER BY.** Isliye **window me aggregate result use ho sakta** ([[sum(sum(amount)) over ()]]) par **WHERE me nahi.**`,
    `**Performance:** window ko **sort** chahiye (partition + order). **Index** ([[user_id, ordered_on]]) se sort bach sakta; **bahut bade data par EXPLAIN dekho** (verify karo). **Memory:** badi window **disk par spill** ho sakti.`,
    `**Galtiyan:** (1) **WHERE me window function.** (2) **Tie-breaker ke bina row_number** (har baar alag order me alag number). (3) **rank aur dense_rank ko ek samajhna.** (4) **Running total me ORDER BY bhoolna.** (5) **GROUP BY aur window ko mila dena** (**GROUP BY pehle chalta**, window uske result par). (6) **lag ka pehli row par NULL na sambhalna.** (7) **Top-N me "barabari" ka nirnay na lena.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15), 12 orders
-- 1) har row ke saath poora total aur user ka total
select id, user_id, amount,
       sum(amount) over ()                     as grand_total,     -- 11988 har row par
       sum(amount) over (partition by user_id) as user_total
from orders order by user_id, id;

-- 2) row_number + running total (user 1 aur 4)
select id, user_id, amount,
       row_number() over (partition by user_id order by ordered_on, id) as rn,
       sum(amount) over (partition by user_id order by ordered_on, id)  as running
from orders where user_id in (1,4) order by user_id, rn;
--  user 1: 499, 1498, 1997 ; user 4: 1999, 2998, 3497

-- 3) rank / dense_rank / row_number (barabari par fark)
select id, amount,
       row_number() over w as rn, rank() over w as rk, dense_rank() over w as dr
from orders window w as (order by amount desc) order by amount desc, id;
--  rank 1,1,1,4,4,4,7... ; dense_rank 1,1,1,2,2,2,3... ; row_number 1..12

-- 4) lag / lead
select id, ordered_on, amount,
       lag(amount)  over (order by ordered_on, id) as prev,
       lead(amount) over (order by ordered_on, id) as next,
       amount - lag(amount) over (order by ordered_on, id) as diff
from orders order by ordered_on, id;

-- 5) top-1 per user
select * from (
  select o.*, row_number() over (partition by user_id order by amount desc, id) as rn from orders o
) x where rn = 1;

-- galti: window WHERE me
select * from orders where row_number() over (order by id) = 1;
--  ERROR: window functions are not allowed in WHERE`, note:`Sab asli PostgreSQL 16.15 par chale. Bade table par window ka plan aur memory ka asar apne data par EXPLAIN se verify karo.`},
  mistakes:[
    `**WHERE me window function likhna.** Window WHERE ke baad chalti hai, isliye error aata hai; use subquery ya CTE me daalkar bahar rn = 1 filter karo.`,
    `**rank aur dense_rank ko ek samajhna.** Barabari par rank chhalaang lagata (1,1,1,4) aur dense_rank nahi (1,1,1,2); top-3 distinct values chahiye to dense_rank.`],
  quiz:[
    {q:`GROUP BY aur window function me bada fark?`, a:`**GROUP BY rows ko ek row me sametta**, **window function har row rakhta** aur uske saath nayi column jodta. Asli me sum(amount) over () ne har row par 11988 diya.`},
    {q:`Barabar amount par ROW_NUMBER, RANK, DENSE_RANK kya dete?`, a:`**ROW_NUMBER** sab ko alag (1..12), **RANK** barabar ko same aur chhalaang (1,1,1,4), **DENSE_RANK** barabar ko same bina chhalaang (1,1,1,2). Asli me 12 orders par yahi aaya.`}],
  recap:`OVER (partition by order by) se window. Rows rakhta, nayi column jodta. row_number/rank/dense_rank ka barabari par fark. Running total ke liye sum over order by. lag/lead pichhli-agli row. Top-N per group row_number se subquery me. Window WHERE me nahi, naam wali window.`,
  can:[`ROW_NUMBER, RANK, DENSE_RANK aur running SUM() OVER likh sakte ho.`, `LAG/LEAD se badlav nikaal kar top-N per group ki query bana sakte ho.`]},

{ i:13, slug:'window-functions-first-value-last-value-ntile-percent-rank-frames', icon:'ruler', title:'Window functions — FIRST_VALUE, LAST_VALUE, NTILE, PERCENT_RANK, CUMULATIVE_DIST',
  hook:`Pichhle topic me window ka **dibba (partition)** aur **kram (order)** dekha. Ab teesri cheez, **frame**: "**is row ke liye window ki kitni rows dikhein?**" Isi me **LAST_VALUE ka mashhoor jaal** chhupa hai, jisme **aakhri value ki jagah usi row ki value** aati hai. Saath me **NTILE (barabar tukde)**, **PERCENT_RANK**, **CUME_DIST** (percentile jaisa). Sab asli me chalaye.`,
  points:[
    `**FIRST_VALUE(col):** window ki **pehli row ki value** har row ke saath. **Asli me** (tarikh order me) **first_value(amount) = 499** har row par. **Kaam:** "**pehle order se kitna badhe**", "**dibbe ka sabse purana/ sabse sasta**".`,
    `**Frame kya (jaal ki jad):** **ORDER BY** likhte hi **default frame = shuruaat se current row tak** ([[range between unbounded preceding and current row]]). Isliye **LAST_VALUE default me current row ki hi value deta.** **Asli me** 6 rows par [[last_value(amount) over (order by ordered_on, id)]] -> **499, 999, 499, 1999, 499, 1999** (har row ki apni amount!), jabki **poori frame** ([[rows between unbounded preceding and unbounded following]]) ke saath **sab par 1999** (asli aakhri).`,
    `**Frame likhne ke tareeke:** [[rows between 2 preceding and current row]] (**row ki ginti se**), [[range between interval '2 days' preceding and current row]] (**value ke fark se**, tarikh/number), [[groups ...]] (barabar value ke samooh, PG11+). **Hisse:** [[unbounded preceding]], [[N preceding]], [[current row]], [[N following]], [[unbounded following]].`,
    `**ROWS vs RANGE (asli me pakda):** 6 orders par [[sum(amount)]] **pichhli 2 din** wali window me. **RANGE (tarikh se):** **499, 1997, 1997, 3497, 2498, 4497.** **ROWS (row se, 2 pichhli + current):** **499, 1498, 1997, 3497, 2997, 4497.** **Fark kyu:** **RANGE barabar tarikh ki saari rows ko "ek saath (peer)"** maanta (3 Oct ki dono rows 1997), **ROWS har row ko alag.** **Moving average:** [[avg(amount) over (order by ordered_on, id rows between 2 preceding and current row)]] -> **499.0, 749.0, 665.7, 1165.7, 999.0, 1499.0.** **Pehli rows me kam rows** ka average (chhoti window).`,
    `**NTH_VALUE(col, n):** window ki **n-th row ki value.** **Asli me** poori frame ke saath [[nth_value(amount, 2)]] = **999**. **LAST_VALUE jaisa jaal:** **frame badhao** nahi to **galat.** **Aasan raasta:** **ORDER BY ulta** karke **first_value** use karo (frame ka jhanjhat nahi).`,
    `**NTILE(n):** rows ko **n barabar tukdon (buckets)** me baanta, har row ko **bucket number.** **Asli me** 12 rows par [[ntile(3) over (order by id)]] -> **4/4/4** (1,1,1,1,2,2,2,2,3,3,3,3). **Barabar na bante to** pehle tukde **ek row zyada** pate. **Kaam:** **quartile/decile**, "**top 25% customers**" ([[ntile(4)]]), **A/B ke group baantna.** **Dhyan:** **NTILE value nahi dekhta, sirf row ki ginti**; barabar value alag bucket me ja sakti.`,
    `**PERCENT_RANK aur CUME_DIST:** **PERCENT_RANK = (rank - 1) / (kul rows - 1)**, **0 se 1**, **pehli row hamesha 0.** **CUME_DIST = "is value ya usse chhoti" rows ka hissa**, **(0 se 1], aakhri hamesha 1.** **Asli me** (12 rows, amounts 499 x6, 999 x3, 1999 x3): **499 par percent_rank 0 / cume_dist 0.5**, **999 par 0.545... / 0.75**, **1999 par 0.818... / 1.0.** **Matlab:** 499 wale **neeche ke 50% me**; 1999 **sabse upar ke group.**`,
    `**Kab kaun:** **"kitne bucket me baantna"** -> ntile. **"percentile jaisa sthan"** -> percent_rank/cume_dist. **"pehli/aakhri value"** -> first_value (**aakhri ke liye frame ya ulta order**). **"pichhli N rows ka average/sum"** -> **frame (ROWS)**. **Asli percentile** (median) chahiye to [[percentile_cont(0.5) within group (order by amount)]] (**ordered-set aggregate**, **verify karo apne data par**).`,
    `**Performance/dhyan:** frame badi ho to **har row par dobara gina** na jaye (PostgreSQL **running** frame ko tez rakhta), par **bahut bade data par EXPLAIN dekho** (verify karo). **EXCLUDE** (current row/ties ko bahar) jaisi cheezein hain, par **pehle ROWS aur RANGE pakke karo.**`,
    `**Galtiyan:** (1) **LAST_VALUE bina frame badhaye.** (2) **ROWS aur RANGE ko ek samajhna** (barabar tarikh par gadbad). (3) **NTILE ko value-based maan lena.** (4) **PERCENT_RANK aur CUME_DIST ko ulta padhna.** (5) **Moving average me pehli rows ki chhoti window ko dhyan me na lena.** (6) **Order me tie-breaker na dena.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15): pehle 6 orders (tarikh order me)
with s as (select id, ordered_on, amount from orders order by ordered_on, id limit 6)
select id, ordered_on, amount,
  first_value(amount) over (order by ordered_on, id)                                  as fv,         -- 499
  last_value(amount)  over (order by ordered_on, id)                                  as lv_default, -- har row ki apni amount!
  last_value(amount)  over (order by ordered_on, id
        rows between unbounded preceding and unbounded following)                    as lv_full,    -- 1999 sab par
  nth_value(amount, 2) over (order by ordered_on, id
        rows between unbounded preceding and unbounded following)                    as second      -- 999
from s;

-- moving average + ROWS vs RANGE
with s as (select id, ordered_on, amount from orders order by ordered_on, id limit 6)
select id, ordered_on, amount,
  round(avg(amount) over (order by ordered_on, id rows between 2 preceding and current row), 1) as mavg,
  sum(amount) over (order by ordered_on range between interval '2 days' preceding and current row) as range_sum,
  sum(amount) over (order by ordered_on, id rows between 2 preceding and current row)             as rows_sum
from s;
--  range_sum: 499, 1997, 1997, 3497, 2498, 4497
--  rows_sum : 499, 1498, 1997, 3497, 2997, 4497

-- ntile / percent_rank / cume_dist (12 orders)
select id, amount,
  ntile(3) over (order by id)             as bucket,   -- 4 / 4 / 4
  percent_rank() over (order by amount)   as pr,       -- 0, 0.545.., 0.818..
  cume_dist()    over (order by amount)   as cd        -- 0.5, 0.75, 1
from orders order by id;`, note:`Sab aankde asli PostgreSQL 16.15 par chale. percentile_cont aur frame ka bade data par plan maine nahi tula: verify karo.`},
  mistakes:[
    `**LAST_VALUE bina frame badhaye likhna.** ORDER BY ke saath default frame current row par khatam hoti hai, isliye har row apni hi value deti; rows between unbounded preceding and unbounded following lagao ya order ulta karke first_value lo.`,
    `**ROWS aur RANGE ko ek jaisa maan lena.** Barabar tarikh wali rows RANGE me ek saath gini jaati hain (asli me 1997 dobara aaya), ROWS me alag; moving window ke liye aam taur par ROWS chahiye.`],
  quiz:[
    {q:`LAST_VALUE kabhi kabhi current row ki hi value kyu deta?`, a:`ORDER BY ke saath **default frame shuruaat se current row tak** hoti hai, isliye aakhri row current hi hai. **Frame ko unbounded following tak badhao.** Asli me default par har row ki apni amount aayi, full frame par sab par 1999.`},
    {q:`NTILE(3) 12 rows par kya karta?`, a:`Rows ko **3 barabar bucket** me baantta: **4/4/4** (bucket 1,2,3). Barabar na ho to pehle buckets me ek ek row zyada. Ye **value nahi, row ki ginti** par chalta.`}],
  recap:`first_value/last_value/nth_value, frame (ROWS, RANGE, GROUPS). Default frame ke kaaran last_value jaal. ROWS row ginti se, RANGE value/peers se. Moving average. ntile barabar buckets, percent_rank (rank-1)/(n-1), cume_dist. median ke liye percentile_cont.`,
  can:[`Frame (ROWS/RANGE) likhkar moving average aur sahi LAST_VALUE nikaal sakte ho.`, `NTILE, PERCENT_RANK, CUME_DIST se bucket aur percentile jaisi report bana sakte ho.`]},

{ i:14, slug:'interview-inner-join-vs-left-join-with-example', icon:'help', title:'Interview: Difference between INNER JOIN and LEFT JOIN with example.',
  hook:`Ye sawal **lagbhag har SQL interview me** aata hai. Ek line ka jawab: "**INNER JOIN sirf dono taraf match wali rows deta; LEFT JOIN left ki saari rows deta, match na ho to right ki jagah NULL.**" Par **interviewer ko tab maza** aata jab tum **example, anti-join, aur WHERE vs ON ka jaal** bhi batao. Yahan **asli PostgreSQL** ke output ke saath, **pura joins ka chapter** (agla) shuru hone se pehle ye ek sawal pakka.`,
  points:[
    `**Setup (asli):** **users 8 rows**, **orders 12 rows**; **Om aur Sana ke koi order nahi.** **Do table ko [[user_id]] se jodna** hai.`,
    `**INNER JOIN (jawab ka pehla hissa):** [[select u.name, o.id from users u inner join orders o on o.user_id = u.id]]. **Sirf wo rows jinka match dono table me.** **Asli me 12 rows**; **Om aur Sana gayab** (unka koi order nahi). **"INNER" likhna zaruri nahi**, sirf [[join]] bhi wahi.`,
    `**LEFT JOIN (jawab ka doosra hissa):** [[select u.name, o.id from users u left join orders o on o.user_id = u.id]]. **Left (users) ki saari rows**, **match na ho to right ki columns NULL.** **Asli me 14 rows** (12 + Om + Sana, jinke order wali columns NULL).`,
    `**Ek line me tulna:** **INNER = "jinka dono me hisaab hai"**, **LEFT = "left ke sab, aur jinka hai unka hisaab".** **Rows ki ginti:** **INNER <= LEFT** (left wali table ki rows kabhi kam nahi hoti). **Kaun kab:** **sirf matching chahiye** -> INNER; **"jinka kuch bhi nahi hai unhe bhi dikhana"** (report me **0 order wale user**) -> LEFT.`,
    `**Anti-join (bonus, interviewer khush):** **"jinka koi order nahi"** = [[left join ... where o.id is null]]. **Asli me Om, Sana.** **Dusra roop** [[not exists (...)]] (pichhla subquery topic). **NOT IN avoid** (NULL jaal).`,
    `**WHERE vs ON ka jaal (sabse bada):** [[left join orders o on o.user_id = u.id where o.status = 'paid']] -> **asli me sirf 9 rows**, jaise **INNER JOIN.** Kyunki **NULL wali rows WHERE me gir gayin.** **Shart ON me daalo:** [[left join orders o on o.user_id = u.id and o.status = 'paid']] -> **12 rows** (har user rahega), per-user paid ginti: **Asha 3, Kabir 3, Dev 1, Isha 1, Ravi 1, Meera 0, Om 0, Sana 0.** **Niyam:** **right table ki shart ON me**, **left table ki shart WHERE me.**`,
    `**COUNT ka jaal:** left join ke baad [[count(*)]] **Om ke liye bhi 1** dega (NULL wali ek row to hai!). **Sahi:** [[count(o.id)]] (**right ki column**, NULL ginti nahi) = **0.** **Asli me** [[count(*)]] se Om = **1**, [[count(o.id)]] se **0.**`,
    `**Baaki joins ek line me:** **RIGHT JOIN** = LEFT ka ulta (**asli me ginti 14**); **LEFT hi likho**, table badal do (padhne me saaf). **FULL OUTER** = **dono taraf ke sab** (match na ho wahan NULL). **CROSS** = **har row har row ke saath** (**3x3 = 9**). **Ye sab agle chapter me asli me.**`,
    `**Performance ek line me:** **dono me join column par index** (aksar **foreign key ki side par index nahi banta**, khud banao: [[orders(user_id)]]). **Planner** aksar **INNER ko bahut tarah se reorder** kar leta; **LEFT me kam azaadi.** **Isliye "sirf zarurat par LEFT".** **Verify karo EXPLAIN se.**`,
    `**Perfect jawab ka dhaancha:** (1) **Definition ek line.** (2) **Chhota example** (users/orders, Om ke bina order). (3) **Ginti:** 12 vs 14. (4) **Anti-join ka zikr.** (5) **WHERE vs ON ka jaal.** (6) **count(*) vs count(col).** **Itna bolna = senior jaisa.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15): users 8, orders 12 (Om, Sana ke order nahi)
-- INNER : sirf match
select count(*) from users u join orders o on o.user_id = u.id;                 --  12
-- LEFT : users ke sab + match
select count(*) from users u left join orders o on o.user_id = u.id;            --  14

-- anti-join : jinka koi order nahi
select u.name from users u left join orders o on o.user_id = u.id where o.id is null order by 1;   --  Om, Sana

-- jaal: right ki shart WHERE me -> LEFT, INNER ban jaata
select count(*) from users u left join orders o on o.user_id = u.id where o.status = 'paid';        --  9

-- sahi: shart ON me
select u.name, count(o.id) as paid_orders
from users u left join orders o on o.user_id = u.id and o.status = 'paid'
group by u.id, u.name order by paid_orders desc, u.name;
--  Asha 3, Kabir 3, Dev 1, Isha 1, Ravi 1, Meera 0, Om 0, Sana 0

-- count(*) vs count(o.id) : Om ke liye
select u.name, count(*) as wrong, count(o.id) as right
from users u left join orders o on o.user_id = u.id where u.name = 'Om' group by u.name;   --  Om | 1 | 0`, note:`Sab aankde asli PostgreSQL 16.15 par chale (8 users, 12 orders). Pure joins (RIGHT, FULL, CROSS, SELF) ka asli demo agle chapter me.`},
  mistakes:[
    `**LEFT JOIN ke baad right table ki shart WHERE me likhna.** NULL wali rows hat jaati hain aur LEFT JOIN, INNER JOIN ban jaata hai (asli me 9 rows); shart ON me do.`,
    `**LEFT JOIN ke baad count(*) lagana.** Match na hone wali row bhi 1 gini jaati hai; right table ki column par count(o.id) lagao.`],
  quiz:[
    {q:`INNER JOIN aur LEFT JOIN me ek line ka fark?`, a:`**INNER sirf dono taraf match wali rows**, **LEFT left ki saari rows**, match na ho to right ki columns NULL. Asli me users aur orders par **12 vs 14** rows aayi (Om aur Sana ke order nahi).`},
    {q:`LEFT JOIN me WHERE o.status = 'paid' lagane se kya hota?`, a:`NULL wali rows WHERE me gir jaati, isliye **LEFT JOIN INNER jaisa** ho jaata (asli me **9 rows**). Shart **ON** me likho (**12 rows**, har user rahega).`}],
  recap:`INNER sirf match, LEFT left ke sab plus NULL. Asli me 12 vs 14. Anti-join: left join where right id is null (Om, Sana) ya NOT EXISTS. WHERE vs ON ka jaal, count(*) vs count(col). Right/Full/Cross ek line me. Foreign key par index. Jawab ka dhaancha.`,
  can:[`INNER aur LEFT JOIN ka fark example aur ginti ke saath interview me samjha sakte ho.`, `WHERE vs ON ka jaal aur count ka jaal pakad kar sahi LEFT JOIN query likh sakte ho.`]},
];
