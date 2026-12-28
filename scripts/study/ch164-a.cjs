// Unit 12 · DevOps & Cloud. Examples AWS ke naam lete hain; idea har cloud par lagta hai.
const SAFE = 'Pehle padh kar samjho. Cloud par resources banane se bill aa sakta hai; practice ke baad delete karo.';
const RUN = 'Ise apne computer par chala kar dekho; values badal kar dobara chalao.';
const P = (slug, title, hook, pts, src, deep, mistake, q, a, note = SAFE) => ({ slug: `ops-${slug}`, title, icon: 'layers', hook, points: pts.split('|'), deep: [['Gehrai se samjho', deep]], code: { demo: false, src: src.trim(), note }, mistakes: [mistake], quiz: [{ q, a }], recap: pts.split('|')[0], can: [`${title.split(' — ')[0]}: apne shabdon me samjha aur use kar sakte ho.`] });
const num = (l) => l.map((t, i) => ({ i, ...t }));

const basics = [
P('devops-kya-hai', 'DevOps kya hai — code se user tak', `Khana **banana** aur **garam pahunchana**, dono ek hi team ki zimmedari.`, `**DevOps:** banane aur chalane wali teams ka saath, automation ke saath.|Chakkar: plan, code, build, test, release, operate, monitor.|**CI** har badlaav ko jaldi jaanchta hai.|**CD** release ko aasan aur dohrane layak banata hai.|DevOps sirf tool nahi, **kaam ka tareeka** hai.`, `
set -e                     # koi step fail to ruk jao
echo "1. test"
test 2 -eq 2
echo "2. build"
echo "3. deploy"
`, `Chhote aur baar-baar release me galti dhoondhna aur wapas lena aasan hota hai. Aam naap: deploy kitni baar, badlaav pahunchne me kitna samay, kitne release fail, aur theek karne me kitna samay.`, `Sirf tool laga kar DevOps maan lena.`, `CI ka fayda?`, `Galti jaldi pakdi jati hai.`, RUN),
P('website-kaise-chalti-hai', 'Server, IP, DNS aur port — website kaise milti hai', `**Naam** se phonebook me number, number se ghar, ghar me sahi darwaza.`, `**Server:** request ka jawab dene wala computer.|**IP** uska pata.|**DNS** naam ko pate me badalta hai.|**Port** service ka darwaza: HTTP 80, HTTPS 443, SSH 22.|**HTTPS** raaste me data encrypt karta hai.`, `
import socket
print(socket.gethostbyname("localhost"))
for name, port in [("HTTP", 80), ("HTTPS", 443), ("SSH", 22)]:
    print(name, port)
`, `Website na khule to kram se dekho: DNS sahi? server chalu? port khula? app chal rahi? logs kya kehte hain?`, `DNS badalte hi turant sab jagah asar maanna; cache rehta hai.`, `HTTPS ka aam port?`, `443.`, RUN),
P('cloud-kya-hai', 'Cloud kya hai — IaaS, PaaS, SaaS', `Generator khareedne ke bajay **bijli ka meter**.`, `**Cloud:** internet se computer, storage, services kiraye par.|**IaaS:** virtual machine; OS aap sambhalo.|**PaaS:** code do, platform chalaye.|**SaaS:** bana-banaya software.|Bade naam: AWS, Azure, Google Cloud.`, `
jobs = {
    "IaaS": "aap: OS, runtime, app, data",
    "PaaS": "aap: app, data",
    "SaaS": "aap: apna data aur users",
}
for k, v in jobs.items():
    print(k, "->", v)
`, `**Shared responsibility:** provider data centre aur hardware sambhalta hai; aapki settings, users aur data ki suraksha aapki zimmedari rehti hai. Kitni, ye service par nirbhar hai.`, `Cloud me rakhte hi sab surakshit maanna.`, `VM kaunsa model?`, `IaaS.`, RUN),
P('region-account-safety', 'Regions, zones aur account ki suraksha', `Ek hi tijori me sab mat rakho, aur tijori par **taala**.`, `**Region:** duniya ka ek ilaka.|**Availability Zone:** region ke andar alag data centre(s).|Users ke paas wala region tez.|Root account par **MFA**, rozana use nahi.|**Budget alert** pehle din lagao.`, `
aws configure list                 # kaunsi settings chal rahi hain
aws sts get-caller-identity        # main kaun hoon
aws ec2 describe-availability-zones --region ap-south-1
`, `ap-south-1 Mumbai region hai. Budget alert sirf **khabar** deta hai, kharch apne aap nahi rokta. Free tier ke niyam badalte hain; provider ke page se padho.`, `Access key GitHub par daal dena.`, `MFA kya hai?`, `Password ke saath doosra saboot.`),
P('iam', 'IAM — kaun kya kar sakta hai', `Hostel me har chabi **har kamra** nahi kholti.`, `**User** insaan, **role** kuch samay ki pehchan.|**Policy** ijazat likhti hai.|**Least privilege:** sirf zaroori ijazat.|Servers ko keys nahi, **role** do.|Purani ijazat hatao.`, `
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::mera-app-files/*"
  }]
}
`, `Ye policy sirf us bucket ki files **padhne** deti hai. Saaf Deny, Allow se upar hota hai. Ijazat na likhi ho to mana.`, `[["Action": "*"]] dena.`, `Least privilege?`, `Kaam bhar ki hi ijazat.`),
P('compute-vm-ssh', 'Virtual machine aur SSH', `Kiraye ka computer, **door se** chalao.`, `**VM** (AWS me EC2) virtual computer.|Image (OS) aur size chuno.|**SSH key** se login.|Private key kisi ko mat do.|Band VM ki disk aur IP ka kharch chal sakta hai.`, `
ssh-keygen -t ed25519 -f ~/.ssh/myvm        # key pair banao
chmod 600 ~/.ssh/myvm                       # private key sirf aap padho
ssh -i ~/.ssh/myvm ubuntu@203.0.113.10      # udaharan IP
sudo apt update && sudo apt upgrade
`, `[[.pub]] wali file server par jati hai, private aapke paas. SSH port sirf apne IP ke liye kholo. Username image par nirbhar hai.`, `Private key repo me commit karna.`, `Server par kaunsi key?`, `Public key.`),
P('storage', 'Cloud storage — object, block, file', `**Godown** (object), computer ki **hard disk** (block), office ka **shared almari** (file).`, `**Object storage** (S3): files aur backups.|**Block storage** (EBS): VM ki disk.|**File storage:** kai machines ek saath.|Bucket **private** rakho.|Versioning aur lifecycle rules.`, `
aws s3 mb s3://apna-anokha-naam-12345
aws s3 cp report.pdf s3://apna-anokha-naam-12345/
aws s3 ls s3://apna-anokha-naam-12345/
aws s3 rm s3://apna-anokha-naam-12345 --recursive   # saari files mitati hai
aws s3 rb s3://apna-anokha-naam-12345
`, `User ko file dene ke liye bucket public karne ke bajay kuch der chalne wala **presigned URL** do. [[rm --recursive]] se pehle bucket ka naam do baar padho.`, `Bucket public chhodna.`, `VM ki disk kaunsa storage?`, `Block.`),
P('networking-vpc', 'VPC, subnet aur security group', `Society ki **boundary**, andar ke block, har darwaze par guard.`, `**VPC:** cloud me aapka private network.|**Subnet:** uska hissa.|Public subnet ka internet se raasta.|Database **private** subnet me.|**Security group:** kaunsa traffic aa sakta hai.`, `
import ipaddress
vpc = ipaddress.ip_network("10.0.0.0/16")
public, private = list(vpc.subnets(new_prefix=24))[:2]
print(vpc.num_addresses, public, private)
print(ipaddress.ip_address("10.0.1.25") in private)
`, `[[/16]] me 65,536 pate hote hain; bada number yaani chhota network. Cloud har subnet me kuch pate apne liye rakhta hai. Database port (5432) ko poori duniya [[0.0.0.0/0]] ke liye mat kholo.`, `SSH aur database sabke liye khula.`, `Database kahan?`, `Private subnet.`, RUN),
P('database-backup', 'Managed database, backup aur restore', `Photo ki **copy** tabhi kaam ki jab khul jaye.`, `**Managed DB** (RDS): patch aur backup me madad.|Automatic backup on rakho.|**Restore test** karo.|**RPO:** kitna data kho sakta hai.|**RTO:** kitni der me wapas.`, `
pg_dump -Fc mydb > mydb.dump
createdb mydb_test
pg_restore -d mydb_test mydb.dump
psql -d mydb_test -c "SELECT count(*) FROM users;"
`, `Replica backup nahi hai: galti se delete hua data replica se bhi mit jata hai. Backup alag jagah aur encrypted rakho.`, `Backup banana par restore kabhi na aazmana.`, `RTO kya?`, `Wapas chalu karne ka target samay.`),
];

