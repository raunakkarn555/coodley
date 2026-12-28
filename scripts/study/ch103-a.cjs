// Stage 7.2 · Chapter c7-2-5 Network Security & Troubleshooting · topics 0-4
const NOTE = 'Asli maine (Linux VM kernel 6.18.44-fc, root, Python 3.13 + cryptography 50.0.1, OpenSSH (apt se install kiya), iptables, ip netns labs): firewall lab do namespaces me (DROP vs REJECT vs band port, default-deny + stateful ESTABLISHED rule, bina state rule ke client par outbound connect fail, counters), crypto Python se (SHA-256 avalanche, HMAC, AES-256-GCM tamper, Ed25519 signature, RSA-OAEP, password hashing ka time), apna sshd 127.0.0.1:2222 par apni host key aur ek throwaway user labuser ke saath (key auth, galat key, password band, 644 key file ka warning, known_hosts, host key badalne ka warning, -L/-R/-D forwarding, AllowTcpForwarding no), packet capture se: ssh port par plaintext 0 packets jabki app port par plaintext dikha; sandbox proxy (HTTPS_PROXY) ke CONNECT 403 ka asli udaharan. Sab kuch mere apne alag namespaces/127.0.0.1 par; kisi asli host par koi scan, spoofing, ARP poisoning, flood ya attack maine nahi chalaya. Mere setup bug: labuser account pehle locked tha (!), isliye pehla key login fail hua, usermod -p * se theek kiya. WireGuard is kernel me nahi chala (Unknown device type), isliye VPN asli nahi. Nahi chalaya: cloud security groups/NACL, DDoS, MITM/ARP spoof, Cloudflare Tunnel, real judge. "Verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'shield', title:'CIA triad and common attacks — MITM, DoS, DDoS, spoofing, sniffing',
  hook:`Security ke 3 lakshya: **Confidentiality** (sirf haqdar padhe), **Integrity** (badla na jaye), **Availability** (chalta rahe). **Maine koi attack nahi chalaya; sirf bachav ke asli saboot dekhe. Capture me ek request ke liye: plain HTTP ka text "new visitor" app port par 4 packets me dikha, jabki SSH tunnel ke port 2222 par 0 packets me. SHA-256 me 1 digit badalne par 256 me se 133 bit badal gaye; AES-GCM me 1 bit badalne par InvalidTag.**`,
  points:[
    `**Analogy:** bank ka locker: kisi aur ko dikhe nahi (C), kaagaz badle nahi (I), jab chahein khule (A).`,
    `**Confidentiality (asli):** plain HTTP request ka "new visitor" text wire par 4 packets me padha ja sakta; ssh tunnel ke 2222 par ek me bhi nahi (mere capture ke 4 aur 0).`,
    `**Integrity (asli):** SHA-256("pay Ravi 100 rupees") vs "...900...": 256 me se 133 bit alag; HMAC tampered message par verify False; AES-GCM 1 bit badla to InvalidTag.`,
    `**Availability (asli, mere apne lab me):** firewall DROP lagane par client ko 3.004 s tak koi jawab nahi (timeout): wahi asar jo flood se hota, par ye flood nahi.`,
    `**Sniffing (theory):** shared network par doosre ka plain traffic padhna; bachav: TLS/SSH; maine sirf apne loopback par capture kiya.`,
    `**MITM (theory):** beech me baithkar badalna; bachav: certificate/host-key check. Asli saboot: SSH ne host key badalne par "REMOTE HOST IDENTIFICATION HAS CHANGED" warning di (agle page par).`,
    `**Spoofing (theory):** jhootha source (IP/ARP/DNS); maine koi spoofing ya ARP poisoning nahi chalayi.`,
    `**DoS/DDoS (theory):** ek ya kai machines se bhaari traffic; bachav: rate limit, CDN, filtering. Maine flood nahi chalaya (v118 me sirf apne backlog ka chhota test).`,
    `**Sandbox ka udaharan (asli):** is VM ke bahar ke HTTPS ko ek trusted proxy beech me kholta hai (issuer Anthropic Egress Gateway CA): trusted CA kisi bhi naam ka cert bana sakta, yahi MITM ka kaaran jo yahan vaidh hai.`,
    `**Defense in depth:** ek upay par nirbhar nahi: encryption + authentication + firewall + updates.`,
    `**Nahi chalaya:** asli MITM/ARP spoof/DDoS, intrusion detection. Mere kisi test ne asli host ko nishana nahi banaya. **Verify karo.**`,
    `**Galtiyan:** (1) **Sirf encryption ko poori suraksha maanna.** (2) **Availability ko security ka hissa na maanna.** (3) **Apne lab ke test ko asli attack ka sabut maanna.** (4) **Kisi asli server par "test" karna (galat aur kanooni dikkat).**`],
  code:{demo:false, src:`# My captures/tests (own lab only)
curl via ssh -L forward: packets containing plaintext "new visitor": ssh port 2222: 0 | app port 9100: 4 | forwarded port 18081: 2
sha256("pay Ravi 100 rupees") vs "...900...": 133 of 256 bits differ
HMAC tampered -> False ; AES-256-GCM 1 bit flipped -> InvalidTag
# No attack was run (no spoofing, ARP poisoning, flood, scan)`, note:NOTE},
  mistakes:[
    `**Sirf encryption ko poori suraksha maanna.** Authentication aur firewall bhi chahiye.`,
    `**Kisi asli server par attack ka "test" karna.** Sirf apne lab me.`],
  quiz:[
    {q:`CIA ka poora naam?`, a:`**Confidentiality, Integrity, Availability.**`},
    {q:`Mere capture me plaintext kahan dikha aur kahan nahi?`, a:`**App port par dikha (4 packets); ssh port 2222 par nahi (0).**`}],
  recap:`Locker analogy, C, I, A, sniffing, MITM, spoofing, DoS, sandbox udaharan, defense in depth, nahi chalaya, galtiyan.`,
  can:[`CIA triad samjha sakte ho.`, `Hamlon aur bachav ka mel bata sakte ho.`]},

