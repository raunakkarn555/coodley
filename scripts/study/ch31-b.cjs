// Stage 2.4 · Chapter c2-4-1 · topics 4-6
module.exports = [
{ i:4, slug:'dockerignore-build-context', icon:'ban', title:'.dockerignore — exclude node_modules, .env, .git from build context',
  hook:`Courier ko parcel dene se pehle tum **ghar ka sab saamaan** to nahi bhejte: **sirf zaroori cheez** dibbe me. **docker build** shuru me **poori folder** Docker daemon ko **bhej** deta (**build context**). Agar usme **node_modules (GB)**, **.git**, **.env (secrets)** hon to **build dheema** aur **secrets image me** ja sakte. **.dockerignore** wahi **"ye mat bhejo"** ki suchi hai.`,
  points:[
    `**Build context kya hai:** [[docker build .]] ka aakhri [[.]]. Docker **us folder ki saari files** daemon ko **bhejta** (jo bhi [[COPY]] kar sake). **Bahut badi folder** = **bhejne me der**, har build par. Terminal me dikhta: [[transferring context: 3.00MB]].`,
    `**.dockerignore file:** [[Dockerfile]] ke saath, **build context ki jad (root)** me, naam **bilkul [[.dockerignore]]**. [[.gitignore]] jaisi: **ek line = ek pattern.** Jo **ignore**, wo **context me jaata hi nahi** (to [[COPY . .]] se bhi **andar nahi** aata).`,
    `**Kya ignore karein (Node project):** [[node_modules]] (image me [[npm ci]] se **fresh** banta; host ka mat bhejo, **OS alag** ho sakta), [[.git]] (itihaas, bhaari), [[.env]] aur [[.env.*]] (**secrets!**), [[Dockerfile]], [[.dockerignore]], [[dist]]/[[build]] (agar image me hi build), [[coverage]], [[*.log]], [[.vscode]], [[README.md]].`,
    `**Asli naap (humne chalaya):** ek folder me **node_modules me 3 MB ka file** thi. **.dockerignore ke bina:** [[transferring context: 3.00MB]]. **.dockerignore ke baad:** [[transferring context: 132B]]. Yaani **bahut kam** bheji gayi, **build tez.** Bade project me **GB se KB.**`,
    `**Surakshit kyun:** [[COPY . .]] **.env bhi** image me daal deta! Image me gaya to **push karte hi** registry par, **docker history/dive** se **koi bhi nikaal sakta.** **.env ko ignore karna** secrets ki **pehli deewar.** (Dusri: secrets **runtime par** do, image me nahi.)`,
    `**Pattern ke niyam:** [[node_modules]] (jad ka), [[**/node_modules]] (har star ka, **monorepo** me), [[*.log]], [[!important.log]] (**apwaad: ye rakho**), [[#]] (comment). **Order** matter karta (baad wala jeet-ta). **Galat pattern chupchaap** kaam na kare to **docker build** ka context dekho.`,
    `**Kab ignore nahi karna:** jo file **Dockerfile me [[COPY]] hogi wo ignore na ho** (nahi to **"not found"** error). Eg: [[package-lock.json]] **ignore mat karo** ([[npm ci]] ko chahiye). [[Dockerfile]] ko ignore karna **theek** (Docker use phir bhi padhta).`,
    `**Jaanch ka tareeka:** [[docker build --progress=plain .]] se **"transferring context"** ka size dekho. **Image ke andar** dekhne ko [[docker run --rm img ls -la]] (jaise ki [[.env]] to nahi aaya). **.gitignore se copy** karke shuru karo, phir **Docker ke hisaab** se badlo.`,
    `**Galtiyan:** (1) **.dockerignore hi nahi** (dheema, secrets). (2) **.env image me.** (3) **node_modules host ka** image me (OS mismatch, bhaari). (4) **.git bhejna.** (5) **Zaroori file ignore** (package-lock). (6) **File galat jagah** (root me nahi). (7) **Naam galat** ([[dockerignore]] bina dot).`
  ],
  code:{demo:false, src:`# .dockerignore  (Dockerfile ke saath, build context ki jad me)
node_modules
.git
.env
.env.*
Dockerfile
.dockerignore
dist
coverage
*.log
.vscode

# --- Asli naap (docker build --progress=plain) ---
# Folder me: package.json, index.js, .env, .git/, node_modules/big.bin (3 MB)
#
# .dockerignore ke bina:
#   #4 [internal] load build context
#   #4 transferring context: 3.00MB 0.1s done
#
# .dockerignore ke baad:
#   #4 transferring context: 132B done
#
# Aur .env ab image me nahi jaata (COPY . . usse nahi dekhta)`, note:`Asli build me context 3.00MB se 132B hua. .env aur node_modules ignore karna surakshit bhi hai aur tez bhi.`},
  mistakes:[
    `**.env ko image me chale jaane dena.** COPY . . use bhi copy karta; image push hote hi secrets bahar; .dockerignore me .env zaroor rakho.`,
    `**Zaroori file ignore kar dena.** Jo file COPY hoti (jaise package-lock.json) use ignore kiya to build "not found" se tootega.`],
  quiz:[
    {q:`.dockerignore se kya fayda hota hai?`, a:`**Build context chhota** (tez build), aur **.env/.git/node_modules** jaisi cheezein image me nahi jaatin (secrets safe). Asli me context **3.00MB se 132B** hua.`},
    {q:`node_modules ko host se image me copy kyun nahi karte?`, a:`Image me [[npm ci]] se **fresh** banta, host ka **OS alag** ho sakta (native modules toot-te) aur wo **bhaari** hai. Isliye ignore karke image me install karte.`}],
  recap:`Docker build poori folder (context) daemon ko bhejta. .dockerignore (root me) bataata kya mat bhejo: node_modules, .git, .env, dist, logs. Asli naap me 3.00MB se 132B. Isse build tez aur secrets image me nahi jaate. Jo file COPY hogi use ignore mat karo (package-lock).`,
  can:[`Node project ke liye sahi .dockerignore likh sakte ho.`, `Samjha sakte ho ki .env aur node_modules ko build context se kyun hatate.`]},

{ i:5, slug:'docker-layers-caching-package-json-first', icon:'history', title:'Docker layers and caching — COPY package*.json first, then npm install',
  hook:`Tum **parathe** banate ho: **aata gundhna (pehla kadam)**, **belna**, **sekna**. Agar kal ka **gundha hua aata** bacha hai to **dobara gundhne ki zaroorat nahi**, seedha **belo.** Docker bhi **har kadam (layer) ka natija yaad** rakhta (cache). Agar **kadam badla nahi**, **purana natija** use. Bas dhyan: **ek kadam badla to uske neeche ke saare dobara.** Isliye **kam badalne wali cheez upar.**`,
  points:[
    `**Layer kya hai:** Dockerfile ka **har instruction ek layer** banata (file badlav ka **diff**). Image = **layers ki parat**, **sirf padhne laayak.** [[docker history img]] se dikhti. **Layers share** hoti: do images ki **same layer ek hi baar** disk par.`,
    `**Build cache:** Docker **har layer ka natija yaad** rakhta. Dobara build me **agar instruction aur uska input (files) wahi**, to **naya nahi banata, cache se** ([[CACHED]]). **Build bahut tez** (seconds). Jis kadam par **kuch badla**, wahan cache **toot jaata.**`,
    `**Cache toot-ne ka niyam (sabse zaroori):** jis layer ka cache **toota**, **uske neeche ki saari layers dobara** banti (domino). Isliye **Dockerfile me jo kam badalta wo upar, jo roz badalta wo neeche.** Code roz badalta; dependencies kabhi-kabhi.`,
    `**Kharab tareeka:** [[COPY . .]] **pehle**, phir [[RUN npm ci]]. **Ek line code badli** -> [[COPY . .]] ka cache toota -> **npm ci bhi dobara** (minutes!). **Har baar poori dependencies download.** Bahut dheema.`,
    `**Sahi tareeka (package.json pehle):** [[COPY package*.json ./]], [[RUN npm ci]], **phir** [[COPY . .]]. Code badla to **sirf aakhri COPY** dobara; [[package*.json]] nahi badli to **npm ci cache se.** **Seconds me build.** Ye **Node Dockerfile ki sabse zaroori aadat.**`,
    `**Asli natija (humne chalaya):** pehli baar build. Phir **sirf index.js badli**: [[package.json]] wali layer **[[CACHED]]**, aur [[COPY . .]] **dobara** bani. Yaani badlav ka asar **sirf wahan se neeche.**`,
    `**Aur tarkeebein:** (1) **[[RUN]] jodo** ([[&&]]) taaki **kam layers**. (2) **Bade, kam badalne wale** kadam upar (system packages). (3) **Multi-stage build** (build alag, run alag: **chhoti final image**, **baad me detail**). (4) **BuildKit cache mount** ([[RUN --mount=type=cache,target=/root/.npm]]) npm cache bachaye (**verify karo**). (5) **CI me cache** ([[cache-from]], **aage chapter**).`,
    `**Secrets layer me mat chhodo:** [[RUN echo $TOKEN > file]] ya [[COPY .env]] ke baad [[RUN rm .env]] **bhi kaam nahi karta**: file **pichhli layer me maujood** rehti. Secret **kabhi layer me nahi**; **build secret** ([[--mount=type=secret]]) ya **runtime** par do. **Layer = itihaas** jo mitta nahi.`,
    `**Galtiyan:** (1) **COPY . . pehle** (har baar npm ci). (2) **.dockerignore nahi** (context badla to cache toota). (3) **Roz badalne wala kadam upar.** (4) **Secret layer me.** (5) **latest base** (base badla to poora toota). (6) **Bahut saari RUN** (zyada layers). (7) **Cache par andhaa bharosa** ([[--no-cache]] se saaf build jaanchna).`
  ],
  code:{demo:false, src:`# KHARAB: code badla to npm ci bhi dobara (minutes)
FROM node:22-alpine
WORKDIR /app
COPY . .                       # ek line badli -> yahan se cache toota
RUN npm ci --omit=dev          # dobara!
CMD ["node", "server.js"]

# ACHHA: kam badalne wala upar, roz badalne wala neeche
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./          # sirf tab badle jab dependencies badlein
RUN npm ci --omit=dev          # isliye aksar CACHED
COPY . .                       # code badla: sirf yahan se neeche dobara
CMD ["node", "server.js"]

# Asli chhoti image par jaanch (index.js badli, package.json nahi):
#   #5 [2/3] COPY package.json ./
#   #5 CACHED                  <- badla nahi, purana natija
#   #6 [3/3] COPY . .          <- badla, dobara bani
#
# Saaf build jaanchne ke liye: docker build --no-cache .`, note:`Ek kadam toota to uske neeche sab dobara. Isliye package files pehle, baaki code baad me. Asli build me package.json wali layer CACHED rahi.`},
  mistakes:[
    `**COPY . . ko npm ci se pehle likhna.** Ek line badalte hi dependencies dobara download hoti; pehle sirf package*.json copy karke install karo.`,
    `**Secret ko layer me daalkar baad me rm karna.** Pichhli layer me file bachi rehti aur history se nikal jaati; secret layer me kabhi mat daalo.`],
  quiz:[
    {q:`Node Dockerfile me package*.json pehle COPY kyun karte hain?`, a:`Taaki **dependencies wali layer cache** me rahe. Code badle to sirf [[COPY . .]] se neeche dobara banta, [[npm ci]] **CACHED** rehta, build seconds me hota.`},
    {q:`Ek layer ka cache toot jaaye to kya hota hai?`, a:`Us layer ke **neeche ki saari layers dobara** banti (domino). Isliye **kam badalne wali cheez upar**, roz badalne wali neeche rakhte.`}],
  recap:`Har instruction ek layer; Docker unka natija cache karta (CACHED). Ek layer ka cache toota to neeche sab dobara. Isliye kam badalne wali cheez upar: package*.json copy, npm ci, phir code copy. Asli build me package.json layer CACHED rahi. Secret layer me mat daalo (itihaas rehta), .dockerignore se context chhota rakho.`,
  can:[`Node Dockerfile me layers ka kram badal kar build tez kar sakte ho.`, `Cache toot-ne ke domino niyam aur secrets ka layer-jaal samjha sakte ho.`]},

{ i:6, slug:'container-registries-docker-hub-ghcr-ecr', icon:'box', title:'Container registries — Docker Hub, GHCR, AWS ECR',
  hook:`Tumne dibba banaya; ab use **doosre server** tak bhejna hai. **Dibba email se nahi** jaata. **Registry** images ka **godown/library** hai: tum **push** (jama) karte, server **pull** (nikaalta). Jaise **GitHub code ka godown**, waise **registry image ka godown.** **Docker Hub**, **GitHub (GHCR)**, **AWS (ECR)** teen aam.`,
  points:[
    `**Registry kya hai:** images ko **rakhne aur baantne** ka server. **Push:** apni image upar bhejo. **Pull:** kahin se bhi neeche lao. **Deploy** me server **registry se pull** karke chalaata. **CI** image banakar **registry me push** karta.`,
    `**Image ka naam (tag):** [[registry/user/naam:tag]]. Eg: [[ghcr.io/asha/myapp:1.0.0]]. **Registry** (ghcr.io; Docker Hub ho to chhoot jaata), **user/org**, **repo naam**, **tag** (version). **Tag nahi diya** to [[latest]] (**kal badal sakta, bharosa nahi**). **Version tag** ([[1.0.0]]) ya **git commit SHA** pasand.`,
    `**Docker Hub:** **sabse purana, default** registry. **Official images** ([[node]], [[postgres]], [[redis]]) yahin. **Free** me **public** images; private ki **seema** (**verify karo** abhi ki). **Pull-rate limit** anonymous par (CI me **login** karo). Naam: [[asha/myapp]] ([[docker.io]] khud).`,
    `**GHCR (GitHub Container Registry):** [[ghcr.io]]. **GitHub se jud** hua: **repo ke saath image**, **GitHub Actions se aasan push** ([[GITHUB_TOKEN]]). **Public free**, private ki seema/daam (**verify karo**). **Open-source aur GitHub-pe-based** projects me bahut aam.`,
    `**AWS ECR:** Amazon ka **private registry.** **AWS ke andar** (ECS, EKS, Lambda, EC2) se **seedha, tez aur IAM se suraksha.** Login: [[aws ecr get-login-password | docker login --username AWS --password-stdin <acct>.dkr.ecr.<region>.amazonaws.com]]. **AWS par deploy** to ECR naturale. (Google: Artifact Registry, Azure: ACR.)`,
    `**Push ka tareeka:** (1) [[docker login ghcr.io]] (**token se**, password nahi). (2) [[docker tag myapp ghcr.io/asha/myapp:1.0.0]] (**doosra naam**). (3) [[docker push ghcr.io/asha/myapp:1.0.0]]. (4) Server par [[docker pull ...]] ya compose me [[image: ghcr.io/...]]. **Tag lagana** humne asli me chalaya: ek image **do naam**.`,
    `**Public vs private:** **public** = **koi bhi pull** kar sake (open-source). **Private** = **login chahiye.** **Company ka code** hamesha **private.** **Dhyan:** image me **secrets** hon aur **public push** ho gaya to **sab ke liye khula.** Isliye **image me secret nahi**, **.dockerignore**, aur **kuch bhi push se pehle** jaanch.`,
    `**Suraksha aur safai:** (1) **Token (PAT/IAM) ki seema** (sirf push/pull). (2) **Image scan** (Trivy, ECR scan, Docker Scout: **kamzor packages** dhoondhe, **verify karo**). (3) **Purane tags** ki safai (storage kharcha, **lifecycle rules**). (4) **Tag ko "immutable"** karo ya **digest** ([[@sha256:...]]) se pin: **wahi image pakki.** (5) **Base image regular update.**`,
    `**Galtiyan:** (1) **latest** tag se deploy (kaunsa version pata nahi). (2) **Secrets wali image public.** (3) **Registry login CI me bhoolna** (rate limit/denied). (4) **Tag overwrite** (kal ki 1.0.0 aaj alag). (5) **Scan na karna.** (6) **Purani images ka dher.** (7) **Token me zyada adhikaar.** (8) **Galat registry naam** ([[ghcr.io]] chhoot gaya to Docker Hub par bhejega).`
  ],
  code:{demo:false, src:`# Image ko registry ke naam se tag karna (asli me chalaya)
docker tag coodley-demo ghcr.io/asha/coodley-demo:1.0.0
docker images --format '{{.Repository}}:{{.Tag}}'
# coodley-demo:latest
# ghcr.io/asha/coodley-demo:1.0.0        <- ek hi image, do naam

# Bhejna (asli registry + token chahiye; yahan chalaya nahi, verify karo)
echo "$GHCR_TOKEN" | docker login ghcr.io -u asha --password-stdin
docker push ghcr.io/asha/coodley-demo:1.0.0

# Server par
docker pull ghcr.io/asha/coodley-demo:1.0.0
docker run -d --name api -p 8080:3000 ghcr.io/asha/coodley-demo:1.0.0

# AWS ECR login (conceptual; account id aur region apna)
# aws ecr get-login-password --region ap-south-1 | \\
#   docker login --username AWS --password-stdin 123456789012.dkr.ecr.ap-south-1.amazonaws.com

# Pakka version: tag ki jagah digest
# docker pull ghcr.io/asha/coodley-demo@sha256:<digest>`, note:`Tag se ek image ko registry ka naam diya (asli chalaya). Login/push asli registry aur token maangte, isliye comment me. Token env me, password history me nahi.`},
  mistakes:[
    `**latest tag se deploy karna.** Kal wahi tag nayi image ho sakti; version ya commit SHA tag use karo.`,
    `**Secrets wali image public registry par push karna.** Sab nikaal sakte; image me secret na ho aur push se pehle jaanch lo.`],
  quiz:[
    {q:`Docker Hub, GHCR aur ECR me kaun kab chunein?`, a:`**Docker Hub:** default, official images. **GHCR:** GitHub aur Actions ke saath aasaan. **ECR:** AWS par deploy ho to IAM aur tezi ke saath natural. Dusre cloud ke apne bhi hain.`},
    {q:`Image ko push karne ke teen kadam batao.`, a:`**login** ([[docker login registry]], token se) -> **tag** ([[docker tag img registry/user/img:ver]]) -> **push** ([[docker push ...]]). Server par [[pull]].`}],
  recap:`Registry images ka godown: push se bhejo, pull se lao. Naam registry/user/repo:tag; latest par bharosa nahi, version ya SHA tag. Docker Hub (default, official), GHCR (GitHub ke saath), ECR (AWS). login (token) -> tag -> push. Private/public ka dhyan, image me secret nahi, scan aur purane tags ki safai.`,
  can:[`Image ko registry ke naam se tag karke push/pull ka flow bata sakte ho.`, `Teen registries me se zaroorat ke hisaab se chun sakte ho.`]},
];
