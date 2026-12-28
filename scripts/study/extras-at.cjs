// Extra depth for Stage 2.4 · Docker & Containers · topics 0-3
module.exports = {
'what-docker-solves-works-on-my-machine': {
  deep:[
    ['Container andar se kaise', `Linux kernel ki do cheezein: **namespaces** (har container ko **apna process list, network, filesystem ka nazariya**) aur **cgroups** (**kitna CPU/memory** le sakta). Docker inhe **aasaan** bana deta. **Container ek khaas tarah ka Linux process** hai, jise **dikhne aur lene ki seema** bandh di gayi.`],
    ['Mac/Windows par Docker', `Container **Linux kernel** chahta. Mac/Windows par **Docker Desktop** ek **chhoti Linux VM** chalaata, usme containers. Isliye wahan thoda **dheema** (khaas kar **file sharing**). **Production aam taur par Linux server**, wahan seedha, tez.`]],
  compare:{title:'VM vs Container', head:['Baat','VM','Container'], rows:[
    ['OS','Poora alag','Host kernel saajha'],
    ['Size','GB','MB'],
    ['Shuru','Minute','Second'],
    ['Alag-thalag','Zyada','Kam']]},
  before:[['dotenv-env-files','Maahaul badalne ka ek aur tareeka.'],['npm-package-json','Dependencies ka record.']],
  after:[['dockerfile-from-workdir-copy-run-cmd','Image ki recipe.'],['docker-commands-build-run-ps-logs-exec','Dibba chalana.']] },

'dockerfile-from-workdir-copy-run-cmd': {
  deep:[
    ['Multi-stage build ki jhalak', `Ek Dockerfile me **do FROM**: pehle **build stage** (bhaari tools: compilers, devDependencies), phir **final stage** (chhota base) jisme **sirf build ka natija** [[COPY --from=build]] se. **Final image chhoti aur surakshit** (compiler nahi). TypeScript/React app me **bahut kaam ka.**`],
    ['USER aur permissions', `Default me container ka process **root** hota. **App compromise** ho to **root ke adhikaar.** Isliye [[USER node]] (Node images me ye user pehle se) aur **file ki ownership** ([[COPY --chown=node:node . .]]). **Chhota badlav, bada suraksha laabh.**`]],
  compare:{title:'CMD vs ENTRYPOINT', head:['Baat','CMD','ENTRYPOINT'], rows:[
    ['Kaam','Default command','Tay program'],
    ['docker run img x','x se badal jaata','x argument ban jaata'],
    ['Aam app','Haan','Kam'],
    ['Wrapper script','Nahi','Haan']]},
  before:[['what-docker-solves-works-on-my-machine','Docker kyun.'],['process-object','Signals aur exit.']],
  after:[['docker-commands-build-run-ps-logs-exec','Image chalana.'],['docker-layers-caching-package-json-first','Instructions ka kram aur cache.']] },

'docker-commands-build-run-ps-logs-exec': {
  deep:[
    ['PID 1 aur signals', `Container ka **pehla process PID 1.** Linux me **PID 1 ko SIGTERM ka default kaam nahi** (ignore): app ne **handler nahi lagaya** to **stop kaam nahi karta**, 10 sec baad kill. Asli run me **exit 137.** **Node me:** [[process.on('SIGTERM', ...)]] se server band karo, ya [[docker run --init]] (tini).`],
    ['docker inspect aur debugging', `Container ka haal (**IP, mounts, env, healthcheck**) [[docker inspect]] me. App **start hote hi gir** jaaye to [[docker logs]] pehle. **Shell nahi** to [[docker run --rm -it --entrypoint sh img]] se **andar jhaanko** (image me shell ho to).`]],
  compare:{title:'Zaroori commands', head:['Kaam','Command'], rows:[
    ['Image banao','docker build -t naam:tag .'],
    ['Chalao','docker run -d -p 8080:3000 img'],
    ['Haal dekho','docker ps, docker logs -f'],
    ['Andar jao','docker exec -it name sh'],
    ['Saaf','docker rm, docker image prune']]},
  before:[['dockerfile-from-workdir-copy-run-cmd','Image ki recipe.'],['process-object','Signals.']],
  after:[['docker-compose-multi-container','Kai containers saath.'],['dockerignore-build-context','Build context.']] },

'docker-compose-multi-container': {
  deep:[
    ['Healthcheck se asli intezaar', `Service me [[healthcheck: { test: ["CMD","pg_isready"], interval: 5s }]]. Phir dusri service [[depends_on: db: condition: service_healthy]]. **API tab shuru** jab **DB sach me tayyar.** Warna API pehli connection par **gir** sakti. (Postgres ka exact command **verify karo**.)`],
    ['Dev vs production compose', `**Development:** [[bind mount]] (live code), **sab port khule**, **debug tools.** **Production:** **image se chalao** (mount nahi), **sirf zaroori port**, **secrets platform se.** Kai log **do file** rakhte ([[compose.yaml]] + [[compose.override.yaml]]).`]],
  compare:{title:'Volume ke prakaar', head:['Prakaar','Likhna','Kab'], rows:[
    ['Named volume','dbdata:/data','DB ka data'],
    ['Bind mount','./src:/app/src','Dev me live code'],
    ['Koi nahi','-','Data bekaar (cache)']]},
  before:[['docker-commands-build-run-ps-logs-exec','Ek container ke commands.'],['express-app-setup-listen-port','App jo container me chalegi.']],
  after:[['dockerignore-build-context','Context chhota rakhna.'],['docker-layers-caching-package-json-first','Tez build.']] },
};