{ i:1, icon:'ban', title:'Firewalls — stateless vs stateful, security groups, NACLs',
  hook:`Firewall niyam se tay karta kaun sa packet jaye. **Stateless** har packet akela dekhta; **stateful** connection yaad rakhta. **Mere lab (iptables): port 8000 par DROP: client 3.004 s timeout; REJECT tcp-reset: turant "connection refused"; band port: turant refused. Default-deny + "ESTABLISHED allow" + "NEW sirf 8000": 8000 connected, 8001 timeout (3.003 s). Client par default-deny INPUT aur koi state rule nahi: apna outbound connect hi fail (timeout), kyunki jawab ke packet gira diye gaye.**`,
  points:[
    `**Analogy:** gate par guard: sirf suchi wale (stateless) vs jo andar gaya uske saathi ko bhi pehchanta (stateful).`,
    `**DROP (asli):** port 8000 par DROP: client 3.004 s baad TimeoutError; counter: 3 packets, 180 byte (SYN aur retransmit).`,
    `**REJECT (asli):** tcp-reset ke saath: ConnectionRefusedError 0.000 s: turant pata.`,
    `**Band port (asli):** koi firewall nahi, par koi sun nahi raha: wahi turant "refused".`,
    `**Seekh:** timeout = packet gira (firewall/rasta); refused = pahunch gaya par koi sun nahi raha.`,
    `**Stateful (asli):** INPUT DROP + ctstate ESTABLISHED,RELATED accept + 8000 NEW accept: 8000 connected 0.000 s, 8001 timeout 3.003 s; counters: 2 pkts established, 1 pkt new.`,
    `**Bina state ke (asli):** client par INPUT DROP aur koi allow nahi: outbound connect 3.003 s timeout (SYN-ACK gira diya gaya).`,
    `**Stateless tareeka (asli):** sirf "sport 8000 allow" jodne par connect chala: par ye niyam source port 8000 wale har packet ko andar aane deta (theory; maine unsolicited packet nahi bheja).`,
    `**Stateful return rule (asli):** ESTABLISHED allow: dono ports (8000, 8001) par connect chala, 4 packets match.`,
    `**Security group vs NACL (theory, maine cloud nahi chalaya):** cloud me security group aam taur par stateful, NACL stateless; verify karo.`,
    `**Mera tool:** iptables (nft backend; nft list tables me table ip filter dikha); conntrack table ka /proc/net/nf_conntrack present.`,
    `**Galtiyan:** (1) **Timeout aur refused ko ek maanna.** (2) **Stateless niyam me return traffic bhoolna.** (3) **Niyamon ka order na dekhna (pehla match jeetta).** (4) **Default allow chhodkar sirf kuch block karna.**`],
  code:{demo:false, src:`# My netns lab (client 10.7.0.1 -> server 10.7.0.2)
DROP dpt:8000        -> port 8000: TimeoutError after 3.004 s   (counter 3 pkts 180 B)
REJECT tcp-reset     -> ConnectionRefusedError after 0.000 s ; closed port 9999 -> refused 0.000 s
server INPUT DROP + ESTABLISHED,RELATED + 8000 NEW -> 8000 connected ; 8001 TimeoutError 3.003 s
client INPUT DROP, no state rule -> outbound 8000 TimeoutError 3.003 s ; + sport 8000 allow -> connected ; + ESTABLISHED rule -> 8000 and 8001 connected`, note:NOTE},
  mistakes:[
    `**Timeout aur refused ko ek maanna.** Timeout = gira; refused = band port.`,
    `**Stateless me return traffic bhoolna.** Mere client ka connect isi se fail hua.`],
  quiz:[
    {q:`Port par koi sun nahi raha to client ko kya milta?`, a:`**Turant connection refused (mere test me 0.000 s); DROP me timeout.**`},
    {q:`Stateful firewall kya yaad rakhta?`, a:`**Chalu connections (ESTABLISHED), isliye jawab ke packet bina alag niyam ke jaate.**`}],
  recap:`Guard analogy, DROP, REJECT, band port, seekh, stateful, bina state, stateless tareeka, stateful return, SG/NACL, tool, galtiyan.`,
  can:[`Stateless aur stateful firewall me fark bata sakte ho.`, `Timeout aur refused ka matlab samjha sakte ho.`]},

