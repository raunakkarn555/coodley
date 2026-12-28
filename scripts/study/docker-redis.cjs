// Beginner and advanced chapters for the Docker and Redis courses
const L = (slug, icon, title, hook, points, [dh, dp], [ct, head, rows], src, mistake, q, a) => ({ slug, icon, title, hook, points,
  deep:[[dh, dp]], compare:{ title:ct, head, rows }, code:{ demo:false, src }, mistakes:[mistake], quiz:[{ q, a }], recap:points[0], can:[points[0]] });

const dockerStart = [
L('docker-first-container','server','Docker zero se: pehla container',
 `**Tiffin box**: khana, chammach, sab andar. Kahin bhi kholo, wahi milta hai. Container app ka tiffin hai.`,
 [`Container app aur uski zaroori cheezon ko ek saath band karke chalata hai.`, `**Image** recipe (read-only) hai, **container** us image ka chalta hua roop.`, `Windows aur Mac par Docker Desktop, Linux par Docker Engine install karo.`],
 ['run kya karta hai','[[docker run]] image local me na ho to registry (Docker Hub) se lata hai, container banata hai aur chalata hai.'],
 ['Container vs VM',['','Container','VM'],[['OS kernel','Host ka share','Apna poora OS'],['Start','Seconds','Aam taur par zyada']]],
`docker --version
docker run hello-world
docker run -d --name web -p 8080:80 nginx   # browser: localhost:8080
docker ps          # chalte containers
docker stop web
docker rm web`, `Image aur container ko ek samajhna.`, `docker ps me ruke container kaise dekhein?`, `docker ps -a`),
L('docker-ports-env-logs','wrench','Ports, environment variables aur logs',
 `Ghar ke andar kamra hai, par mehmaan ko **darwaza number** chahiye.`,
 [`[[-p 8080:80]] matlab host ka 8080, container ke 80 se juda.`, `Settings [[-e NAME=value]] ya [[--env-file]] se do, image ke andar mat likho.`, `[[docker logs]] se output, [[docker exec -it]] se andar jao.`],
 ['Container ruk kyun gaya?','Container tab tak chalta hai jab tak uska main process. Band ho jaye to [[docker logs]] aur exit code dekho.'],
 ['Debug commands',['Command','Kaam'],[['logs -f','Live logs'],['exec -it web sh','Andar shell'],['inspect','Poori detail']]],
`docker run -d --name api -p 3000:3000 -e NODE_ENV=production my-api
docker logs -f api
docker exec -it api sh`, `Port ulta likhna: pehle host, phir container.`, `Password kahan rakhein?`, `Image me nahi; run ke waqt env ya secret se.`),
];

