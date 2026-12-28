// Stage 2.4 · Chapter c2-4-1 (Docker & Containers) · topics 0-3
module.exports = [
{ i:0, slug:'what-docker-solves-works-on-my-machine', icon:'package', title:'What Docker solves — "works on my machine" — consistent environments',
  hook:`Maa ki banayi **dal** tumhare ghar me **bilkul sahi** banti, par **hostel me** wahi recipe se **swad alag**: paani alag, gas alag, bartan alag. Code ke saath bhi yahi: **tumhare laptop par chalta**, **server par fail**, kyunki **Node ka version alag**, **library alag**, **OS alag.** Docker **poora dibba** (code + Node + libraries + settings) **ek saath pack** kar deta, taaki **jaha kholo, wahi swad.**`,
  points:[
    `**"Mere machine par to chalta hai":** sabse purani shikayat. Wajah: **tumhare laptop ka maahaul** (Node 22, Postgres 16, Mac) aur **server ka maahaul** (Node 18, Linux) **alag.** Ek chhota farak (**library ka version**, **OS ki file**, **env variable**) **poora app tod** sakta.`,
    `**Docker ka hal:** app ko **uske maahaul ke saath ek dibbe (container)** me pack karo. Dibba **jaha bhi chale** (laptop, dost ka PC, server, cloud) **andar ka maahaul wahi.** **"Build once, run anywhere"** (**ek baar banao, kahin chalao**).`,
    `**Image aur container:** **Image** = **band dibba / blueprint** (**sirf padhne laayak**, recipe + saamaan). **Container** = us image ka **chalta hua nusakha** (process). **Ek image se kai container** (jaise ek **class** se kai **objects**). Image **banti (build)**, container **chalta (run)**.`,
    `**Container vs Virtual Machine (VM):** **VM** me **poora alag OS** (bhaari, GB, minutes). **Container** me **host ka kernel saajha**, bas **app aur uski libraries alag** (halka, **MB**, **seconds**). Isliye ek machine par **dher saare container.** **Nuksan:** container **utna alag-thalag (isolated) nahi** jitna VM; Linux kernel par nirbhar.`,
    `**Docker kya-kya deta:** (1) **Same maahaul** sab jagah. (2) **Naya developer** **ek command** se project chalaye (Node, DB install ki jhanjhat nahi). (3) **Deploy aasaan**: image ko server par chalao. (4) **Saaf-safai**: app ke **dependencies host me nahi bikharti.** (5) **Kai versions saath**: ek par Node 18, doosre par 22.`,
    `**Tooling ke hisse:** **Docker Engine** (daemon: containers chalaata), **Docker CLI** ([[docker ...]] commands), **Dockerfile** (image ki recipe), **registry** (images ka godown: Docker Hub), **Docker Compose** (kai containers ek saath). **Docker Desktop** (Mac/Windows par sab ek app me). Linux par seedha engine.`,
    `**Kya Docker nahi hai:** (1) **Jaadu nahi**: **bure code** ko theek nahi karta. (2) **Surakshit apne aap nahi**: **root se chalana**, **purani base image**, **secrets image me** = khatra. (3) **Data apne aap nahi bachta**: container hataya to **andar ka data gaya** (**volumes** chahiye). (4) **Har cheez ke liye zaroori nahi**: chhote project me seedha chalana bhi chalta.`,
    `**Seekhne ka rasta:** pehle **Dockerfile** (image banao), phir **commands** (chalao, dekho), phir **Compose** (app + DB), phir **layers/cache** (tez build), phir **registry** (bhejo), phir **CI/CD** (aage chapter me). Ye **7 topics** isi kram me.`,
    `**Galtiyan:** (1) **Container ko VM** samajhna (andar data rakhna, ssh karna). (2) **Image aur container ko ek hi** samajhna. (3) **Docker ko security ka ilaaj** maanna. (4) **Sab kuch ek container me** (app + DB + cache saath). (5) **latest tag par bharosa** (kal badal jaaye). (6) **Container ke andar data**, bina volume ke.`
  ],
  code:{demo:false, src:`# Docker ek chhote namune se (terminal)

# Image se container chalao (image: Node 22 ka halka roop; tag verify karo)
docker run --rm node:22-alpine node -e "console.log('Node', process.version)"
# Node v22.x.x   <- jis laptop/server par chalao, andar wahi Node

# Ek hi image se kai container (class -> objects)
docker run -d --name a1 coodley-demo
docker run -d --name a2 coodley-demo

# Container hataya to andar ka data gaya; image waisi ki waisi
docker rm -f a1 a2
docker images        # image ab bhi maujood

# Kernel saajha: container ka process host ko ek process jaisa dikhta (VM jaisa alag OS nahi)`, note:`Ek image se kai container. Image sirf padhne laayak blueprint, container chalta nusakha. Container ka process host kernel par chalta.`},
  mistakes:[
    `**Container ko VM samajhna.** Andar data rakhna ya ssh karna galat; container halka, hata-ke-banane laayak process hai, data volume me rakho.`,
    `**Image aur container ko ek hi cheez maanna.** Image sirf padhne laayak blueprint hai, container uska chalta nusakha; ek image se kai container chalte.`],
  quiz:[
    {q:`Image aur container me kya fark hai?`, a:`**Image** sirf-padhne-laayak **blueprint/dibba** (build se banti). **Container** us image ka **chalta hua nusakha**. Ek image se **kai containers** chal sakte, jaise class se objects.`},
    {q:`Container VM se halka kyun hota hai?`, a:`VM me **poora alag OS** hota. Container me **host ka kernel saajha**, bas app aur uski libraries alag, to **MB aur seconds** me chalta, ek machine par **dher saare**.`}],
  recap:`"Mere machine par chalta hai" ka hal Docker: app + Node + libraries ek dibbe me. Image (blueprint, read-only) se container (chalta nusakha). VM se halka kyunki kernel saajha. Same maahaul, aasaan onboarding aur deploy. Par security apne aap nahi, data bina volume ke jaata hai, aur container VM nahi.`,
  can:[`Samjha sakte ho ki Docker kaunsi samasya hal karta aur image/container me farak.`, `Container aur VM ka farak bata sakte ho.`]},

{ i:1, slug:'dockerfile-from-workdir-copy-run-cmd', icon:'clipboard', title:'Dockerfile — FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, CMD, ENTRYPOINT',
  hook:`Dibba banane ki **recipe card**: **"pehle ye bartan lo (FROM), is jagah baitho (WORKDIR), ye saamaan rakho (COPY), ye kaam karo (RUN), ye masale daalo (ENV), aur aakhir me chalu karo (CMD)."** **Dockerfile** wahi **ek text file** jisme **upar se neeche kadam**, aur Docker **har kadam se image banata.** Recipe jaisi **saaf**, to **har jagah wahi dibba.**`,
  points:[
    `**Dockerfile kya hai:** **plain text file** (naam [[Dockerfile]], koi extension nahi), jisme **instructions** upar se neeche. [[docker build]] use padhkar **image** banata. **Har instruction ek layer** (agle topics me).`,
    `**FROM:** **base image** (shuruaati dibba). [[FROM node:22-alpine]]. **Alpine** = bahut chhota Linux (**MB**), [[-slim]] (Debian ka halka). **Tag** zaroor do ([[22-alpine]]), [[latest]] par bharosa mat karo (kal badal jaaye). **Konsa tag** aaj theek: **verify karo** (Node ke LTS).`,
    `**WORKDIR:** image ke **andar kaam karne ki jagah** ([[WORKDIR /app]]). Ye **folder banata bhi** aur aage ke [[COPY/RUN/CMD]] **wahin** chalte. [[RUN cd /app]] **mat** likho, **WORKDIR** use karo.`,
    `**COPY:** **tumhare computer se image me** file/folder. [[COPY package*.json ./]] (sirf package files), [[COPY . .]] (baaki sab). **Pehla** = host ka raasta (build context se), **doosra** = image me. ([[ADD]] bhi hai par **COPY** pasand, **ADD** extra jaadu karta.)`,
    `**RUN:** **build ke waqt** command chalao: [[RUN npm ci --omit=dev]]. Natija **image me chhap** jaata. **Kai command** ek [[RUN]] me [[&&]] se jodo (kam layers). **Dhyan:** [[RUN]] **build par** chalta, **container chalu hone par** nahi.`,
    `**ENV aur ARG:** [[ENV NODE_ENV=production]]: **image me aur container me** dono me **variable** (container chalate waqt [[-e]] se **badal** sakte). [[ARG]] sirf **build ke waqt** ([[--build-arg]]) aur **baad me nahi.** **Secrets [[ENV]]/[[ARG]] me kabhi nahi** (image history me dikhta!).`,
    `**EXPOSE:** [[EXPOSE 3000]] sirf **dastavez (documentation)**: "yahan app sunta hai." **Port khud nahi kholta!** Bahar kholne ke liye [[docker run -p 8080:3000]] (host:container). **EXPOSE bhoolna** nuksan nahi, par **-p** zaroori.`,
    `**CMD aur ENTRYPOINT:** **CMD** = **default command** jo container chalu hone par ([[CMD ["node","server.js"]]]); [[docker run image kuch-aur]] se **badal** jaata. **ENTRYPOINT** = **tay program** ([[ENTRYPOINT ["node"]]]), aur **CMD uske argument** ban jaata. **Aam app:** sirf **CMD**. **Exec form** ([[["node","x"]]], **JSON array**) pasand, **shell form** ([[CMD node x]]) me **signal** (Ctrl+C/stop) app tak **nahi** pahunchte.`,
    `**Achhe abhyas:** (1) **USER node** (root se nahi chalao). (2) **Chhota base** (alpine/slim). (3) **Pinned tag.** (4) **[[npm ci]]** (lockfile se pakka). (5) **Alag build aur run** (multi-stage, **baad me seekho**). (6) **Comment** do. **Galtiyan:** [[latest]] tag; root user; secrets ENV me; shell-form CMD; [[COPY . .]] pehle (cache toot ta); [[.dockerignore]] nahi.`
  ],
  code:{demo:false, src:`# Dockerfile (Node.js backend ke liye)
FROM node:22-alpine            # chhota base image (tag verify karo)
WORKDIR /app                   # andar ki kaam karne ki jagah
ENV NODE_ENV=production        # container me bhi dikhega

COPY package*.json ./          # pehle sirf package files
RUN npm ci --omit=dev          # build ke waqt dependencies
COPY . .                       # phir baaki code

USER node                      # root se nahi
EXPOSE 3000                    # sirf dastavez; port -p se kholte hain
CMD ["node", "server.js"]      # exec form (JSON array)

# --- ENTRYPOINT + CMD ka jod (asli chhoti image par jaanchi gayi baat) ---
# ENTRYPOINT ["/hello"]  ->  tay program
# CMD []                 ->  default argument
# docker run img once    -> CMD badal gaya ("once")
# docker run --entrypoint /hello img once -> ENTRYPOINT bhi badla ja sakta`, note:`Har instruction ek kadam. FROM base, WORKDIR jagah, COPY saamaan, RUN build me, CMD chalu hone par. EXPOSE sirf dastavez hai, bahar -p se kholte.`},
  mistakes:[
    `**FROM node:latest ya bina tag.** Kal image badal jaaye to build tut sakta; tay version tag do (jaise 22-alpine).`,
    `**Shell form CMD (CMD node server.js).** Stop signal app tak nahi pahunchta, band hone me der lagti; JSON array wala exec form use karo.`],
  quiz:[
    {q:`CMD aur ENTRYPOINT me kya fark hai?`, a:`**CMD** default command hai jo [[docker run image kuch-aur]] se **badal** jaata. **ENTRYPOINT** tay program hai aur **CMD uske argument** ban jaata. Aam app me sirf **CMD** kaafi.`},
    {q:`EXPOSE 3000 likhne se kya port khul jaata hai?`, a:`**Nahi.** EXPOSE sirf **dastavez** hai. Bahar kholne ke liye [[docker run -p 8080:3000]] (host:container).`}],
  recap:`Dockerfile image ki recipe: FROM base (tay tag, alpine/slim), WORKDIR, COPY, RUN (build par), ENV/ARG (secret nahi), EXPOSE (sirf dastavez, port -p se), CMD (default) aur ENTRYPOINT (tay program). Exec form pasand, USER node, npm ci. Pehle package files phir baaki code (cache ke liye).`,
  can:[`Node.js app ke liye ek saaf Dockerfile likh sakte ho.`, `CMD/ENTRYPOINT aur EXPOSE/-p ka farak samjha sakte ho.`]},

{ i:2, slug:'docker-commands-build-run-ps-logs-exec', icon:'keyboard', title:'Docker commands — build, run, ps, stop, rm, images, pull, push, exec, logs',
  hook:`Gaadi ke **dashboard ke button**: **chalu (run)**, **band (stop)**, **dekho kya chal raha (ps)**, **andar ka haal (logs)**, aur **bonnet kholkar andar jaao (exec)**. Docker ke **10-12 commands** roz ke kaam ke liye kaafi. Inhe **haath se** chalao, to **dikhega** ki image aur container kaise alag cheez hain.`,
  points:[
    `**docker build:** [[docker build -t myapp:1.0 .]] **Dockerfile se image banata.** [[-t]] naam:tag, aakhri [[.]] = **build context** (kaun si folder ki files bheji jaayein). Naam me **chhote akshar**.`,
    `**docker run:** [[docker run -d --name api -p 8080:3000 -e APP_NAME=asha myapp:1.0]]. [[-d]] (**background** me), [[--name]] (naam), [[-p host:container]] (port jodna), [[-e]] (env variable, Dockerfile ke ENV ko **badalta**), [[--rm]] (**band hote hi hata do**), [[-v]] (volume), [[-it]] (interactive terminal). **Image nahi mili to khud pull** karta.`,
    `**docker ps:** **chalte containers** ki list (naam, image, status, ports). [[docker ps -a]] **band wale bhi.** Status me [[Up 2 seconds]] ya [[Exited (137)]] dikhta (**exit code** batata kyun band hua; **0** = theek, **137** = zabardasti maara gaya).`,
    `**docker logs:** container ka **output (stdout/stderr)**: [[docker logs api]], [[docker logs -f --tail 50 api]] (**-f** lagataar dekhna). **Isliye app console par log kare**, file me nahi (container me file ka jhanjhat). Logging detail aage ke chapter me.`,
    `**docker exec:** **chalte container ke andar** command: [[docker exec -it api sh]] (andar ghuso, **debug**), [[docker exec api env]]. **Naya process** us container me. **Dhyan:** kuch **chhoti image me shell nahi** hota (alpine me **sh**, scratch me kuch nahi).`,
    `**docker stop / start / rm:** [[docker stop api]] (**pehle SIGTERM**, **10 sec ruk** kar phir **SIGKILL**), [[docker start api]], [[docker rm api]] (container hatao; **chalte ko** [[rm -f]]). **Container hataya = andar ka data gaya** (volume ke bina). **Asli dikkat:** agar app **SIGTERM sambhale hi nahi**, stop me **10 sec** lagte aur **exit 137.** Isliye **signal sambhalo** ya [[docker run --init]] (chhota init process).`,
    `**docker images, rmi, pull, push, tag:** [[docker images]] (apni images, size), [[docker rmi image]] (hatao), [[docker pull node:22-alpine]] (registry se lao), [[docker tag myapp ghcr.io/asha/myapp:1.0.0]] (**dusra naam**), [[docker push ...]] (registry par bhejo, **agle topic**). [[docker image prune]] **bekaar images** saaf.`,
    `**Saaf-safai aur jaanch:** [[docker system df]] (kitni jagah li), [[docker system prune]] (**band containers, bekaar images** saaf; **dhyan se**), [[docker inspect api]] (poora vivaran JSON), [[docker stats]] (live CPU/memory). **Disk bhar** jaye to pehle yahi.`,
    `**Galtiyan:** (1) **--rm bhoolna** (band containers jamte). (2) **-p galat order** ([[container:host]] ulta). (3) **Container me data** bina volume. (4) **stop ka 10 sec** dekhkar **kill -9** jaisa socha, signal sambhala hi nahi. (5) **prune bina soche** (kaam ki cheez bhi). (6) **latest** tag se chalana. (7) **logs file me** likhna.`
  ],
  code:{demo:false, src:`# Asli chhoti image (coodley-demo) par chalaye gaye commands aur natije

docker build -t coodley-demo .
docker run -d --name d1 -e APP_NAME=asha coodley-demo

docker ps --format 'table {{.Names}}\\t{{.Image}}\\t{{.Status}}'
# NAMES  IMAGE         STATUS
# d1     coodley-demo  Up 2 seconds

docker logs d1 | head -3
# asha: tick 1
# asha: tick 2
# asha: tick 3

docker exec d1 /hello once        # chalte container ke andar naya process
# exec: asha

docker stop d1                    # SIGTERM; app ne sambhala nahi -> 10 sec baad SIGKILL
docker ps -a --format '{{.Names}} {{.Status}}'
# d1 Exited (137) ...             # 137 = zabardasti maara gaya

docker rm d1                      # container hata
docker run --rm -e APP_NAME=override coodley-demo once    # -e ne ENV badla
# exec: override

docker images coodley-demo --format '{{.Repository}}:{{.Tag}} {{.Size}}'
# coodley-demo:latest 1.15MB`, note:`Asli run se. Stop par 137 isliye aaya kyunki chhoti app ne SIGTERM sambhala hi nahi (PID 1 ka niyam). Node app me process.on('SIGTERM') lagao.`},
  mistakes:[
    `**Stop par 10 second lagna aur exit 137.** App SIGTERM sambhalti nahi to zabardasti maari jaati; Node me SIGTERM handle karo ya --init lagao.`,
    `**Container ke andar data rakhna.** docker rm par sab gaya; data volume me rakho.`],
  quiz:[
    {q:`docker run ke -d, -p, -e, --rm kya karte hain?`, a:`**-d** background me, **-p host:container** port jodta, **-e** env variable deta/badalta, **--rm** band hote hi container hata deta.`},
    {q:`docker stop me 10 second kyun lagte aur exit code 137 ka kya matlab?`, a:`Stop pehle **SIGTERM** bhejta aur 10 sec ruk kar **SIGKILL.** App ne SIGTERM **sambhala nahi** to zabardasti maari gayi, status **137.** Signal handle karo ya [[--init]] lagao.`}],
  recap:`build se image, run se container (-d, --name, -p, -e, --rm, -v). ps/ps -a status, logs (-f) output, exec andar command. stop (SIGTERM phir SIGKILL 10 sec baad), rm, images, rmi, pull, tag, push. prune/system df se safai. App console par log kare, signal sambhale, data volume me rakhe.`,
  can:[`Image build karke container chalana, logs dekhna aur andar exec karna.`, `Exit code 137 aur SIGTERM ke jaal ko samjha sakte ho.`]},

{ i:3, slug:'docker-compose-multi-container', icon:'layers', title:'Docker Compose — multi-container apps, services, networks, volumes, depends_on',
  hook:`Shaadi ke khane me **kai counter**: **sabzi, roti, chaat**, har ek ka **apna rasoiya**, par **sab saath** chalu. Har counter alag shuru karna **thakaan.** **Docker Compose** me tum **ek file** me likhte kaun-kaun se counter (app, database, cache), aur **ek command (up)** se **sab saath** khade.`,
  points:[
    `**Compose kyun:** asli app me **ek nahi kai cheezein**: **API + PostgreSQL + Redis.** Har ek ke liye lambi [[docker run ...]] **yaad rakhna** mushkil. **Ek [[compose.yaml]]** me sab likho; [[docker compose up]] se **sab chalu**, [[down]] se **sab band.** **Local development ka sabse aam tareeka.**`,
    `**Services:** file me [[services:]] ke neeche **har container ek "service"** ([[api]], [[db]]). Har service me [[image]] (ready image) ya [[build]] (apna Dockerfile), [[environment]], [[ports]], [[volumes]], [[command]]. Service ka **naam** hi uska **network address** (neeche).`,
    `**Networks (aapas me baat):** Compose **ek default network** banata. Usme **service ko uske naam se** bulate: api se DB ka address [[db:5432]] ([[localhost]] **nahi!**; **localhost** = **us container khud**). **Alag networks** se **kaun kisse baat kare** tay kar sakte (jaise DB sirf API se).`,
    `**ports:** [[\"8080:3000\"]] = **host ka 8080 -> container ka 3000.** **Sirf jo bahar se chahiye** (API) uska port kholo; **DB ka port bahar mat kholo** (andar ke network me kaafi). Port **quote** me likho (YAML ki dikkat).`,
    `**Volumes (data bachana):** container hata to data gaya; **volume** se **bachta.** **Named volume:** [[dbdata:/var/lib/postgresql/data]] (Docker sambhale, DB ke liye). **Bind mount:** [[./src:/app/src]] (apna folder andar, **development me live code badlav**). [[docker compose down]] se **volume bachta**, [[down -v]] se **mit jaata.**`,
    `**depends_on:** **kaun pehle chalu ho**: [[depends_on: [db]]]. **Dhyan:** sirf **container shuru hone ka kram**, DB **tayyar** hone ka intezaar **nahi!** Asli intezaar ke liye **healthcheck** + [[condition: service_healthy]]. Ya **app me retry** (DB tab tak na mile to dobara try).`,
    `**Env aur secrets:** [[environment:]] me seedha, ya [[env_file: .env]] (**.env ko git me mat daalo**). **Production secrets** compose file me mat likho; **platform ke secrets** (aage ke topic). Compose me [[\${VAR}]] se **host ke env** se bharna bhi hota.`,
    `**Zaroori commands:** [[docker compose up -d]] (peeche chalao), [[--build]] (dobara image banao), [[ps]], [[logs -f api]], [[exec api sh]], [[down]], [[down -v]]. Naye Docker me [[docker compose]] (space), purana [[docker-compose]] (hyphen). **File naam** [[compose.yaml]]; **[[version:]] key ab purani** (zaroorat nahi, **verify karo**).`,
    `**Galtiyan:** (1) **DB ke liye localhost** likhna (service naam chahiye). (2) **depends_on se tayyari** samajhna. (3) **DB volume bina** (data gaya). (4) **DB port bahar kholna.** (5) **.env commit.** (6) **down -v** bina soche (data mita). (7) **Compose ko production** ka poora hal maanna (local/chhote ke liye; bade ke liye Kubernetes jaisa, baad me).`
  ],
  code:{demo:false, src:`# compose.yaml  (asli compose config -q se jaanchi gayi; up/ps/logs/down chalaye gaye)
services:
  api:
    build: .                       # apna Dockerfile
    environment:
      APP_NAME: api
      # DB ka pata: db:5432  (localhost nahi!)
    ports:
      - "8080:3000"                # host:container
    depends_on:
      db:
        condition: service_started # tayyar hone ka intezaar chahiye to service_healthy + healthcheck
    networks: [backend]
  db:
    image: coodley-demo            # asli me: postgres:16 (tag verify karo)
    pull_policy: never
    environment:
      APP_NAME: db
    volumes:
      - dbdata:/data               # named volume: data bachta
    networks: [backend]

volumes:
  dbdata:

networks:
  backend:

# docker compose up -d
# docker compose ps
#   api   running   0.0.0.0:8080->3000/tcp
#   db    running
# docker compose down -v   # sab hata, volume bhi (dhyan!)`, note:`Ek file, do service, ek network, ek volume. up se saath chalu, down -v se volume ke saath saaf. Service ka naam hi uska network pata hai.`},
  mistakes:[
    `**DB ke liye localhost likhna.** App ke container me localhost wo container khud hai; service ka naam (db) use karo.`,
    `**depends_on ko "DB tayyar" samajhna.** Wo sirf shuru hone ka kram hai; healthcheck ya app me retry lagao.`],
  quiz:[
    {q:`Compose me api container DB se kaise baat karta hai?`, a:`Compose ke **network me service ka naam hi address** hai, to [[db:5432]] se. [[localhost]] nahi, kyunki wo us **container khud** ko dikhata.`},
    {q:`depends_on ki seema kya hai?`, a:`Ye sirf **kaun pehle shuru ho** ka kram tay karta, DB **tayyar hone ka intezaar nahi.** Iske liye **healthcheck + condition: service_healthy** ya app me retry chahiye.`}],
  recap:`Compose ek compose.yaml me kai containers (services) chalata: up/down. Service naam network address hai (db:5432, localhost nahi). ports host:container (sirf zaroori), volumes data bachate (named/bind), depends_on sirf kram deta, tayyari ke liye healthcheck. .env commit nahi, down -v data mitata. Local aur chhote setup ke liye.`,
  can:[`Compose file me app aur database dono service, network aur volume ke saath likh sakte ho.`, `depends_on aur healthcheck ka farak samjha sakte ho.`]},
];
