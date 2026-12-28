// Stage 5.3 · Chapter c5-3-2 Kubernetes & Cloud Basics · topics 0-3
const NOTE = 'IMPORTANT: Kubernetes cluster aur kubectl is sandbox me NAHI chale (kubectl/k3s/kind ka download proxy ne roka, docker daemon nahi). Jo asli chala: Python kubernetes client ke models (offline schema check), nginx 1.24 (round-robin, routing), aur Node processes par meri apni rolling-update script. Rolling-update ya HPA ka "Kubernetes jaisa" vyavhaar mera apna simulation/script hai, asli Kubernetes nahi. ms/sec aapki machine par alag; "verify karo" wale daave kubernetes.io docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'cube', title:'Kubernetes concepts — pods, deployments, services, ingress, namespaces, configmaps, secrets',
  hook:`Kubernetes containers ko **machines ke jhund par chalane aur sambhalne** wala system hai: aap likhte "mujhe ye 3 copy chahiye", wo banaye rakhta. **Maine Kubernetes cluster nahi chalaya** (download blocked). Jo asli napa wo chhota: **Python kubernetes client ke models ne manifest me typo field "nme" aur missing name dono pakde (ValidationError: missing, extra_forbidden)**, Deployment ko saaf dict me serialize kiya (replicas 3, probe path /healthz), aur dikhaya ki **Secret ka data sirf base64 hai, encryption nahi** (cEBzc3cwcmQ= se p@ssw0rd).`,
  points:[
    `**Analogy:** Kubernetes ek **bade hotel ka manager** hai. Aap bolte "restaurant me hamesha 3 waiter chahiye"; manager kam hone par naya bulata, bimar ko badalta.`,
    `**Pod:** sabse chhoti ikai: ek ya kuch containers jo saath chalte, ek IP baantte. Pod **kachcha** hai: mar gaya to wahi pod wapas nahi, naya banta.`,
    `**Deployment:** "ye pod template, itni copy (replicas)" ka niyam; Kubernetes use poora karta rehta, update bhi sambhalta (page 3).`,
    `**Service:** pods ke aage ek **sthayi naam/IP** (pods badalte rehte) (page 4). **Ingress:** bahar se HTTP routing (page 5).`,
    `**Namespace:** ek cluster ke andar **alag-alag kamre** (team/environment), naam aur access alag rakhne ke liye.`,
    `**ConfigMap:** config (port, flags) code se alag. **Secret:** password/token ke liye alag object.`,
    `**Secret ka sach (asli, python):** "cEBzc3cwcmQ=" ko base64 decode karte hi **p@ssw0rd**. **Secret by default sirf base64 hai**, encryption-at-rest ya RBAC alag se lagana padta (docs ka daava, verify karo).`,
    `**Manifest (YAML/JSON) declarative:** aap "kya chahiye" likhte, "kaise" nahi. Maine Python client se Deployment banaya aur serialize kiya: **keys apiVersion, kind, metadata, spec; replicas 3; readiness probe path /healthz.**`,
    `**Schema check (asli, offline):** container me field ka naam **"nme"** likha aur name hata diya: **client ne ValidationError diya, errors: missing aur extra_forbidden.** Yani typo shuru me hi pakda ja sakta; kubectl/API server ka apna validation **maine nahi chalaya.**`,
    `**Control loop (docs ka daava):** Kubernetes lagataar "chahiye" aur "abhi hai" ko milata aur farq mitata (reconcile). Isliye mara pod wapas banta.`,
    `**Nahi chalaya:** asli cluster, scheduler, kubelet, etcd, networking (CNI), RBAC, kai node. Neeche ke daave kubernetes.io docs se; **verify karo.**`,
    `**Galtiyan:** (1) **Pod ko sthayi maan lena.** (2) **Secret ko encrypted samajhna.** (3) **Sab kuch default namespace me.** (4) **Config ko image me bake karna.** (5) **Bina cluster chalaye apne YAML ko "tested" kehna.**`
  ],
  code:{demo:false, src:`# Real (offline): python kubernetes client 37.x models. Cluster/kubectl NOT run.
# V1Container(nme='x', image='nginx')  -> ValidationError: ['missing' (name), 'extra_forbidden' (nme)]
# Deployment serialized: apiVersion, kind, metadata, spec ; replicas 3 ; readinessProbe.httpGet.path /healthz
# base64 'cEBzc3cwcmQ=' -> p@ssw0rd  (Secret = base64, not encryption)
apiVersion: apps/v1
kind: Deployment
spec:
  replicas: 3
  selector: {matchLabels: {app: web}}`, note:NOTE},
  mistakes:[
    `**Secret ko encrypted maan lena.** Mere test me base64 ek line me wapas khul gaya.`,
    `**Pod ko sthayi samajhna.** Pod mar kar naya banta; sthayi naam Service ka kaam.`],
  quiz:[
    {q:`Pod kya hai?`, a:`**Sabse chhoti ikai: ek ya kuch containers jo saath chalte aur ek IP baantte.**`},
    {q:`Secret kitna surakshit?`, a:`**Default me sirf base64; encryption aur access control alag se lagane padte.**`}],
  recap:`Manager analogy, pod, deployment, service-ingress, namespace, configmap, secret sach, manifest, schema check, control loop, nahi chalaya, galtiyan.`,
  can:[`Pod, Deployment, Service, Namespace ka farq bata sakte ho.`, `Secret ki seema samjha sakte ho.`]},