{ i:2, icon:'layers', title:'VPN, proxy and reverse proxy differences',
  hook:`**Forward proxy** client ki taraf se bahar jata; **reverse proxy** server ke aage baithta; **VPN** poora traffic ek surakshit tunnel se bhejta. **Asli udaharan is VM ka: HTTPS_PROXY=http://127.0.0.1:40947 hai; example.com par curl ko "CONNECT tunnel failed, response 403" mila (proxy ne roka), pypi.org chala par cert proxy ka tha. Mera nginx reverse proxy (pichhle chapter) backend ko X-Forwarded-For deta tha. WireGuard maine nahi chalaya: "ip link add type wireguard" par "Unknown device type".**`,
  points:[
    `**Analogy:** forward proxy = aapka secretary jo aapki taraf se bahar baat karta; reverse proxy = company ka reception; VPN = alag surakshit sadak.`,
    `**Forward proxy (asli):** is sandbox me HTTPS_PROXY set; curl pehle proxy ko "CONNECT host:443" bhejta (tunnel maangta).`,
    `**Proxy ka niyam (asli):** example.com aur google.com par CONNECT 403: proxy ne block kiya; pypi.org par chala.`,
    `**TLS ka asar (asli):** proxy beech me TLS kholta: pypi.org ke cert ka issuer proxy ka (Anthropic Egress Gateway CA).`,
    `**Reverse proxy (asli, pichhle chapter):** mera nginx: backend ne X-Forwarded-For=127.0.0.1 aur Host=coodley.test dekha; cache aur load balancing bhi yahi.`,
    `**Fark (seekh):** forward proxy client ko chhupa/niyam lagata; reverse proxy server ko chhupa/bachata.`,
    `**VPN (theory):** device aur VPN server ke beech encrypted tunnel, poora traffic usi se; IP aur raasta badalta.`,
    `**VPN mera check (asli):** ip link add type wireguard -> "Unknown device type": is kernel me WireGuard nahi; maine koi VPN nahi chalaya.`,
    `**Poor-man's proxy (asli):** ssh -D SOCKS5 tunnel se curl --socks5-hostname ne mere backend ka jawab diya (agle SSH page par).`,
    `**Kaun kya dekhta:** proxy HTTP dekh sakta (ya TLS kholne par), VPN provider sab dekh sakta (theory).`,
    `**Nahi chalaya:** asli VPN (WireGuard/OpenVPN), transparent proxy, SOCKS authentication. **Verify karo.**`,
    `**Galtiyan:** (1) **Proxy aur reverse proxy ko ek maanna.** (2) **VPN ko anonymity ki guarantee maanna.** (3) **Proxy ke TLS cert ko asli site ka maanna.** (4) **Proxy ke block ko "site down" maanna.**`],
  code:{demo:false, src:`# This sandbox (forward proxy): HTTPS_PROXY=http://127.0.0.1:40947
curl https://example.com -> curl: (56) CONNECT tunnel failed, response 403
pypi.org: issuer O=Anthropic, CN=Egress Gateway SDS Issuing CA (proxy's cert, not pypi's)
# My nginx reverse proxy: backend saw X-Forwarded-For=127.0.0.1 Host=coodley.test
ip link add wgtest type wireguard -> Error: Unknown device type.   (no VPN run)`, note:NOTE},
  mistakes:[
    `**Proxy aur reverse proxy ko ek maanna.** Ek client ki taraf, doosra server ki.`,
    `**VPN ko poori anonymity maanna.** VPN provider sab dekh sakta.`],
  quiz:[
    {q:`Mere sandbox me proxy ne example.com par kya diya?`, a:`**CONNECT tunnel failed, response 403.**`},
    {q:`Reverse proxy kis taraf baithta?`, a:`**Server ke aage (client ko backend ke badle ye dikhta).**`}],
  recap:`Secretary/reception analogy, forward proxy, proxy niyam, TLS ka asar, reverse proxy, fark, VPN, mera check, SOCKS, kaun kya dekhta, nahi chalaya, galtiyan.`,
  can:[`Teeno ka fark bata sakte ho.`, `Meri seema bata sakte ho.`]},

