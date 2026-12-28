// Stage 5.3 · Chapter c5-3-2 Kubernetes & Cloud Basics · topics 4-7
const NOTE = 'IMPORTANT: Kubernetes, nginx ingress controller, AWS aur Terraform is sandbox me NAHI chale. Asli chala: nginx 1.24 (ingress-jaisa routing/SNI, haath se config), moto 5.2 (AWS API ka local emulator, asli AWS nahi), Ansible-core 2.22 (declarative IaC ka analog), aur mere apne Python toy simulations (HPA formula, mini plan/apply). Terraform/OpenTofu ka download proxy ne roka. ms/sec aapki machine par alag; "verify karo" wale daave kubernetes.io / AWS / Terraform docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'globe', title:'Ingress — HTTP routing, TLS termination, virtual hosting — nginx ingress controller',
  hook:`Ingress = bahar ki HTTP/HTTPS traffic ko **host aur path ke hisaab se** alag Services tak bhejne ka niyam; use asli me **ingress controller** (jaise nginx) chalata hai. **Kubernetes ya nginx ingress controller maine nahi chalaya;** par uska **engine, nginx 1.24, haath ke config se** chalaya: **a.local/ web ko, a.local/api/ teen api backends ko, b.local/ blog ko; TLS SNI se a.local aur b.local ko alag certificate (CN a.local, CN b.local).**`,
  points:[
    `**Analogy:** bade complex ka **main gate + directory board**: "Block A ke liye idhar, Block B ke liye udhar", aur har block ka apna darwaza-taala (certificate).`,
    `**Ingress object vs controller (docs ka daava):** Ingress sirf **niyam** (YAML) hai; ise **ingress controller** (nginx-ingress, Traefik...) padhta aur asli proxy config banata. Bina controller ke Ingress kuch nahi karta.`,
    `**Virtual hosting (asli, nginx):** ek hi port (9950) par **Host header se** alag site: **a.local/ -> web, b.local/ -> blog.** Ek IP par kai domain.`,
    `**Path routing (asli):** **a.local/api/x -> api-1** (api group), **a.local/ -> web.** Ek domain ke andar raste ke hisaab se alag service.`,
    `**Baantna (asli):** /api/ ke **3000 requests: api-1 1000, api-2 1000, api-3 1000** (nginx upstream round-robin). Kubernetes me ye Service ke endpoints par hota.`,
    `**TLS termination (asli):** gateway par HTTPS khulta, andar plain HTTP. Mera nginx **SNI** dekh kar certificate chunta: **servername a.local -> subject CN = a.local; b.local -> CN = b.local.**`,
    `**Ek IP, kai certificate:** SNI (client batata kaun sa naam chahiye) ki wajah se ek hi port 9951 par dono domain ke alag certificate.`,
    `**Certificate sambhalna:** Kubernetes me aksar cert-manager jaisa tool (docs ka daava, **maine nahi chalaya**); certificate rotation/expiry ka plan zaroori.`,
    `**Controller ke upar kharcha:** extra hop; controller khud ek jagah ki SPOF ban sakta (kai copy). Config reload par connections ka dhyan (maine nahi napa).`,
    `**Ingress vs Service LoadBalancer:** har service par alag LB mehnga; ek Ingress/LB ke peeche kai service sasta (pichhle page ki galti se bachaav).`,
    `**Nahi chalaya:** Kubernetes Ingress object, nginx ingress controller, annotations, cert-manager, Gateway API, WebSocket/gRPC routing. Mera config haath se likha nginx.conf.`,
    `**Galtiyan:** (1) **Ingress YAML likh kar controller na lagana.** (2) **Har host par alag IP/LB.** (3) **Certificate expiry ka dhyan na rakhna.** (4) **Path rule ka order/prefix galat.** (5) **Mere nginx test ko ingress-controller ka test maan lena.**`
  ],
  code:{demo:false, src:`# Real: nginx 1.24 hand-written config (the engine inside nginx ingress controller). Kubernetes/ingress controller NOT run.
# a.local/ -> web | a.local/api/x -> api (3000 reqs: 1000/1000/1000) | b.local/ -> blog
# TLS SNI: a.local -> CN=a.local ; b.local -> CN=b.local
server { listen 9950; server_name a.local;
  location /api/ { proxy_pass http://api; }  location / { proxy_pass http://web; } }
server { listen 9951 ssl; server_name b.local; ssl_certificate b.pem; ssl_certificate_key b.key; location / { proxy_pass http://blog; } }`, note:NOTE},
  mistakes:[
    `**Ingress YAML likhna par controller install na karna.** Wo sirf niyam hai.`,
    `**Certificate expiry bhool jaana.** Site ek din achanak HTTPS error degi.`],
  quiz:[
    {q:`Ingress aur ingress controller?`, a:`**Ingress niyam ka YAML; controller (nginx) use padh kar asli routing chalata.**`},
    {q:`SNI kyu?`, a:`**Ek IP/port par kai domain ke alag certificate de sakne ke liye.**`}],
  recap:`Gate analogy, ingress vs controller, virtual hosting, path routing, baantna, TLS termination, SNI, certificate, kharcha, LB tulna, nahi chalaya, galtiyan.`,
  can:[`Host aur path routing samjha sakte ho.`, `TLS termination aur SNI ka kaam bata sakte ho.`]},

