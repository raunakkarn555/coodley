// Stage 3.1 · Chapter c3-1-2 · topics 4-6
module.exports = [
{ i:4, slug:'cross-join-cartesian-product-every-combination', icon:'grid', title:'CROSS JOIN — cartesian product — every combination',
  hook:`Kapde ki dukaan: **3 size (S, M, L)** aur **2 rang (red, blue)** -> **kitni alag-alag variants?** Har size har rang ke saath: **3 x 2 = 6.** **CROSS JOIN** yehi karta: **pehli table ki har row doosri ki har row ke saath.** Kaam ka bhi, aur **galti se ho jaye to server ko ghutne par** laane wala bhi. Asli me dono dekhe.`,
  points:[
    `**Syntax:** [[select s, c from sizes cross join colors]] ya purana [[from sizes, colors]] (**bina WHERE ke comma = cross join**). **Asli me** a(3 rows) x b(3 rows) = **9.** **Niyam:** **rows = m x n.**`,
    `**Variants ka udaharan:** [[(values ('S'),('M'),('L')) x(s) cross join (values ('red'),('blue')) y(c)]] -> **asli me 6 rows:** L-red, L-blue, M-red, M-blue, S-red, S-blue. **Kaam:** **product variants, calendar ke slots, har user x har feature ka matrix.**`,
    `**Kaam ke asli use:** (1) **Variants/combos banana** (size x rang). (2) **Calendar/report ka dhaancha:** **har din x har product** ki grid banao, phir **LEFT JOIN** se asli data (**jis din bikri nahi, wahan 0**). (3) **Test data banana.** (4) **Ek row wali table (settings) ko sab se jodna.**`,
    `**Gaps bharne ka pattern:** [[generate_series('2026-10-01'::date, '2026-10-03', '1 day')]] se **din ki list**, usse **cross join products**, phir **left join sales** -> **har din har product ki ek row** (bikri na ho to NULL, [[coalesce(..., 0)]]). **Asli me generate_series ne 3 din** diye.`,
    `**Khatra (accidental cross join):** **ON likhna bhool gaye** ya **shart galat** hui to **rows m x n.** **500,000 x 10,000 = 5 arab** rows, **server atak jaata.** **Bachav:** **JOIN ke saath hamesha ON/USING**; comma wali purani syntax **bhoolo**; [[explain]] me **"Nested Loop" + bahut bade rows ka estimate** dekho (verify karo).`,
    `**Inner join ka cross se rishta:** **inner join = cross join + WHERE shart.** **Seedha cross join karke** [[where a.id = b.id]] **bhi wahi jawab** (planner usko join bana deta). **Isliye** galat ON = cross jaisa.`,
    `**Khaali table ke saath:** cross join me **ek bhi table khaali** to **result khaali** (**m x 0 = 0**). **Settings table me row na ho** to poori query khaali, **yahi bug** kabhi kabhi.`,
    `**Kab nahi:** **do tables ko kisi key se jodna** ho to **INNER/LEFT.** **Cross join jaan-boojh kar**, **chhote tables par** (sizes, colors, dates).`,
    `**Galtiyan:** (1) **ON bhool jaana.** (2) **Comma wali purani syntax.** (3) **Bade tables par cross.** (4) **Khaali table se result khaali ka aashcharya.** (5) **Cross ke baad filter ki jagah direct join.** (6) **Result rows ka andaza (m x n) pehle na lagana.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
select count(*) from a cross join b;                                  --  9  (3 x 3)

select x.s as size, y.c as colour
from (values ('S'),('M'),('L')) x(s) cross join (values ('red'),('blue')) y(c)
order by 1, 2;                                                        --  6 variants

-- din ki list
select d::date from generate_series('2026-10-01'::date, '2026-10-03', '1 day') d;   -- 3 din

-- grid + left join pattern (har din har product)
-- select d.day, p.name, coalesce(sum(s.qty), 0)
-- from days d cross join products p left join sales s on s.day = d.day and s.product_id = p.id
-- group by d.day, p.name;`, note:`a x b = 9 aur 6 variants asli PostgreSQL 16.15 par chale. Aakhri grid query sirf dhaancha hai (maine sales table par nahi chalayi): apne schema ke hisaab se verify karo.`},
  mistakes:[
    `**JOIN me ON likhna bhool jaana.** Result m x n rows ban jaata hai aur bade tables par server atak sakta; hamesha ON ya USING likho.`,
    `**Khaali table ke saath cross join karna.** Ek bhi table khaali ho to result khaali (m x 0); settings jaisi single-row table ka row hona check karo.`],
  quiz:[
    {q:`CROSS JOIN ki rows kitni?`, a:`**m x n.** Asli me 3 x 3 = **9**, 3 size x 2 rang = **6.**`},
    {q:`Accidental cross join kaise hota?`, a:`**ON/shart bhool** jane par, ya purani comma syntax me WHERE na likhne par. Bade tables par arabon rows; hamesha JOIN ... ON likho.`}],
  recap:`CROSS JOIN har row x har row (m x n). Variants, date x product grid, test data. Accidental cross join ka khatra. Inner join = cross + shart. Khaali table se khaali. generate_series se din ki list.`,
  can:[`CROSS JOIN se combinations/grids bana sakte ho.`, `Accidental cross join pehchaan kar bacha sakte ho.`]},

{ i:5, slug:'self-join-table-to-itself-parent-child-relationships', icon:'branch', title:'SELF JOIN — join table to itself — parent-child relationships',
  hook:`Kabhi **ek hi table ke andar rishta** hota hai: **employee ka boss bhi employee**, **comment ka parent bhi comment**, **category ki parent category.** Table ko **apne aap se jodna** = **SELF JOIN.** Trick bas ek: **ek hi table ko do alag naam (alias)** do, jaise **ek hi insaan do topi pehne** ("karamchari" aur "boss"). Asli me org chart par chalaya.`,
  points:[
    `**Table:** [[emp (id, name, boss_id)]], **CEO ka boss_id NULL**, **boss_id wahi table ka id.** **Asli me 6 log:** CEO, VP Eng, VP Sales, Dev A, Dev B, Intern.`,
    `**Syntax (do alias):** [[select e.name as emp, m.name as boss from emp e left join emp m on m.id = e.boss_id]]. **e = karamchari**, **m = manager.** **Asli me:** CEO -> NULL, VP Eng -> CEO, VP Sales -> CEO, Dev A -> VP Eng, Dev B -> VP Eng, Intern -> Dev A. **LEFT** isliye ki **CEO ka boss nahi** (INNER me CEO gayab).`,
    `**Ulta (boss ke neeche kaun):** [[select m.name as boss, e.name as report from emp m join emp e on e.boss_id = m.id]]. **Ek boss ke kai reports** -> **boss ki row dohrati** (one-to-many). **Ginti ke saath** [[group by m.name]] -> **kitne direct reports.**`,
    `**Sirf ek star (direct) ka rishta:** self join **sirf ek level** dikhata. **Dadaji-boss (boss ka boss)** chahiye to **self join do baar** ya **recursive CTE** (pichhla CTE topic). **Poora ped:** **recursive CTE** (asli me **6 path**), **total reports** ginti ke liye bhi recursive: **CEO 5, VP Eng 3, Dev A 1, baaki 0** (asli me chalaya).`,
    `**Doosre udaharan:** (1) **Comments:** [[comments c left join comments p on p.id = c.parent_id]]. (2) **Categories:** **Electronics > Mobiles.** (3) **Referral:** **kisne kisko bulaya.** (4) **Ek hi table me jode rishte:** [[a.city = b.city and a.id < b.id]] se **ek hi sheher ke user-jode** (**duplicate ulte jode (A,B) aur (B,A)** se bachne ko **[[a.id < b.id]]**).`,
    `**Jode banana (same city pairs):** [[select a.name, b.name from users a join users b on a.city = b.city and a.id < b.id]] -> **Pune: Asha-Meera, Asha-Dev, Meera-Dev**, aur Delhi/Mumbai ke jode. **[[a.id < b.id]]** na ho to **har insaan khud ke saath** aur **ulte jode** bhi aate.`,
    `**Rows ka khyal:** self join me **table do baar scan** (index ho to tez). **Boss_id par index** zaruri (**FK wali baat**).`,
    `**Alias zaruri:** **bina alias ke** [[from emp join emp]] **error** (same naam do baar). **Alias achhe** rakho: [[emp e, mgr m]], **a, b** nahi.`,
    `**Galtiyan:** (1) **Alias na dena.** (2) **INNER JOIN se CEO (top level) ka gayab hona.** (3) **Ek level ko poora ped samajhna.** (4) **Jodon me a.id < b.id na lagana.** (5) **Chakkar wala data** (A ka boss B, B ka boss A) par recursive me cap na lagana. (6) **boss_id par index nahi.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15), emp: id, name, boss_id
select e.name as emp, m.name as boss
from emp e left join emp m on m.id = e.boss_id order by e.id;
--  CEO NULL | VP Eng CEO | VP Sales CEO | Dev A VP Eng | Dev B VP Eng | Intern Dev A

-- kitne direct reports
select m.name as boss, count(*) as direct_reports
from emp m join emp e on e.boss_id = m.id group by m.name order by 2 desc;

-- total reports (poora ped, recursive)
with recursive r as (select id as root, id from emp union all select r.root, e.id from emp e join r on e.boss_id = r.id)
select e.name, count(*) - 1 as total_reports from r join emp e on e.id = r.root group by e.id, e.name order by 2 desc, 1;
--  CEO 5 | VP Eng 3 | Dev A 1 | Dev B 0 | Intern 0 | VP Sales 0

-- ek hi sheher ke jode (a.id < b.id se ulte aur khud ke jode nahi)
select a.name, b.name, a.city from users a join users b on a.city = b.city and a.id < b.id order by a.city, a.id, b.id;`, note:`Org chart wale output asli PostgreSQL 16.15 par chale. Same-city jode ka query bhi chala; jodon ki poori list apne data par dekho.`},
  mistakes:[
    `**Self join me alias na dena.** Ek hi table do baar likhne par naam ka takraav hota hai; e aur m jaise saaf alias do.`,
    `**CEO jaise top level row ko INNER JOIN se ghayab kar dena.** Jiska parent NULL hai use dikhana ho to LEFT JOIN lo.`],
  quiz:[
    {q:`Self join me kya trick hai?`, a:`**Ek hi table ko do alag alias** do (e aur m) aur **boss_id = id** se jodo. Asli me CEO ka boss NULL, isliye **LEFT JOIN.**`},
    {q:`Same-city jodon me a.id < b.id kyu?`, a:`**Khud ke saath jode aur ulte duplicate jode (A,B)/(B,A)** hat jaate. Asli me Pune ke 3 jode aaye (Asha-Meera, Asha-Dev, Meera-Dev).`}],
  recap:`Self join: ek table do alias (e, m). boss_id = id. Top level ke liye LEFT JOIN. Ek level ke liye join; poore ped ke liye recursive CTE. Jode banane me a.id < b.id. boss_id par index.`,
  can:[`Self join se employee-boss ya comment-parent likh sakte ho.`, `Ek level aur poore ped (recursive) ka fark samajh sakte ho.`]},

{ i:6, slug:'multiple-joins-joining-3-plus-tables', icon:'layers', title:'Multiple joins — joining 3+ tables',
  hook:`Asli app me ek screen ko **4-5 tables** ka data chahiye: **user -> order -> order_items -> product.** Join **ek ke baad ek lagta**, jaise **rail ke dibbe jodte** ho. Seedha lagta, par **teen jaal:** **rows ka phoolna (fan-out)**, **LEFT ke baad INNER**, aur **ON me galat table ka naam.** Asli me chalaya.`,
  points:[
    `**Setup (asli):** **users (8), orders (12), order_items (7 rows), products (4: Notebook 99, Pen 20, Bag 799, Lamp 499).** **order_items(order_id, product_id, qty)** = **bridge/line-item table.**`,
    `**Chain:** [[select u.name, o.id, p.name, i.qty, i.qty * p.price as line from users u join orders o on o.user_id = u.id join order_items i on i.order_id = o.id join products p on p.id = i.product_id]]. **Asli me 7 rows:** Asha ke order 1 (Notebook 2 = **198**, Pen 3 = **60**) aur order 2 (Bag = **799**); Ravi ke order 3 (Notebook **99**), order 4 (Pen 5 = **100**, Bag **799**, Lamp 2 = **998**). **Har JOIN ke apne ON** me **sirf pichhli joint hui table se** link.`,
    `**Sochne ka tareeka:** **ek table ko "main" (FROM)** rakho aur **ek ek karke aas-paas ki tables jodo**, har baar **"ab ye kis se judi?"** **Naksha banao:** users 1-N orders 1-N items N-1 products. **Aadat:** **har join ke baad [[select count(*)]]** se **rows ka andaza** match karo.`,
    `**Fan-out (sabse zyada galti):** **orders ko items se jodne par order ki amount har item ke saath dohrati.** **Asli me** [[sum(o.amount)]] **8493** aaya jabki **asli 3996** (499+999+499+1999). **Hal:** **pehle aggregate** (har order ka items-total ek row me, CTE) phir join, ya [[sum(distinct)]] se **nahi** (barabar amount par galat). **Soch:** **kis level par sum kar raha hoon?**`,
    `**LEFT ke baad INNER:** [[users left join orders ... join order_items ...]] -> **asli me 7 rows**, [[... left join order_items]] -> **17 rows.** **Pehle LEFT lagaya to aage bhi LEFT** (warna rows mit jaati).`,
    `**Many-to-many (jodne wali table):** **students-courses**, **products-tags**: **beech me bridge table** ([[student_id, course_id]]). **Do join** lagte. **Bridge me composite primary key** ([[primary key (student_id, course_id)]]) se **duplicate jode** nahi. **order_items yehi** hai.`,
    `**Join ka order:** **Aap kisi bhi order me likho**, **planner khud tay karta** (inner joins me). **Par readable order** rakho: **main -> bachche -> detail.** **Bahut saare tables** (8+) me planner ki ginti ka tareeka badalta, **EXPLAIN dekho** (verify karo).`,
    `**Alias aur column ke naam:** **hamesha [[table.column]]**, **select * mat likho** (kai [[id]] columns). **Alias me matlab** ([[o]] orders, [[i]] items), **t1, t2, t3** nahi. **Jis column ka naam same** use [[as]] se naam do ([[p.name as product, u.name as customer]]).`,
    `**Performance ke niyam:** (1) **FK column par index.** (2) **Pehle chhanto** (WHERE) phir join. (3) **Sirf zaruri columns.** (4) **Bade report ke liye aggregate pehle.** (5) **EXPLAIN (ANALYZE)** se **Hash/Nested Loop** dekho.`,
    `**Galtiyan:** (1) **Fan-out se total phoolna.** (2) **LEFT ke baad INNER.** (3) **ON me galat alias.** (4) **select * se do id columns.** (5) **Bridge table me duplicate jode** (unique nahi). (6) **Bina FK index ke 5-table join.** (7) **Bahut lambi chain jab denormalized/view behtar.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
select u.name as customer, o.id as order_id, p.name as product, i.qty, i.qty * p.price as line
from users u
join orders o      on o.user_id    = u.id
join order_items i on i.order_id   = o.id
join products p    on p.id         = i.product_id
order by o.id, p.id;
--  Asha 1 Notebook 2 198 | Asha 1 Pen 3 60 | Asha 2 Bag 1 799 | Ravi 3 Notebook 1 99
--  Ravi 4 Pen 5 100 | Ravi 4 Bag 1 799 | Ravi 4 Lamp 2 998          (7 rows)

-- fan-out : order ki amount items ke saath dohra gayi
select sum(o.amount) from orders o join order_items i on i.order_id = o.id;                -- 8493  (galat)
select sum(amount) from orders where id in (select order_id from order_items);             -- 3996  (sahi)

-- LEFT ke baad INNER vs LEFT ke baad LEFT
select count(*) from users u left join orders o on o.user_id = u.id join order_items i on i.order_id = o.id;        -- 7
select count(*) from users u left join orders o on o.user_id = u.id left join order_items i on i.order_id = o.id;   -- 17`, note:`Sab output asli PostgreSQL 16.15 par chale (users 8, orders 12, order_items 7, products 4).`},
  mistakes:[
    `**Kai-bachche wali table se join karke parent ki amount sum karna.** Amount har bachche ke saath dohrati hai (8493 vs 3996); pehle aggregate karo phir join.`,
    `**Pehle LEFT lagakar aage INNER JOIN likhna.** Bachayi rows mit jaati hain; chain me LEFT jaari rakho.`],
  quiz:[
    {q:`3+ tables ka join kaise sochte?`, a:`Ek **main table** rakho aur **ek ek karke** judi tables jodo, har join ka apna ON. Har join ke baad **count(*)** se rows ka andaza dekho. Asli me users-orders-items-products se **7 rows.**`},
    {q:`Many-to-many ke liye kya?`, a:`**Beech me bridge table** (order_items, student-course) aur **do join.** Composite primary key se duplicate jode nahi.`}],
  recap:`Chain me har join apna ON. Main table se aas-paas. Fan-out (8493 vs 3996), pehle aggregate. LEFT ke baad LEFT. Many-to-many bridge table. Alias aur naam. FK par index, EXPLAIN.`,
  can:[`4 tables ka join likh kar rows ka andaza laga sakte ho.`, `Fan-out aur LEFT-ke-baad-INNER jaal pakad sakte ho.`]},
];
