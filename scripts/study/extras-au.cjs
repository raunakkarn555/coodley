// Extra depth for Stage 2.4 · Docker & Containers · topics 4-6
module.exports = {
'dockerignore-build-context': {
  deep:[
    ['Whitelist style', `Kuch log pehle **sab ignore** ([[*]]) karte phir **sirf zaroori wapas** ([[!package*.json]], [[!src]]). **Ulta, par surakshit**: nayi bekaar file **apne aap ignore.** Chhote, saaf projects me achha; **galti** par "file nahi mili" error dikhta.`],
    ['Monorepo me context', `Monorepo me **context kahan se** ([[docker build -f apps/api/Dockerfile .]]) aur **kaun si files** chahiye (shared packages) soch kar rakho. **Bahut bada context** har service ke liye **dheema.** **.dockerignore** (ya service-wise) se **kaat-chhaant.**`]],
  compare:{title:'Kya ignore, kya nahi', head:['File','Ignore?','Wajah'], rows:[
    ['node_modules','Haan','Image me fresh install'],
    ['.env','Haan','Secrets'],
    ['.git','Haan','Bhaari, bekaar'],
    ['package-lock.json','Nahi','npm ci ko chahiye'],
    ['src/','Nahi','Code']]},
  before:[['docker-compose-multi-container','Compose ka build.'],['dotenv-env-files','.env aur secrets.']],
  after:[['docker-layers-caching-package-json-first','Cache ke saath.'],['container-registries-docker-hub-ghcr-ecr','Image bhejna.']] },

'docker-layers-caching-package-json-first': {
  deep:[
    ['Layers sach me kya', `Layer asal me **file-system ka badlav (tar)** aur uska **hash.** Do images ki **same layer ek baar** store. Isliye **base image (node) ek baar** pull aur **sab apps** use karti. **Hash badla = naya layer.**`],
    ['CI me cache', `CI machine har baar **naya**, to **cache khaali.** Isliye **registry/Actions cache** ([[cache-from]], [[cache-to]], BuildKit) se **purani layers** lao. Bina iske **har CI build poora**, minutes. (Detail **CI/CD** chapter me; **verify karo** tooling.)`]],
  compare:{title:'Dockerfile ka kram', head:['Kram','Cache par asar'], rows:[
    ['COPY . . phir npm ci','Har code badlav par npm ci dobara'],
    ['COPY package*.json, npm ci, COPY . .','npm ci aksar CACHED'],
    ['Secret layer me','Itihaas me rehta, mitta nahi']]},
  before:[['dockerignore-build-context','Context chhota.'],['npm-package-json','package.json aur lockfile.']],
  after:[['container-registries-docker-hub-ghcr-ecr','Image bhejna.'],['ci-pipeline-lint-test-build-image','CI me docker cache.']] },

'container-registries-docker-hub-ghcr-ecr': {
  deep:[
    ['Tag vs digest', `**Tag** ([[1.0.0]], [[latest]]) **badal sakta**: kisi ne **naya image usi naam par** push kiya to **tag ka matlab badla.** **Digest** ([[@sha256:...]]) image ke **content ka hash**: **kabhi nahi badalta.** **Production me digest** (ya immutable tags) se **bilkul wahi** image pakki.`],
    ['Image scanning', `Image me **purani libraries/OS packages** me **jaane-pehchane khatre (CVE)** ho sakte. **Scanner** (Trivy, Docker Scout, ECR scan) **list** deta. **CI me scan**, **kharaab (critical)** par build rok sakte. **Chhota base (alpine/slim)** se **khatre kam** (**verify karo**).`]],
  compare:{title:'Teen registries', head:['Registry','Kab','Dhyan'], rows:[
    ['Docker Hub','Official images, default','Pull-rate limit, private seema'],
    ['GHCR','GitHub + Actions','Token se login'],
    ['AWS ECR','AWS par deploy','IAM, region']]},
  before:[['docker-layers-caching-package-json-first','Image banana.'],['docker-commands-build-run-ps-logs-exec','tag/push commands.']],
  after:[['github-actions-workflows-jobs-steps-triggers','Image push CI se.'],['railway-render-deploy-nodejs-backend','Image se deploy.']] },
};