{ i:5, icon:'trend', title:'Horizontal Pod Autoscaler — scale pods based on CPU/memory/custom metrics',
  hook:`HPA load dekh kar **pods ki ginti khud badhata-ghatata.** Documented formula: **desired = ceil(current x currentMetric / targetMetric)**, jaise 4 pods par util 90% aur target 50% to **8**. **Kubernetes ka HPA maine nahi chalaya;** is formula ko **maine apne Python simulation me likha** (target 50%, 15 s sync, pod 30 s me ready, shor-bhara load 150 se 600 se 200 rps, 20 runs): **scale-down stabilization 0 s: replica changes average 36.0, overload ke seconds 49/1800; 300 s: changes 4.4, overload 24/1800.** Max 10 replicas me 600 rps poora nahi jhel sakta.`,
  points:[
    `**Analogy:** shaadi me jaise **chai ke counter** bheed dekh kar badhaye-ghataye jaate. Bheed badhi to counter badhao; ghatne par turant mat hatao, nahi to dobara bhaagna padega.`,
    `**Formula (docs ka daava, verify karo):** **desired = ceil(current x currentMetric / targetMetric)**. **Mera check: 4 replicas, util 90%, target 50% -> ceil(4 x 0.9/0.5) = 8.**`,
    `**Tolerance (docs ka daava):** metric target ke bahut paas ho (~10%) to kuch na karo, chhote jhatke par flapping se bachne ke liye. Mere sim me 0.1 rakha.`,
    `**Metrics:** CPU/memory (resource requests ke hisaab se), ya custom (queue depth, requests/s). Kaam ke hisaab se sahi metric chuno.`,
    `**Mera sim (toy):** har pod 100 rps jhele, target 50% util, har 15 s sync, naya pod 30 s baad ready, min 2 max 10, load 150 se 600 (t=600) se 200 (t=1200), sine + shor, **20 alag random seeds.**`,
    `**Stabilization 0 s (turant ghatao):** **replica changes average 36.0 (bahut flapping)**, overload (util>100%) **49 / 1800 s** average.`,
    `**Stabilization 300 s (scale-down me pichhle 5 minute ka maximum maano):** **changes average 4.4**, overload **24 / 1800 s.** Kam jhatke aur overload bhi kam, kyunki jaldi ghatane se agla uchhal pakad me nahi aata.`,
    `**Cap ki seema:** 600 rps par 50% util ke liye ~12 pods chahiye, par **max 10** isliye overload ban hi sakta; HPA bhi cap ke aage nahi jaa sakta. Maine max 10 jaanboojhkar rakha.`,
    `**Pod startup ka delay (sim: 30 s):** scale-up par naye pod der se ready, is dauran load purane pods par; isiliye jaldi badhane aur readiness probe dono zaroori.`,
    `**Ye sirf mera toy hai:** load ka shor, 100 rps/pod, 15 s sync mere chunav. Asli Kubernetes HPA ke kayi aur niyam (behavior policies, kai metrics ka max). **Bhaav nahi, dishaa dekho.**`,
    `**Nahi chalaya:** asli HPA, metrics-server, custom metrics adapter, VPA/Cluster Autoscaler, KEDA. **Verify karo** kubernetes.io docs se.`,
    `**Galtiyan:** (1) **CPU requests set na karna (utilization ka matlab nahi).** (2) **Scale-down turant (flapping).** (3) **Max replicas bahut kam rakhna.** (4) **Startup dheema hone par bhi sirf HPA par bharosa.** (5) **Toy sim ke numbers ko asli maan lena.**`
  ],
  code:{demo:false, src:`# HPA NOT run. My own Python simulation of the documented formula (toy): target 50%, 15 s sync, 30 s startup, 20 seeds
# stabilization 0 s : replica changes avg 36.0, overloaded 49/1800 s
# stabilization 300 s: replica changes avg 4.4, overloaded 24/1800 s  (max replicas 10 caps the 600 rps phase)
# formula check: ceil(4 * 0.9 / 0.5) = 8
desired = ceil(current * current_metric / target_metric)
new = desired if desired > current else max(recommendations_in_last_300s)   # scale-down stabilization`, note:NOTE},
  mistakes:[
    `**Scale-down turant.** Mere sim me 36.0 replica changes (flapping) vs 4.4.`,
    `**CPU requests bina set kiye HPA.** Utilization ka denominator hi nahi.`],
  quiz:[
    {q:`HPA ka formula?`, a:`**desired = ceil(current x currentMetric / targetMetric).**`},
    {q:`Stabilization kyu?`, a:`**Scale-down me chhote utaar-chadhav se flapping rokne ke liye.**`}],
  recap:`Chai counter analogy, formula, tolerance, metrics, sim setup, stabilization 0, stabilization 300, cap, startup, toy, nahi chalaya, galtiyan.`,
  can:[`HPA ka formula aur ek example nikal sakte ho.`, `Stabilization ka karan samjha sakte ho.`]},

