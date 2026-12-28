// Extra depth for Stage 2.4 · CI/CD & Cloud Deployment · topics 0-6
module.exports = {
'github-actions-workflows-jobs-steps-triggers': {
  deep:[
    ['Supply-chain ka khatra', `Third-party action **tumhare runner par chalta** aur **secrets dekh sakta.** Agar uska author ya repo **compromise** hua aur tumne **@v1/@main** lagaya, to **kal naya kharaab code** chal sakta. Isliye **bharosemand actions** (GitHub ke, bade vendors), **version pin**, aur sensitive kaam me **commit SHA** (**verify karo** best practice).`],
    ['Cron aur UTC', `[[schedule]] ka [[cron]] **UTC** me. India (IST = UTC+5:30) me **subah 8 baje** chahiye to **02:30 UTC.** Aur schedule **thoda late** chal sakta (**kaafi load** par). **Time-ka-pakka** kaam ke liye **ye bharose ka nahi**, **default branch** par hi chalta.`]],
  compare:{title:'Workflow, job, step', head:['Cheez','Kya','Kahan chalta'], rows:[
    ['Workflow','Poori YAML file','Event par'],
    ['Job','Kaam ka samuh','Alag naya runner (parallel)'],
    ['Step','Ek kadam (uses/run)','Job ke runner par, kram se']]},
  before:[['github','GitHub aur PRs.'],['git-basics','Commit/push jo trigger banta.']],
  after:[['ci-pipeline-lint-test-build-image','Test aur build ka pipeline.'],['cd-pipeline-deploy-on-merge','Deploy ka pipeline.']] },

'ci-pipeline-lint-test-build-image': {
  deep:[
    ['Monorepo me sirf badla hua', `Bade repo me **har PR par sab kuch** chalana **dheema aur mehnga.** [[paths]] filter ya **tools** (Nx, Turborepo) se **sirf badle hue packages** ke tests chalate. **Dhyan:** shared package badla to **uske upar nirbhar sab** chalne chahiye.`],
    ['Test report aur coverage', `CI me **test report** (JUnit/summary) aur **coverage** artifact ke roop me save karo; PR par **comment** ya **badge.** Pichhle chapter ka **coverage threshold** CI me **fail** karaye to **ghatna rukti.** Par **naap ko lakshya** mat banao.`]],
  compare:{title:'CI ke kadam', head:['Kadam','Kya pakadta','Raftar'], rows:[
    ['Lint/type','Style, type galti','Second'],
    ['Unit test','Logic','Second'],
    ['Integration test','Jodne ki galti','Minute'],
    ['Build/image','Toota build, Dockerfile','Minute']]},
  before:[['github-actions-workflows-jobs-steps-triggers','Workflow ka dhaancha.'],['tests-in-ci','Frontend ke tests CI me.']],
  after:[['cd-pipeline-deploy-on-merge','CI ke baad deploy.'],['container-registries-docker-hub-ghcr-ecr','Image kahan jaati.']] },

'cd-pipeline-deploy-on-merge': {
  deep:[
    ['Feature flags', `Code **deploy** aur feature **chalu** karna **alag karo.** **Feature flag** (ek switch) se naya feature **band** rakh kar deploy, phir **dheere (kuch % users) chalu**, gadbad par **switch band** (rollback bina deploy). **Bade, jokhim wale** badlav ke liye bahut kaam ka.`],
    ['Expand-contract migration', `Schema badalna **do-teen kadam**: (1) **naya column jodo** (purana code chalta), (2) **code badlo** (dono likhe), (3) **purana column hatao.** Ek jhatke me rename = **deploy ke beech toot.** **Backward-compatible** raho.`]],
  compare:{title:'Rollout ke tareeke', head:['Tareeka','Kaise','Rollback'], rows:[
    ['Rolling','Ek-ek instance badlo','Dheere'],
    ['Blue-green','Do set, trafic switch','Turant'],
    ['Canary','Thode % ko naya','Aasaan']]},
  before:[['ci-pipeline-lint-test-build-image','Pehle CI.'],['container-registries-docker-hub-ghcr-ecr','Image registry se.']],
  after:[['environment-management-dev-staging-production-secrets','Kaunse environment me kya.'],['railway-render-deploy-nodejs-backend','Platform par deploy.']] },

'environment-management-dev-staging-production-secrets': {
  deep:[
    ['12-factor ka config niyam', `**Config (jo environment ke saath badle) code se alag**, env variables me. **Ek hi build**, kai environment. Isse **"staging me chala, production me nahi"** ke **kaaran kam.** Aur **secrets kabhi code me nahi.** (12factor.net ka teesra factor.)`],
    ['Production data staging me', `Asli data **testing ke liye copy** karna **kanooni aur suraksha** jokhim (**personal data**). **Anonymize/mask** karo ya **nakli data (seed/faker)**. **Staging production jaisa** par **asli logon ka data nahi.**`]],
  compare:{title:'Teen environment', head:['Baat','Dev','Staging','Production'], rows:[
    ['Data','Nakli','Nakli/anonymized','Asli'],
    ['Kaun use','Developer','Team/QA','Users'],
    ['Secrets','Local .env','Alag keys','Secret manager'],
    ['Galti','Chalti','Pakdo','Mehngi']]},
  before:[['dotenv-env-files','.env aur dotenv.'],['cd-pipeline-deploy-on-merge','Deploy kahan.']],
  after:[['environment-variables-env-secrets-never-hardcode','Env ka asli tareeka.'],['railway-render-deploy-nodejs-backend','Platform ke secrets.']] },

'railway-render-deploy-nodejs-backend': {
  deep:[
    ['PaaS se aage kab', `Jab **kharcha bada**, **khaas network/GPU/config** chahiye, ya **compliance** ka niyantran: tab **AWS/GCP VPS ya Kubernetes.** **Dockerfile** ho to **platform badalna aasaan.** Pehle **simple PaaS**; **zaroorat par** hi **jatil.**`],
    ['Cold start aur free tier', `Free tier me app **idle par so jaati**: **pehli request 30-60 sec** tak dheemi (**verify karo**). **Asli users** ya **webhooks** ke liye **paid/always-on** lo. Nahi to **provider ka retry** bhi chhoot sakta.`]],
  compare:{title:'PaaS vs apna server', head:['Baat','PaaS (Railway/Render)','VPS/EC2'], rows:[
    ['Setup','Bahut kam','Zyada'],
    ['Niyantran','Kam','Poora'],
    ['Maintenance','Platform','Khud'],
    ['Scale par kharcha','Zyada','Kam (par mehnat)']]},
  before:[['express-app-setup-listen-port','PORT env aur listen.'],['dotenv-env-files','Config env me.']],
  after:[['vercel-frontend-serverless-edge','Frontend ka platform.'],['nginx-reverse-proxy-static-ssl-rate-limit','Jab apna server ho.']] },

'vercel-frontend-serverless-edge': {
  deep:[
    ['Cold start kya', `Serverless function **kuch der se na chali** ho to **platform use band** kar deta; **agli request par naya shuru** (**cold start**: kuch sau ms se seconds). **Edge** me **kam**, **Node serverless me zyada.** **Bade bundle** aur **heavy imports** se badhta. **Chhota rakho.**`],
    ['Database connections', `Har function instance **naya DB connection** khole to **hazaaron ek saath** => **DB ki limit.** **Connection pooling** (PgBouncer, Prisma Accelerate, Neon/Supabase pooler) ya **HTTP-based driver** lo. **Serverless + DB** ka sabse aam jaal.`]],
  compare:{title:'Serverless vs Edge vs server', head:['Baat','Serverless (Node)','Edge','Lagataar server'], rows:[
    ['Shuru','Cold start','Bahut tez','Hamesha chalu'],
    ['APIs','Poora Node','Web APIs','Poora Node'],
    ['Lamba kaam','Nahi','Nahi','Haan'],
    ['Kharcha','Use jitna','Use jitna','Hamesha']]},
  before:[['cors','API ko frontend se jodna.'],['nextjs-env-variables','Next.js ke env variables.']],
  after:[['aws-basics-ec2-s3-rds-lambda-cloudfront-iam-vpc','Cloud ka bada bazaar.'],['railway-render-deploy-nodejs-backend','Lagataar backend ke liye.']] },

'aws-basics-ec2-s3-rds-lambda-cloudfront-iam-vpc': {
  deep:[
    ['Shared responsibility', `**AWS** data-center, hardware, network ki **suraksha** sambhalta. **Tum** apna **OS patch, firewall (security group), IAM, data encryption, app ki suraksha.** **"Cloud me hai to surakshit"** galat. Zyadatar **leaks tumhari configuration ki galti** (**public S3**, khule ports).`],
    ['Seekhne ka rasta', `Ek hi dum me **sab mat seekho.** Pehle **S3 + IAM**, phir **EC2 par ek app** (VPC/security group samajhte), phir **RDS**, phir **Lambda/CloudFront.** **Free tier** par **practice**, **billing alarm** ke saath. **Certification** (Cloud Practitioner) ek **tayyar kram** deta.`]],
  compare:{title:'Saat services', head:['Service','Kaam','Eg'], rows:[
    ['EC2','Virtual server','Express + nginx chalana'],
    ['S3','Files ka godown','Images, backups'],
    ['RDS','Managed database','PostgreSQL'],
    ['Lambda','Event par function','Image resize'],
    ['CloudFront','CDN','Static site tez'],
    ['IAM','Adhikaar','Role, policy'],
    ['VPC','Private network','DB private subnet']]},
  before:[['file-storage-s3-cloudinary-presigned-urls','S3 ka upyog.'],['cors','S3 bucket par CORS.']],
  after:[['nginx-reverse-proxy-static-ssl-rate-limit','EC2 par nginx.'],['ssl-tls-lets-encrypt-certbot-https-hsts','EC2 par HTTPS.']] },
};