{ i:3, icon:'lock', title:'Symmetric vs asymmetric encryption, hashing, digital signatures',
  hook:`**Symmetric** (ek hi chaabi, tez), **asymmetric** (public/private jodi, dheema), **hash** (ek-tarfa fingerprint), **signature** (private se sign, public se verify). **Mere asli numbers: AES-256-GCM me 11 byte ka note 27 byte bana (11 + 16 tag); RSA-2048 sirf chhota data (300 byte nahi) seedha; Ed25519 signature 64 byte, 1 akshar badalne par InvalidSignature. Password hash: plain SHA-256 ~2.2 million/s vs PBKDF2 (600,000 iterations) 0.096 s aur scrypt 0.089 s per password.**`,
  points:[
    `**Analogy:** symmetric = ek chaabi se tala band/khole; asymmetric = letterbox (koi bhi daale, sirf maalik nikaale); hash = fingerprint; signature = muhar.`,
    `**Symmetric (asli):** AES-256-GCM: plaintext 11 B -> ciphertext+tag 27 B (16 byte tag); 1 bit badla to InvalidTag; galat chaabi par InvalidTag.`,
    `**Asymmetric (asli):** RSA-2048 OAEP: ciphertext 256 B; chhota "session key bytes" decrypt hua; 300 byte seedha encrypt nahi hua ("Encryption failed").`,
    `**Isliye hybrid:** asymmetric se chaabi tay, symmetric se data (TLS ka tareeka).`,
    `**Hash (asli):** SHA-256 hamesha 32 byte (1 byte aur 1 MB dono par); 1 akshar badalne par 133 of 256 bit alag.`,
    `**HMAC (asli):** chaabi wala hash: sahi message True; badla hua False.`,
    `**Digital signature (asli):** Ed25519: signature 64 byte; invoice 5000 -> 9000 badalne par InvalidSignature.`,
    `**Password hashing (asli, mera VM):** plain SHA-256 ~2,235,194 hashes/s; PBKDF2-SHA256 600,000 iterations 0.096 s; scrypt (N=2^15, r=8, p=1) 0.089 s per password.`,
    `**Salt (asli):** same password, alag salt: alag hash (08a86fd0... vs ebd4d931...).`,
    `**Seekh:** password ke liye jaan-boojhkar dheema hash; tez hash se attacker ko ginti sasti.`,
    `**Nahi chalaya:** key rotation, certificate pinning, GPU cracking, bcrypt/argon2 (library nahi mili). **Verify karo.**`,
    `**Galtiyan:** (1) **Hash ko encryption maanna (ulta nahi hota).** (2) **Password ko plain SHA-256 se store karna.** (3) **RSA se bada data seedha encrypt karna.** (4) **Signature aur encryption ko ek maanna.**`],
  code:{demo:false, src:`# My Python (cryptography, hashlib)
AES-256-GCM: 11 B -> 27 B ; bit flip -> InvalidTag ; wrong key -> InvalidTag
RSA-2048 OAEP: ct 256 B ; 300 B direct -> Encryption failed
sha256: 133/256 bits differ for 100 vs 900 ; HMAC tamper -> False
Ed25519: sig 64 B ; tampered -> InvalidSignature
plain sha256 2235194/s ; PBKDF2 600000 iter 0.096 s ; scrypt 2^15 0.089 s`, note:NOTE},
  mistakes:[
    `**Password ko plain SHA-256 se store karna.** Mere VM par 2.2 million/s: bahut tez.`,
    `**Hash ko encryption maanna.** Hash ulta nahi hota.`],
  quiz:[
    {q:`Password ke liye tez hash kyun bura?`, a:`**Attacker bhi tez ginti kar sakta (mere VM par ~2.2 million/s vs PBKDF2 0.096 s per password).**`},
    {q:`Signature me message badalne par?`, a:`**Verify fail (mere test me InvalidSignature).**`}],
  recap:`Chaabi/letterbox analogy, symmetric, asymmetric, hybrid, hash, HMAC, signature, password hashing, salt, seekh, nahi chalaya, galtiyan.`,
  can:[`Symmetric aur asymmetric ka fark bata sakte ho.`, `Password hashing ki zaroorat samjha sakte ho.`]},

