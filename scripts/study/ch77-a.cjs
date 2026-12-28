// Stage 5.2 · Chapter c5-2-1 Message Queues & Event Systems · topics 0-4
const NOTE = 'RabbitMQ 3.12.1 (Erlang/OTP 25) aur Redis 7.0.15 asli, is sandbox par (2-core VM, localhost, Python pika/redis client) chale; client-bound hai, broker ka max nahi. Apache Kafka NAHI chalaya (download proxy ne roka); Redis Streams sirf Kafka jaisa analog hai, Kafka nahi. Delivery-semantics test mera apna Python simulation hai (toy model). ms/msg-per-sec aapki machine par alag; "verify karo" wale daave docs se dekho.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'swap', title:'Message queues — why use them — decoupling, async, reliability, retry',
  hook:`Message queue ek **dak-peti** hai: bhejne wala chitthi daal kar chala jaata, lene wala apni raftaar se nikalta. Asli RabbitMQ 3.12.1 par: **spike me producer ~820 msg/s bhej raha tha, consumer ~300 msg/s le raha tha; burst ke turant baad queue me 1082 msg jama, aur burst khatam hone ke 3.9 s baad khaali**. Producer kabhi nahi atka. Par **bharosa ka daam hai:** durable + publisher confirm har msg par **2,432 msg/s**, bina confirm **42,111 msg/s**.`,
  points:[
    `**Idea (Indian analogy):** Zomato order dene wala restaurant ke saamne khada nahi rehta; order **ticket** ban kar kitchen ki line me lagta. Wahi queue hai: bhejne wala aur lene wala ek doosre ka **intezaar nahi** karte.`,
    `**Decoupling:** producer ko pata hi nahi consumer kaun hai ya kitne hain. Naya consumer jodna ho to producer ka code nahi chhoona padta.`,
    `**Async:** user ko "order le liya" turant bolo, email/invoice/SMS peeche se bhejo. User ko slow kaam ka intezaar nahi karna padta.`,
    `**Spike absorb karna (asli, RabbitMQ):** 2 s me **1640 msg** daale (~820/s), consumer ~300/s; **burst ke turant baad queue depth 1082, consumed 548; burst ke 3.9 s baad queue khaali.** Producer ek bhi baar blocked nahi hua. Queue ne **load ko samay me phaila diya.**`,
    `**Retry/reliability:** consumer msg lekar **ack** na bheje (crash) to broker msg wapas deta. Asli test: consumer ne 10 msg liye aur bina ack mar gaya; **broker ne wahi 10 dobara diye, 10 par redelivered flag laga mila.**`,
    `**Bharosa ka daam (asli, pika client, 1 msg-per-publish):** transient bina confirm **37,968 msg/s** (pehle run me 41,684); durable + persistent bina confirm **42,111** (pehle run 39,509); durable + persistent + **har msg par publisher confirm 2,432** (pehle run 2,601).`,
    `**Padhne ka daam (asli):** auto_ack **60,739 msg/s**; manual ack har msg par (prefetch 100) **17,486**; manual ack **multiple=True har 100 msg par 39,703.** Ack batch karne se kaafi tez.`,
    `**Dhyan:** ye numbers **mere Python client ke** hain, broker ka max nahi; pehle aur doosre run me ~5-10% farq aaya. Isliye "42,111" ko hi tara mat banao; **order of magnitude** dekho: confirm har msg par ~15-17x dheema.`,
    `**Kab queue NAHI:** jab jawab turant chahiye (login, balance check). Tab seedha call; queue se **latency aur ek naya failure point** judta.`,
    `**Naya kharcha:** monitoring (queue depth, consumer lag), duplicate/out-of-order se nipatna, poison message (jo baar baar fail ho). Queue free nahi hai.`,
    `**Nahi chalaya:** multi-node cluster, quorum queues, network partition, disk full par broker ka vyavhaar, asli production load. **Verify karo** docs se.`,
    `**Galtiyan:** (1) **Har cheez ko queue me daalna.** (2) **Ack ke bina auto_ack on rakhna (crash par msg kho jaata).** (3) **Poison message ka koi plan na hona.** (4) **Queue depth ko monitor na karna.** (5) **Sirf ek run ke throughput ko pakka maan lena.**`
  ],
  code:{demo:false, src:`# Asli: RabbitMQ 3.12.1, pika, localhost, 2-core VM
# publish: transient 37,968/s | durable+persistent 42,111/s | + confirm per msg 2,432/s
# consume: auto_ack 60,739/s | ack per msg 17,486/s | ack multiple every 100: 39,703/s
# spike: offered ~820/s vs consumer ~300/s -> depth 1082 right after burst, drained 3.9 s later
ch.confirm_delivery()
ch.queue_declare('orders', durable=True)
ch.basic_publish('', 'orders', body, pika.BasicProperties(delivery_mode=2))`, note:NOTE},
  mistakes:[
    `**auto_ack ke saath "reliable" maan lena.** Consumer crash par msg gaya; ack tab karo jab kaam ho gaya.`,
    `**Queue depth na dekhna.** Spike me 1082 jama hua; agar consumer hamesha dheema ho to queue badhti jaati.`],
  quiz:[
    {q:`Queue spike me kya karti hai?`, a:`**Load ko samay me phailati hai: msg jama hote, consumer apni raftaar se nikalta.**`},
    {q:`Consumer ack se pehle mar gaya to?`, a:`**Broker msg dobara deta (redelivered), isliye consumer ko duplicate sambhalna chahiye.**`}],
  recap:`Dak-peti idea, decoupling, async, spike, retry, publish daam, consume daam, dhyan, kab nahi, kharcha, nahi chalaya, galtiyan.`,
  can:[`Queue ke 3 fayde aur daam bata sakte ho.`, `Ack aur redelivery ka kaam samjha sakte ho.`]},