const dockerAdv = [
L('docker-volumes','database','Docker volumes: data bachana',
 `Kiraye ka kamra khali karo to saaman saath jata hai. **Almari bahar** ho to bach jata hai.`,
 [`Container hatane par uske andar ka data bhi jata hai; **volume** use bahar rakhta hai.`, `Named volume database ke liye; **bind mount** development me apna code jodne ke liye.`],
 ['Backup','Volume apne aap backup nahi hota. Database ka apna dump tool use karo.'],
 ['Volume vs bind mount',['','Volume','Bind mount'],[['Kaun sambhalta','Docker','Tum (host folder)'],['Kab','Database data','Live code']]],
`docker volume create pgdata
docker run -d -e POSTGRES_PASSWORD=devpass -v pgdata:/var/lib/postgresql/data postgres:17
docker run -v "$(pwd)":/app -w /app node:22-alpine node index.js`, `[[docker compose down -v]] chalana: volumes bhi mit jate hain.`, `docker rm se named volume jata hai?`, `Nahi.`),
L('docker-networking','link','Docker networking',
 `Ek hi **building** ke flats intercom par naam se baat karte hain.`,
 [`Apne banaye network par containers ek doosre ko **naam** se dhoondhte hain.`, `Container ke andar [[localhost]] matlab wahi container, host ya doosra container nahi.`],
 ['Compose','Compose har project ka network khud banata hai; service ka naam hi hostname hota hai.'],
 ['Network types',['Type','Matlab'],[['bridge','Default, alag network'],['host','Host ka network seedha'],['none','Koi network nahi']]],
`docker network create appnet
docker run -d --name cache --network appnet redis
docker run --rm --network appnet redis redis-cli -h cache ping   # PONG`, `App me database host [[localhost]] likhna.`, `Sirf andar use hone wale database ka port publish karein?`, `Zaroorat nahi.`),
L('docker-multi-stage-build','layers','Multi-stage builds',
 `Rasoi me bartan bahut, par **plate** me sirf khana jata hai.`,
 [`Pehli stage build karti hai, aakhri stage me sirf chalane wali cheezein copy hoti hain.`, `Image chhoti hoti hai aur build tools production me nahi jate.`],
 ['Cache','Pehle [[package*.json]] copy karke install karo, baad me code; code badle to dependencies dobara nahi aatin.'],
 ['Fark',['','Single stage','Multi-stage'],[['Size','Bada','Chhota'],['Build tools','Andar rehte','Hat jate']]],
`FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html`, `.dockerignore bhool kar node_modules copy karna.`, `COPY --from kya karta hai?`, `Pichli stage se file lata hai.`),
L('docker-security-healthcheck','shield','Production: security aur healthcheck',
 `Dukaan ki chaabi har kisi ko nahi dete, aur roz dekhte ho ki **shutter khula** hai ya nahi.`,
 [`Container ko root ke bajaye normal user se chalao.`, `[[HEALTHCHECK]] batata hai app sach me jawab de rahi hai ya nahi.`, `Version tag fix rakho, sirf [[latest]] par mat tiko; images scan karte raho.`],
 ['Restart aur limits','[[--restart unless-stopped]] se crash ke baad dobara chalta hai; [[--memory]] se ek container poori RAM nahi khata. Unhealthy hone se Docker akela restart nahi karta.'],
 ['Checklist',['Kya','Kyun'],[['USER node','Nuksaan seemit'],['Secrets bahar','Image se leak na ho'],['Chhoti base image','Kam packages']]],
`FROM node:22-alpine
WORKDIR /app
COPY --chown=node:node . .
RUN npm ci --omit=dev
USER node
HEALTHCHECK --interval=30s CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "server.js"]`, `Secret ko ENV se Dockerfile me likhna.`, `root se kyun na chalayein?`, `Hack hua to nuksaan zyada hota hai.`),
L('docker-troubleshooting','alert','Docker troubleshooting: aam errors',
 `Gaadi start na ho to mechanic pehle **meter** dekhta hai, andaza nahi lagata.`,
 [`Pehle [[docker ps -a]] se status, phir [[docker logs]] se wajah dekho.`, `**port is already allocated**: host port busy hai; doosra port do ya purana container roko.`, `Container turant band: main process khatam ya crash hua hai.`],
 ['Exit codes','[[0]] theek se khatam, [[1]] aam taur par app error, [[137]] zabardasti band (aksar memory khatam), [[127]] command nahi mili.'],
 ['Error aur ilaaj',['Dikkat','Kya dekhein'],[['Port busy','docker ps, doosra -p'],['Code badla, asar nahi','Image dobara build karo'],['Disk bhari','docker system df']]],
`docker ps -a
docker logs --tail 50 api
docker inspect api --format '{{.State.ExitCode}} {{.State.OOMKilled}}'
docker run -p 3001:3000 my-api      # 3000 busy ho to
docker compose up --build
docker system df`, `Bina padhe [[docker system prune --volumes]] chalana: data ja sakta hai.`, `Exit code 137 aaye to?`, `Memory limit aur OOMKilled check karo.`),
L('docker-compose-mini-project','rocket','Mini project: Node, Postgres aur Redis',
 `Teen dukaandaar ek **market** me: ek command, aur poori market khul jati hai.`,
 [`Compose ek file se app, database aur cache saath chalata hai.`, `App doosri service ko uske **naam** se dhoondhti hai: [[db]], [[redis]].`, `Char files banao: [[compose.yaml]], [[Dockerfile]], [[package.json]], [[server.js]]; phir [[docker compose up --build]].`],
 ['Khud try karo','Browser me localhost:3000 kholo aur refresh karo: ginti badhegi. [[docker compose down]] ke baad dobara chalao. Ye passwords sirf seekhne ke liye hain.'],
 ['Kaun kya karta hai',['Service','Kaam'],[['app','Request ka jawab'],['db','Pakka data (volume me)'],['redis','Tez counter']]],
`# compose.yaml
services:
  app:
    build: .
    ports: ["3000:3000"]
    depends_on:
      db: { condition: service_healthy }
      redis: { condition: service_started }
  db:
    image: postgres:17
    environment: { POSTGRES_PASSWORD: devpass }
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "postgres"]
      interval: 3s
      retries: 10
  redis:
    image: redis
volumes:
  pgdata:

# Dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY server.js ./
CMD ["node", "server.js"]

# package.json
{ "type": "module", "dependencies": { "pg": "^8", "redis": "^4" } }

// server.js
import http from 'node:http';
import pg from 'pg';
import { createClient } from 'redis';

const db = new pg.Pool({ host: 'db', user: 'postgres', password: 'devpass' });
const redis = createClient({ url: 'redis://redis:6379' });
redis.on('error', console.error);
await redis.connect();

http.createServer(async (req, res) => {
  try {
    const hits = await redis.incr('hits');
    const { rows } = await db.query('SELECT now() AS time');
    res.end('Visit ' + hits + ' at ' + rows[0].time);
  } catch (e) {
    console.error(e);
    res.statusCode = 500;
    res.end('Error');
  }
}).listen(3000);`, `App me database host [[localhost]] likhna.`, `depends_on me service_healthy kyun?`, `Database ke ready hone ke baad hi app start ho.`),
];

