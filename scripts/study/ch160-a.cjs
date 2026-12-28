// Stage 8.1 · Chapter c8-1-4 (OOP bilkul shuru se) · topics 0-9. Java; har demo ek hi Main.java file hai.
const T = (i, slug, icon, title, hook, points, src, note, mistakes, quiz, recap, can) =>
  ({ i, slug, icon, title, hook, points, code: { demo: false, src: mainFirst(src), note }, mistakes, quiz: quiz.map(([q, a]) => ({ q, a })), recap, can: [can] });
const main = (body) => `public class Main {\n  public static void main(String[] args) {\n${body.split('\n').map((l) => '    ' + l).join('\n')}\n  }\n}`;
// Java single-file launch pehli class chalata hai, isliye Main ko upar rakho.
const mainFirst = (src) => {
  const at = src.indexOf('public class Main');
  const head = src.slice(0, at).trim();
  const imports = head.split('\n').filter((l) => l.startsWith('import ')).join('\n');
  const rest = head.split('\n').filter((l) => !l.startsWith('import ')).join('\n').trim();
  return [imports, src.slice(at), rest].filter(Boolean).join('\n\n');
};

module.exports = [
T(0, 'oop-start-class-aur-object', 'box', 'OOP kya hai — class aur object pehli baar',
  `Ghar ka **naksha** ek hota hai, us se **ghar** kai ban sakte hain. Naksha class hai, ghar object.`,
  [`**OOP** (Object Oriented Programming): data aur us par hone wale kaam ko saath rakhna.`, `**Class** naksha ya design hai; **object** us se bani asli cheez.`, `**[[new]]** naya object banata hai.`, `Har object ka data **alag** hota hai.`, `**Setup:** JDK install karo, code [[Main.java]] me likho.`, `**Chalao:** [[java Main.java]] (Java 11 ya naya).`, `Program [[main]] se shuru hota hai.`],
  `class Student {\n  String name;\n}\n\n` + main(`Student a = new Student();\nStudent b = new Student();\na.name = "Asha";\nb.name = "Ravi";\nSystem.out.println(a.name + " " + b.name);`), `Output: Asha Ravi. Ek class, do alag object.`,
  [`Class ko hi object samajhna.`, `[[new]] bhool jana.`], [[`Class aur object me fark?`, `Class design hai, object us se bani cheez.`], [`a ka name badalne se b badlega?`, `Nahi, dono alag object hain.`]],
  `Class = naksha, object = bani cheez, new = banao.`, `Simple class se object bana sakte ho.`),

T(1, 'oop-start-fields-aur-methods', 'layers', 'Fields aur methods — object ke paas kya hai aur wo kya karta hai',
  `Fan ke paas **speed** hai (data) aur wo **tez** ho sakta hai (kaam).`,
  [`**Field:** object ka data, jaise [[speed]].`, `**Method:** object ka kaam, jaise [[faster()]].`, `Method apne object ke fields padh aur badal sakta hai.`, `**[[void]]** matlab kuch wapas nahi.`, `**[[return]]** jawab wapas deta hai.`, `**Parameter:** method ko di gayi value.`, `Naam: class [[BigLetter]], method [[smallLetter]].`],
  `class Fan {\n  int speed;\n  void faster(int step) { speed += step; }\n  boolean isOn() { return speed > 0; }\n}\n\n` + main(`Fan f = new Fan();\nSystem.out.println(f.isOn());\nf.faster(2);\nSystem.out.println(f.speed + " " + f.isOn());`), `Output: false, phir 2 true. int field apne aap 0 se shuru hota hai.`,
  [`Object ke bina method bulana: [[Fan.faster(1)]].`, `return type likhna bhoolna.`], [[`int field ki default value?`, `[[0]].`], [`void method kya lautata hai?`, `Kuch nahi.`]],
  `Field = data, method = kaam.`, `Class me data aur behaviour likh sakte ho.`),

T(2, 'oop-start-constructor-aur-this', 'box', 'Constructor aur this — object ko sahi haalat me banana',
  `Naya SIM **number ke saath** hi milta hai, baad me khali nahi bharte.`,
  [`**Constructor** object bante waqt chalta hai.`, `Naam class jaisa, **return type nahi**.`, `**[[this]]** matlab "yahi object".`, `[[this.name = name]]: baayein field, daayein parameter.`, `Koi constructor na likho to Java ek khali deta hai.`, `Apna parameter wala likhne par khali wala **nahi** milta.`],
  `class Book {\n  String title;\n  int pages;\n  Book(String title, int pages) {\n    this.title = title;\n    this.pages = pages;\n  }\n}\n\n` + main(`Book b = new Book("Java", 200);\nSystem.out.println(b.title + " " + b.pages);`), `Output: Java 200.`,
  [`[[title = title]] likhna; field khali reh jata hai.`, `Constructor ke aage [[void]] lagana.`], [[`Constructor kab chalta hai?`, `[[new]] ke waqt.`], [`this kyun?`, `Field aur parameter ka naam same ho to fark batane ko.`]],
  `Constructor shuruaat, this = current object.`, `Constructor se valid object bana sakte ho.`),

T(3, 'oop-start-encapsulation', 'layers', 'Encapsulation — data ko surakshit rakhna',
  `ATM se paisa **button se** nikalta hai, tijori me haath daal kar nahi.`,
  [`Field ko **[[private]]** rakho.`, `Bahar walon ko **[[public]] method** do.`, `Method me **niyam** check karo (amount 0 se bada).`, `**Getter** padhne ke liye.`, `Har field ka **setter zaroori nahi**.`, `Fayda: galat data andar nahi ja pata.`],
  `class Account {\n  private int balance;\n  public void deposit(int amt) {\n    if (amt > 0) balance += amt;\n  }\n  public boolean withdraw(int amt) {\n    if (amt <= 0 || amt > balance) return false;\n    balance -= amt;\n    return true;\n  }\n  public int getBalance() { return balance; }\n}\n\n` + main(`Account a = new Account();\na.deposit(500);\na.deposit(-100);\nSystem.out.println(a.withdraw(900) + " " + a.getBalance());`), `Output: false 500. Galat deposit aur zyada withdraw dono ruk gaye. (Asli paise ke code me long paise ya BigDecimal use hota hai.)`,
  [`Sab field public rakhna.`, `Bina check wala [[setBalance]] banana.`], [[`private field kahan se dikhta hai?`, `Sirf usi class ke andar se.`], [`Encapsulation ka asli fayda?`, `Object ke niyam bache rehte hain.`]],
  `private data, public niyam wale methods.`, `Class ke data ko bacha sakte ho.`),

T(4, 'oop-start-inheritance', 'layers', 'Inheritance — ek class se doosri class',
  `Har **Dog** ek **Animal** hai, to Animal wali baatein dobara kyun likhen?`,
  [`**[[extends]]** se child class parent ke members leti hai.`, `Rishta **"is-a"** ho tabhi: Dog is an Animal.`, `**[[super(...)]]** parent ka constructor bulata hai.`, `[[private]] field child se seedha nahi dikhta.`, `Java me ek class **ek hi** class extend karti hai.`, `Sirf code bachane ke liye inheritance mat lagao.`],
  `class Animal {\n  protected String name;\n  Animal(String name) { this.name = name; }\n  void eat() { System.out.println(name + " khata hai"); }\n}\nclass Dog extends Animal {\n  Dog(String name) { super(name); }\n  void bark() { System.out.println(name + " bhaunkta hai"); }\n}\n\n` + main(`Dog d = new Dog("Moti");\nd.eat();\nd.bark();`), `eat() Dog me likha nahi, parent se aaya.`,
  [`"has-a" rishte me extends: Car extends Engine.`, `super() ko constructor ki pehli line me na rakhna (purane Java me error).`], [[`super kya karta hai?`, `Parent ke constructor ya method ko bulata hai.`], [`Car aur Engine me inheritance?`, `Nahi; Car ke paas Engine hai.`]],
  `extends = is-a, super = parent.`, `Parent-child class bana sakte ho.`),

T(5, 'oop-start-polymorphism', 'box', 'Polymorphism — ek naam, kai roop',
  `"**Bolo**" kehne par kutta bhaunkta hai, billi miyaun karti hai.`,
  [`**Overriding:** child parent ka method apne tareeke se likhta hai.`, `Kaunsa chalega ye **asli object** se tay hota hai (runtime).`, `**[[@Override]]** lagao; spelling galti pakdi jati hai.`, `**Overloading:** same naam, alag parameters (compile time).`, `Parent type ki list me alag child rakh sakte ho.`, `Naya child jodne par loop **nahi badalta**.`],
  `class Animal {\n  String sound() { return "..."; }\n}\nclass Dog extends Animal {\n  @Override String sound() { return "Bhau"; }\n}\nclass Cat extends Animal {\n  @Override String sound() { return "Miyaun"; }\n}\n\n` + main(`Animal[] zoo = { new Dog(), new Cat() };\nfor (Animal a : zoo) System.out.println(a.sound());`), `Output: Bhau, phir Miyaun.`,
  [`Har type ke liye if-else likhte rehna.`, `Parameter badal kar use override samajhna.`], [[`Overloading aur overriding?`, `Overloading: alag parameters. Overriding: child me wahi signature.`], [`Animal a = new Dog(); a.sound()?`, `Bhau.`]],
  `Ek call, object ke hisaab se kaam.`, `if-else ki jagah polymorphism laga sakte ho.`),

T(6, 'oop-start-abstraction', 'layers', 'Abstraction aur abstract class — zaroori cheez dikhao',
  `Car me **accelerator** dabate ho; engine ke andar kya hua, jaanna zaroori nahi.`,
  [`**Abstraction:** kya karna hai dikhana, kaise karna hai chhupana.`, `**[[abstract]] class** ka seedha object nahi banta.`, `**abstract method** ki body nahi hoti.`, `Child ko wo method **likhna padta** hai (ya wo bhi abstract ho).`, `Abstract class me fields aur poore methods bhi ho sakte hain.`],
  `abstract class Shape {\n  abstract double area();\n  void show() { System.out.println("Area: " + area()); }\n}\nclass Square extends Shape {\n  private final double side;\n  Square(double side) { this.side = side; }\n  double area() { return side * side; }\n}\n\n` + main(`Shape s = new Square(4);\ns.show();`), `Output: Area: 16.0`,
  [`[[new Shape()]] likhna: error.`, `Child me abstract method chhod dena.`], [[`abstract class ka object?`, `Nahi banta.`], [`show() area() kaise jaanta hai?`, `Runtime par child wala area() chalta hai.`]],
  `Adhura design parent me, poora kaam child me.`, `Abstract class design kar sakte ho.`),

T(7, 'oop-start-interface', 'box', 'Interface — kaam ka vaada (contract)',
  `**Charger socket** ko parwah nahi ki phone kaunsa hai; bas pin fit hona chahiye.`,
  [`**Interface** batata hai class kya kar sakti hai.`, `**[[implements]]** se class vaada leti hai.`, `Ek class **kai interface** le sakti hai.`, `Code interface type par likho, class badalna aasan.`, `**Fark:** abstract class = common base; interface = capability.`, `Java 8 se [[default]] methods bhi ho sakte hain.`],
  `interface Payment {\n  String pay(int rs);\n}\nclass Upi implements Payment {\n  public String pay(int rs) { return "UPI se " + rs; }\n}\nclass Card implements Payment {\n  public String pay(int rs) { return "Card se " + rs; }\n}\n\n` + main(`Payment p = new Upi();\nSystem.out.println(p.pay(100));\np = new Card();\nSystem.out.println(p.pay(100));`), `Sirf object badla, pay() wali line wahi rahi.`,
  [`implement karte waqt [[public]] bhoolna: error.`, `Ek bada interface jisme sab kuch ho.`], [[`Ek class kitne interface?`, `Ek se zyada le sakti hai.`], [`Naya wallet jodna ho?`, `Nayi class jo Payment implement kare.`]],
  `Interface = contract, implements = nibhao.`, `Interface se badalne layak code likh sakte ho.`),

T(8, 'oop-start-static-aur-final', 'layers', 'static aur final — class ka saanjha aur na badalne wala',
  `School ka **naam** sab students ka ek hai; **roll number** har ek ka alag.`,
  [`**[[static]]** member class ka hota hai, har object ka alag nahi.`, `Use class naam se: [[Student.count]].`, `**[[final]] variable** dobara assign nahi hota.`, `[[final]] method override nahi; [[final]] class extend nahi.`, `static method me [[this]] nahi hota.`, `Har cheez static mat banao; OOP ka fayda jata hai.`],
  `class Student {\n  static int count = 0;\n  final int roll;\n  Student() { roll = ++count; }\n}\n\n` + main(`Student a = new Student();\nStudent b = new Student();\nSystem.out.println(a.roll + " " + b.roll + " " + Student.count);`), `Output: 1 2 2`,
  [`static method se seedha instance field padhna.`, `final list ko "badal nahi sakti" samajhna; andar item jud sakte hain.`], [[`static count kitni copy?`, `Ek.`], [`final ref wale object ke field badal sakte?`, `Haan, agar wo field final nahi.`]],
  `static = class ka, final = pakka.`, `static aur final sahi jagah laga sakte ho.`),

T(9, 'oop-start-composition-library-project', 'box', 'Composition aur mini project — chhota Library system',
  `Library ke paas **books hain**. Ye "has-a" rishta hai.`,
  [`**Composition:** ek object doosre objects ko apne andar rakhta hai.`, `**"has-a"** me composition, **"is-a"** me inheritance.`, `Design: pehle **nouns** (class), phir **verbs** (method).`, `Library: [[add]], [[issue]].`, `Har class ka **ek saaf kaam**.`, `**Practice:** return book aur Member class khud jodo.`, `**Aage:** isi course me SOLID aur design patterns.`],
  `import java.util.*;\n\nclass Book {\n  private final String title;\n  private boolean issued;\n  Book(String title) { this.title = title; }\n  String title() { return title; }\n  boolean issue() {\n    if (issued) return false;\n    issued = true;\n    return true;\n  }\n}\nclass Library {\n  private final List<Book> books = new ArrayList<>();\n  void add(String title) { books.add(new Book(title)); }\n  boolean issue(String title) {\n    for (Book b : books)\n      if (b.title().equals(title)) return b.issue();\n    return false;\n  }\n}\n\n` + main(`Library lib = new Library();\nlib.add("OOP");\nSystem.out.println(lib.issue("OOP"));\nSystem.out.println(lib.issue("OOP"));\nSystem.out.println(lib.issue("DSA"));`), `Output: true, false, false.`,
  [`String ko == se compare karna; equals use karo.`, `Saara logic main me likhna.`], [[`Library aur Book ka rishta?`, `has-a (composition).`], [`Doosri baar issue false kyun?`, `Book pehle hi issued hai.`]],
  `Chhoti classes jod kar system.`, `Chhota OOP project bana sakte ho.`),
];