{ i:1, icon:'swap', title:'RabbitMQ — exchanges (direct, topic, fanout, headers), queues, bindings, acks, dead letter queues',
  hook:`RabbitMQ me producer **queue ko nahi, exchange ko** bhejta. Exchange **binding** ke niyam se queues tak pahunchata. Asli test: **direct, topic, fanout, headers, chaaron exchange; 6 queue, har ek ko 3000 msg; mere apne brute matcher se milaya: 0 queue mismatch (chaaron me).** **Dead letter:** queue ki limit 5, 8 msg daale to **queue me 5, dead-letter me 3**; TTL 500 ms ke baad work queue 0, dead 8.`,
  points:[
    `**Analogy:** exchange **dak-ghar ka chhantne wala** hai. Chitthi par pata (routing key) dekh kar alag-alag peti (queue) me daalta.`,
    `**Direct exchange:** routing key **bilkul barabar** ho to queue tak. "pay" key wala msg sirf "pay" se bandhi queue me.`,
    `**Topic exchange:** key dot-wale shabdon ki, binding me wildcard: star ek shabd, hash zero ya zyada shabd. "order.*.india" jaisa pattern.`,
    `**Fanout exchange:** key ko ignore, **bandhi har queue ko copy.** Broadcast. Pub/Sub ka seedha rup.`,
    `**Headers exchange:** key ki jagah msg ke **header** match hote (x-match all ya any). Kam use hota.`,
    `**Asli test (RabbitMQ 3.12.1):** 6 queue, har exchange type par 3000 msg; mere brute matcher ne jo queue batayi aur broker ne jahan bheja: **0 queue mismatch, chaaron types me.** Ye sirf mere test ke patterns par; sab wildcard combos nahi parkhe.`,
    `**Ack aur redelivery (asli):** consumer ne 10 liye aur bina ack mar gaya; **broker ne 10 wapas diye, redelivered flag 10 par.**`,
    `**Dead letter queue (asli):** x-max-length 5 par 8 msg: **queue depth 5, dead-letter depth 3.** Ek msg reject(requeue=False) kiya: dead **4.** TTL 500 ms ke baad: **work 0, dead 8.**`,
    `**x-death header:** msg kyun dead hua (maxlen, rejected, expired). Mere test me ek dead msg basic_get se padha, **reason maxlen** dikha; **baaki reasons (rejected, expired) maine alag se nahi padhe**, docs se verify karo.`,
    `**DLQ kyu:** poison message (jo baar baar fail ho) ko **side me daalo**, nahi to wo requeue ho kar queue ko roke rakhta. DLQ ka alert zaroor lagao.`,
    `**Nahi chalaya:** quorum queue, shovel/federation, clustering, priority queue, publisher confirms ka multi-node vyavhaar. **Verify karo** RabbitMQ docs se.`,
    `**Galtiyan:** (1) **Producer se seedha queue ke naam par bhejna (default exchange) aur routing flexibility kho dena.** (2) **DLQ ka koi consumer/alert na rakhna.** (3) **Poison msg ko infinite requeue.** (4) **Topic pattern me star aur hash ka farq bhoolna.** (5) **Queue durable par msg persistent na karna.**`
  ],
  code:{demo:false, src:`# Asli: RabbitMQ 3.12.1; 6 queues x 3000 msgs per exchange type vs my brute matcher: 0 mismatched queues (all 4 types)
# DLQ: x-max-length 5, published 8 -> work depth 5, dead depth 3; TTL 500ms -> work 0, dead 8
ch.exchange_declare('ex', exchange_type='topic')
ch.queue_declare('work', arguments={'x-max-length':5,
  'x-dead-letter-exchange':'dlx'})
ch.queue_bind('work', 'ex', routing_key='order.*.india')`, note:NOTE},
  mistakes:[
    `**DLQ banana par uska dhyan na rakhna.** Dead msg jama hote rehte aur kisi ko pata nahi chalta.`,
    `**Poison message ko requeue karte rehna.** Wo line me sabse aage laut kar sabko roke rakhta.`],
  quiz:[
    {q:`Producer queue ko seedha bhejta?`, a:`**Nahi, exchange ko; binding ke niyam se queue tak jaata.**`},
    {q:`DLQ kab kaam aati?`, a:`**Jab msg expire ho, reject ho ya queue ki limit se bahar ho.**`}],
  recap:`Dak-ghar analogy, direct, topic, fanout, headers, asli match test, ack, DLQ, x-death, kyu, nahi chalaya, galtiyan.`,
  can:[`4 exchange type ka farq bata sakte ho.`, `Dead letter queue ka kaam samjha sakte ho.`]},