const redisStart = [
L('redis-zero-se','database','Redis zero se: kya hai aur pehli command',
 `Almari store-room me hai, par roz ki cheez **jeb** me rakhte ho. Redis app ki jeb hai.`,
 [`Redis data ko **memory** me rakhne wala key-value store hai, isliye bahut tez.`, `Kaam: cache, session, rate limit, leaderboard, queue.`, `Seekhne ke liye Docker se sabse aasaan hai.`],
 ['Database ki jagah?','Aam taur par asli data database me rehta hai aur Redis uski tez copy rakhta hai.'],
 ['Redis vs database',['','Redis','SQL database'],[['Data','Memory','Disk'],['Query','Key se','Joins, filters']]],
`docker run -d --name redis -p 6379:6379 redis
docker exec -it redis redis-cli
> PING                      # PONG
> SET user:1:name "Asha"
> GET user:1:name           # "Asha"
> SET otp:1 4821 EX 60
> TTL otp:1`, `Production me [[KEYS *]] chalana: server ruk sakta hai; [[SCAN]] use karo.`, `EX 60 ka matlab?`, `Key 60 second baad mit jayegi.`),
L('redis-with-nodejs','code','Node.js app me Redis (cache)',
 `Ek baar ka jawab **sticky note** par likh lo, baar-baar file mat kholo.`,
 [`Pehle cache dekho, na mile to database se lao aur cache me rakho.`, `Har cache key par expiry lagao.`, `[[npm install redis]] se official client aata hai.`],
 ['Redis band ho to','Cache fail hone par app database se chalti rahe, aisa error handling rakho.'],
 ['Hit vs miss',['','Kahan se','Speed'],[['Hit','Redis','Tez'],['Miss','Database','Dheema']]],
`import { createClient } from 'redis';
const redis = createClient({ url: 'redis://localhost:6379' });
redis.on('error', console.error);
await redis.connect();

async function getUser(id) {
  const key = 'user:' + id;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);
  const user = await db.findUser(id);        // tumhara database function
  if (user) await redis.set(key, JSON.stringify(user), { EX: 300 });
  return user;
}`, `Data update karke cache delete na karna.`, `Har request par naya client banayein?`, `Nahi, ek client dobara use karo.`),
];