{ i:1, icon:'keyboard', title:'kubectl — get pods/services/deployments, logs, exec, apply, delete, scale',
  hook:`kubectl Kubernetes ka **remote control**: cluster se pooch-taach (get, logs, exec) aur badlaav (apply, delete, scale). **Maine kubectl nahi chalaya** (binary download blocked, cluster bhi nahi), isliye is page me **koi asli kubectl output nahi.** Jo asli chala wo sirf analogy ke liye: **declarative apply ka idea Ansible se** (pehli run changed=2, doosri run changed=0 jab playbook sahi likha; mera pehla playbook doosri run par bhi changed=2 deta tha, meri apni galti).`,
  points:[
    `**Analogy:** TV ka **remote**: kuch dekhne (channel list) aur badalne (volume) dono. Remote khud TV nahi; cluster ka API server asli kaam karta.`,
    `**Padhne wale commands (theory, verify karo):** kubectl get pods, kubectl get svc, kubectl get deployments, kubectl describe pod NAME (events dekhne).`,
    `**Debug:** kubectl logs POD (output), kubectl logs -f (live), kubectl exec -it POD -- sh (andar shell). Production me exec ka access sambhal kar do.`,
    `**Badalne wale:** kubectl apply -f file.yaml (declarative, "aisa chahiye"), kubectl delete -f ya delete pod NAME, kubectl scale deployment web --replicas=5.`,
    `**apply vs create (docs ka daava):** create sirf naya banata (pehle se ho to error); apply "jo file me hai wahi chahiye" (bana bhi sakta, badal bhi). Ye **declarative** tareeka behtar maana jaata.`,
    `**Mera analog (asli, Ansible, kubectl nahi):** declarative playbook **pehli run: changed=2** (directory + file), **doosri run: changed=0** (kuch badalna nahi). Wahi "apply dobara chalao to nuksaan nahi" ka idea.`,
    `**Meri galti (asli):** pehle playbook me ek task poori file likhta aur doosra ek line jodta; dono ek doosre ko har run me ulta karte, to **doosri run par bhi changed=2**. Declarative me do task ek hi cheez par ladte to idempotency tootti. Phir ek hi task me poori file likhi to doosri run changed=0.`,
    `**Drift (asli, Ansible check mode):** file haath se badli ("replicas=99"); **--check --diff ne dikhaya kya badlega, changed=1**; apply par theek, uske baad changed=0. kubectl diff/apply ka bhi yahi idea (docs ka daava).`,
    `**Context/namespace:** kubectl config se kaun sa cluster/namespace — **galat cluster par delete ek badi galti.** -n flag aur context dhyan se.`,
    `**Imperative vs declarative:** kubectl run/scale turant kaam; production me YAML ko git me rakho aur apply karo (GitOps), taaki itihaas rahe.`,
    `**Nahi chalaya:** kubectl ke koi bhi command, kubeconfig, RBAC, plugins, kubectl diff/rollout/port-forward. **Is page ke command list ko docs se verify karo.**`,
    `**Galtiyan:** (1) **Galat context/namespace me delete.** (2) **Sirf imperative commands, YAML git me nahi.** (3) **Prod pod me exec se haath se fix (drift).** (4) **Kubectl ke bina chalaye commands ko pakka maan lena.** (5) **Ek hi cheez par do task/file jo ek doosre ko ulta karein.**`
  ],
  code:{demo:false, src:`# kubectl NOT run (no binary, no cluster). Command list below is from docs; verify.
kubectl get pods -n shop
kubectl logs -f deploy/web
kubectl apply -f web.yaml
kubectl scale deployment web --replicas=5
# Real analog (Ansible, local): run1 changed=2 | run2 changed=0 | drift -> --check shows diff, changed=1 | apply fixes, then changed=0
# my first playbook (copy + lineinfile fighting) gave changed=2 on EVERY later run (run1 changed=3)`, note:NOTE},
  mistakes:[
    `**Galat context/namespace me delete.** Command se pehle cluster dekho.`,
    `**Prod pod me haath se fix (exec).** Agli deploy me ghayab ya drift.`],
  quiz:[
    {q:`apply aur create me farq?`, a:`**apply declarative: "file jaisa chahiye" (bana ya badal sake); create sirf naya.**`},
    {q:`Declarative ka fayda?`, a:`**Dobara chalao to nuksaan nahi (idempotent), aur YAML git me rakh sakte.**`}],
  recap:`Remote analogy, padhne wale, debug, badalne wale, apply vs create, Ansible analog, meri galti, drift, context, imperative vs declarative, nahi chalaya, galtiyan.`,
  can:[`Common kubectl commands ka kaam bata sakte ho (docs se).`, `Declarative aur idempotent ka matlab samjha sakte ho.`]},