{ i:2, icon:'swap', title:'Apache Kafka — topics, partitions, consumer groups, offset, retention, log compaction',
  hook:`Kafka queue se zyada **append-only register (log)** hai: msg padhne se mitta nahi, har consumer apna **offset** (kahan tak padha) yaad rakhta. **Kafka maine chalaya NAHI** (download proxy ne roka, 403). Isliye **Redis Streams** par Kafka jaise concepts ka **analog** chalaya (asli Redis 7.0.15): **4 partition-stream, hash(key) se; consumer crash par 100 entries pending dikhi, doosre ne claim ki; naya group poora log shuru se dobara padh paaya; MAXLEN ~5000 par 20000 writes ke baad length 5000.**`,
  points:[
    `**Analogy:** school ka **hazri register** (log): har din ek nayi line jodte, purani nahi mitaate. Har teacher (consumer) ne apna bookmark (offset) lagaya hai.`,
    `**Topic aur partition:** topic ek category; use kai **partition** (alag-alag register) me baant dete taaki kai machine milkar padhein/likhein. Ek partition ke andar **order pakka**, partitions ke beech nahi (theory, **verify karo**).`,
    `**Key se partition:** same key hamesha same partition me jaati (hash(key) % partitions). Isse ek user ke events ka order bana rehta.`,
    `**Consumer group:** group ke andar har partition **ek hi consumer** padhta; group badhaoge to partitions baante jaate. Alag group = **apni alag copy** padhta (replay/fan-out).`,
    `**Offset:** consumer ka bookmark. Crash ke baad wahin se shuru. Offset kab commit karte, wahi delivery semantics tay karta (agla page).`,
    `**Retention:** purane msg samay ya size ke hisaab se hatte. Kafka me ye config hai; mera analog Redis me **XADD MAXLEN ~5000: 20000 writes ke baad length 5000 (approximate trim, oldest gaye).**`,
    `**Log compaction (theory, NAHI chalaya):** har **key ki sirf latest value** rakhta, purani hatata; "current state" jaisa data (user profile) ke liye. Isko maine na Kafka me chalaya na Redis me; **verify karo** docs se.`,
    `**Asli analog (Redis Streams, Kafka nahi):** 3000 msg ko 4 partition-stream me hash(key) se baanta. **Har key ek hi stream me aayi, stored log me per-key order violations 0.**`,
    `**Crash aur claim (asli, Redis):** consumer c1 ne bina ack ke kuch entries li aur mar gaya: **100 pending dikhi**; c2 ne XAUTOCLAIM se wo li aur ack ki. Mera ek test ka total (2901/3000) **meri ginti ka bug tha** (claimed entries gine nahi), isliye usse "kuch kho gaya" mat samajhna; maine sirf **pending aur claim ka kaam** verify kiya.`,
    `**Replay (asli, Redis):** naye group ne partition 0 ki **840 entries shuru se dobara padhi**, pehle group ke padhne ke baad bhi. Yahi log ki khaasiyat hai.`,
    `**Redis Streams Kafka nahi:** replication, partition rebalancing, ISR, zookeeper/KRaft, throughput sab alag. Mera **XADD pipelined 89,968 msg/s** sirf Redis ka number, Kafka ka nahi, aur pika wale non-pipelined number se **seedha tulna na karo.**`,
    `**Galtiyan:** (1) **Partition count baad me badalna aur key-ordering tootna.** (2) **Hot key se ek partition bhari.** (3) **Offset auto-commit par bharosa kar ke msg khona.** (4) **Retention ke baad replay ki umeed.** (5) **Redis Streams ke numbers ko Kafka ka maan lena.**`
  ],
  code:{demo:false, src:`# Kafka NOT run (tarball download blocked). Analog: Redis 7.0.15 Streams, 4 partition-streams by hash(key)%4
# per-key order violations in stored log: 0 | pending after consumer crash: 100 (claimed by c2) | replay by new group: 840 entries
# XADD MAXLEN ~5000 after 20000 writes: length 5000 (approximate)
XADD t:0 MAXLEN ~ 5000 * k 17 s 3
XGROUP CREATE t:0 g1 0
XREADGROUP GROUP g1 c1 COUNT 50 STREAMS t:0 >
XAUTOCLAIM t:0 g1 c2 0 0-0`, note:NOTE},
  mistakes:[
    `**Redis Streams ko Kafka maan lena.** Wo sirf concept ka analog; replication aur rebalancing alag cheez hai.`,
    `**Partition ki sankhya badalna bina socche.** Key ka hash badal jaata aur per-key order tootta (theory).`],
  quiz:[
    {q:`Kafka me msg padhne ke baad mitta?`, a:`**Nahi; retention tak log me rehta, har group apna offset rakhta.**`},
    {q:`Ek key ka order kaise bachta?`, a:`**Key se hamesha ek hi partition; partition ke andar order pakka.**`}],
  recap:`Register analogy, topic-partition, key, group, offset, retention, compaction, analog test, crash-claim, replay, farq, galtiyan.`,
  can:[`Topic, partition, group, offset samjha sakte ho.`, `Log aur queue ka farq bata sakte ho.`]},

