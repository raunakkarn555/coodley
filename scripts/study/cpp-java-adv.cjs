// Advanced chapters: C++ (c4-1-6) and Java (c4-1-7)
const L = (slug, icon, title, hook, points, [dh, dp], [ct, head, rows], src, mistake, q, a) => ({ slug, icon, title, hook, points,
  deep:[[dh, dp]], compare:{ title:ct, head, rows }, code:{ demo:false, src }, mistakes:[mistake], quiz:[{ q, a }], recap:points[0], can:[points[0]] });

const cpp = [
L('cpp-exception-handling','shield','C++ exception handling',
 `Sarkas me jhoole ke neeche **jaal** hota hai. Gire to show band nahi, jaal pakad leta hai.`,
 [`[[throw]] se error phenko, [[try]] ke andar risky code, [[catch]] me sambhalo.`,
  `[[catch (const exception& e)]]: reference se pakdo. Khaas type pehle, general baad me.`,
  `Exception upar jate waqt local objects ke destructor chalte hain (**stack unwinding**). Isi par RAII tika hai.`],
 ['noexcept','[[noexcept]] wada hai ki function exception bahar nahi dega. Wada toota to [[std::terminate]] chalta hai.'],
 ['Error batane ke tareeke',['','Return code','Exception'],[['Ignore ho sakta?','Haan','Nahi, program rukta hai'],['Kab','Aam, expected nakami','Asaadharan galti']]],
`#include <iostream>
#include <stdexcept>
using namespace std;
int divide(int a, int b) {
  if (b == 0) throw invalid_argument("zero se bhaag");
  return a / b;
}
int main() {
  try { cout << divide(10, 0); }
  catch (const invalid_argument& e) { cout << e.what() << "\\n"; }  // zero se bhaag
}`, `Int ko zero se bhaag exception nahi deta; khud check karo.`, `Reference se catch kyun?`, `Copy aur slicing se bachne ke liye.`),
L('cpp-file-handling','clipboard','C++ file handling',
 `RAM **slate** hai, mit jati hai. File **copy** hai, bachi rehti hai.`,
 [`[[ofstream]] likhta hai, [[ifstream]] padhta hai, [[fstream]] dono. Header [[<fstream>]].`,
  `File khuli ya nahi, hamesha check karo. Scope khatam hote hi stream khud band hoti hai.`,
  `[[getline]] se line-by-line padho; [[ios::app]] se peeche jodo.`],
 ['Text vs binary','[[ios::binary]] me bytes jaise ke taise jate hain. Images aur structs ke liye yahi; par raw struct file doosri machine par shayad na padhi jaye.'],
 ['File modes',['Mode','Kaam','Purana data'],[['ios::out','Likhna','Mit jata hai'],['ios::app','Aakhir me jodna','Bachta hai'],['ios::in','Padhna','Bachta hai']]],
`#include <fstream>
#include <iostream>
#include <string>
using namespace std;
int main() {
  { ofstream out("notes.txt"); out << "Line 1\\nLine 2\\n"; }
  ifstream in("notes.txt");
  if (!in) { cerr << "File nahi khuli\\n"; return 1; }
  string line;
  while (getline(in, line)) cout << line << "\\n";  // Line 1, Line 2
}`, `[[while (!in.eof())]] likhna: aakhri line do baar aa sakti hai.`, `Append kaise?`, `ofstream ko ios::app ke saath kholo.`),
L('cpp-move-semantics','zap','C++ move semantics',
 `Ghar badalte waqt saaman ki **photocopy** nahi banate, saaman hi **utha** le jate ho.`,
 [`Move ek object ke resources doosre ko de deta hai, poori copy nahi banata.`,
  `[[std::move]] khud kuch move nahi karta; object ko **rvalue** bana deta hai taaki move constructor chune.`,
  `[[T&&]] rvalue reference hai. Move ke baad purana object valid hai, par uski value par bharosa mat karo.`],
 ['Rule of zero','[[vector]], [[string]] aur smart pointers use karo to copy aur move khud sahi bante hain. Raw pointer sambhalo to destructor, copy aur move paancho socho.'],
 ['Copy vs move',['','Copy','Move'],[['Kharcha (vector)','O(n)','O(1) aam taur par'],['Source','Waisa hi','Khali ho sakta']]],
`#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;
int main() {
  vector<string> a{"x", "y", "z"};
  vector<string> b = a;          // copy
  vector<string> c = move(a);    // move
  cout << b.size() << " " << c.size() << " " << a.size() << "\\n";  // 3 3 0
}`, `[[return std::move(local)]] likhna: compiler ka copy elision ruk jata hai.`, `const object move hota hai?`, `Aam taur par nahi, copy ho jati hai.`),
L('cpp-multithreading','cpu','C++ multithreading',
 `Ek rasoi me do cook kaam jaldi karte hain, par **ek hi chaku** ke liye baari lagani padti hai.`,
 [`[[std::thread]] saath-saath kaam chalata hai; [[join()]] uske khatam hone ka intezaar karta hai.`,
  `Do threads ek data badlein to **data race**, jo undefined behaviour hai. [[mutex]] aur [[lock_guard]] se bachao.`,
  `Simple counter ke liye [[atomic]]. Compile me [[-pthread]] do.`],
 ['Deadlock','Do threads ek doosre ke lock ka intezaar karte reh jate hain. Kai locks saath lene ho to [[scoped_lock]] use karo.'],
 ['Tools',['Tool','Kab'],[['mutex','Kai lines bachani ho'],['atomic','Ek value'],['async','Result wapas chahiye']]],
`#include <iostream>
#include <mutex>
#include <thread>
using namespace std;
int main() {
  int total = 0; mutex m;
  auto work = [&] { for (int i = 0; i < 100000; i++) { lock_guard<mutex> g(m); total++; } };
  thread t1(work), t2(work);
  t1.join(); t2.join();
  cout << total << "\\n";  // 200000
}`, `join ya detach bhoolna: program terminate ho jata hai.`, `lock_guard ka fayda?`, `Scope chhodte hi unlock, exception aaye tab bhi.`),
];