const redisAdv = [
L('redis-persistence','clipboard','Redis persistence: RDB aur AOF',
 `**Photo** kabhi-kabhi lena, ya har baat **diary** me likhna.`,
 [`Memory ka data restart par ja sakta hai; RDB aur AOF use disk par bachate hain.`, `RDB samay-samay par snapshot, AOF har write ka record.`],
 ['Kitna data kho sakta hai','AOF me [[appendfsync everysec]] par aam taur par lagbhag 1 second ka; RDB me pichle snapshot ke baad ka sab.'],
 ['RDB vs AOF',['','RDB','AOF'],[['File','Chhoti','Badi'],['Data loss','Zyada','Kam']]],
`# redis.conf
save 60 1000          # 60s me 1000 badlav par snapshot
appendonly yes
appendfsync everysec`, `Persistence ko backup samajhna; files bahar bhi copy karo.`, `Sirf cache ho to?`, `Persistence band bhi rakh sakte ho.`),
L('redis-memory-eviction','trend','Memory aur eviction',
 `Fridge bhar gaya to **purani cheez** nikaalni padti hai.`,
 [`[[maxmemory]] seema tay karta hai; bharne par policy batati hai kya hatana hai.`, `Cache ke liye aam taur par [[allkeys-lru]] ya [[allkeys-lfu]].`],
 ['Default','Default [[noeviction]] hai: memory bharne par naye writes error dete hain.'],
 ['Policies',['Policy','Hatata hai'],[['allkeys-lru','Kab se use nahi hui'],['allkeys-lfu','Kam baar use hui'],['volatile-ttl','Jaldi expire hone wali']]],
`CONFIG SET maxmemory 256mb
CONFIG SET maxmemory-policy allkeys-lru
INFO memory`, `Ek key me lakhon items daalna (big key).`, `LRU ka matlab?`, `Least Recently Used.`),
L('redis-replication-security','shield','Replication, Sentinel aur security',
 `Zaroori chaabi ki **doosri copy**, aur ghar par taala.`,
 [`Replica primary ki copy rakhta hai; Sentinel primary girne par replica ko aage karta hai.`, `Redis ko internet par khula mat chhodo; password/ACL aur private network rakho.`],
 ['Async copy','Replication asynchronous hai, isliye failover me aakhri kuch writes kho sakte hain.'],
 ['Kab kya',['Tool','Kaam'],[['Replica','Copy, reads'],['Sentinel','Automatic failover'],['Cluster','Data baantna']]],
`# replica ki redis.conf
replicaof 10.0.0.5 6379
masterauth strong-password

# dono par
requirepass strong-password`, `6379 ko duniya ke liye publish karna.`, `Sentinel aur Cluster me fark?`, `Sentinel failover ke liye, Cluster data shard karne ke liye.`),
L('redis-rate-limiting','clock','Redis se rate limiting',
 `ATM se din me **ginti ke** baar hi paise nikal sakte ho. API me bhi har user ki seema hoti hai.`,
 [`Rate limit tay karta hai ki ek user tay samay me kitni requests kare.`, `**Fixed window**: har user ki key par [[INCR]], aur pehli request par expiry.`, `Seema paar ho to HTTP **429 Too Many Requests** bhejo.`, `INCR aur EXPIRE ek Lua script me chalao, taaki beech me crash se key hamesha ke liye na bach jaye.`],
 ['Window ki kami','Fixed window me boundary ke aas-paas lagbhag dugni requests nikal sakti hain. Sliding window (sorted set) ya token bucket isse sudharte hain, par zyada kaam maangte hain.'],
 ['Tareeke',['Tareeka','Aasaani','Sateek'],[['Fixed window','Bahut aasaan','Kam'],['Sliding window','Madhyam','Zyada'],['Token bucket','Madhyam','Burst ki chhoot']]],
`import { createClient } from 'redis';
const redis = createClient();
await redis.connect();

const script = `+"`"+`
  local n = redis.call('INCR', KEYS[1])
  if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
  return n`+"`"+`;

async function allowed(userId, limit = 3, seconds = 60) {
  const n = await redis.eval(script, { keys: ['rate:' + userId], arguments: [String(seconds)] });
  return n <= limit;
}

for (let i = 1; i <= 5; i++) console.log(i, await allowed('asha'));
// 1 true, 2 true, 3 true, 4 false, 5 false
await redis.quit();`, `Sabke liye ek hi key rakhna.`, `429 ka matlab?`, `Bahut zyada requests; thodi der baad try karo.`),
L('redis-distributed-lock','lock','Redis distributed lock',
 `Trial room ka **darwaza**: ek andar ho to doosra ruke. Aur koi so jaye to taala khud khul jaye.`,
 [`Kai servers me se ek hi kaam kare, iske liye lock.`, `[[SET key token NX PX ms]]: key na ho tabhi lagti hai, aur khud expire hoti hai.`, `Har owner ka alag token; hatate waqt Lua se check karo ki lock apna hi hai.`],
 ['Seema','Kaam expiry se lamba ho gaya to doosra bhi lock le sakta hai. Failover me bhi lock kho sakta hai. Paise jaise kaam me database constraint ya fencing token bhi rakho.'],
 ['Galat vs sahi',['','Galat','Sahi'],[['Lagana','SETNX phir EXPIRE','SET NX PX'],['Hatana','Seedha DEL','Token match karke DEL']]],
`import { createClient } from 'redis';
import { randomUUID } from 'node:crypto';
const redis = createClient();
await redis.connect();

const release = `+"`"+`
  if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end
  return 0`+"`"+`;

async function withLock(name, ttl, work) {
  const key = 'lock:' + name, token = randomUUID();
  if (!(await redis.set(key, token, { NX: true, PX: ttl }))) return 'busy';
  try { return await work(); }
  finally { await redis.eval(release, { keys: [key], arguments: [token] }); }
}

const slow = () => new Promise((r) => setTimeout(() => r('done'), 100));
console.log(await Promise.all([withLock('order:1', 5000, slow), withLock('order:1', 5000, slow)]));
// [ 'done', 'busy' ]
await redis.quit();`, `Bina expiry ke lock: process mara to lock hamesha laga rahega.`, `Token kyun?`, `Taaki koi doosre ka lock na hata de.`),
];

exports.extras = {};
for (const path of [[...dockerStart, null, ...dockerAdv], [...redisStart, null, ...redisAdv]]) {
  const list = path.filter(Boolean);
  list.forEach((t, i) => { exports.extras[t.slug] = { deep:t.deep, compare:t.compare, before:i ? [[list[i - 1].slug, 'Pichla step.']] : [], after:list[i + 1] ? [[list[i + 1].slug, 'Agla step.']] : [] }; delete t.deep; delete t.compare; });
}
for (const [k, v] of Object.entries({ dockerStart, dockerAdv, redisStart, redisAdv })) exports[k] = v.map((t, i) => ({ ...t, i }));