{ i:4, icon:'keyboard', title:'SSH — key pairs, known_hosts, port forwarding',
  hook:`SSH me server ki pehchan **host key** se aur aapki **key pair** se. **Maine asli OpenSSH chalaya (apna sshd 127.0.0.1:2222, throwaway user labuser). Key login: "logged in as labuser". Galat key: "Permission denied (publickey,keyboard-interactive)". Key file 644 kiya: "UNPROTECTED PRIVATE KEY FILE!" warning. Server ki host key badli: "REMOTE HOST IDENTIFICATION HAS CHANGED!". Port forwarding -L, -R, -D teeno chale; ssh port 2222 par plaintext 0 packets.**`,
  points:[
    `**Analogy:** apka pehchan-patra (private key) aur building ka pehchana hua guard (host key): dono ko ek-dusre ko pehchanna.`,
    `**Key pair (asli):** ssh-keygen ed25519: public key "ssh-ed25519 AAAAC3...", fingerprint SHA256:W+DRKHpJ... (ED25519, 256 bit); private key file -rw------- (600).`,
    `**authorized_keys (asli):** server ne public key rakhi; key se login chala (SSH_CONNECTION=127.0.0.1 45994 127.0.0.1 2222).`,
    `**Galat key (asli):** Permission denied (publickey,keyboard-interactive).`,
    `**Password band (asli):** password-only try karne par bhi wahi Permission denied: server ne password band kiya tha.`,
    `**644 key file (asli):** "WARNING: UNPROTECTED PRIVATE KEY FILE!": ssh ne wo key use nahi ki.`,
    `**known_hosts (asli):** pehle connect par server ki host key save (hashed entry, |1|...); agli baar match hone par chup-chap.`,
    `**Host key badli (asli):** naya sshd naye host key ke saath: "REMOTE HOST IDENTIFICATION HAS CHANGED!... man-in-the-middle attack" aur "Host key verification failed"; fingerprints HQQd6n... vs LiHPCv...`,
    `**Local forward -L (asli):** 127.0.0.1:18081 -> 127.0.0.1:9100 (server ke andar ka app): curl ne jawab paya.`,
    `**Remote forward -R aur dynamic -D (asli):** -R se 19090 par app ka /state mila; -D SOCKS5 se curl --socks5-hostname ne app ka /who diya.`,
    `**Forwarding band (asli):** AllowTcpForwarding no: forward par curl exit 56 (jawab nahi).`,
    `**Mera setup bug:** labuser account "!" se locked tha, isliye pehla key login Permission denied; usermod -p '*' se theek kiya.`,
    `**Galtiyan:** (1) **Private key share karna.** (2) **Host key warning ko dabakar aage badhna.** (3) **Key file ki permission dheeli rakhna.** (4) **-L aur -R ki disha ulti karna.**`],
  code:{demo:false, src:`# My own sshd (127.0.0.1:2222, user labuser, password auth off) + real OpenSSH client
ssh -i client_key ... 'whoami' -> labuser      | ssh-keygen -l: 256 SHA256:W+DRKHpJ... (ED25519)
wrong key -> Permission denied (publickey,keyboard-interactive)
644 key -> WARNING: UNPROTECTED PRIVATE KEY FILE!
new host key -> WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!  Host key verification failed.
-L 18081:127.0.0.1:9100 -> app reachable ; -R 19090 ; -D 11080 (SOCKS5) all worked ; AllowTcpForwarding no -> curl exit 56`, note:NOTE},
  mistakes:[
    `**Host key badalne ki warning ko ignore karna.** Wo MITM ka sanket ho sakti.`,
    `**Private key ki permission dheeli rakhna.** ssh use hi nahi karta.`],
  quiz:[
    {q:`known_hosts kis ke liye?`, a:`**Server ki host key yaad rakhne ke liye, taaki badalne par warning mile.**`},
    {q:`Mere test me 644 key par kya hua?`, a:`**UNPROTECTED PRIVATE KEY FILE warning.**`}],
  recap:`Pehchan-patra analogy, key pair, authorized_keys, galat key, password band, 644, known_hosts, host key badli, -L, -R/-D, forwarding band, mera bug, galtiyan.`,
  can:[`SSH key auth aur known_hosts samjha sakte ho.`, `Port forwarding ke teen roop bata sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));