{ i:3, icon:'swap', title:'Kafka vs RabbitMQ — durability, replay, throughput, ordering guarantees',
  hook:`Dono "queue" kehlate par soch alag: RabbitMQ **smart broker, chhote kaam ka ticket** (ack ke baad msg gaya); Kafka **lamba register jise sab padh sakte**. Asli RabbitMQ: **100 msg ack se padhne ke baad dobara padhne layak msg 0.** Asli Redis Streams (Kafka analog): **naya group 840 entries dobara padh paaya.** **Ordering test me 1 queue/1 consumer, 4 competing consumers, key-partitioned 4 queue, teeno me per-key order violation 0** (mere test me; ye ye nahi kehta ki competing consumers hamesha order rakhte).`,
  points:[
    `**Disclaimer:** **Kafka maine nahi chalaya.** Neeche ke "Kafka" daave theory/docs se hain (verify karo); asli numbers RabbitMQ aur Redis Streams ke hain.`,
    `**Durability/retention:** RabbitMQ me msg ack ke baad **gaya.** Kafka me retention tak rehta. **Asli RabbitMQ: sab ack ke baad dobara padhne layak 0.**`,
    `**Replay:** RabbitMQ me purana msg dobara padhna asaan nahi (dobara bhejna padta). Log-model me naya consumer **shuru se** padh sakta; **Redis Streams analog: naye group ne 840 entries dobara padhi.**`,
    `**Routing:** RabbitMQ ka **exchange/binding** bahut lacheela (topic, headers). Kafka me routing sirf topic + key-partition (theory).`,
    `**Consumer model:** RabbitMQ me broker msg **push** karta, ack/prefetch se rok-tok. Kafka me consumer **pull** karta apni raftaar se (theory).`,
    `**Throughput (asli, sirf RabbitMQ):** pika client me **publish ~38,000-42,000 msg/s, consume auto_ack 60,739/s.** Kafka ka koi number mere paas **nahi**; internet ke "millions/s" daave verify karo, hardware par nirbhar.`,
    `**Ordering (asli):** 3000 msg, 50 keys, har key ke 60 msg, variable processing time. **1 queue 1 consumer: 0; 1 queue 4 competing consumers: 0; key%4 se 4 queue har ek ka ek consumer: 0 violations.**`,
    `**Ye test kya nahi kehta:** competing consumers me 0 aana **order ki guarantee nahi.** Sirf ye run bach gaya. Theory: redelivery ya prefetch me kai consumers ke saath order toot sakta; mera test wo tootna **dikha nahi paya.** Safe tareeka: **key se ek hi consumer.**`,
    `**Kab RabbitMQ:** kaam ka ticket (task queue), complex routing, kam-medium volume, turant ack/retry.`,
    `**Kab Kafka-jaisa log:** event history, replay, kai alag consumer groups, analytics, bahut zyada volume (theory, verify karo).`,
    `**Kharcha:** Kafka chalana bhaari (cluster, partitions). RabbitMQ halka. Chhote system ko Kafka ki zaroorat aksar nahi (meri rai, naapi hui nahi).`,
    `**Galtiyan:** (1) **"Kafka tez hai" ko bina napey maan lena.** (2) **Competing consumers ke saath order ki umeed.** (3) **Task queue ke liye bhaari log-system lagana.** (4) **Replay chahiye par ack-wali queue chunna.** (5) **Mere RabbitMQ numbers ko Kafka par laagu karna.**`
  ],
  code:{demo:false, src:`# Real: RabbitMQ 3.12.1 + Redis 7.0.15 Streams (Kafka NOT run)
# after consuming+acking 100 msgs, re-readable in RabbitMQ: 0 | new Redis Streams group replayed 840 entries
# ordering (3000 msgs, 50 keys): 1q/1c 0 viol | 1q/4 competing 0 viol | key%4 -> 4 queues 0 viol
# NOTE: 0 violations with competing consumers is NOT a guarantee; only this run`, note:NOTE},
  mistakes:[
    `**Competing consumers me order ki guarantee maan lena.** Mere run me 0 aaya par wo guarantee nahi.`,
    `**Kafka numbers RabbitMQ se utha lena.** Maine Kafka nahi chalaya.`],
  quiz:[
    {q:`Replay kiske paas aasaan?`, a:`**Log-model (Kafka-jaisa); RabbitMQ me ack ke baad msg gaya.**`},
    {q:`Ek key ka order kaise surakshit?`, a:`**Key se ek hi consumer/partition tak.**`}],
  recap:`Disclaimer, durability, replay, routing, push/pull, throughput, ordering test, test ki seema, kab kaun, kharcha, galtiyan.`,
  can:[`Kafka aur RabbitMQ ka soch ka farq bata sakte ho.`, `Kaam ke hisaab se sahi chun sakte ho.`]},

