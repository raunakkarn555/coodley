// Stage 1.7 · Chapter c1-7-3 (Advanced Types) · topics 0-5
module.exports = [
{ i:0, slug:'typescript-mapped-types', icon:'repeat', title:'Mapped types aur key remapping — type par loop',
  hook:`School me ek list se **har bachche ka ID card** ek hi saanche se. Mapped type har key par wahi saancha chalata hai.`,
  points:[
    `**Syntax:** [[{ [K in keyof T]: ... }]].`,
    `**Value badlo:** har field ko [[boolean]] ya [[string | null]] bana do.`,
    `**Modifiers:** [[?]] aur [[readonly]] jodo ya [[-?]], [[-readonly]] se hatao.`,
    `**[[Partial]] aur [[Readonly]]** andar se mapped types hi hain.`,
    `**Key remap:** [[[K in keyof T as NewName]]].`,
    `**Template literal ke saath** getter jaise naam ban jaate hain.`,
    `**Key hataana:** [[as]] me [[never]] do.`,
    `**Padhne layak rakho;** bahut chalaak type team ko atka deta hai.`],
  code:{demo:false, src:`type User = { name: string; age: number };

type Errors<T> = { [K in keyof T]?: string };

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

const errors: Errors<User> = { age: "18 se kam nahi" };
const getters: Getters<User> = {
  getName: () => "Asha",
  getAge: () => 21,
};
const m: Mutable<Readonly<User>> = { name: "a", age: 1 };
m.age = 2;

console.log(errors, getters.getName(), m.age);`, note:`[[User]] me ek field jodo: [[Getters]] turant naya getter maangega.`},
  mistakes:[
    `Har form field ke liye alag error type haath se likhna.`,
    `[[string & K]] bhool kar [[Capitalize]] par error.`],
  quiz:[
    {q:`[[-?]] kya karta hai?`, a:`Optional ko **zaroori** banata hai.`},
    {q:`Key hataani ho to?`, a:`Remap me [[never]] lautao.`}],
  recap:`Mapped type = keys par loop; modifiers aur [[as]] se naya shape.`,
  can:[`Form errors jaisa type generate kar sakte ho.`, `Key rename kar sakte ho.`]},

{ i:1, slug:'typescript-conditional-types-infer', icon:'branch', title:'Conditional types aur infer — type ka if-else',
  hook:`Parcel counter: "wazan 1 kilo se kam to **ek rate**, warna **doosra**". Type level par yahi [[T extends U ? X : Y]].`,
  points:[
    `**Roop:** [[T extends U ? X : Y]].`,
    `**[[infer]]:** andar ka type **pakad** lo: [[T extends Array<infer E> ? E : T]].`,
    `**Union par baant:** [[T]] union ho to har member par alag chalta hai.`,
    `**Baant rokna:** [[[T] extends [U]]].`,
    `**[[Exclude]], [[Extract]], [[ReturnType]]** aise hi bane hain.`,
    `**Recursive:** nested array ya Promise kholna.`,
    `**Library code** me aam; app code me kam hi chahiye.`,
    `**Jaanch:** hover karke ya chhota [[const x: Result = ...]] likh kar.`],
  code:{demo:false, src:`type ElementOf<T> = T extends readonly (infer E)[] ? E : T;
type A = ElementOf<string[]>;        // string
type B = ElementOf<number>;          // number

type ToArray<T> = T extends unknown ? T[] : never;
type C = ToArray<string | number>;   // string[] | number[]

type Unwrap<T> = T extends Promise<infer V> ? Unwrap<V> : T;
type D = Unwrap<Promise<Promise<boolean>>>;   // boolean

const a: A = "x";
const b: B = 1;
const c: C = [1, 2];
const d: D = true;
console.log(a, b, c, d);`, note:`[[C]] me mili-juli array [[["a", 1]]] likho: error, kyunki union **baant** gaya tha.`},
  mistakes:[
    `Distributive behaviour bhool kar hairaan hona.`,
    `Jahan function overload ya union kaafi ho wahan 5 level ki conditional.`],
  quiz:[
    {q:`[[infer]] kahan likhte hain?`, a:`Conditional ke [[extends]] wale hisse me, andar ka type pakadne ke liye.`},
    {q:`[[ToArray<string | number>]]?`, a:`[[string[] | number[]]].`}],
  recap:`[[extends ? :]] + [[infer]]; union par baant yaad rakho.`,
  can:[`Array/Promise ka andar wala type nikaal sakte ho.`, `Distribution samjha sakte ho.`]},

{ i:2, slug:'typescript-template-literal-types', icon:'quote', title:'Template literal types — string ke pattern par pehra',
  hook:`Gaadi number ka **format** tay: state code, number, series. Template literal type string ka format jaanchta hai.`,
  points:[
    `**Roop:** backtick me [[\${string}]] jaise khaane.`,
    `**Unions guna hote hain:** 2 x 3 = 6 combinations.`,
    `**Helpers:** [[Uppercase]], [[Lowercase]], [[Capitalize]], [[Uncapitalize]].`,
    `**Event naam:** [["on" + "Click"]] jaise.`,
    `**[[infer]] ke saath parse:** route se param naam.`,
    `**CSS units:** [[\${number}px]].`,
    `**Seema:** bahut bade unions compiler ko dheema karte hain.`,
    `**Runtime jaanch nahi:** bahar ki string ko code se bhi jaancho.`],
  code:{demo:false, src:`type Size = "sm" | "lg";
type Color = "red" | "blue";
type ClassName = \`btn-\${Color}-\${Size}\`;      // 4 options

type Px = \`\${number}px\`;

type ParamOf<S> = S extends \`\${string}:\${infer P}\` ? P : never;
type Id = ParamOf<"/users/:userId">;          // "userId"

const c: ClassName = "btn-red-sm";
const w: Px = "12px";
const k: Id = "userId";
// const bad: Px = "12em";                    // Error
console.log(c, w, k);`, note:`[[ClassName]] me autocomplete chalao: chaaron naam dikhte hain.`},
  mistakes:[
    `User input ko [[as ClassName]] maan lena.`,
    `Teen bade unions guna karke hazaaron types banana.`],
  quiz:[
    {q:`Do 3-member unions ko jodne par?`, a:`**9** string types.`},
    {q:`Kya ye runtime validate karta hai?`, a:`Nahi, sirf compile time.`}],
  recap:`String patterns ko type banao; [[infer]] se hisse nikaalo.`,
  can:[`Class names ya event names type-safe kar sakte ho.`, `Route param type nikaal sakte ho.`]},

{ i:3, slug:'typescript-recursive-types', icon:'layers', title:'Recursive types — tree, JSON aur DeepReadonly',
  hook:`Matryoshka gudiya: gudiya ke andar **gudiya**. Comment ke andar reply, folder ke andar folder.`,
  points:[
    `**Type khud ko bula sakta hai:** [[children: TreeNode[]]].`,
    `**JSON type:** primitive, array ya object, andar phir JSON.`,
    `**[[DeepReadonly]] / [[DeepPartial]]:** mapped + recursion.`,
    `**Rukne ki shart** zaroori, warna "excessively deep" error.`,
    `**Function cheezon** ko DeepReadonly me alag sambhalo.`,
    `**Recursive data par recursive function** saath me jaata hai.`,
    `**Built-in utility shallow** hain, isliye ye kaam aata hai.`,
    `**Zyada gehra type** editor dheema karta hai.`],
  code:{demo:false, src:`type Comment = { text: string; replies: Comment[] };

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

type DeepReadonly<T> =
  T extends (...args: never[]) => unknown ? T :
  T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;

function count(c: Comment): number {
  return 1 + c.replies.reduce((sum, r) => sum + count(r), 0);
}

const thread: Comment = { text: "hi", replies: [{ text: "hello", replies: [] }] };
const frozen: DeepReadonly<{ a: { b: number } }> = { a: { b: 1 } };
// frozen.a.b = 2;                       // Error
const data: Json = { list: [1, "two", null] };
console.log(count(thread), frozen.a.b, data);`, note:`[[Readonly]] se [[frozen.a.b = 2]] chal jaata; [[DeepReadonly]] rokta hai.`},
  mistakes:[
    `Base case bina conditional recursion.`,
    `[[Readonly]] ko deep samajhna.`],
  quiz:[
    {q:`[[Json]] type me recursion kahan?`, a:`Array aur object ke andar phir [[Json]].`},
    {q:`[[Readonly<T>]] kitna gehra?`, a:`Sirf **pehli parat**.`}],
  recap:`Nested data = recursive type + recursive function.`,
  can:[`Comment tree type kar sakte ho.`, `DeepReadonly likh sakte ho.`]},

{ i:4, slug:'typescript-compatibility-branded', icon:'shield', title:'Type compatibility, variance aur branded types',
  hook:`UPI ID aur phone number dono "text" hain, par ek ki jagah doosra daala to **paisa galat**. Brand lagane se dono alag ho jaate hain.`,
  points:[
    `**Structural typing:** shape mile to assign ho jaata hai, naam chahe alag ho.`,
    `**Extra fields** wala variable chhoti shape ko diya ja sakta hai; seedha literal par extra check lagta hai.`,
    `**Problem:** [[UserId]] aur [[OrderId]] dono [[number]], adla-badli chup.`,
    `**Brand:** [[number & { readonly __brand: "UserId" }]].`,
    `**Banane ka ek darwaaza:** validate karne wala function.`,
    `**Variance:** [[strictFunctionTypes]] me function parameter ulti disha me jaanche jaate hain.`,
    `**Return type** sankra ho sakta hai, parameter chauda.`,
    `**Array covariance** TypeScript me poori tarah sound nahi; [[readonly]] array surakshit.`],
  code:{demo:false, src:`type UserId = number & { readonly __brand: "UserId" };
type OrderId = number & { readonly __brand: "OrderId" };

function toUserId(n: number): UserId {
  if (!Number.isInteger(n) || n <= 0) throw new Error("Galat id");
  return n as UserId;              // sirf yahin assertion
}

function loadUser(id: UserId) {
  return "user " + id;
}

const uid = toUserId(5);
const oid = 9 as OrderId;
console.log(loadUser(uid), oid);
// loadUser(oid);                  // Error
// loadUser(5);                    // Error`, note:`Brand runtime par kuch nahi jodta; [[uid]] ek saada number hi hai.`},
  mistakes:[
    `Har jagah [[as UserId]] likhna: brand ka fayda khatam.`,
    `Sochna ki alag naam wale types apne aap alag hain.`],
  quiz:[
    {q:`Structural typing?`, a:`Compatibility **shape** se tay hoti hai.`},
    {q:`Brand kyun?`, a:`Same base type wale IDs ko **adalne-badalne se** rokne ke liye.`}],
  recap:`Shape se match; alag matlab ko brand se alag karo.`,
  can:[`Branded ID bana sakte ho.`, `Structural typing ke asar samjha sakte ho.`]},

{ i:5, slug:'typescript-overloads-assertion-functions', icon:'fx', title:'Function overloads aur assertion functions',
  hook:`Ek hi counter: **token do to khana**, **paisa do to token**. Kya diya uske hisaab se kya milega.`,
  points:[
    `**Overload:** upar kai signatures, neeche ek implementation.`,
    `**Implementation signature** bahar se call nahi hoti.`,
    `**Order:** khaas pehle, aam baad me.`,
    `**Pehle union ya generic socho;** overload tab jab input-output ka jod alag ho.`,
    `**Assertion function:** [[asserts x is T]] — fail par throw, pass par type sankra.`,
    `**[[asserts condition]]** apna [[assert]].`,
    `**Assertion function arrow ho to** variable par type likhna padta hai; [[function]] declaration saada.`,
    `**Andar ki jaanch sach** honi chahiye, compiler verify nahi karta.`],
  code:{demo:false, src:`function parse(value: string): number;
function parse(value: string[]): number[];
function parse(value: string | string[]): number | number[] {
  return Array.isArray(value) ? value.map(Number) : Number(value);
}

function assertIsString(x: unknown): asserts x is string {
  if (typeof x !== "string") throw new TypeError("String chahiye");
}

const one = parse("5");           // number
const many = parse(["1", "2"]);   // number[]

const input: unknown = "Asha";
assertIsString(input);
console.log(one + 1, many.length, input.toUpperCase());`, note:`[[assertIsString]] ke baad [[input]] ka type [[string]] ho jaata hai, bina [[if]] ke.`},
  mistakes:[
    `Overload ko implementation se mel na khaata likhna.`,
    `[[asserts]] function jo galat input par **throw hi nahi** karta.`],
  quiz:[
    {q:`Implementation signature call hoti hai?`, a:`Nahi, sirf upar wale overloads.`},
    {q:`[[x is T]] aur [[asserts x is T]]?`, a:`Pehla **boolean** lautata hai; doosra **throw** karta hai.`}],
  recap:`Overload input ke hisaab se output; assertion function jaanch + throw.`,
  can:[`Overload likh sakte ho.`, `Validation helper bana sakte ho.`]},
];
