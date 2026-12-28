// Extra depth for Stage 2.1 · Chapter 1 (Node.js Core) · topics 8-11 (keyed by slug)
module.exports = {
'streams-pipe-pipeline': {
  deep:[
    ['Paani ka nal vs balti', `**Balti** me poora paani pehle bharte ho, phir uthate ho (poori file memory me). **Nal** me paani **bahta rehta** hai aur tum **jitna chahiye utna** lete ho. Stream wahi nal hai. **Memory kam, shuruaat jaldi**, chahe file **2 GB** ki ho.`],
    ['Backpressure ek asli samasya hai', `Agar **padhna tez** aur **likhna dhima** ho, to beech me data **memory me jama** hota jata hai. Stream isliye [[write()]] se **false** lautata, matlab "ruko". [[pipe]] aur [[pipeline]] ye **khud sambhalte**. Haath se likho to [[drain]] event ka intezaar karna padta.`]],
  compare:{title:'pipe vs pipeline', head:['Pehlu','readable.pipe(w)','stream/promises pipeline'], rows:[
    ['Backpressure','Sambhalta hai','Sambhalta hai'],
    ['Error handling','Har stream par alag','Ek jagah, promise reject'],
    ['Safai (destroy)','Khud nahi hoti','Khud hoti hai'],
    ['Kab','Chhote quick scripts','Production code']]},
  before:[['buffer-binary-data','Chunks asal me Buffer hote.'],['async-await','pipeline await ke saath chalta.']],
  after:[['eventemitter','Streams EventEmitter par bane hain.'],['file-uploads-multer','File upload/download me streams ka use.']] },

'eventemitter': {
  deep:[
    ['Doorbell ka tareeka', `Ghar me **doorbell** bajti hai, aur **jo bhi sun raha** ho wo uthta hai. Bajane wale ko pata nahi ki **kaun sun raha**. EventEmitter bhi aisa hi hai: [[emit]] karne wala **listeners ko jaanta nahi**. Isse code **alag-alag hisso me** bantta, aur **jodna aasaan** hota.`],
    ['emit sync hai', `[[emit]] **seedhe turant** saare listeners chalata, aur unke khatam hone ke baad hi aage badhta. Ye **async nahi** hai. Isliye ek **dhima listener** poore flow ko **rok** sakta. Peeche kaam karna ho to listener ke andar [[setImmediate]] ya promise use karo.`]],
  compare:{title:'on vs once vs off', head:['Pehlu','on','once','off / removeListener'], rows:[
    ['Kitni baar chalega','Har emit par','Sirf ek baar','Hat gaya'],
    ['Kab hatta','Haath se','Khud, pehle emit ke baad','Turant'],
    ['Function reference','Chahiye agar hatana ho','Zaroori nahi','Wahi chahiye jo on me diya'],
    ['Kab','Lagataar events','Ek baar ka signal','Safai, leak se bachna']]},
  before:[['callbacks','Listener ek callback hi hai.'],['closures','Listener closure ke saath state yaad rakhta.']],
  after:[['streams-pipe-pipeline','Streams EventEmitter hain.'],['child-process','child process bhi events bhejta.']] },

'crypto-module': {
  deep:[
    ['Teen alag cheezein', `**Encoding** (base64) sirf **roop badalna** hai, koi raaz nahi. **Hashing** ek **ek-tarfa** fingerprint hai, wapas nahi aata. **Encryption** **chaabi se** band karta aur **chaabi se hi** kholta. Inhe **mix** karna security ki sabse aam galti hai.`],
    ['Apna crypto mat banao', `Naya algorithm, ya **kisi purane algorithm ko apne tareeke se jodna**, aksar **tootta** hai. Sirf **Node ke diye hue, mashhoor tareeke** (sha256, scrypt, aes-256-gcm) use karo, aur **chaabi kabhi code me** nahi.`]],
  compare:{title:'Encode vs Hash vs Encrypt', head:['Pehlu','Encode','Hash','Encrypt'], rows:[
    ['Wapas mil sakta?','Haan, bina chaabi','Nahi','Haan, chaabi se'],
    ['Chaabi','Nahi','Nahi (HMAC me haan)','Haan'],
    ['Kaam','Data ka roop badalna','Fingerprint, jaanch','Data chhupana'],
    ['Udaharan','base64','sha256, scrypt','aes-256-gcm']]},
  before:[['buffer-binary-data','Hash aur random bytes Buffer me aate.'],['process-object','Secret chaabi process.env se aati.']],
  after:[['dotenv-env-files','Chaabi aur secrets ko surakshit rakhna.'],['password-hashing-bcrypt','Login aur webhook me hash/HMAC ka asli use.']] },

'child-process': {
  deep:[
    ['Naya process matlab naya ghar', `**Child process** ka **apna alag memory aur dimaag** hota hai. Wo **crash** ho jaye to tumhara main program **bacha** rehta. Isliye **bhari ya jokhim** kaam ke liye achha hai. Par **naya process banana mehnga** hai, har request par mat banao.`],
    ['User input ko kabhi command me mat jodo', `[[exec('convert ' + fileName)]] me agar user [[a.png; rm -rf x]] jaisa naam de to **shell dono commands chala deta**. Isliye **[[execFile]] ya [[spawn]] me arguments ka array** do. Tab **har argument ek hi cheez** maani jaati, command nahi.`]],
  compare:{title:'exec vs execFile vs spawn vs fork', head:['Pehlu','exec','execFile','spawn','fork'], rows:[
    ['Shell','Haan','Nahi','Nahi (default)','Nahi'],
    ['Output','Buffer, ek saath','Buffer, ek saath','Stream','Message + stream'],
    ['Bada output','Dikkat (maxBuffer)','Dikkat (maxBuffer)','Theek','Message se'],
    ['Kab','Chhota, trusted command','Safe single program','Bada ya lagataar output','Node script, baat-cheet']]},
  before:[['process-object','Child ka bhi apna pid aur exit code.'],['eventemitter','Child events (close, exit) EventEmitter se.']],
  after:[['worker-threads','Process ke bajaye thread kab behtar.'],['cluster-module','fork par bana cluster.']] },
};