const advanced = [
P('load-balancer-autoscaling', 'Load balancer aur autoscaling', `Bank me line lambi ho to **naya counter** kholo aur token se baanto.`, `**Load balancer** requests baantta hai.|**Health check** beemar server hata deta hai.|**Autoscaling** machines badhata-ghatata hai.|App **stateless** rakho.|Max seema lagao.`, `
import math
def desired(current, cpu, target=50, low=2, high=6):
    return max(low, min(high, math.ceil(current * cpu / target)))
for cpu in (20, 50, 90, 400):
    print(cpu, desired(2, cpu))
`, `Ye target-tracking ka seedha-saadha idea hai, asli service me intezaar ka samay (cooldown) bhi hota hai. Session aur uploads ko server ke bahar rakho, tabhi koi bhi server request le sakta hai.`, `Sirf ek zone me saare server.`, `Health check kyun?`, `Kharab server par traffic na jaye.`, RUN),
P('serverless', 'Serverless — function chalao, server na sambhalo', `**Cab** lo, gaadi mat khareedo.`, `Code **event** aane par chalta hai (AWS Lambda).|Server provider sambhalta hai.|Chalne ke hisaab se bill.|**Cold start** me thodi deri ho sakti hai.|Time aur memory ki seema hai.`, `
import json

def handler(event, context):
    name = event.get("name", "dost")
    return {"statusCode": 200, "body": json.dumps({"msg": f"Namaste {name}"})}

print(handler({"name": "Asha"}, None))
`, `Function me yaad rakhne wala data mat rakho. Ek event dobara aa sakta hai, isliye kaam **idempotent** banao: do baar chale to bhi nuksaan na ho.`, `Function khud ko anjaane me trigger kare.`, `Cold start?`, `Naya environment shuru hone ki deri.`, RUN),
P('terraform-basics', 'Infrastructure as Code — Terraform', `Ghar haath se nahi, **naksha** dekh kar banao.`, `Infra ko **code** me likho.|[[terraform init]] taiyari.|[[plan]] dikhata hai kya badlega.|[[apply]] lagata hai, [[destroy]] mitata hai.|Code Git me, review ke saath.`, `
# main.tf
terraform {
  required_providers {
    aws = { source = "hashicorp/aws" }
  }
}
provider "aws" { region = "ap-south-1" }

resource "aws_s3_bucket" "files" {
  bucket = "apna-anokha-naam-12345"
}

# terminal: terraform init && terraform plan && terraform apply
`, `[[plan]] padhe bina [[apply]] mat karo, khaaskar jahan **destroy** ya replace likha ho. Console me haath se badlaav karoge to code aur asliyat alag ho jayenge (**drift**).`, `Bina plan padhe yes likhna.`, `plan kya badalta hai?`, `Kuch nahi, sirf dikhata hai.`),
P('terraform-state-modules', 'Terraform state, variables aur modules', `State ek **register** hai: kya-kya ban chuka hai.`, `**State** asli resources ka record.|Team me **remote state** aur locking.|State me secrets ho sakte hain.|**Variable** se badalne wali value.|**Module** dobara use hone wala hissa.`, `
variable "env" {
  type    = string
  default = "dev"
}

module "network" {
  source = "./modules/network"
  name   = "app-\${var.env}"
}

output "env" { value = var.env }
`, `State file Git me commit mat karo. Dev aur prod ka state alag rakho taaki ek ki galti doosre ko na chhue. Upar ka module chalane ke liye [[./modules/network]] folder bana hona chahiye.`, `State ko haath se edit karna.`, `Remote state kyun?`, `Team ek hi record use kare.`),
P('kubernetes-basics', 'Kubernetes — containers ka manager', `Kai dabbon par **ek supervisor** jo gire hue ko dobara khada kare.`, `**Cluster** machines ka samooh.|**Pod** me ek ya kuch containers.|**Deployment** chahi hui ginti banaye rakhta hai.|[[kubectl]] se baat.|Pehle Docker samjho.`, `
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels: { app: web }
  template:
    metadata:
      labels: { app: web }
    spec:
      containers:
        - name: web
          image: nginx:1.27
          ports: [{ containerPort: 80 }]
`, `[[kubectl apply -f web.yaml]] ke baad ek pod delete karo; Deployment naya bana dega. Practice ke liye laptop par minikube ya kind use karo. Chhoti app ke liye Kubernetes aksar zaroorat se zyada hota hai.`, `Har project me Kubernetes laga dena.`, `replicas: 3 matlab?`, `Teen pod chalte rahein.`),
P('kubernetes-services', 'Kubernetes Service, config, secrets aur probes', `Pod badalte rehte hain; **reception ka number** wahi rehta hai.`, `**Service** pods ka stable pata.|**ConfigMap** settings, **Secret** gupt values.|**readiness** probe: traffic lene ko tayyar?|**liveness** probe: restart chahiye?|requests aur limits do.`, `
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector: { app: web }
  ports:
    - port: 80
      targetPort: 80
# container ke andar:
#   readinessProbe: { httpGet: { path: /, port: 80 } }
#   resources: { requests: { cpu: 100m, memory: 128Mi }, limits: { memory: 256Mi } }
`, `Secret ki value base64 hoti hai, jo **encryption nahi**. Access seemit karo aur encryption at rest on karo. Debug: [[kubectl get pods]], [[describe pod]], [[logs]].`, `Secret YAML ko Git me daalna.`, `base64 surakshit?`, `Nahi.`),
P('deploy-strategies', 'Rolling, blue-green, canary aur rollback', `Naya khana pehle **thode logon** ko chakhao.`, `**Rolling:** dheere-dheere badlo.|**Blue-green:** do environment, traffic palto.|**Canary:** pehle chhota hissa.|**Feature flag** se feature on/off.|Rollback pehle se soch lo.`, `
kubectl set image deployment/web web=nginx:1.28
kubectl rollout status deployment/web
kubectl rollout history deployment/web
kubectl rollout undo deployment/web
`, `Code wapas lena aasan, **database badlaav** mushkil. Pehle naya column jodo, dono code chalne do, baad me purana hatao (expand and contract).`, `Ek hi release me column hatana.`, `Canary ka fayda?`, `Galti ka asar kam logon par.`),
P('observability-slo', 'Monitoring, logs, traces aur SLO', `Gaadi ka **dashboard** na ho to petrol khatam hone par pata chalega.`, `**Metrics** ginti, **logs** ghatnayein, **traces** request ka safar.|Latency, traffic, errors, saturation dekho.|**SLO** bharose ka lakshya.|**Error budget** bachi hui gunjaish.|Alert wahi jis par kuch karna pade.`, `
total, failed, slo = 1_000_000, 700, 99.9
success = 100 * (total - failed) / total
budget = round(total * (100 - slo) / 100)
print(round(success, 2), budget, budget - failed)
`, `99.9% ke 30 din me lagbhag 43 minute downtime ki gunjaish banti hai. 100% lakshya rakhna mehnga hai aur badlaav rok deta hai. Logs me password ya token mat likho.`, `Har chhoti baat par alert.`, `Error budget?`, `SLO ke andar allowed failure.`, RUN),
P('devsecops-secrets', 'DevSecOps — secrets aur supply chain', `Taala **baad me** nahi, ghar banate waqt lagta hai.`, `Secrets ko secret manager me rakho.|Dependencies aur images **scan** karo.|Versions pin karo.|CI ko kam se kam ijazat.|Leak hui key **turant rotate** karo.`, `
import re
code = 'key = "AKIAABCDEFGHIJKLMNOP"  # nakli udaharan'
found = re.findall(r"AKIA[0-9A-Z]{16}", code)
print("secret mila" if found else "saaf")
`, `Git history se line hatana kaafi nahi; key ko **radd** karo, kyunki copy ho chuki ho sakti hai. Asli kaam ke liye tayyar secret scanner use karo. CI se cloud me jaane ke liye lambi keys ke bajay OIDC se role lo.`, `Key delete commit karke nishchint ho jana.`, `Leak par pehla kaam?`, `Key rotate/revoke.`, RUN),
P('incident-cost', 'Incident response aur cloud cost', `Aag lage to pehle **bujhao**, wajah baad me.`, `Pehle service wapas lao.|Ek insaan coordinate kare.|Baad me **blameless** review.|Resources par **tags** lagao.|Bekaar disk, IP, VM hatao.`, `
items = [("vm-dev", 40, False), ("disk-old", 8, True), ("ip-unused", 4, True)]
waste = [(n, c) for n, c, unused in items if unused]
print(waste, sum(c for _, c in waste))
`, `Review ka sawal "kisne kiya" nahi, "system ne ye galti hone kyun di" hai; aur har sudhaar ka ek zimmedar aur tareekh ho. Upar ke daam nakli udaharan hain.`, `Incident ke beech badi nayi cheez badalna.`, `Sabse pehle?`, `Asar rokna.`, RUN),
P('final-project', 'Final project — app ko cloud par le jao', `Ab tak ke tukde **ek pipeline** me.`, `App ko Docker image banao.|CI me test aur build.|Terraform se infra.|HTTPS, secrets, backup.|Monitoring aur rollback.|README me diagram aur kharch.`, `
name: deploy
on: { push: { branches: [main] } }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t myapp .
      - run: docker run --rm myapp npm test
`, `Ye pipeline sirf build aur test karta hai; deploy step apne platform ke docs se jodo. Project khatam hone par [[terraform destroy]] chalane se pehle plan padho.`, `Practice resources chalte chhod dena.`, `CI me pehle kya?`, `Test aur build.`),
];
module.exports = { basics: num(basics), advanced: num(advanced) };
