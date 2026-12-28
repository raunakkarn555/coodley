// Extra depth for Stage 3.1 · SQL Joins & Advanced Queries · 10 topics
module.exports = {
'inner-join-rows-matching-in-both-tables': {
  deep:[
    ['Join ke teen tareeke', `Planner Nested Loop, Hash Join ya Merge Join chunta. Asli me users/orders par Hash Join dikha. Aap sirf kya chahiye likhte ho, kaise wo database tay karta.`],
    ['FK par index', `500k orders, 10k customers: ek customer ke orders bina index ~16 ms, index ke baad ~0.06 ms (47 rows). PostgreSQL FK par index khud nahi banata. Apne data par verify karo.`]],
  compare:{title:'ON vs USING vs NATURAL', head:['','ON','USING','NATURAL'], rows:[
    ['Shart','Khud likho','Same naam ka column','Sab same naam wale columns (khatarnak)'],
    ['Result me column','Dono (id, id)','Ek hi','Ek hi'],
    ['Surakshit','Haan','Haan','Nahi']]},
  before:[['interview-inner-join-vs-left-join-with-example','Interview ka chhota roop.'],['relational-model-tables-rows-columns-primary-foreign-keys','Primary aur foreign key.']],
  after:[['left-join-all-left-rows-matching-right-nulls','Jinka match nahi unhe bhi dikhana.']] },
'left-join-all-left-rows-matching-right-nulls': {
  deep:[
    ['WHERE vs ON', `Right ki shart WHERE me likhne par LEFT, INNER ban jaata (asli me 9 rows); ON me likho to har user rahta (12 rows).`],
    ['Left ke baad inner', `users left join orders ke baad join order_items likha to 7 rows, left join likha to 17. Chain me LEFT jaari rakho.`]],
  compare:{title:'Anti-join ke teen tareeke', head:['Tareeka','Surakshit?'], rows:[
    ['left join ... where r.id is null','Haan'],
    ['not exists (...)','Haan, aksar sabse saaf'],
    ['not in (subquery)','Nahi: NULL aaye to 0 rows']]},
  before:[['inner-join-rows-matching-in-both-tables','Sirf match wale.']],
  after:[['right-join-prefer-left-join','LEFT ka aaina.']] },
'right-join-prefer-left-join': {
  deep:[
    ['Table badal do', `a right join b aur b left join a ek hi jawab. Asli me users/orders par dono 14 rows.`],
    ['Padhne me saaf', `Main table pehle, extra baad me: LEFT. Chain me right join dimaag ulta chalata.`]],
  compare:{title:'LEFT vs RIGHT', head:['','LEFT','RIGHT'], rows:[
    ['Saari rows kiski','Pehli (from wali)','Baad me likhi'],
    ['Padhna','Saaf','Ulta'],
    ['Aaj kal','Standard','Kam, padhna aana chahiye']]},
  before:[['left-join-all-left-rows-matching-right-nulls','LEFT JOIN.']],
  after:[['full-outer-join-all-rows-from-both-tables','Dono taraf ke sab.']] },
'full-outer-join-all-rows-from-both-tables': {
  deep:[
    ['Diff nikaalna', `where a.id is null or b.id is null se sirf-ek-taraf wali rows: asli me id 1 (sirf a) aur 4 (sirf b). Do sources ke milaan ka kaam.`],
    ['Shart ka niyam', `Sirf equality (merge/hash joinable) shart par chalta; a.id > b.id par asli me error aaya.`]],
  compare:{title:'Ginti ka rishta', head:['Join','a=1,2,3 aur b=2,3,4'], rows:[
    ['INNER','2 rows'],
    ['LEFT','3 rows'],
    ['RIGHT','3 rows'],
    ['FULL','4 rows = inner + sirf-left + sirf-right']]},
  before:[['right-join-prefer-left-join','RIGHT.']],
  after:[['cross-join-cartesian-product-every-combination','Har row har row ke saath.']] },
'cross-join-cartesian-product-every-combination': {
  deep:[
    ['Grid + left join', `Din ki list (generate_series) cross join products, phir left join sales: har din har product ki row, bikri na ho to 0.`],
    ['Accidental cross', `ON bhool jaane par m x n rows. 500,000 x 10,000 = 5 arab. Hamesha JOIN ke saath ON.`]],
  compare:{title:'Rows ki ginti', head:['Join','Rows'], rows:[
    ['3 size x 2 rang','6'],
    ['a x b (3 x 3)','9'],
    ['Ek table khaali','0']]},
  before:[['full-outer-join-all-rows-from-both-tables','FULL JOIN.']],
  after:[['self-join-table-to-itself-parent-child-relationships','Table ka apne aap se rishta.']] },
'self-join-table-to-itself-parent-child-relationships': {
  deep:[
    ['Ek level vs poora ped', `Self join sirf ek level (karamchari-boss). Poora ped recursive CTE se: asli me CEO ke neeche 5, VP Eng ke 3.`],
    ['Jode banana', `a.id < b.id se khud ke aur ulte duplicate jode nahi: asli me Pune ke 3 jode.`]],
  compare:{title:'Self join kab', head:['Sawal','Tareeka'], rows:[
    ['Karamchari ka boss','Self join (LEFT)'],
    ['Poora ped / total reports','Recursive CTE'],
    ['Same sheher ke jode','Self join + a.id < b.id']]},
  before:[['cross-join-cartesian-product-every-combination','CROSS JOIN.'],['ctes-with-clause-recursive-hierarchies','Recursive CTE.']],
  after:[['multiple-joins-joining-3-plus-tables','3+ tables.']] },
'multiple-joins-joining-3-plus-tables': {
  deep:[
    ['Fan-out', `orders ko order_items se jodkar sum(o.amount) asli me 8493 aaya, sahi 3996. Pehle aggregate, phir join.`],
    ['Bridge table', `Many-to-many me beech ki table (order_items, student-course) aur do join. Composite primary key se duplicate jode nahi.`]],
  compare:{title:'Chain me', head:['Likha','Asli rows'], rows:[
    ['users join orders join items join products','7'],
    ['users left join orders join items','7 (rows mit gayi)'],
    ['users left join orders left join items','17']]},
  before:[['self-join-table-to-itself-parent-child-relationships','Self join.'],['group-by-and-having','Fan-out ka pehla zikr.']],
  after:[['union-intersect-except-combining-result-sets','Rows ko upar-neeche jodna.']] },
'union-intersect-except-combining-result-sets': {
  deep:[
    ['UNION ALL aadat', `UNION duplicate hatane ko sort/hash karta, dheema. Duplicate ki chinta na ho to UNION ALL (asli me x aur y se 8 rows, UNION se 4).`],
    ['NULL barabar', `JOIN/WHERE me NULL = NULL nahi, par UNION/INTERSECT/EXCEPT me NULL barabar: null union null = 1 row.`]],
  compare:{title:'Teen set operations', head:['','Kya deta','x=1,2,2,3 y=2,3,3,4'], rows:[
    ['UNION','Dono milao, duplicate hatao','1,2,3,4'],
    ['INTERSECT','Common','2,3'],
    ['EXCEPT','Pehli me, doosri me nahi','1']]},
  before:[['multiple-joins-joining-3-plus-tables','Columns jodna.']],
  after:[['lateral-join-correlated-subquery-in-from-clause','Har row ke liye chhoti query.']] },
'lateral-join-correlated-subquery-in-from-clause': {
  deep:[
    ['Top-N per group', `Har user ke naye 2 orders: cross join lateral ... limit 2 (asli me 10 rows). Index (user_id, ordered_on desc) se tez ho sakta, verify karo.`],
    ['Cross vs LEFT', `Cross join lateral me khaali subquery par row gayab (Om, Sana). left join lateral ... on true me NULL ke saath rehti (8 rows).`]],
  compare:{title:'Top-N per group', head:['','LATERAL','Window row_number'], rows:[
    ['Likhna','Chhota','Subquery chahiye'],
    ['Index ke saath','Har group ke liye seedha','Sab rows scan'],
    ['Bade N','Kam achha','Behtar']]},
  before:[['subqueries-correlated-exists-in-scalar','Correlated subquery.'],['window-functions-over-partition-by-row-number-rank-lag-lead','Window ka top-N.']],
  after:[['practice-10-complex-queries-with-ctes-and-window-functions','Ab sab milakar dus sawal.']] },
'practice-10-complex-queries-with-ctes-and-window-functions': {
  deep:[
    ['Window ka order jaal', `WHERE window se pehle chalta: seedha WHERE me window = error, aur WHERE ke saath window sirf bachi rows par chalta (Asha ka avg 665.7 ki jagah 999.0). Window pehle, filter baad me.`],
    ['Gaps and islands', `tarikh - row_number() se lagataar din ka same group id. Pehle distinct din lo.`]],
  compare:{title:'Sawal -> hathiyar', head:['Sawal','Hathiyar'], rows:[
    ['Top-2 per sheher','CTE + dense_rank'],
    ['Running total / badlav','sum over + lag'],
    ['Jinka kuch nahi','NOT EXISTS'],
    ['Ped ke neeche kitne','Recursive CTE']]},
  before:[['lateral-join-correlated-subquery-in-from-clause','LATERAL.'],['window-functions-first-value-last-value-ntile-percent-rank-frames','Frames.']],
  after:[['postgresql-specific-types-uuid-array-jsonb-enum-range-tsvector','Agla: PostgreSQL ki khaas cheezein.']] },
};
