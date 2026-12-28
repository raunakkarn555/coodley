// Beginner chapter for System Design (c5-1-8): read before the Core Concepts chapter.
const L = (slug, icon, title, hook, points, [dh, dp], [ct, head, rows], src, mistake, q, a) => ({ slug, icon, title, hook, points,
  deep:[[dh, dp]], compare:{ title:ct, head, rows }, code:{ demo:false, src }, mistakes:[mistake], quiz:[{ q, a }], recap:points[0], can:[points[0]] });

const list = [
L('sd-kya-hai','compass','System design kya hai aur kahan se shuru karein',
 `Ek **chai ki tapri** ek aadmi chala leta hai. 500 grahak roz aayein to sochna padta hai: kitne log, kitne chulhe, line kaise lage. Yahi system design hai.`,
 [`System design = tay karna ki app ke hisse kaun se hon aur aapas me kaise baat karein.`, `Do sawaal: **kya karna hai** (features) aur **kitna aur kitna achha** (users, speed, bharosa).`, `Pehle aana chahiye: thoda backend, database ki basics aur HTTP.`, `Ek hi sahi jawab nahi hota; har faisle me kuch milta hai aur kuch chhodna padta hai.`],
 ['Seekhne ka order','Ye 6 lessons, phir Core Concepts, Caching, Databases, Queues, Real-time, Microservices, aur aakhir me design problems.'],
 ['Do tarah ki zarooratein',['Type','Sawaal','Example'],[['Functional','App kya kare?','Link chhota karna'],['Non-functional','Kitna achha kare?','Tez aur hamesha chalu']]],
`Photo sharing app
Functional:     upload, feed dekhna, like
Non-functional: feed jaldi khule, photo kabhi na khoye`, `Seedha Kafka aur microservices se shuru karna.`, `Functional aur non-functional me fark?`, `Pehla "kya" batata hai, doosra "kitna achha".`),
L('sd-url-kholne-par','globe','URL kholne par kya hota hai',
 `Chitthi bhejne se pehle **pata** dhoondhte ho, phir bhejte ho, phir jawab aata hai.`,
 [`Browser **DNS** se domain ka IP address poochhta hai.`, `Phir server se connection banta hai; HTTPS me data encrypted rehta hai.`, `Browser request bhejta hai, server zaroorat ho to **database** se data lekar response deta hai.`],
 ['Cache har jagah','Browser, DNS aur CDN purane jawab yaad rakh sakte hain, isliye har baar poora safar nahi hota.'],
 ['Kaun kya karta hai',['Hissa','Kaam'],[['Client','Maangta hai'],['DNS','Naam se IP'],['Server','Logic chalata hai'],['Database','Data rakhta hai']]],
`Browser -> DNS:      coodley.in ka IP?
Browser -> Server:   GET /courses/
Server  -> Database: courses do
Server  -> Browser:  200 OK + page`, `Server aur database ko ek hi cheez samajhna.`, `DNS ka kaam?`, `Domain naam ko IP address me badalna.`),
L('sd-api-http-basics','link','API aur HTTP basics',
 `Restaurant me aap rasoi me nahi jaate; **waiter** ko order dete ho. API wahi waiter hai.`,
 [`**API** batata hai ki ek program doosre se kya aur kaise maange.`, `HTTP methods: [[GET]] padhna, [[POST]] banana, [[PUT]]/[[PATCH]] badalna, [[DELETE]] hatana.`, `Status: [[2xx]] theek, [[4xx]] request me dikkat, [[5xx]] server me dikkat.`],
 ['Stateless','HTTP server pichli request khud yaad nahi rakhta; isliye login ka token ya cookie har request ke saath jata hai.'],
 ['Kaam ke status',['Code','Matlab'],[['200','Sab theek'],['201','Ban gaya'],['401','Login chahiye'],['404','Mila nahi'],['500','Server error']]],
`POST /api/links
{ "url": "https://example.com/a-very-long-page" }

201 Created
{ "short": "https://sho.rt/ab12" }`, `Har error par 200 bhejna.`, `404 aur 500 me fark?`, `404 me cheez nahi mili; 500 me server phata.`),
L('sd-ek-server-se-scale','trend','Ek server se lakhon users tak',
 `Dukaan chali to ek din me mall nahi banate. **Jahan bheed** lage, wahan counter badhate ho.`,
 [`Shuru me ek server par app aur database kaafi hai.`, `Phir: database alag, kai app servers aur aage **load balancer**, **cache**, database **replica**, files ke liye **CDN**, dheeme kaam ke liye **queue**.`, `Har hissa tab jodo jab dikkat naap kar dikh jaye.`],
 ['Stateless server','Kai servers ho to session kisi ek server ki memory me mat rakho; database ya Redis me rakho.'],
 ['Dikkat aur ilaaj',['Dikkat','Ilaaj'],[['App server thak gaya','Aur servers + load balancer'],['Wahi data baar-baar','Cache'],['Database par read zyada','Read replica'],['Email bhejna dheema','Queue']]],
`Step 1: User -> [App + DB]
Step 2: User -> App -> DB
Step 3: User -> Load balancer -> App, App -> Cache -> DB
Step 4: + CDN (files), + Queue -> Worker (email)`, `Pehle din se sab kuch laga dena.`, `Load balancer kya karta hai?`, `Requests ko kai servers me baantta hai.`),
L('sd-zaroori-shabd','book','Zaroori shabd aasaan bhasha me',
 `Highway par **ek gaadi ko kitna time** laga aur **ek ghante me kitni gaadiyan** nikli, ye alag baatein hain.`,
 [`**Latency** = ek request ka time. **Throughput** = har second kitni requests.`, `**Availability** = system kitna samay chalu raha.`, `**Scalability** = load badhne par bhi sambhal lena. **Bottleneck** = sabse dheema hissa jo baaki ko rokta hai.`],
 ['Average se dhokha','p95 = 200 ms matlab 95% requests 200 ms ya usse kam me poori hui. Average kuch bahut dheemi requests ko chhupa sakta hai.'],
 ['Availability ka matlab',['Availability','Saal me band (lagbhag)'],[['99%','3.65 din'],['99.9%','8.8 ghante'],['99.99%','53 minute']]],
`1 din me 86,400 second (lagbhag 1 lakh)
10 lakh requests/din = lagbhag 12 requests/second
Peak andaza (3 guna) = lagbhag 35 requests/second`, `Sirf average dekhna.`, `Latency aur throughput me fark?`, `Ek ka time vs ek second me kitne.`),
L('sd-pehla-design','target','Pehla design: URL shortener, step by step',
 `Ghar banane se pehle **naksha**: kitne kamre, kitne log, phir eent.`,
 [`**1. Poochho:** kya chahiye? Link chhota karna aur kholne par asli link par bhejna.`, `**2. Andaza:** kitne users, padhna zyada ya likhna? Yahan padhna zyada.`, `**3. API aur data**, **4. simple diagram**, **5. dikkat dhoondo aur sudharo**.`],
 ['Short code kaise banayein','Database ki unique id ko base62 (a-z, A-Z, 0-9) me badlo: 7 akshar me lagbhag 3.5 lakh crore codes. Lagataar ids se codes andaaze ja sakte hain, ye dhyan rakho.'],
 ['Faisle',['Sawaal','Seedha jawab'],[['Data kahan?','SQL table'],['Read tez kaise?','Cache'],['Galat code?','404']]],
`API:   POST /links    -> short code
       GET  /{code}   -> 302 redirect
Table: links(code PRIMARY KEY, long_url, created_at)

User -> Server -> Cache -> (na mile to) Database`, `Bina sawaal poochhe diagram banana.`, `Design me pehla kadam?`, `Zaroorat aur limits saaf karna.`),
];
exports.extras = Object.fromEntries(list.map((t, i) => [t.slug, { deep:t.deep, compare:t.compare, before:i ? [[list[i - 1].slug, 'Pichla step.']] : [], after:list[i + 1] ? [[list[i + 1].slug, 'Agla step.']] : [] }]));
exports.topics = list.map(({ deep, compare, ...t }, i) => ({ ...t, i }));