{ i:4, icon:'swap', title:'At-most-once, at-least-once, exactly-once delivery semantics',
  hook:`Teen vaade: **at-most-once** (zyada se zyada ek baar, kho sakta), **at-least-once** (kam se kam ek baar, duplicate ho sakta), **exactly-once** (bilkul ek baar; sachmuch mushkil). Mere apne Python simulation (N=2000, 5% consumer crash) me: **at-most-once: 120 crash, 1880 effect, 120 lost, 0 duplicate; at-least-once: 122 crash, 2122 effect, 2000 distinct, 0 lost, 122 duplicate; at-least-once + idempotent consumer: 2000 effect, 0 lost, 0 duplicate.**`,
  points:[
    `**Analogy:** courier. At-most-once: **ek hi koshish**, nahi mila to gaya. At-least-once: **tab tak bhejo jab tak receipt na mile**, kabhi do baar pahunch sakta. Exactly-once: ek hi baar pahunche, jo network par pakka karna mushkil hai.`,
    `**At-most-once:** consumer pehle ack kare, phir kaam kare. Beech me crash to **kaam hua hi nahi.** Mere simulation me 120 crash = **120 lost.**`,
    `**At-least-once:** consumer pehle kaam kare, phir ack. Beech me crash to msg dobara aata aur **kaam do baar.** Simulation me 122 crash = **122 duplicate, 0 lost.**`,
    `**Ye do vaade ek hi sikke ke do pehlu hain:** ack kaam se pehle ya baad. Beech ka crash ya to loss deta ya duplicate.`,
    `**Exactly-once ka sach:** network par "bilkul ek baar" bheja nahi ja sakta; sender ko pata nahi ack kho gaya ya msg. Isliye **asli rasta: at-least-once + idempotent consumer = effectively-once.**`,
    `**Idempotent consumer (mera test):** processed msg ID ka **seen-table**; dobara aaye to skip. Simulation: **122 crash par bhi 2000 effect, 0 lost, 0 duplicate.**`,
    `**Seen-table ki shart:** ID check aur kaam **ek hi transaction** me (nahi to beech me crash phir wahi galti). Mere toy model me ye atomic maana gaya, **asli system me alag se dekho.**`,
    `**Kafka ka "exactly-once":** idempotent producer + transactions ke zariye kuch daayron me deta (docs ka daava). **Maine Kafka nahi chalaya, verify karo.** Aur ye bahar ke systems (email bhejna) tak nahi jaata.`,
    `**Ye mera toy simulation hai:** crash ko random 5% rakha, N=2000, ek consumer. Asli broker, network loss, ack kho jaana, kai consumers sab alag. Taaki seekh dikhe, numbers poora sach nahi.`,
    `**Kaun kab:** metrics/logs jahan kuch kho jaaye to chalega: at-most-once. Paisa/order: **at-least-once + idempotency.** Idempotent na ban sake aisa kaam (email) par dhyan: duplicate ka asar sochna.`,
    `**Retry ke saath chaabi:** idempotency key (payment id) rakho taaki retry se double charge na ho.`,
    `**Galtiyan:** (1) **"Exactly-once" ko bina sharton ke maan lena.** (2) **At-least-once me idempotency na rakhna.** (3) **Seen-table aur kaam alag transactions me.** (4) **Ack kaam se pehle kar dena aur loss na sochna.** (5) **Toy simulation ke numbers ko asli maan lena.**`
  ],
  code:{demo:false, src:`# My own Python simulation (toy model), N=2000, 5% consumer crash between work and ack
# at-most-once : crashes 120 -> effects 1880, lost 120, duplicates 0
# at-least-once: crashes 122 -> effects 2122, distinct 2000, lost 0, duplicates 122
# + idempotent consumer (seen-table, atomic with the work): crashes 122 -> effects 2000, lost 0, duplicates 0
if msg.id in seen: ack(msg); return
with tx(): do_work(msg); seen.add(msg.id)
ack(msg)`, note:NOTE},
  mistakes:[
    `**Exactly-once ko jaadu maan lena.** Asli rasta at-least-once + idempotent consumer.`,
    `**Seen-table ko kaam se alag transaction me rakhna.** Beech ka crash phir duplicate ya loss.`],
  quiz:[
    {q:`At-least-once ka khatra?`, a:`**Duplicate; isliye consumer idempotent hona chahiye.**`},
    {q:`Practical exactly-once kaise?`, a:`**At-least-once + idempotent consumer (seen-table, kaam ke saath ek transaction).**`}],
  recap:`Courier analogy, at-most, at-least, sikka, exactly-once sach, idempotent, seen-table, Kafka, toy sim, kab kaun, chaabi, galtiyan.`,
  can:[`Teen delivery semantics ke farq bata sakte ho.`, `Idempotent consumer ka design samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