{ i:2, icon:'repeat', title:'Deployments — replicas, rolling update, rollback, readiness/liveness probes',
  hook:`Naya version daalte waqt purane pods ko ek-ek karke badalna **rolling update** hai; **readiness probe** batata "ye pod ab traffic ke liye taiyaar." Maine **asli Node processes par meri apni script** se napa (Kubernetes nahi): 3 pods, naye pod ko 2 s warm-up, ~50 req/s. **Rolling, readiness band: 326 requests me 97 fail (96 x 503). Rolling, readiness ON: 329/329 ok, 0 fail. Recreate (sab ek saath): 140 me 94 fail (readiness band) aur 148 me 103 fail ("no endpoint" 102, readiness ON).**`,
  points:[
    `**Analogy:** hotel me waiters ko ek-ek karke badalna: naya waiter **training khatam hone par hi** floor par, tab purana jaaye. Sab ek saath hata do to restaurant khaali.`,
    `**Deployment:** replicas ki ginti aur pod template; template badla to naye pods bante, purane hatte.`,
    `**Rolling update (docs ka daava):** maxSurge (kitne extra pod) aur maxUnavailable (kitne kam chalein) se raftaar tay. Meri script me maxSurge 1, maxUnavailable 0 jaisa kiya.`,
    `**Readiness probe (docs ka daava):** pod ke andar ek check (jaise /healthz); pass hone par hi Service ke endpoints me jodta. Warm-up me wo traffic nahi leta.`,
    `**Mera test (asli processes):** naye pod ko **2 s tak 503** dene wala bana kar rolling update (3 pods, ~50 req/s). **Readiness gating OFF** (pod start hote hi traffic): **326 requests, 229 ok, 97 fail (96 x HTTP 503, 1 connection error), update 6.1 s.**`,
    `**Readiness gating ON** (pod ke /healthz 200 dene par hi jodna): **329 requests, 329 ok, 0 fail, update 6.2 s.** Dono me update ka samay lagbhag barabar; farq sirf failures ka.`,
    `**Recreate strategy (asli, meri script):** purane sab band, naye sab shuru. **Gating OFF: 140 requests, 46 ok, 94 fail (92 x 503, 2 conn error), 2.1 s. Gating ON: 148 requests, 45 ok, 103 fail (102 "no endpoint"), 2.1 s.** Recreate me **warm-up tak sab ke liye downtime**, probe se ye nahi bachta, sirf galat 503 ki jagah "koi endpoint nahi" ban jaata.`,
    `**Liveness probe (docs ka daava):** "pod zinda hai ya atka?"; fail par Kubernetes **container restart** karta. Readiness se alag: readiness = traffic mat bhejo, liveness = restart. **Maine liveness test nahi kiya.**`,
    `**Rollback (docs ka daava, maine nahi chalaya):** galat version par kubectl rollout undo purani ReplicaSet par wapas le jaata. Purane versions ka itihaas rakhna isliye zaroori.`,
    `**Seema:** meri script Kubernetes ka scheduler/ReplicaSet nahi, ek simple jaisa-karne wala namuna; request ek hi client se, Python ke random endpoint se. **Dishaa dikhaata, Kubernetes ka numerical vyavhaar nahi.**`,
    `**Nahi chalaya:** asli Deployment/ReplicaSet, maxSurge/maxUnavailable ka asli asar, startupProbe, PodDisruptionBudget, kai node. **Verify karo.**`,
    `**Galtiyan:** (1) **Readiness probe na lagana (warm-up me 503).** (2) **Liveness bahut tez (galat restart loop).** (3) **Recreate strategy bina downtime socche.** (4) **Rollback ka plan na hona.** (5) **Mere script ke numbers ko Kubernetes ka maan lena.**`
  ],
  code:{demo:false, src:`# My own script on real Node processes (NOT Kubernetes): 3 pods, new pod 503 for 2 s warm-up, ~50 req/s
# rolling, readiness OFF: 326 req, 97 failed | rolling, readiness ON: 329 req, 0 failed (update ~6.2 s both)
# recreate OFF: 140 req, 94 failed | recreate ON: 148 req, 103 failed (102 'no endpoint'), 2.1 s
readinessProbe:
  httpGet: {path: /healthz, port: 8080}
  periodSeconds: 5
strategy: {type: RollingUpdate, rollingUpdate: {maxSurge: 1, maxUnavailable: 0}}`, note:NOTE},
  mistakes:[
    `**Readiness probe na lagana.** Mere test me rolling update par 97 requests fail (503).`,
    `**Recreate ko downtime-free samajhna.** Naye pods ke warm-up tak sab band.`],
  quiz:[
    {q:`Readiness aur liveness me farq?`, a:`**Readiness: traffic dena ya nahi; liveness: container zinda hai ya restart chahiye.**`},
    {q:`Rolling update me 0 fail kab?`, a:`**Jab naya pod readiness pass kare tabhi traffic mile (mere test me 329/329).**`}],
  recap:`Waiter analogy, deployment, rolling, readiness, rolling OFF, rolling ON, recreate, liveness, rollback, seema, nahi chalaya, galtiyan.`,
  can:[`Rolling update aur readiness probe ka kaam samjha sakte ho.`, `Readiness vs liveness bata sakte ho.`]},

