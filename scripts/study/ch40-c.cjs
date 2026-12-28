// Stage 3.1 · Chapter c3-1-2 · topics 7-9
module.exports = [
{ i:7, slug:'union-intersect-except-combining-result-sets', icon:'columns', title:'UNION, INTERSECT, EXCEPT — combining result sets',
  hook:`JOIN **columns jodta** (side-by-side). **UNION/INTERSECT/EXCEPT rows jodte** (**upar-neeche**), jaise **do class ke register ek ke neeche ek chipka do.** Teen sawal: "**dono list milakar sab kaun**" (UNION), "**dono me kaun common**" (INTERSECT), "**pehli me hai par doosri me nahi**" (EXCEPT). Aur **ALL ka fark**, jo **bahut log galat samajhte.** Asli me chalaya.`,
  points:[
    `**Niyam (pehle):** **dono SELECT me columns ki ginti aur types same** ho. **Asli me** [[select 1, 'a' union select 2]] -> **ERROR: each UNION query must have the same number of columns.** **Column ke naam pehli query ke** lagte. **ORDER BY aakhir me ek hi baar** (poore result par).`,
    `**Setup (asli):** x = **1, 2, 2, 3**; y = **2, 3, 3, 4.**`,
    `**UNION (milao, duplicate hatao):** -> **1, 2, 3, 4.** **UNION ALL (milao, duplicate rakho):** **asli me 8 rows.** **UNION duplicate hatane ke liye sort/hash** karta, isliye **dheema**; **duplicate ki chinta nahi to UNION ALL** (tez). **Aadat: UNION ALL** jab tak duplicate hatana zaruri na ho.`,
    `**INTERSECT (common):** -> **2, 3.** **INTERSECT ALL** ginti ka khayal rakhta: **asli me** x me 2 do baar, y me ek baar -> **min(2,1) = 1 baar**; 3 ek aur do baar -> **1 baar** -> **2, 3** (dono ek ek). **Kaam:** "**jo user dono campaign me the**".`,
    `**EXCEPT (pehli me, doosri me nahi):** **x EXCEPT y -> 1.** **EXCEPT ALL:** **asli me 1 aur 2** (x me 2 do baar, y me ek baar -> **ek bacha**). **Order mayne rakhta:** **y EXCEPT x** = **4** (alag). **Kaam:** "**jo user active the par ab nahi**", **do tables ka diff** (FULL JOIN se alag, **ek taraf**).`,
    `**NULL ko barabar maanta:** **WHERE/JOIN me NULL = NULL false**, par **UNION/INTERSECT/EXCEPT me NULL barabar** (**same group**). **Asli me** [[select null union select null]] -> **1 row.** **Ye JOIN se bada fark.** (**DISTINCT bhi** NULL ko ek maanta.)`,
    `**Priority aur bracket:** **INTERSECT, UNION/EXCEPT se pehle** chalta. **Bracket lagao:** [[(a union b) except c]]. **Kai UNION chain** me **ALL aur bina-ALL mila diya** to **galat result**; **ek hi rakho.**`,
    `**Kab kaun:** **do alag tables (ya sources) ki rows ek list me** (online + offline orders, current + archive table) -> **UNION ALL.** **Common nikaalna** -> **INTERSECT** (ya **JOIN/EXISTS**). **Diff** -> **EXCEPT** (ya **NOT EXISTS**). **Bahut row, index chahiye** to **EXISTS/JOIN aksar tez** (verify karo EXPLAIN se).`,
    `**Label column:** [[select 'online' as src, id from online_orders union all select 'offline', id from offline_orders]] se **pata rahe kaun kahan se.** **Aur type match:** [[null::int]] jaise cast se **dono taraf type barabar.**`,
    `**Galtiyan:** (1) **UNION se duplicate hatate samay ginti ghatna na dekhna.** (2) **UNION ki jagah UNION ALL (ya ulta).** (3) **Column ginti/types alag.** (4) **ORDER BY har SELECT ke baad.** (5) **EXCEPT ka order ulta.** (6) **NULL ko alag samajhna.** (7) **ALL wale INTERSECT/EXCEPT ki ginti na samajhna.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- x = 1,2,2,3 ; y = 2,3,3,4
select v from x union     select v from y order by 1;   -- 1 2 3 4
select count(*) from (select v from x union all select v from y) t;   -- 8
select v from x intersect     select v from y order by 1;   -- 2 3
select v from x intersect all select v from y order by 1;   -- 2 3
select v from x except        select v from y;              -- 1
select v from x except all    select v from y order by 1;   -- 1 2
select count(*) from (select null::int union select null::int) t;   -- 1 (NULL barabar)

select 1, 'a' union select 2;
--  ERROR: each UNION query must have the same number of columns

-- label ke saath sources milana
-- select 'online' as src, id, amount from online_orders
-- union all
-- select 'offline', id, amount from offline_orders;`, note:`Pehle hisse ke saare output asli PostgreSQL 16.15 par chale. Aakhri online/offline query sirf dhaancha hai (tables maine nahi banayi).`},
  mistakes:[
    `**Duplicate ki zarurat na ho phir bhi UNION likhna.** Sort/hash ka bojh aur ginti ghat jaati hai; UNION ALL use karo.`,
    `**EXCEPT ka order ulta karna.** x EXCEPT y aur y EXCEPT x alag jawab dete (1 vs 4); pehli query "main" hai.`],
  quiz:[
    {q:`UNION aur UNION ALL me fark?`, a:`UNION **duplicate hatata** (sort/hash, dheema), UNION ALL **sab rakhta, tez.** Asli me x aur y se UNION 4 rows, UNION ALL 8.`},
    {q:`UNION/EXCEPT me NULL kaise maane jaate?`, a:`**Barabar** (JOIN/WHERE ke ulta). Asli me null union null ne **1 row** di.`}],
  recap:`UNION/INTERSECT/EXCEPT rows milate (upar-neeche). Columns ginti aur type same. UNION ALL tez, UNION duplicate hatata. INTERSECT common, EXCEPT diff (order mayne). NULL barabar. Bracket aur priority. Label column.`,
  can:[`UNION ALL, INTERSECT, EXCEPT sahi jagah laga sakte ho.`, `ALL aur bina-ALL ka fark aur NULL ka vyavhaar samjha sakte ho.`]},

{ i:8, slug:'lateral-join-correlated-subquery-in-from-clause', icon:'zap', title:'LATERAL join — correlated subquery in FROM clause',
  hook:`Sawal: "**har user ke sabse naye 2 orders**." **GROUP BY** se top-2 nahi nikalta; **window function** se nikalta par **lamba**. Ek aur seedha raasta: **har user ke liye ek chhoti query chalao** jo **us user ki row ko dekh sake.** Normal subquery FROM me **bahar ki row dekh nahi sakti**; **LATERAL** ye ijazat deta: "**tum bayeen taraf ki tables ki column use kar sakte ho.**" Jaise **har kaksha ke liye topper alag nikaalna.** Asli me chalaya.`,
  points:[
    `**Bina LATERAL error:** [[from users u cross join (select id from orders o where o.user_id = u.id limit 1) o]] -> **asli me ERROR: invalid reference to FROM-clause entry for table "u"... HINT: To reference that table, you must mark this subquery with LATERAL.** **PostgreSQL khud bata deta.**`,
    `**Top-N per group:** [[select u.name, o.id, o.amount, o.ordered_on from users u cross join lateral (select id, amount, ordered_on from orders o where o.user_id = u.id order by ordered_on desc, id desc limit 2) o]]. **Asli me 10 rows** (jinke order the, **max 2 har ek ke**): Asha 12 (**15 Oct**) aur 2; Ravi 4, 3; Meera 5; Kabir 8, 7; Dev 10, 9; Isha 11. **Om aur Sana gayab** (cross join + khaali subquery).`,
    `**LEFT JOIN LATERAL ... ON true:** jinka koi order nahi unko bhi rakhna ho: [[left join lateral (select id from orders o where o.user_id = u.id order by amount desc, id limit 1) o on true]]. **Asli me 8 rows**: **Asha 2, Ravi 4, Meera 5, Kabir 6, Dev 9, Isha 11, Sana NULL, Om NULL.** **[[on true]]** zaruri syntax (**shart subquery ke andar hi**).`,
    `**Set-returning functions ke saath:** [[cross join lateral unnest(string_to_array(u.tags, ','))]] -> **har tag ek row.** **Asli me** ('Asha','a,b') ('Ravi','c') -> **Asha a, Asha b, Ravi c.** **Function ke aage LATERAL likhna zaruri nahi** (PostgreSQL khud maanta), par **likhna saaf.** **Kaam:** **array/JSON ke elements ko rows banana.**`,
    `**LATERAL vs window top-N:** dono kaam karte. **LATERAL:** **kam shabd**, **index ho ([[user_id, ordered_on desc]]) to har user ke liye seedha index se top-N** (**bahut tez**, bade users me). **Window:** **sab rows par ek saath** (bade top-N ya poora ranking). **Bade tables par EXPLAIN dono par** (verify karo).`,
    `**Ek row se kai cheez (reuse):** **ek bhaari expression ek hi baar** compute: [[cross join lateral (select amount * 0.18 as gst) g]], phir **g.gst** SELECT me baar-baar. **Aur** [[lateral (select min(...) first_on, max(...) last_on from ...)]] se **ek hi subquery se kai columns** (asli me **Asha: 1 Oct -> 15 Oct, 14 din**).`,
    `**Sirf aap se bayeen taraf ki tables:** LATERAL **apne se pehle** wali FROM-items dekhta, **baad wali nahi.** **Chain me order** mayne rakhta.`,
    `**Cross vs LEFT LATERAL:** **cross join lateral** me **khaali subquery = row gayab**; **left join lateral ... on true** me **row bachti.** **Report me sabko dikhana** ho to LEFT.`,
    `**Galtiyan:** (1) **LATERAL bhoolna** (error). (2) **[[on true]] bhoolna** left join lateral me. (3) **Cross join lateral se jinka kuch nahi unka gayab hona.** (4) **ORDER BY bina limit ya limit bina order.** (5) **Index na hone par har user ke liye poori scan.** (6) **Bahut bada top-N par LATERAL.** (7) **Tie-breaker na dena.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- bina LATERAL
select u.name, o.id from users u cross join (select id from orders o where o.user_id = u.id limit 1) o;
--  ERROR: invalid reference to FROM-clause entry for table "u"
--  HINT: To reference that table, you must mark this subquery with LATERAL.

-- har user ke naye 2 orders
select u.name, o.id, o.amount, o.ordered_on
from users u
cross join lateral (
  select id, amount, ordered_on from orders o where o.user_id = u.id
  order by ordered_on desc, id desc limit 2
) o
order by u.id, o.ordered_on desc;                          --  10 rows (Om, Sana nahi)

-- jinka order nahi unko bhi : LEFT JOIN LATERAL ... ON true
select u.name, o.id as top_order
from users u
left join lateral (select id from orders o where o.user_id = u.id order by amount desc, id limit 1) o on true
order by u.id;                                             --  8 rows, Sana/Om NULL

-- array ke elements rows me
select u.name, t from (values ('Asha','a,b'), ('Ravi','c')) u(name, tags)
cross join lateral unnest(string_to_array(u.tags, ',')) t;          -- Asha a | Asha b | Ravi c`, note:`Sab output asli PostgreSQL 16.15 par chale. Bade tables par LATERAL vs window ka plan/speed maine nahi naapa: EXPLAIN se verify karo.`},
  mistakes:[
    `**Subquery me bahar ki table use karke LATERAL likhna bhool jaana.** PostgreSQL error me hi batata hai; FROM ke subquery se pehle LATERAL lagao.`,
    `**Cross join lateral se khaali-result wali rows ud jaana.** Sabko dikhana ho to LEFT JOIN LATERAL ... ON true use karo.`],
  quiz:[
    {q:`LATERAL kya karta?`, a:`FROM ke subquery/function ko **bayeen taraf ki tables ki row dekhne** deta (har row ke liye chalta). Asli me har user ke naye 2 orders **10 rows** me aaye.`},
    {q:`Cross join lateral aur left join lateral me fark?`, a:`Cross me **subquery khaali ho to row gayab** (Om, Sana nahi), left join lateral ... on true me **row bachti** (NULL ke saath, 8 rows).`}],
  recap:`LATERAL: FROM ka subquery bayeen table ki row dekh sake. Top-N per group. left join lateral on true. unnest ke saath. Index ke saath tez. Window ka vikalp. Cross me khaali = row gayab.`,
  can:[`LATERAL se har group ke top-N nikaal sakte ho.`, `Cross aur LEFT LATERAL ka fark aur on true ki zarurat samjha sakte ho.`]},

{ i:9, slug:'practice-10-complex-queries-with-ctes-and-window-functions', icon:'target', title:'Practice: write 10 complex queries with CTEs and window functions',
  hook:`Ab **daspeshal abhyas.** Pichhle 20 topics ke **sab hathiyar ek jagah:** JOIN, GROUP BY, CTE, window, LATERAL, recursive. **Dus sawal**, har ek ka **jawab asli PostgreSQL par chala kar** result likha. **Pehle khud likhne ki koshish karo**, phir mila lo. Ye wahi **sawal hain jo interview aur asli report me aate.**`,
  points:[
    `**Setup:** users (8), orders (12), order_items (7), products (4), emp (6). **Tarika:** **pehle sawal ko 2-3 chhote step me todo** (CTE), **har step ko akele chalao**, **phir jodo.**`,
    `**Q1: har sheher ke top-2 customers (paid kharch ke hisaab se).** CTE se **sheher x user ka total**, phir [[dense_rank() over (partition by city order by tot desc)]], bahar [[rk <= 2]]. **Asli me:** **Delhi: Ravi 1999**; **Mumbai: Kabir 3497, Isha 1999**; **Pune: Asha 1997, Dev 999.**`,
    `**Q2: hafte ki paid kamai + running total + pichhle hafte se badlav.** [[date_trunc('week', ordered_on)]], [[sum(tot) over (order by wk)]], [[tot - lag(tot) over (order by wk)]]. **Asli me:** **28 Sep 1498 (run 1498)**, **5 Oct 6495 (run 7993, +4997)**, **12 Oct 2498 (run 10491, -3997).**`,
    `**Q3: jinhone kabhi paid order nahi kiya.** **NOT EXISTS** (paid order). **Asli me: Meera, Om, Sana** (Meera ka order hai par paid nahi).`,
    `**Q4: product ki kamai aur hissa (%).** [[sum(qty * price)]] aur [[100.0 * x / sum(x) over ()]] (**aggregate ke upar window**). **Asli me:** **Bag 1598 (52.3%)**, **Lamp 998 (32.7%)**, **Notebook 297 (9.7%)**, **Pen 160 (5.2%).**`,
    `**Q5: har user ka pehla, aakhri order aur beech ke din.** **LATERAL** me [[min(ordered_on), max(ordered_on)]] (ya seedha group by). **Asli me:** **Asha 1 Oct -> 15 Oct = 14 din**, Kabir 2, Ravi 2, Dev 1, Isha 0, Meera 0 (**Om, Sana nahi**, order hi nahi).`,
    `**Q6: jinka kul kharch apne sheher ke average se zyada.** **Pehle CTE me user ka total**, **doosre CTE me [[avg(tot) over (partition by city)]]**, phir **bahar** filter. **Seedha WHERE me window likha to asli me ERROR: window functions are not allowed in WHERE.** **Asli jawab:** **Asha (1997 vs avg 1331.3), Dev (1498), Kabir (3497 vs 2748).**`,
    `**Q7: har manager ke neeche kul kitne log (poora ped).** **Recursive CTE** (root, id) phir [[count(*) - 1]]. **Asli me: CEO 5, VP Eng 3, Dev A 1, baaki 0.**`,
    `**Q8: apne average se bade orders.** **Asli me jaal pakda:** [[select ..., avg(amount) over (partition by user_id) from orders where amount > ...]] jaisa **WHERE ke saath** likhne se **window sirf bachi hui rows par chalta** (**Asha ka avg 999.0 aaya, asli 665.7!**). **Sahi:** **pehle subquery me window**, phir bahar filter: **order 2 (999 vs 665.7), 4 (1999 vs 1249.0), 6 (1999 vs 1165.7), 9 (999 vs 749.0).** **Seekh: WHERE window se pehle chalta.**`,
    `**Q9: lagataar din order (gaps and islands).** [[distinct (user_id, ordered_on)]], [[ordered_on - row_number() over (partition by user_id order by ordered_on)]] se **"group id"**, phir group karke ginti > 1. **Asli me: user 6 (Dev), 10 Oct -> 11 Oct, 2 din.** **Duplicate din pehle hatane** (user 4 ke 7 Oct ke do order).`,
    `**Q10: sheher x status ka pivot.** [[count(*) filter (where o.status = 'paid')]] ... **LEFT JOIN** (**Om ka NULL sheher [[coalesce(city, 'unknown')]]**). **Asli me:** **Delhi paid 1, created 1**; **Mumbai paid 4**; **Pune paid 4, created 1, refunded 1**; **unknown 0.** **Dhyan:** [[count(o.id)]], [[count(*)]] nahi.`,
    `**Seekha hua nichod:** (1) **CTE se step-by-step.** (2) **Window WHERE me nahi**, **window WHERE ke baad chalta** (Q6, Q8). (3) **count(*) vs count(col)** (Q10). (4) **NOT EXISTS anti-join** (Q3). (5) **Aggregate ke upar window** (Q4). (6) **LATERAL/recursive** (Q5, Q7). (7) **Pehle chhoti query chalao, phir jodo.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). Sab 10 queries ke result upar points me.
-- Q1 : har sheher ke top-2 (paid kharch)
with t as (
  select u.city, u.name, sum(o.amount) as tot
  from users u join orders o on o.user_id = u.id
  where o.status = 'paid' and u.city is not null group by u.city, u.name),
r as (select *, dense_rank() over (partition by city order by tot desc) as rk from t)
select city, name, tot, rk from r where rk <= 2 order by city, rk, name;

-- Q2 : hafte ki kamai, running total, pichhle hafte se fark
with w as (select date_trunc('week', ordered_on)::date as wk, sum(amount) as tot
           from orders where status = 'paid' group by 1)
select wk, tot, sum(tot) over (order by wk) as running, tot - lag(tot) over (order by wk) as wow from w order by wk;

-- Q6 : sheher ke average se zyada (window ko bahar le jaao)
with t as (select u.name, u.city, sum(o.amount) as tot from users u join orders o on o.user_id = u.id group by u.id),
c as (select *, round(avg(tot) over (partition by city), 1) as cityavg from t)
select name, city, tot, cityavg from c where tot > cityavg order by name;

-- Q8 : apne average se bade orders (window pehle, filter baad me)
select id, user_id, amount, user_avg from (
  select id, user_id, amount, round(avg(amount) over (partition by user_id), 1) as user_avg from orders) x
where amount > user_avg order by id;

-- Q9 : lagataar din (gaps and islands)
with d as (select distinct user_id, ordered_on from orders),
g as (select user_id, ordered_on, ordered_on - (row_number() over (partition by user_id order by ordered_on))::int as grp from d)
select user_id, min(ordered_on) as start_on, max(ordered_on) as end_on, count(*) as days
from g group by user_id, grp having count(*) > 1 order by user_id;`, note:`Dus ke dus queries asli PostgreSQL 16.15 par chali (ek-do queries pehli koshish me galat nikli: Q6 me window WHERE me aayi aur Q8 me avg bachi hui rows par aaya, dono upar theek ki gayi). Yahan sirf kuch queries dikhai hain; baaki points me hain.`},
  mistakes:[
    `**Window function ko WHERE me ya WHERE ke saath mila dena.** WHERE window se pehle chalta hai: ya to error aata hai ya window sirf bachi rows par chalta hai (asli me Asha ka average 665.7 ki jagah 999.0 aaya). Window ko subquery/CTE me chalakar bahar filter karo.`,
    `**Ek bade sawal ko ek hi query me likhne ki koshish.** Chhote CTE steps me todo aur har step akele chalakar jaancho.`],
  quiz:[
    {q:`"Apne sheher ke average se zyada" ki query me window ko kahan rakhte?`, a:`**CTE/subquery me** (window pehle), phir **bahar WHERE** me filter. Seedha WHERE me window = error. Asli me jawab Asha, Dev, Kabir.`},
    {q:`Lagataar din wale (gaps and islands) ki trick?`, a:`**tarikh - row_number()** se har lagataar group ka **same group id** banta. Phir group karke ginti > 1. Asli me Dev ke 10-11 Oct (2 din).`}],
  recap:`Dus queries: top-N per group, running total + lag, NOT EXISTS, aggregate par window (%), LATERAL, window bahar filter, recursive ped, window WHERE se pehle nahi, gaps and islands, FILTER pivot. Step-by-step CTE, har step akele chalao.`,
  can:[`CTE aur window ko milakar jatil report query step-by-step bana sakte ho.`, `Window ke WHERE-order jaal aur gaps-and-islands jaisi trick interview me likh sakte ho.`]},
];
