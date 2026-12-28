// Stage 2.2 · Chapter c2-2-3 · topics 11-13
module.exports = [
{ i:11, slug:'websockets-ws-socket-io', icon:'activity', title:'WebSockets with ws or Socket.io — rooms, namespaces, broadcasting',
  hook:`Normal HTTP me tum **dukaan par jaakar poochhte** ho, jawab milta, **chale aate** ho. **WebSocket** me **phone call** chalu rehti hai: **dono taraf se** kabhi bhi bol sakte. Chat, live score, cricket ticker, collaborative editor: **server turant** bheje, **bina client poochhe.** **ws** seedhi call, **Socket.io** call ke upar **conference room** jaisi suvidha.`,
  points:[
    `**HTTP ki seema:** HTTP me **client puchhta, server jawab** deta. Server **khud se nahi** bhej sakta. **Live** cheez ke liye pehle **polling** (har second pucho): **bekaar calls**. **WebSocket** me **ek connection khula** rehta; **dono** kabhi bhi **message** bhej sakte. (Sirf **server-se-client** chahiye to **SSE**, pehle dekha; **dono taraf** ho to WebSocket.)`,
    `**Shuruaat (handshake):** WebSocket **ek HTTP request** ([[Upgrade: websocket]]) se shuru, phir **protocol badalta.** Isliye wo **wahi port/server** par chal sakta. Address [[ws://]] ya [[wss://]] (**https ki tarah surakshit**, production me **wss**).`,
    `**ws library (seedhi, halki):** [[new WebSocketServer({ port })]]; [[wss.on('connection', (socket) => { socket.on('message', ...); socket.send(...) })]]. **Bas itna.** Rooms, reconnect, fallback **khud likhne** padte. **Chhote/seedhe kaam** ya **doosre language ke clients** ke liye. Browser me **built-in [[WebSocket]]** class.`,
    `**Socket.io (suvidha wali):** **ws ke upar ek poori library** (apna protocol; **sirf Socket.io client** se baat). **Deta:** **auto-reconnect**, **rooms**, **namespaces**, **acknowledgements**, **fallback.** **Chat/live apps** ke liye **aam pasand.** Par **seedha browser [[WebSocket]]** se nahi judta.`,
    `**Events (Socket.io):** [[socket.emit('chat', data)]] bhejo, [[socket.on('chat', (data) => ...)]] suno. **Naam wale events**, ws ke **ek hi message** se saaf. **Ack:** [[socket.emit('x', d, (reply) => ...)]] (jawab ka call).`,
    `**Rooms:** **connections ka samuh.** [[socket.join('room-7')]], phir [[io.to('room-7').emit('msg', d)]]: **sirf us room** me. **Chat room, ek order ke tracking** me. **Namespaces:** **alag "channel"** ([[io.of('/admin')]]): **alag logic aur permission.**`,
    `**Broadcasting:** [[io.emit()]] **sab** ko; [[socket.broadcast.emit()]] **bhejne wale ko chhod** kar sab ko; [[io.to(room).emit()]] **room** ko. **ws me** [[wss.clients]] par **khud loop** ([[client.readyState === 1]] dekh kar).`,
    `**Suraksha (zaroori):** **Connect par authenticate** karo (token handshake me; [[io.use()]] middleware). **Origin jaancho** (CORS jaisa, **cross-site WebSocket hijacking** se bacho). **Message validate** karo (zod). **Message size/rate seema** do. **wss** use karo. **User ko sirf apne rooms** me join karne do (**server tay kare**, client nahi).`,
    `**Scale ka sach:** WebSocket **stateful** (connection **ek server** par). **Kai servers** ho to **ek server ka message doosre ke clients** tak **nahi** jaata: **Redis adapter** ([[@socket.io/redis-adapter]], **verify karo**) chahiye. **Load balancer** par **sticky session** (Socket.io polling fallback ke liye). **Connections ki seema** bhi.`,
    `**Galtiyan:** (1) **Connect par auth nahi.** (2) **Message validate nahi.** (3) **Client ko room khud chunne dena.** (4) **Kai servers me adapter nahi.** (5) **Disconnect par cleanup** bhoolna. (6) **Sirf server-se-client** chahiye par WebSocket ka bhaari rasta (SSE kaafi tha).`
  ],
  code:{demo:false, src:`const http = require('http');
const { Server } = require('socket.io');
const { io: connect } = require('socket.io-client');

const httpServer = http.createServer();
const io = new Server(httpServer, { cors: { origin: 'http://localhost:5173' } });

// Connect par auth (middleware)
io.use((socket, next) => {
  if (socket.handshake.auth.token === 'demo-token') return next();
  next(new Error('login karo'));
});

io.on('connection', (socket) => {
  socket.on('join', (room) => socket.join(room));                       // room me aao
  socket.on('chat', ({ room, text }) => {
    if (typeof text !== 'string' || text.length > 200) return;          // validate
    io.to(room).emit('chat', { from: socket.id.slice(0, 4), text });    // sirf us room ko
  });
});

httpServer.listen(0, async () => {
  const url = 'http://localhost:' + httpServer.address().port;
  const a = connect(url, { auth: { token: 'demo-token' } });
  const b = connect(url, { auth: { token: 'demo-token' } });
  const c = connect(url, { auth: { token: 'demo-token' } });

  b.on('chat', (m) => console.log('B ne suna:', m.text));
  c.on('chat', () => console.log('C ne suna (nahi aana chahiye)'));      // C doosre room me

  a.emit('join', 'room-7'); b.emit('join', 'room-7'); c.emit('join', 'room-9');
  setTimeout(() => a.emit('chat', { room: 'room-7', text: 'Namaste room-7' }), 200);
  setTimeout(() => { a.close(); b.close(); c.close(); io.close(); }, 600);

  connect(url, { auth: { token: 'galat' } }).on('connect_error', (e) => console.log('bina login:', e.message));
});`, note:`Auth middleware, rooms, validate. Chat sirf room-7 ke logon ko gayi (B), room-9 ke C ko nahi. Galat token par connect_error.`},
  mistakes:[
    `**Connect par authentication na karna.** Koi bhi connection khol kar sab sun/bhej sakta; handshake me token jaancho.`,
    `**Kai servers me Redis adapter na lagana.** Ek server ka message doosre server ke clients tak nahi pahunchta.`],
  quiz:[
    {q:`ws aur Socket.io me mukhya fark kya hai?`, a:`**ws** seedha, halka WebSocket (rooms, reconnect khud). **Socket.io** uske upar library: **rooms, namespaces, auto-reconnect, ack, fallback** deti, par apna protocol hai to **Socket.io client** chahiye.`},
    {q:`Kai servers par Socket.io chalane me kya dikkat aur hal?`, a:`Connection **ek server par** hota, to ek server ka emit **doosre ke clients** tak nahi jaata. **Redis adapter** lagao aur load balancer par **sticky session** rakho.`}],
  recap:`WebSocket ek khula connection hai jisme dono taraf kabhi bhi message (polling ki jagah). ws seedha halka; Socket.io rooms, namespaces, events, auto-reconnect deta. io.to(room).emit se room tak, broadcast se baaki sab. Connect par auth, origin, validate, wss. Kai servers me Redis adapter aur sticky session.`,
  can:[`Socket.io me auth, rooms aur broadcasting wala chhota chat server likh sakte ho.`, `ws vs Socket.io aur WebSocket vs SSE ka farak bata sakte ho.`]},

{ i:12, slug:'graphql-basics-apollo-server', icon:'braces', title:'GraphQL basics — schema, types, queries, mutations, resolvers — Apollo Server',
  hook:`REST me tum **fixed thali** lete ho: **dal, chawal, sabzi, roti** saath me aati, chahe tumhe sirf **dal** chahiye. GraphQL **a-la-carte menu** hai: **"mujhe sirf naam aur email do"**, aur wahi aata. Ek hi URL, tum **bataate** ho kya chahiye, **server wahi** deta. **Apollo Server** ye menu Node me chalata.`,
  points:[
    `**GraphQL kya hai:** API ke liye **query language** aur **runtime.** **Ek hi endpoint** ([[POST /graphql]]); client **query me likhta** kaun se **fields** chahiye, server **wahi shape** lautata. **REST ki do dikkat** door: **over-fetching** (zyada data) aur **under-fetching** (kai calls).`,
    `**Schema (SDL):** **type system**, API ka **contract.** [[type User { id: ID!, name: String!, posts: [Post!]! }]]. [[!]] = **zaroori (null nahi)**, [[[Post]]] = list. Scalars: [[String, Int, Float, Boolean, ID]]. **Schema pehle, code baad me** (schema-first).`,
    `**Query aur Mutation:** [[type Query]] me **padhne** ke entry points ([[user(id)]], [[users]]). [[type Mutation]] me **badalne** wale ([[createPost]]). (REST ke GET aur POST/PUT/DELETE jaisa.) **Subscription** live ke liye (aam kam).`,
    `**Resolvers:** **har field ka function** jo **data lata.** [[Query: { user: (parent, args, context) => db.find(args.id) }]]. **parent** (upar ka object), **args** (query ke arguments), **context** (har request ka shared: **logged-in user**, db). Nested field ([[User.posts]]) ka **alag resolver** ho sakta.`,
    `**Apollo Server:** Node ka **sabse aam GraphQL server.** [[new ApolloServer({ typeDefs, resolvers })]], [[startStandaloneServer]] ya **Express ke saath** ([[expressMiddleware]]). Saath me **Apollo Sandbox** (browser me query try karne ka page). (**verify karo** abhi ka version aur setup, API badli hai.)`,
    `**Client ki taraf se:** [[query { user(id: 1) { name posts { title } } }]]. **Ek request** me user **aur uske posts.** **Variables** alag ([[$id]]) do, **string jodo mat** (injection). **Errors:** GraphQL **aksar HTTP 200** lautata aur **[[errors]] array** deta (REST se alag); **status par nahi, body me dekho.**`,
    `**N+1 samasya:** 10 users ke **posts** ke liye resolver **10 baar DB** jaye (1 + 10). **DataLoader** (**batching + caching**) se **ek query** me. GraphQL me **ye sabse aam performance bug.** (Unit 3 DB me aur.)`,
    `**Suraksha:** **query depth/complexity ki seema** (koi **bahut gehri/bhaari** query bhej kar server bhar de). **Production me introspection** band/soch kar. **Auth context me**, **har resolver par authorization** (sirf endpoint par nahi). **Input validate.** **Rate limit** (cost ke hisaab se).`,
    `**GraphQL vs REST kab:** **GraphQL achha:** **kai alag clients** (web, mobile) ko **alag data**, **gehre judey data**, **tezi se badalta frontend.** **REST achha:** **seedha CRUD**, **caching (HTTP cache)** aasaan, **file upload**, **seekhna aasaan.** **Dono sahi**; **zaroorat par chuno**, trend par nahi.`,
    `**Galtiyan:** (1) **N+1 ignore.** (2) **Query depth seema na lagana.** (3) **Sirf top-level par auth.** (4) **Status code 200 dekh kar safal samajhna** ([[errors]] bhoolna). (5) **Query me string jodna** (variables na use). (6) **Har project me GraphQL** (REST kaafi tha).`
  ],
  code:{demo:false, src:`const { ApolloServer } = require('@apollo/server');

const typeDefs = \`#graphql
  type User { id: ID!, name: String!, posts: [Post!]! }
  type Post { id: ID!, title: String! }
  type Query { user(id: ID!): User }
  type Mutation { addPost(userId: ID!, title: String!): Post! }
\`;

const users = [{ id: '1', name: 'Asha' }];
const posts = [{ id: '10', userId: '1', title: 'Pehla post' }];

const resolvers = {
  Query: { user: (_parent, args) => users.find((u) => u.id === args.id) },
  User: { posts: (user) => posts.filter((p) => p.userId === user.id) },     // nested resolver
  Mutation: {
    addPost: (_p, { userId, title }) => {
      const post = { id: String(posts.length + 10), userId, title };
      posts.push(post);
      return post;
    },
  },
};

(async () => {
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  // Server ko seedha test karo (HTTP ke bina)
  const q = await server.executeOperation({
    query: 'query($id: ID!) { user(id: $id) { name posts { title } } }',
    variables: { id: '1' },                                                  // variables, string nahi
  });
  console.log(JSON.stringify(q.body.singleResult.data));

  const m = await server.executeOperation({
    query: 'mutation { addPost(userId: "1", title: "Doosra post") { id title } }',
  });
  console.log(JSON.stringify(m.body.singleResult.data));

  await server.stop();
})();`, note:`Schema, resolvers aur nested User.posts. executeOperation se bina HTTP test. Asli app me expressMiddleware se /graphql par lagana.`},
  mistakes:[
    `**N+1 ko ignore karna.** Nested field har item par DB jaata, bahut dhima; DataLoader se batching karo.`,
    `**Query depth/complexity ki seema na lagana.** Koi bahut gehri query bhej kar server bhar sakta; seema aur cost limit lagao.`],
  quiz:[
    {q:`GraphQL REST ki kaun si do dikkatein door karta hai?`, a:`**Over-fetching** (zaroorat se zyada data milna) aur **under-fetching** (kai alag calls karni padna). Client **ek query** me wahi fields maangta jo chahiye.`},
    {q:`GraphQL me N+1 problem kya hai aur hal kya?`, a:`Nested field ke resolver **har item par alag DB query** chalaye (1 + N). **DataLoader** se queries **batch** karke ek me nipta sakte hain.`}],
  recap:`GraphQL me ek endpoint, client query me fields maangta (over/under-fetching door). Schema (SDL) contract, Query padhne, Mutation badalne, resolvers (parent, args, context) data lete. Apollo Server chalata. N+1 ke liye DataLoader, depth/complexity seema, har resolver par auth. Errors body ke errors array me. REST aur GraphQL dono ki jagah hai.`,
  can:[`Apollo Server me schema, query, mutation aur resolvers likh sakte ho.`, `GraphQL vs REST kab chunein, bata sakte ho.`]},

{ i:13, slug:'grpc-basics-protobuf', icon:'swap', title:'gRPC basics — protobuf, service definition, streaming — microservices communication',
  hook:`Do **bade daftar** (services) ke beech **chitthi (JSON)** bhejna: sab ko **padhne laayak**, par **lambi aur dhimi.** gRPC me **pehle se tay code-book** (protobuf) hoti: dono taraf **chhote sankhet** bhejte, **tez aur chhota.** Aur kaun sa **kaam (function)** kaunsa, ye **contract** me likha. **Daftaron ke andar ki baat-cheet** ke liye achha, bahar ke public ke liye nahi.`,
  points:[
    `**gRPC kya hai:** Google ka **RPC (Remote Procedure Call)** framework. **Doosre server ka function aise bulao jaise apna** ([[client.getUser({ id: 1 })]]). **HTTP/2** par chalta, data **protobuf** (binary) me. **Microservices** ke beech **tez, typed** baat-cheet me aam.`,
    `**Protobuf (.proto file):** **contract.** Isme **messages** (data ka shape) aur **service** (functions) likhte. [[message User { int32 id = 1; string name = 2; }]]. **Number (1, 2)** field ki **pehchaan** (naam nahi, number jaata, isliye **chhota**). **Number baad me badalna mat** (purane clients tutenge).`,
    `**Service definition:** [[service Users { rpc GetUser (GetUserRequest) returns (User); }]]. **Har rpc** ka **input aur output** message. Is **ek file** se **server aur client dono** ka code (alag languages me bhi: Go, Python, Java) **ban** sakta. **Typed contract** ka bada fayda.`,
    `**4 tarah ki calls:** (1) **Unary:** ek request, ek response (aam). (2) **Server streaming:** ek request, **kai response** (live feed). (3) **Client streaming:** **kai request**, ek response (bada upload). (4) **Bidirectional streaming:** **dono taraf stream** (chat). **REST me ye mushkil.**`,
    `**Node me:** [[@grpc/grpc-js]] aur [[@grpc/proto-loader]] ([[.proto]] ko **runtime par** load). Server me [[server.addService(def, { GetUser: (call, callback) => ... })]]; client [[new Users(address, credentials)]]. **Callback** me [[callback(null, response)]] ya [[callback(error)]]. (Naye code me **promisify** ya **Connect/nice-grpc** jaisi library; **verify karo**.)`,
    `**gRPC vs REST:** **gRPC: tez, chhota, typed contract, streaming, code-generation.** **Nuksan:** **browser se seedha nahi** (**gRPC-Web** + proxy chahiye), **JSON jaisa padhna/debug** aasaan nahi, **seekhna** thoda mushkil, **HTTP cache** nahi. **REST: simple, har jagah, browser-friendly.** **Beech ki internal services: gRPC; bahar ka public API: REST/GraphQL.**`,
    `**Errors aur deadline:** gRPC ke **apne status codes** ([[NOT_FOUND]], [[INVALID_ARGUMENT]], [[UNAUTHENTICATED]], [[DEADLINE_EXCEEDED]]), HTTP codes nahi. **Deadline** (timeout) **har call par** do, warna **doosri service atke** to **teri bhi atke.** **Metadata** (headers jaisa) me **token/trace id.**`,
    `**Suraksha:** **TLS** (internal me bhi, **mTLS** behtar) lagao; neeche ka demo **insecure** sirf **local** ke liye. **Auth** metadata me token se; **input validate** (protobuf **type** deta, par **matlab** nahi). **Message size seema.** **Service ke beech trust** ko **maan kar** mat chalo.`,
    `**Galtiyan:** (1) **Field number badalna/dobara use.** (2) **Deadline na dena** (atka hua call). (3) **Production me insecure credentials.** (4) **Browser se seedha** socha. (5) **Public API ke liye gRPC** (clients ko bhaari). (6) **Required field samajh kar validate na karna** (proto3 me sab optional jaisa, default value).`
  ],
  code:{demo:false, src:`const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const fs = require('fs');

// Contract (.proto) ko file me likho (asli project me users.proto alag file)
fs.writeFileSync('/tmp/users.proto', \`
syntax = "proto3";
package demo;
message GetUserRequest { int32 id = 1; }
message User { int32 id = 1; string name = 2; }
service Users {
  rpc GetUser (GetUserRequest) returns (User);               // unary
  rpc CountDown (GetUserRequest) returns (stream User);      // server streaming
}\`);

const def = protoLoader.loadSync('/tmp/users.proto');
const demo = grpc.loadPackageDefinition(def).demo;

const server = new grpc.Server();
server.addService(demo.Users.service, {
  GetUser: (call, cb) => {
    if (call.request.id !== 1) return cb({ code: grpc.status.NOT_FOUND, message: 'user nahi mila' });
    cb(null, { id: 1, name: 'Asha' });
  },
  CountDown: (call) => {
    for (let i = call.request.id; i > 0; i--) call.write({ id: i, name: 'tick' });
    call.end();
  },
});

server.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (err, port) => {   // sirf local demo
  const client = new demo.Users('127.0.0.1:' + port, grpc.credentials.createInsecure());
  const deadline = new Date(Date.now() + 2000);                                              // har call par deadline

  client.GetUser({ id: 1 }, { deadline }, (e, user) => console.log('mila:', user.name));
  client.GetUser({ id: 9 }, { deadline }, (e) => console.log('error:', e.code === grpc.status.NOT_FOUND, e.details));

  const stream = client.CountDown({ id: 3 }, { deadline });
  stream.on('data', (u) => console.log('stream:', u.id));
  stream.on('end', () => { client.close(); server.forceShutdown(); });
});`, note:`.proto contract se service. Unary GetUser (NOT_FOUND status ke saath) aur server-streaming CountDown. Deadline har call par. Insecure credentials sirf local ke liye, production me TLS.`},
  mistakes:[
    `**Protobuf ke field number badalna ya dobara use karna.** Purane clients ka data galat padha jaata; number kabhi mat badlo, hataye field ka number reserve rakho.`,
    `**Call par deadline na dena.** Doosri service atke to tumhari bhi atki rehti; hamesha deadline do.`],
  quiz:[
    {q:`gRPC me .proto file ka kya kaam hai?`, a:`Wo **contract** hai: **messages** (data ka shape) aur **service/rpc** (functions) likhi hoti. Isse **server aur client dono ka code** (kai languages me) ban/load ho sakta, aur data **chhota binary** jaata.`},
    {q:`gRPC kab chunein aur kab REST?`, a:`**Internal services ke beech** (tez, typed, streaming) gRPC. **Bahar ka public ya browser** wale API ke liye REST/GraphQL, kyunki gRPC browser se seedha nahi chalta aur debug mushkil.`}],
  recap:`gRPC doosre server ka function aise bulata jaise apna, HTTP/2 par protobuf (binary) me. .proto file contract: message aur service/rpc, field number pakke. Unary, server, client, bidirectional streaming. Node me grpc-js aur proto-loader. Deadline har call par, gRPC status codes, TLS. Internal services ke liye achha, public/browser ke liye REST.`,
  can:[`Ek .proto contract aur Node me unary tathaa streaming gRPC service likh sakte ho.`, `gRPC aur REST ka farak aur kab kaun, bata sakte ho.`]},
];