{ i:3, icon:'link', title:'Services — ClusterIP (internal), NodePort, LoadBalancer, ExternalName',
  hook:`Pods mar-ban kar IP badalte; **Service** unke aage ek **sthayi pata** deta aur traffic baant deta. Mera asli nginx test (3 backends, Kubernetes nahi): **3000 requests me 1000/1000/1000 barabar baant.** **Ek backend band karne par bhi nginx ne 1000 me 1000 jawab 200 diye** (default ne connect error par agle backend ko try kiya) — par ye **Kubernetes ka vyavhaar nahi**, wahan band pod **endpoints se hatna** (readiness) chahiye. **ClusterIP/NodePort/LoadBalancer/ExternalName maine nahi chalaye.**`,
  points:[
    `**Analogy:** company ka **reception number**: andar ke log (pods) badalte rehte, par number wahi; receptionist (Service) free banda dekh kar call jodta.`,
    `**ClusterIP (default, docs ka daava):** cluster ke **andar** ka sthayi IP/naam; bahar se nahi. Microservices ke aapas ke liye.`,
    `**NodePort:** har node par ek port khol deta (kuch range), bahar se node-IP:port se pahunch. Seedha production ke liye aksar nahi.`,
    `**LoadBalancer:** cloud ka load balancer banwa kar bahar ka ek IP/naam deta. Cloud provider chahiye (AWS ELB jaisa). **Cloud me nahi chalaya.**`,
    `**ExternalName:** cluster ke andar ek naam jo bahar ke DNS naam ka alias hai (CNAME jaisa), traffic proxy nahi hota.`,
    `**Selector aur endpoints:** Service label-selector se pods chunti; **sirf ready pods** endpoints me (docs ka daava). Isliye readiness zaroori (pichhla page).`,
    `**Baantna (asli, nginx round-robin, 3 backends, 3000 requests):** **api-1 1000, api-2 1000, api-3 1000.** Kubernetes kube-proxy ka asli tareeka (iptables/IPVS, random jaisa) alag; **maine kube-proxy nahi chalaya.**`,
    `**Ek backend band (asli, nginx):** bina kisi health gate ke, nginx ne connect error par agle ko try kiya: **1000 me 1000 jawab 200.** Isse "band pod se koi dikkat nahi" mat samjho: **retry se request dheemi ya duplicate ho sakti**, aur Kubernetes me asli bachaav pod ko endpoints se hatana hai.`,
    `**DNS naam (docs ka daava):** Service ko cluster DNS naam milta (service.namespace.svc.cluster.local jaisa); pichhle chapter ke service discovery ka hi rup.`,
    `**Kab kaun:** andar-andar ke liye ClusterIP; bahar HTTP ke liye aksar ek Ingress ke peeche ClusterIP; seedha TCP/UDP ke liye LoadBalancer.`,
    `**Nahi chalaya:** kube-proxy, headless service, session affinity, externalTrafficPolicy, asli cloud LB. **Verify karo.**`,
    `**Galtiyan:** (1) **Har service ko LoadBalancer (mehnga, bahut IP).** (2) **NodePort ko production ka seedha raasta banana.** (3) **Selector label galat (koi endpoint nahi).** (4) **Readiness ke bina Service par bharosa.** (5) **nginx ke retry ko Kubernetes ka behavior maan lena.**`
  ],
  code:{demo:false, src:`# Real: nginx 1.24 round-robin over 3 Node backends (NOT kube-proxy); Services/kubectl NOT run
# 3000 requests -> 1000 / 1000 / 1000 ; one backend killed: 1000/1000 requests still 200 (nginx retried next upstream)
apiVersion: v1
kind: Service
spec:
  type: ClusterIP            # NodePort | LoadBalancer | ExternalName (docs; verify)
  selector: {app: web}
  ports: [{port: 80, targetPort: 8080}]`, note:NOTE},
  mistakes:[
    `**Har service par LoadBalancer.** Kharcha aur bahut saare public IP.`,
    `**Selector aur pod label na milana.** Service ke endpoints khaali, traffic kahin nahi.`],
  quiz:[
    {q:`ClusterIP kisliye?`, a:`**Cluster ke andar sthayi IP/naam, services ke aapas ke liye.**`},
    {q:`LoadBalancer kab?`, a:`**Bahar se seedha traffic chahiye aur cloud provider load balancer bana de.**`}],
  recap:`Reception analogy, ClusterIP, NodePort, LoadBalancer, ExternalName, selector-endpoints, nginx baant, backend band, DNS, kab, nahi chalaya, galtiyan.`,
  can:[`Chaaron Service type ka farq bata sakte ho.`, `Endpoints aur readiness ka rishta samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