{ i:6, icon:'cpu', title:'AWS core services — EC2, ECS, EKS, Lambda, S3, RDS, ElastiCache, CloudFront, Route53, IAM, VPC, ALB',
  hook:`AWS ek **kiraye ki bijli-paani wali sevaa-mandi** hai: compute, storage, database, network sab kiraye par. **Asli AWS maine nahi chalaya** (account/internet nahi); **moto 5.2 naam ke local emulator** par boto3 se S3 aur SQS ka **API vyavhaar** dekha (emulator, AWS nahi; latency/kharcha/limits nahi napey). **S3 versioning ON: 2 writes se 2 versions, purana version padh paaye; delete ke baad get NoSuchKey par 2 versions bache (delete marker); SQS visibility timeout me msg 0 baar dikha, 2.3 s baad dobara; maxReceiveCount 2 ke baad DLQ me 1.**`,
  points:[
    `**Analogy:** bijli-paani ka connection: aap meter se jitna use utna bill; plant khud nahi lagate.`,
    `**Compute (docs ka daava):** **EC2** (virtual machine), **ECS** (AWS ka container chalaane wala), **EKS** (managed Kubernetes), **Lambda** (function par pay, server nahi sambhalna).`,
    `**Storage/DB/Cache:** **S3** (object storage), **RDS** (managed relational DB), **ElastiCache** (managed Redis/Memcached).`,
    `**Network/edge:** **VPC** (apna private network), **ALB** (HTTP load balancer), **CloudFront** (CDN), **Route53** (DNS). **IAM:** kaun kya kar sakta (permissions).`,
    `**Mera test aur uski seema:** **moto 5.2** (AWS API ka local namuna) par boto3. Isse **API ka tarika** seekha; **asli AWS ka latency, consistency, limits, kharcha, IAM enforcement maine nahi napa.**`,
    `**S3 overwrite (emulator):** bina versioning ke overwrite ke baad naya "v2" mila, **versions listed 1.** Versioning ON karke 2 baar likha: **2 versions, latest v4, purana version v3 padh paaya.**`,
    `**S3 delete (emulator):** versioning me delete ke baad get **NoSuchKey** (delete marker), par **2 versions ab bhi stored.** Galti se delete se bachaav.`,
    `**Presigned URL (emulator):** bina credentials wali request se object mila (**v2**), URL me signature parameter tha. Kisi ko ek samay ke liye seedha access dene ka tareeka (docs ka daava: expiry ke baad band).`,
    `**SQS visibility timeout (emulator):** msg ek baar mila, **turant dobara maangne par 0** (chhupa raha); **delete na karne par 2.3 s baad wahi msg wapas (redelivery).** Ye wahi at-least-once ka vichaar jo queue chapter me tha.`,
    `**SQS redrive (emulator):** maxReceiveCount 2 ke baad **work queue 0, DLQ 1.** Poison message ka rasta.`,
    `**Kharcha aur limits (docs ka daava, maine nahi dekha):** har seva ka alag bill (data transfer, requests); **verify karo** AWS pricing/docs se. Billing alert pehle lagao.`,
    `**Galtiyan:** (1) **IAM me "*" permission (sab kuch).** (2) **S3 bucket public chhod dena.** (3) **Bina billing alert ke experiment.** (4) **Emulator ke vyavhaar ko asli AWS maan lena.** (5) **Ek hi AZ/region par sab kuch.**`
  ],
  code:{demo:false, src:`# AWS NOT run. moto 5.2 (local AWS API emulator) + boto3. Emulator behaviour only; latency/cost/limits not measured.
# S3 versioning ON: 2 writes -> 2 versions (latest v4, old v3 readable); delete -> NoSuchKey, 2 versions still stored
# SQS visibility timeout 2 s: receive #1 -> 1, immediately again -> 0, after 2.3 s -> 1 ; maxReceiveCount 2 -> DLQ 1
s3.put_bucket_versioning(Bucket='demo', VersioningConfiguration={'Status': 'Enabled'})
sqs.create_queue(QueueName='work', Attributes={'VisibilityTimeout': '2'})`, note:NOTE},
  mistakes:[
    `**IAM me "*" permission.** Ek leaked key poora account khol deta.`,
    `**Emulator ko asli AWS maan lena.** moto ne API dikhayi, asli latency/IAM/limits nahi.`],
  quiz:[
    {q:`S3 versioning ka fayda?`, a:`**Overwrite/delete ke baad bhi purane versions bache; delete marker se galti se bachaav.**`},
    {q:`SQS visibility timeout?`, a:`**Msg lene ke baad kuch der dusron ko nahi dikhta; delete na ho to wapas dikhta.**`}],
  recap:`Bijli analogy, compute, storage-DB-cache, network-edge, moto seema, S3 overwrite, S3 delete, presigned, SQS timeout, redrive, kharcha, galtiyan.`,
  can:[`Mukhya AWS services ka kaam ek line me bata sakte ho.`, `S3 versioning aur SQS visibility timeout samjha sakte ho.`]},

