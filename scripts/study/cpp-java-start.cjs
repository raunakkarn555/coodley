// Beginner chapters for the C++ and Java courses (c4-1-3, c4-1-4)
const L = (i, slug, title, hook, points, src, mistake, q, a) => ({ i, slug, icon:'code', title, hook, points,
  code:{ demo:false, src }, mistakes:[mistake], quiz:[{ q, a }], recap:points[0], can:[`${title}: khud code likh kar chala sakte ho`] });

exports.cpp = [
L(0,'cpp-first-program','C++ setup aur pehla program',
 `Recipe likhna alag hai, khana banana alag. Code **recipe** hai, **compiler** use chalne wali dish banata hai.`,
 [`C++ **compiled** language hai: [[g++ main.cpp -o main]] se program banta hai, phir [[./main]] se chalta hai.`,
  `Setup: Windows par MinGW-w64 ya WSL, Linux par [[g++]], Mac par Xcode Command Line Tools.`,
  `Program [[main()]] se shuru hota hai. [[cout]] likhta hai, [[cin]] padhta hai, har statement ke baad [[;]].`],
`#include <iostream>
#include <string>
using namespace std;

int main() {
  string name;
  cin >> name;                        // input: Asha
  cout << "Namaste " << name << "\\n"; // Namaste Asha
  return 0;
}`, `Semicolon bhoolna. Error aksar agli line par dikhta hai.`, `Compiler kya karta hai?`, `Source code ko machine ke chalne layak program me badalta hai.`),
L(1,'cpp-conditions-loops','C++ operators, if/switch aur loops',
 `Traffic signal **faisla** hai (lal to ruko). Maidan ke chakkar **loop** hain.`,
 [`[[if / else if / else]] se faisla, [[switch]] se ek value ke kai case.`,
  `[[for]] jab ginti pata ho, [[while]] jab shart par chalna ho, [[do while]] kam se kam ek baar chalta hai.`,
  `[[==]] barabari check karta hai, [[=]] value deta hai. [[&&]] aur, [[||]] ya, [[!]] ulta.`],
`#include <iostream>
using namespace std;

int main() {
  int sum = 0;
  for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) sum += i;
  }
  cout << sum << "\\n";   // 30
}`, `switch me [[break]] bhoolna: agle case bhi chal jaate hain.`, `while aur do while me fark?`, `do while pehle chalta hai, shart baad me dekhta hai.`),
L(2,'cpp-inheritance-polymorphism','C++ inheritance aur polymorphism',
 `Har **gaadi** chalti hai, par bike aur bus apne tareeke se.`,
 [`Inheritance: child class parent ke members leti hai, [[class Dog : public Animal]].`,
  `[[virtual]] function se parent pointer bhi child ka version chalata hai (runtime polymorphism).`,
  `Parent me virtual destructor rakho; child me [[override]] likho taaki galti compiler pakde.`],
`#include <iostream>
#include <memory>
using namespace std;

struct Animal {
  virtual void sound() { cout << "...\\n"; }
  virtual ~Animal() = default;
};
struct Dog : Animal {
  void sound() override { cout << "Bhow\\n"; }
};

int main() {
  unique_ptr<Animal> a = make_unique<Dog>();
  a->sound();   // Bhow
}`, `virtual bhoolna: tab parent wala function chalta hai.`, `override kyun likhein?`, `Signature galat ho to compiler error deta hai.`),
];

exports.java = [
L(0,'java-first-program','Java setup: JDK, JVM aur pehla program',
 `Ek hi **pen drive** har TV me chale, waise Java ka bytecode har us machine par chalta hai jahan **JVM** hai.`,
 [`**JDK** likhne aur compile karne ke liye, **JVM** chalane ke liye. JDK ka LTS version install karo.`,
  `[[javac Main.java]] se [[.class]] (bytecode) banta hai, [[java Main]] use chalata hai.`,
  `[[public]] class ka naam aur file ka naam same hona chahiye. Program [[main]] se shuru hota hai.`],
`public class Main {
  public static void main(String[] args) {
    System.out.println("Namaste Java"); // Namaste Java
  }
}`, `File ka naam class se alag rakhna.`, `JDK aur JVM me fark?`, `JDK me compiler aur tools hain; JVM bytecode chalata hai.`),
L(1,'java-variables-loops','Java variables, operators, if aur loops',
 `Har **dabbe par label**: number ka alag, naam ka alag. Java me type pehle batate hain.`,
 [`Common types: [[int]], [[long]], [[double]], [[boolean]], [[char]], [[String]].`,
  `[[if]], [[switch]], [[for]], [[while]] se faisle aur dohrav.`,
  `Input ke liye [[Scanner]]. String ko [[equals()]] se compare karo, [[==]] se nahi.`],
`import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    Scanner in = new Scanner(System.in);
    int n = in.nextInt();   // input: 10
    int sum = 0;
    for (int i = 2; i <= n; i += 2) sum += i;
    System.out.println(sum); // 30
  }
}`, `[[5 / 2]] se 2.5 ki umeed: int division 2 deta hai.`, `String compare kaise karein?`, `equals() se.`),
L(2,'java-classes-objects','Java methods, classes aur objects',
 `**Class** ghar ka naksha hai, **object** us naksha se bana asli ghar.`,
 [`Class me fields (data) aur methods (kaam) hote hain. [[new]] se object banta hai.`,
  `**Constructor** object banate waqt value set karta hai; [[this]] current object hai.`,
  `[[private]] fields aur [[public]] methods se data surakshit rehta hai. [[static]] class ka hota hai, object ka nahi.`],
`public class Main {
  static class Account {
    private int balance;
    Account(int balance) { this.balance = balance; }
    void add(int amount) { balance += amount; }
    int getBalance() { return balance; }
  }

  public static void main(String[] args) {
    Account a = new Account(100);
    a.add(50);
    System.out.println(a.getBalance()); // 150
  }
}`, `Object banaye bina instance method bulana.`, `Constructor ka return type?`, `Koi nahi, void bhi nahi.`),
];

// "Pehle padha tha / Aage kahan" links between these lessons and into the DSA chapters.
exports.extras = {};
for (const [list, next] of [[exports.cpp, 'c-basics-data-types-int-long-long-double-char-bool-string-i-o-cin-cout-endl-vs-n'], [exports.java, require('./ch47-a.cjs')[0].slug]]) {
  list.forEach((t, i) => {
    exports.extras[t.slug] = { deep:[], before: i ? [[list[i - 1].slug, 'Pichla step.']] : [], after: [[list[i + 1]?.slug || next, 'Agla step.']] };
  });
}