const java = [
L('java-packages-access-modifiers','lock','Java packages aur access modifiers',
 `Office me **folders** hain aur har kamre ka **taala** alag. Kaun andar aayega, wo access modifier batata hai.`,
 [`**Package** classes ko group karta hai: [[package in.coodley.bank;]], folder bhi waisa hi.`,
  `Doosre package ki class [[import]] se lao.`,
  `Fields [[private]] rakho, zaroorat ke methods hi [[public]] karo.`],
 ['Top-level class','Top-level class sirf [[public]] ya package-private (kuch na likho) ho sakti hai.'],
 ['Kahan se dikhta hai',['Modifier','Same class','Same package','Subclass (bahar)','Sab'],[['private','Haan','Nahi','Nahi','Nahi'],['(default)','Haan','Haan','Nahi','Nahi'],['protected','Haan','Haan','Haan','Nahi'],['public','Haan','Haan','Haan','Haan']]],
`// file: in/coodley/bank/Account.java
package in.coodley.bank;

public class Account {
  private int balance;
  public void deposit(int amt) { if (amt > 0) balance += amt; }
  public int getBalance() { return balance; }
}`, `Har field ko public karna.`, `Kuch na likho to access?`, `Sirf usi package me.`),
L('java-file-io','clipboard','Java file I/O',
 `RAM **slate** hai, file **copy**. Java me [[java.nio.file]] se copy likhte-padhte hain.`,
 [`Chhoti file: [[Files.writeString]] aur [[Files.readString]] (Java 11+).`,
  `Badi file: [[Files.newBufferedReader]] se line-by-line.`,
  `**try-with-resources** stream ko khud band karta hai. [[IOException]] sambhalna padta hai.`],
 ['Charset','[[Files]] ke ye methods default me UTF-8 use karte hain, isliye Hindi text bhi theek rehta hai.'],
 ['Kya use karein',['Kaam','Method'],[['Poori chhoti file','readString'],['Saari lines','readAllLines'],['Badi file','BufferedReader']]],
`import java.io.*;
import java.nio.file.*;

public class Main {
  public static void main(String[] args) throws IOException {
    Path p = Path.of("notes.txt");
    Files.writeString(p, "Line 1\\nLine 2\\n");
    try (BufferedReader r = Files.newBufferedReader(p)) {
      String line;
      while ((line = r.readLine()) != null) System.out.println(line); // Line 1, Line 2
    }
  }
}`, `Badi file ko poora memory me padhna.`, `try-with-resources kyun?`, `Error aaye tab bhi resource band hota hai.`),
L('java-multithreading','cpu','Java multithreading',
 `Ek dukaan me do cashier, par **galla ek**. Ek baar me ek hi haath dale.`,
 [`Kaam [[Runnable]] me likho aur [[ExecutorService]] ko do; har baar naya thread mat banao.`,
  `[[count++]] teen steps hain, isliye thread-safe nahi. [[AtomicInteger]] ya [[synchronized]] use karo.`,
  `[[volatile]] sirf naya value dikhata hai, [[count++]] ko safe nahi banata.`],
 ['Virtual threads','Java 21 ke virtual threads halke hote hain; I/O par rukne wale hazaaron kaamon ke liye achhe. CPU wale kaam tez nahi karte.'],
 ['Tools',['Tool','Kab'],[['synchronized','Code block bachana'],['AtomicInteger','Ek counter'],['ConcurrentHashMap','Shared map']]],
`import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
  public static void main(String[] args) throws InterruptedException {
    AtomicInteger total = new AtomicInteger();
    ExecutorService pool = Executors.newFixedThreadPool(4);
    for (int i = 0; i < 1000; i++) pool.submit(() -> total.incrementAndGet());
    pool.shutdown();
    pool.awaitTermination(1, TimeUnit.MINUTES);
    System.out.println(total.get()); // 1000
  }
}`, `[[run()]] bulana: naya thread nahi banta, [[start()]] chahiye.`, `shutdown na karein to?`, `Pool ke threads program ko chalu rakhte hain.`),
L('java-jdbc','link','JDBC: Java se database',
 `Java aur database alag bhasha bolte hain. **JDBC** beech ka anuvadak hai.`,
 [`Steps: [[Connection]] lo, [[PreparedStatement]] banao, chalao, [[ResultSet]] padho.`,
  `Database ka **driver** jar project me chahiye (PostgreSQL, MySQL waghera).`,
  `Value hamesha [[?]] se do; string jodne se **SQL injection** hota hai.`],
 ['Transaction','[[setAutoCommit(false)]] ke baad saare kaam [[commit()]] se pakke hote hain, galti par [[rollback()]]. Badi apps connection pool (jaise HikariCP) use karti hain.'],
 ['Kaunsa method',['Method','Kab'],[['executeQuery','SELECT'],['executeUpdate','INSERT, UPDATE, DELETE']]],
`import java.sql.*;

public class Main {
  public static void main(String[] args) throws SQLException {
    String url = "jdbc:postgresql://localhost:5432/shop";
    String sql = "SELECT name FROM users WHERE id = ?";
    try (Connection c = DriverManager.getConnection(url, "app", System.getenv("DB_PASS"));
         PreparedStatement ps = c.prepareStatement(sql)) {
      ps.setInt(1, 7);
      try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) System.out.println(rs.getString("name"));
      }
    }
  }
}`, `Password code me likhna.`, `PreparedStatement kyun?`, `Value data rehti hai, SQL ka hissa nahi banti.`),
L('java-records-modern-features','sparkles','Records aur naye Java features',
 `Pehle chhota sa data rakhne ke liye lamba **form** bharte the. Ab ek line kaafi hai.`,
 [`[[record]] (Java 16) constructor, accessors, [[equals]], [[hashCode]], [[toString]] khud deta hai.`,
  `[[var]] local variable ka type compiler samajhta hai; text block [[\\"\\"\\"]] kai line ki string.`,
  `[[sealed]] (17) batata hai kaun extend karega; switch pattern matching (21) type ke hisaab se case chunta hai.`],
 ['Record ki seema','Record ke fields final hote hain aur wo kisi class ko extend nahi karta. Andar ki list phir bhi badli ja sakti hai.'],
 ['Class vs record',['','Class','Record'],[['Boilerplate','Zyada','Bahut kam'],['Fields badlein?','Haan','Nahi']]],
`public class Main {
  sealed interface Shape permits Circle, Square {}
  record Circle(double r) implements Shape {}
  record Square(double s) implements Shape {}

  static double area(Shape x) {
    return switch (x) {
      case Circle c -> 3.14 * c.r() * c.r();
      case Square q -> q.s() * q.s();
    };
  }
  public static void main(String[] args) {
    var shape = new Square(3);
    System.out.println(shape + " " + area(shape)); // Square[s=3.0] 9.0
  }
}`, `Purane JDK par naye features chalane ki koshish: pehle [[java -version]] dekho.`, `Record mutable hai?`, `Fields nahi badalte.`),
];

exports.extras = {};
for (const [list, first] of [[cpp, 'cpp-inheritance-polymorphism'], [java, 'java-classes-objects']]) list.forEach((t, i) => {
  t.i = i;
  exports.extras[t.slug] = { deep:t.deep, compare:t.compare, before:[[i ? list[i - 1].slug : first, 'Pehle ye padho.']], after: list[i + 1] ? [[list[i + 1].slug, 'Agla step.']] : [] };
  delete t.deep; delete t.compare;
});
exports.cpp = cpp; exports.java = java;
