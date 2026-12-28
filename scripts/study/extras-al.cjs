// Extra depth for Stage 2.2 · Chapter 1 (Express.js Fundamentals) · topics 0-7 (keyed by slug)
module.exports = {
'express-app-setup-listen-port': {
  deep:[
    ['Express ke andar kya hai', `Express ek bahut **patla** framework hai. Wo Node ke [[http]] module ke upar **routing aur middleware** ki ek parat hai, **bas itna.** Isliye usme database, login, template jaise cheezein **khud nahi** milti; tum **zaroorat ke hisaab se** jodte ho. Fayda: **seekhna aasaan**, **lachila**. Nuksan: **kuch cheezein khud tay karni** padti (structure, validation).`],
    ['Port aur host', `[[app.listen(3000)]] **sab network interface** par sunta. **Sirf apne computer** par chalana ho to [[app.listen(3000, '127.0.0.1')]]. Docker/cloud me aksar [[0.0.0.0]] chahiye hota (bahar se aane ke liye). Pehli baar to port hi kaafi; baad me deployment topic me detail aayegi.`]],
  compare:{title:'Node http module vs Express', head:['Pehlu','Node http module','Express'], rows:[
    ['Routing','Haath se if/else','app.get/post, path params'],
    ['Body padhna','Stream se haath se','express.json() ek line'],
    ['Middleware','Nahi (khud banao)','Aam tareeka'],
    ['Kab','Seekhne ke liye, bahut chhota kaam','Zyadatar APIs']]},
  before:[['what-is-nodejs-v8-libuv','Node kya hai, wo pehle.'],['dotenv-env-files','PORT jaise settings env se.']],
  after:[['http-methods-crud','Server chal gaya, ab methods.'],['express-request-object','req aur res ki detail.']] },

'http-methods-crud': {
  deep:[
    ['Method ka naam bharosa hai, rok nahi', `Server **kisi bhi method** se **kuch bhi** kar sakta; HTTP **rok nahi lagata.** [[GET]] se data **delete** bhi karwa sakte ho, par **mat karo.** Cache, crawler, prefetch aur doosre tools **maante hain** ki GET safe hai. Naam ka matlab nibhana **poore system ka bharosa** banata hai.`],
    ['PUT aur PATCH kab', `**PUT** tab achha jab client ke paas **poora resource** hai aur wo **poora hi bhejta** (jaise ek settings object). **PATCH** tab jab **ek-do field** badalni ho. Aaj ke zyadatar apps me **PATCH** zyada aata. Dono ko **poori API me ek jaisa** rakho.`]],
  compare:{title:'Paanch methods ek nazar me', head:['Method','Kaam','Safe','Idempotent'], rows:[
    ['GET','Padhna','Haan','Haan'],
    ['POST','Naya banana','Nahi','Nahi'],
    ['PUT','Poora badalna','Nahi','Haan'],
    ['PATCH','Thoda badalna','Nahi','Aksar haan'],
    ['DELETE','Hatana','Nahi','Haan']]},
  before:[['express-app-setup-listen-port','Pehle server chalao.'],['fetch-api','Client side se methods bhejna.']],
  after:[['express-routes-params-query','Methods ke saath path aur params.'],['http-status-codes','Har method ka sahi status code.']] },

'express-routes-params-query': {
  deep:[
    ['Resource aur filter ka farak', `**Resource** wo cheez hai jise tum **naam se** pehchante (user 42). **Filter/sort/page** us cheez ko **dekhne ka tareeka** hai. Isliye pehla **path** me, dusra **query** me. Aisa rakhne se URL **padhne me saaf** hota, aur **cache** bhi sahi chalta.`],
    ['Express 5 me path syntax badla', `Express 5 ne routing library badli (path-to-regexp ka naya version). Isse **purane wildcard aur optional syntax** chalna band: [[*]] ko [[*splat]], [[:id?]] ko [[{/:id}]]. **Express 4 ka tutorial** dekhte waqt isi se **error** aa sakta; version dekh kar chalo.`]],
  compare:{title:'Path param vs Query string', head:['Pehlu','Path param','Query string'], rows:[
    ['Udaharan','/users/42','/users?role=admin'],
    ['Kaam','Kaun sa resource','List ko chhaantna'],
    ['Zaroori?','Haan (route ka hissa)','Nahi (optional)'],
    ['Padhna','req.params.id','req.query.role']]},
  before:[['http-methods-crud','Method ke saath path ka milan.'],['json','Query/body me data ke roop.']],
  after:[['express-request-object','req ke baaki hisse.'],['pagination-offset-cursor-keyset','Pagination, filtering aur sorting ke niyam.']] },

'express-request-object': {
  deep:[
    ['Request ek stream bhi hai', `[[req]] asal me Node ki **IncomingMessage** hai, yaani ek **readable stream.** Isliye body **dheere-dheere** aati. Body parser (express.json) wahi **stream padh kar** [[req.body]] banata. Bada upload ho to **stream se hi** sambhalna behtar (multer jaisa, aage ke topics me).`],
    ['Jo client bheje wo sab "gandi" maano', `Headers, query, params, body, cookies, sab **user ke haath** me. Koi **bina browser** ke bhi kuch bhi bhej sakta. Isliye ek niyam: **user ka diya har data pehle jaanch**, phir use. Ye **security ki neev** hai aur Authentication & Security chapter me bada hissa hai.`]],
  compare:{title:'req ke hisse kahan se aate hain', head:['Hissa','Kahan se','Type','Parser chahiye?'], rows:[
    ['req.params','Path ke :id','String','Nahi'],
    ['req.query','?k=v','String/array','Nahi'],
    ['req.body','Request body','JSON/form','Haan (express.json)'],
    ['req.headers','Header lines','String','Nahi']]},
  before:[['express-routes-params-query','params aur query ka mool.'],['buffer-binary-data','Body bytes ke roop me aati.']],
  after:[['express-response-methods','Request ke baad jawab.'],['input-validation-zod-joi-express-validator','Input validation aur sanitization.']] },

'express-response-methods': {
  deep:[
    ['Ek request, ek jawab', `HTTP me **ek request ka ek hi jawab.** Jab tum [[res.json]] bulate ho, **headers aur body** client ko chali jaati. Dobara bhejne ki koshish **ho hi nahi sakti**, isliye error aata. Isi liye [[return res.json(...)]] likhne ki aadat daalo.`],
    ['Redirect me suraksha', `[[res.redirect(req.query.next)]] jaisa **seedha user ka url** khatarnaak hai (**open redirect**): koi tumhari site ka link bhejkar **galat site** par le ja sakta. Redirect ka target **ya to fixed** ho, ya **sirf allowed list** me se.`]],
  compare:{title:'res.send vs res.json vs res.end', head:['Pehlu','res.send','res.json','res.end'], rows:[
    ['Body','Text/HTML/Buffer/object','JSON','Koi nahi (ya raw)'],
    ['Content-Type','Khud tay karta','application/json','Khud set karo'],
    ['Kab','Seedha text/HTML','API','204 jaise khaali jawab'],
    ['Aam use','Kam','Sabse zyada','Kabhi-kabhi']]},
  before:[['express-request-object','Request padhna, phir jawab.'],['json','JSON format ki neev.']],
  after:[['http-status-codes','Jawab ke saath sahi code.'],['api-response-envelope','Jawab ka ek jaisa dhaancha.']] },

'http-status-codes': {
  deep:[
    ['Client code se faisla leta hai', `Frontend, mobile app, cache aur monitoring tools **pehle status code** dekhte. **401** aaya to login page, **429** aaya to ruko, **500** aaya to alert. Agar tum **sab par 200** bhejo to ye sab **andhe** ho jaate. Sahi code **machine-readable** zaban hai.`],
    ['4xx aur 5xx ka bharosa', `**4xx** matlab **client ko kuch badalna padega.** **5xx** matlab **server ko theek karna hai.** Monitoring me **5xx ka alert** aata, 4xx ka nahi. Isliye **client ki galti ko 500** bhejna ya **server ki galti ko 400** bhejna dono **dikkat** banate.`]],
  compare:{title:'Aam status codes', head:['Code','Naam','Kab'], rows:[
    ['200','OK','Safal, data hai'],
    ['201','Created','POST se naya bana'],
    ['204','No Content','Safal, body nahi'],
    ['400','Bad Request','Request hi galat'],
    ['401','Unauthorized','Pehchaan nahi hui'],
    ['403','Forbidden','Ijazat nahi'],
    ['404','Not Found','Resource nahi']]},
  before:[['http-methods-crud','Method aur status ka jodi.'],['express-response-methods','res.status() ke saath.']],
  after:[['express-error-handling-middleware','Errors se sahi status banana.'],['authentication-vs-authorization','401/403 aur 429 ka asli use.']] },

'express-middleware-pipeline': {
  deep:[
    ['Onion jaisa socho', `Request ek **pyaaz ki parat** ki tarah andar jaati: har middleware ek parat. Request **andar** ke raaste me har parat se guzarti, route par pahunchti, aur jawab **bahar** aate waqt bhi unhi middleware ke paas ho kar ja sakta (jaise [[res.on('finish')]] se). Isi se **logger aur timer** kaam karte.`],
    ['Express 4 aur 5 ka async farak', `Express 4 me [[async]] handler ka error **khud nahi pakda** jata tha; use na pakdo to request **atak** jati. Isse **wrapper** ya [[express-async-errors]] jaise package chahiye hote. **Express 5 me ye built-in** hai: rejected promise error handler tak jaata. Purane code dekhte waqt isi farak ka dhyan rakho.`]],
  compare:{title:'next() ke teen roop', head:['Roop','Asar','Kab'], rows:[
    ['next()','Agle middleware/route par','Sab theek, aage badho'],
    ['next(err)','Seedha error handler par','Kuch galat hua'],
    ['next("route")','Is route ke baaki handlers chhod do','Khaas routing'],
    ['Kuch nahi bulaya + jawab nahi','Request atki','Galti']]},
  before:[['express-response-methods','res ka kaam samjho.'],['callbacks','next ek callback hi hai.']],
  after:[['express-builtin-middleware','Express ke diye middleware.'],['express-custom-middleware','Apne middleware banana.']] },

'express-builtin-middleware': {
  deep:[
    ['Body parser kaise kaam karta hai', `Request ki body **stream** me aati hai. [[express.json()]] us **stream ko padhta**, **bytes jodta**, **JSON me badalta** aur [[req.body]] me rakhta. Jab body **Content-Type match** na kare to wo **chhod deta**: tabhi form bhej kar [[express.json()]] ka asar nahi dikhta. Isliye **content type** ka dhyan rakho.`],
    ['Limit kyun zaroori hai', `Bina limit ke koi **bahut bada body** bhej kar tumhari **memory bhar** sakta. Isliye default **chhota** hai. Badi file upload ke liye **JSON body nahi**, **multipart + stream** (multer) use hota; us par Advanced chapter me aayenge.`]],
  compare:{title:'Built-in body parsers', head:['Parser','Content-Type','req.body me'], rows:[
    ['express.json()','application/json','Object'],
    ['express.urlencoded()','application/x-www-form-urlencoded','Object'],
    ['express.text()','text/plain','String'],
    ['express.raw()','application/octet-stream','Buffer']]},
  before:[['express-middleware-pipeline','Middleware ka pipeline.'],['json','JSON ka format.']],
  after:[['express-third-party-middleware','Community ke middleware.'],['webhooks-receive-verify-signature','File upload aur webhook me raw body.']] },
};