{ i:7, icon:'code', title:'Infrastructure as Code — Terraform — resources, providers, modules, state, plan, apply',
  hook:`IaC me infrastructure ko **code (file) me likhte** aur tool ko "aisa bana do" kehte. Terraform: resources, providers, modules, **state**, **plan** (kya badlega), **apply**. **Terraform/OpenTofu maine nahi chalaya** (download blocked). **Analogy ke liye Ansible (asli)**: sahi playbook ki **doosri run changed=0**, haath se badli file par **--check --diff ne farq dikhaya**. **Mera apna mini plan/apply (Terraform nahi): pehla plan 3 create, doosra plan khaali, size badla to 1 update, drift par update, aur state file kho jaane par tool dobara sab create karna chahta.** Meri galti: pehla playbook doosri run par bhi changed=2 deta tha.`,
  points:[
    `**Analogy:** ghar ka **naksha (blueprint)**. Naksha badlo to mistri sirf farq banata; har baar poora ghar dobara nahi.`,
    `**Terraform ke bhaag (docs ka daava, verify karo):** **provider** (AWS jaisa plugin), **resource** (ek cheez: VM, bucket), **module** (dubara use hone wala group), **state** (jo bana uska record), **plan** (kya badlega dikhao), **apply** (badlo).`,
    `**Terraform maine nahi chalaya.** Neeche do cheezein hain: **Ansible** (asli, alag tool par declarative ka idea) aur **mera mini plan/apply** (sirf concept ka toy).`,
    `**Idempotency (asli, Ansible):** sahi playbook **run 1: changed=2, run 2: changed=0.** Dobara chalao to kuch nahi badla.`,
    `**Meri galti (asli):** pehla playbook ek task se poori file likhta, doosra ek line jodta; dono ek doosre ko ulta karte, **pehli run changed=3, uske baad har run par changed=2.** Declarative tool ko bhi sahi likhna padta; phir ek hi task me poori file likhi to changed=0.`,
    `**Drift + plan (asli, Ansible check):** file haath se badli; **--check --diff ne dikhaya kya badlega (changed=1)**, apply ke baad theek, aur uske baad changed=0. Yahi Terraform plan ka tarka (docs ka daava).`,
    `**Mera toy plan/apply (NOT Terraform):** config me 3 resource: **plan 1: create vm-1, vm-2, db; plan 2: khaali (koi badlaav nahi); vm-2 ka size badla to plan 3: update vm-2.**`,
    `**Drift (toy):** kisi ne haath se db chhota kar diya; **refresh ke saath plan ne update db dikhaya.** Haath ke badlaav pakadne ka tareeka.`,
    `**Destroy (toy):** config se vm-1 hataya to plan me **destroy vm-1** (aur wahi drift ka update db) aaya.`,
    `**State ka mehatva (toy):** state file kho jaye aur tool sirf state par bharosa kare to **bane hue resources ko dobara create** karna chahta (duplicate/conflict). Isliye asli Terraform me **state ko remote aur locked** rakhte (docs ka daava).`,
    `**Seema:** mera toy bahut saada: dependency graph, provider API, parallelism, rollback kuch nahi. Asli Terraform ke numbers/behavior ke baare me kuch nahi napa. **Verify karo.**`,
    `**Galtiyan:** (1) **State ko local laptop par chhodna (kho jaye/conflict).** (2) **Console se haath ka badlaav (drift).** (3) **Plan padhe bina apply.** (4) **Secret ko state/code me rakhna.** (5) **Ansible/toy ko Terraform ka vyavhaar maan lena.**`
  ],
  code:{demo:false, src:`# Terraform/OpenTofu NOT run (download blocked). Real: Ansible-core 2.22 local (declarative analog) + my own toy plan/apply (NOT Terraform)
# Ansible: run1 changed=2 | run2 changed=0 | drift: --check --diff shows change (changed=1) | apply fixes | after: changed=0
# my first playbook (copy + lineinfile fighting each other) -> changed=2 on EVERY later run too (my bug; run1 was changed=3)
# toy: plan1 create vm-1,vm-2,db | plan2 [] | plan3 update vm-2 | drift -> update db | state lost -> plan wants to create again
- copy: {dest: /app/config.ini, content: "port=8080\\nreplicas=3\\nenv=prod\\n"}`, note:NOTE},
  mistakes:[
    `**State ko local laptop par chhodna.** Kho gaya to tool bane resources ko pehchaan nahi paata (mere toy me dobara create).`,
    `**Plan padhe bina apply.** Plan batata kya badlega, destroy bhi.`],
  quiz:[
    {q:`Plan aur apply me farq?`, a:`**Plan sirf dikhata kya badlega; apply sach me badalta.**`},
    {q:`State file kyu zaroori?`, a:`**Tool ko pata rahe kaun sa resource usne banaya, nahi to duplicate ya conflict.**`}],
  recap:`Naksha analogy, bhaag, nahi chalaya, idempotency, meri galti, drift, toy plan, toy drift, destroy, state, seema, galtiyan.`,
  can:[`Terraform ke plan/apply/state ka kaam samjha sakte ho.`, `Drift aur idempotency bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
