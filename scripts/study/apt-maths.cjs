// Aptitude (u13) and Maths (u14). One lesson per line: title~idea~rule;rule~worked example~common mistake~question~answer
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const DEEP = require('./extras-aptmath.cjs');
const pairs = (x) => x.split('|').map((p) => { const [q, a] = p.split('@'); return { q, a }; });
const make = (prefix, text) => text.trim().split('\n').map((line, i) => {
  const [title, idea, rules, ex, bad, q, a] = line.split('~');
  const t = { i, slug: `${prefix}-${slug(title)}`, icon: 'bulb', title, hook: idea, points: rules.split(';').map((x) => x.trim()),
    code: { h: 'Solved example', lbl: 'Step by step', src: ex.split('; ').join('\n') },
    mistakes: [bad, 'Sirf formula ratna: pehle samjho ki kya diya hai aur kya poocha hai.'],
    quiz: a === undefined ? pairs(q) : [{ q, a }], recap: rules.split(';')[0].trim(), can: [`${title} ke basic sawaal khud solve karna`] };
  const x = DEEP[t.slug];
  if (x) { t.code.src += '\n\n' + x.ex.join('\n'); t.quiz.push(...pairs(x.q)); }
  return t;
});
module.exports = {
  s131: make('apt', `
Percentage~Percent matlab 100 me se kitna. Shop ka discount yahi hai.~x% of y = x*y/100;a% badha phir b% badha = a+b+ab/100;x% badhne ke baad wapas aane ke liye 100x/(100+x)% ghatao~Price 800, 25% badha; 800*25/100 = 200; New price = 1000~Har percent ko original par lagana jab base badal chuka ho.~20% badhakar 20% ghatane par net?~4% kami.
Profit Loss and Discount~Kharida, becha, fark hi profit ya loss hai.~Profit% = profit/CP*100;SP = CP*(100+p)/100;Discount marked price par lagta hai~CP 500, MP 700, discount 10%; SP = 630; Profit = 130 = 26%~Profit% ko SP par nikalna.~CP 200, SP 250. Profit%?~25%.
Ratio Proportion and Average~Ratio hisse batata hai, average barabar baantna.~a:b = c:d to ad = bc;Average = sum/count;Weighted average me har group ka size multiply karo~1200 ko 2:3 me baanto; Total parts 5, ek part 240; Shares 480 aur 720~Alag size ke groups ke averages ka seedha average lena.~10, 20, 60 ka average?~30.
Simple and Compound Interest~SI sirf mool par, CI byaj par bhi byaj.~SI = P*R*T/100;Amount (CI) = P*(1+R/100)^T;2 saal me CI - SI = P*(R/100)^2~P=1000, R=10, T=2; SI = 200; CI = 1210 - 1000 = 210~Half-yearly me R aadha aur T dugna karna bhoolna.~5000 par 8% SI, 3 saal?~1200.
Number System HCF and LCM~Numbers ke factors aur multiples ka khel.~HCF*LCM = do numbers ka product;3 se bhaag: digits ka sum 3 se bate;Unit digit cycle har 4 par repeat hoti hai (2,3,7,8)~12 aur 18; 12 = 2^2*3, 18 = 2*3^2; HCF = 6, LCM = 36~Product wala rule teen numbers par lagana.~7^5 ka unit digit?~7.
Problems on Ages~Sabki umar har saal barabar badhti hai.~Abhi ki umar x maano;n saal baad sab me n jodo;Umar ka fark kabhi nahi badalta~Pita 3x, beta x. 12 saal baad pita dugna; 3x+12 = 2(x+12); x = 12, pita 36; Ex 2: A, B se 5 saal bada, jod 35; B = 15, A = 20~Sirf ek ki umar me saal jodna.~A:B = 4:5, jod 36. Umar?@16 aur 20|5 saal pehle 20 tha. 5 saal baad?@30|Maa 40, beti 10. Maa kab dugni hogi?@20 saal baad
Mixtures and Alligation~Do cheezein milane par daam beech me aata hai.~Alligation: sasta : mehenga = (mehenga - mean) : (mean - sasta);Jo cheez nahi badalti use pakdo;n baar replace: bacha = V*(1-x/V)^n~20 aur 30 rupaye kilo se 24 wala; Ratio = 6:4 = 3:2; Ex 2: 40 L, milk:water 3:1, 2:1 karne ko 5 L paani; Ex 3: 80 L doodh, 8 L do baar badlo = 64.8 L~Alligation me ratio ulta likhna.~10 aur 20 wale se 15 wala?@1:1|20 L me 10% namak, 5 L paani milao. Ab?@8%|50 L doodh, 5 L ek baar badlo. Bacha?@45 L
`),
  s132: make('apt', `
Time and Work~Kaam ko 1 ya LCM units maano.~Rate = 1/days;Saath kaam me rates judte hain;M1*D1*H1/W1 = M2*D2*H2/W2~A 10 din, B 15 din; Total 30 units, A=3, B=2 per din; Saath = 30/5 = 6 din~Dino ko seedha jod dena.~6 din aur 12 din wale saath?~4 din.
Time Speed Distance Trains and Boats~Doori = chaal x samay.~km/h to m/s: x 5/18;Equal doori ki average speed 2ab/(a+b);Downstream b+s, upstream b-s~150 m train, 54 km/h, pole paar; 54*5/18 = 15 m/s; Time = 10 s~Platform paar karne me train ki length chhodna.~40 aur 60 se aana-jaana, average?~48 km/h.
Permutation Combination and Probability~Order matter kare to permutation, warna combination.~nPr = n!/(n-r)!;nCr = n!/(r!(n-r)!);Probability = favourable/total~5 me se 2 ki team; 5C2 = 10; Captain aur vice: 5P2 = 20~AND par jodna: independent AND me multiply hota hai.~2 dice, sum 7 ki probability?~6/36 = 1/6.
Data Interpretation~Table ya chart se sawaal ka jawab nikalna.~Pehle unit aur heading padho;Percent change = (new-old)/old*100;Options door hon to approximate karo~Sales 2024: 400, 2025: 500; Change = 100; 100/400 = 25% growth~Percentage point aur percent ko ek samajhna.~80 se 60 ka change?~25% kami.
Clocks~Minute aur ghante ki sui ki raftaar alag hai.~Minute sui 6 degree per minute, ghante wali 0.5;Angle = |30H - 5.5M|, 180 se zyada ho to 360 se ghatao;12 ghante me suiyan 11 baar milti hain~3:30 par; |90 - 165| = 75 degree; Ex 2: 6:00 par 180 degree~Ghante ki sui ko minute ke saath na khiskana.~9:00 ka angle?@90 degree|2:20 ka angle?@50 degree|Din me suiyan kitni baar milti hain?@22
Calendars~Din 7 ke chakkar me ghoomte hain.~Odd days = total days ko 7 se bhaag ka remainder;Aam saal 1 odd day, leap 2;Leap: 4 se bate, century 400 se~1 Jan 2026 Thursday; 26 Jan: 25 din baad, remainder 4; Jawab Monday~1900 ko leap saal maanna.~2000 leap tha?@Haan|1 Jan 2027 ka din?@Friday|100 din baad me odd days?@2
`),
  s133: make('apt', `
Series and Coding Decoding~Pattern pakdo: difference, ratio, square ya alternate.~Pehle differences dekho;Phir ratio aur squares;Letters ko A=1 se Z=26 likho~2, 6, 12, 20, ?; Differences 4, 6, 8, 10; Answer 30~Do terms dekhkar pattern maan lena.~3, 9, 27, ?~81.
Blood Relations and Directions~Family tree aur naksha banao, dimaag me mat rakho.~Male/female ke alag nishaan banao;North upar rakho;Seedhi doori ke liye Pythagoras~3 km North, 4 km East; Doori = sqrt(9+16) = 5 km~Naam se gender maan lena.~Pita ki behen ka beta kaun?~Cousin.
Syllogism~Statements ko sach maano aur Venn diagram banao.~All A are B = A circle B ke andar;Conclusion har possible diagram me sach ho;Some A are B ka ulta bhi sach~All pens are tools; All tools are items; So all pens are items~Real life knowledge ghusana.~All cats are animals. Kya all animals cats hain?~Nahi.
Seating Arrangement and Puzzles~Pakke clue pehle bharo.~Line ya circle pehle banao;Centre ki taraf muh ho to left clockwise hota hai;Case banao aur galat case kaato~A,B,C line me; B beech me nahi, C left end; Order C, A, B~Left-right ko apne hisaab se lena.~5 logon ki line me beech ki position?~Teesri.
Verbal Reasoning~Shabdon me chhupa rishta aur tark pakadna.~Analogy me rishta ek sentence me bolo;Odd one out me common gun dhundo;Assumption wo baat hai jo bina kahe maani gayi~Doctor : Hospital :: Teacher : School; Ex 2: Apple, Mango, Potato, Banana me Potato alag; Ex 3: "Exam ke liye padho" maanta hai ki padhne se madad milti hai~Apni raay ko assumption maanna.~Bird : Nest :: Bee : ?@Hive|Alag: Circle, Square, Cube, Triangle@Cube|Book : Pages :: Ladder : ?@Steps
`),
  s141: make('math', `
Real Numbers and Algebra Basics~10th se shuruaat: numbers aur unknown x.~Rational p/q form me likhe ja sakte hain;(a+b)^2 = a^2+2ab+b^2;Equation ke dono side same operation~3x + 5 = 20; 3x = 15; x = 5~(a+b)^2 ko a^2+b^2 likhna.~2x - 4 = 10, x?~7.
Quadratic Equations~Parabola jahan x-axis kaatta hai wahi roots.~x = (-b ± sqrt(b^2-4ac))/2a;D > 0 do real roots, D < 0 koi real root nahi;Sum -b/a, product c/a~x^2-5x+6=0; (x-2)(x-3)=0; x = 2, 3~-b ka sign bhoolna.~x^2 = 49 ke roots?~+7 aur -7.
Functions Graphs Exponents and Logarithms~Function ek machine hai: input do, output lo.~y = mx+c me m slope hai;a^m*a^n = a^(m+n);log(ab) = log a + log b~log2(32); 32 = 2^5; Answer 5~log(a+b) ko log a + log b samajhna.~log10(1000)?~3.
Trigonometry and Coordinate Geometry~Triangle ke angle aur sides ka rishta.~sin^2 + cos^2 = 1;Distance = sqrt((x2-x1)^2+(y2-y1)^2);Slope = (y2-y1)/(x2-x1)~(1,2) se (4,6); dx=3, dy=4; Distance 5~Degree aur radian mila dena.~sin 30 degree?~1/2.
Sets Sequences and Summation~Sigma sirf lambe jod ka short naam hai.~n(A∪B) = n(A)+n(B)-n(A∩B);AP sum = n/2*(2a+(n-1)d);GP sum = a(r^n-1)/(r-1)~1 se 100 ka sum; n(n+1)/2; 5050~Common elements do baar ginna.~2+4+8+16?~30.
`),
  s142: make('math', `
Vectors and Dot Product~AI me har cheez numbers ki list hai.~a.b = a1b1+a2b2+...;Length = sqrt(a.a);cos similarity = a.b/(|a||b|), embeddings me use~a=(1,2), b=(3,4); a.b = 3+8 = 11~Alag length ke vectors ka dot lena.~(1,0).(0,1)?~0, yani perpendicular.
Matrices and Multiplication~Dataset ek matrix hai: rows samples, columns features.~(m x n)(n x p) = (m x p);AB aur BA aam taur par barabar nahi;Transpose rows ko columns banata hai~Row (1,2), column (5,6); 1*5 + 2*6 = 17~Element-wise multiply ko matrix multiply samajhna.~2x3 into 3x4 ka shape?~2x4.
Determinant Inverse and Linear Systems~Equations ka set Ax = b likhte hain.~det 2x2 = ad-bc;det 0 ho to inverse nahi;Solve karne ke liye Gaussian elimination use hota hai~x+y=5, x-y=1; Jodo: 2x=6; x=3, y=2~Har matrix ka inverse maan lena.~a=2,b=1,c=4,d=2 ka det?~0.
Eigenvalues PCA and SVD~Kuch directions transform hone par sirf stretch hoti hain.~Av = λv;PCA sabse zyada variance wali directions chunta hai;SVD: A = U S V^T, compression me use~Diagonal matrix (2, 3); (1,0) ko 2 guna karta hai; Eigenvalues 2 aur 3~PCA se pehle data centre aur scale na karna.~Identity matrix ke eigenvalues?~Sab 1.
Matrix Calculus~Hazaron weights ka derivative ek saath likhna.~Gradient of a^T x = a, aur x^T x ka 2x;x^T A x ka (A + A^T)x;Loss ||Xw - y||^2 ka gradient 2X^T(Xw - y);Jacobian first derivatives ki matrix, Hessian second derivatives ki~f = 3x1 + 4x2; gradient = (3, 4); Ex 2: f = x1^2 + x2^2 at (1,2); gradient = (2, 4); Ex 3: Gradient 0 rakho: X^T X w = X^T y (normal equation)~Shapes check na karna: gradient ka shape variable jaisa hota hai.~w me 10 values. Gradient me kitni?@10|x^T x ka gradient?@2x|R^n se R^m function ke Jacobian ka shape?@m x n
`),
  s143: make('math', `
Limits and Derivatives~Derivative = is pal badlav ki raftaar.~d/dx x^n = n*x^(n-1);d/dx e^x = e^x, ln x = 1/x;Minimum par derivative 0~f = x^2+3x; f' = 2x+3; x=2 par 7~Power kam karna bhoolna.~x^3 ka derivative?~3x^2.
Chain Rule Partial Derivatives and Gradient~Neural network ki training isi par chalti hai.~dy/dx = dy/du * du/dx;Partial me baaki variables constant;Gradient sabse tez badhne ki direction hai~f = x^2*y; df/dx = 2xy; df/dy = x^2~Andar wale function ka derivative chhodna.~(3x+1)^2 ka derivative?~6(3x+1).
Gradient Descent and Optimization~Pahaad se neeche chhote kadam.~w = w - lr * gradient;lr bada ho to bhatak sakta hai, chhota ho to dheere;Convex function me local minimum hi global~f=w^2, w=4, lr=0.1; grad = 8; new w = 3.2~Gradient ko minus ki jagah plus karna.~w=3.2 se agla step?~2.56.
Integration Basics~Curve ke neeche ka area.~∫x^n = x^(n+1)/(n+1) + C (n ≠ -1);Integration derivative ka ulta;Probability density ka total area 1~∫0 se 2, 2x dx; x^2; 4 - 0 = 4~Constant C bhoolna.~∫3x^2 dx?~x^3 + C.
`),
  s144: make('math', `
Descriptive Statistics~Data ko kuch numbers me samjhana.~Mean outliers se hilta hai, median kam;Variance = mean of (x-mean)^2;SD = sqrt(variance)~2, 4, 6; mean 4; variance (4+0+4)/3 = 2.67~Skewed salary data me sirf mean dekhna.~1, 2, 100 ka median?~2.
Conditional Probability and Bayes~Nayi jaankari se vishwas badlo.~P(A|B) = P(A and B)/P(B);P(A|B) = P(B|A)P(A)/P(B);Naive Bayes spam filter isi par~Bimari 1%, test 99% sahi (dono taraf); P(+) = .0099+.0099; P(bimari|+) = 50%~Base rate ko ignore karna.~Fair coin 2 baar head?~1/4.
Distributions and Hypothesis Testing~Data ka shape aur kya fark asli hai.~Normal me lagbhag 68% 1 SD, 95% 2 SD ke andar;z = (x-mean)/SD;p-value: null sach ho to itna extreme data milne ki probability~mean 50, SD 10, x 70; z = 2~p-value ko hypothesis sach hone ki probability maanna.~mean 60, SD 5, x 55 ka z?~-1.
Correlation and Linear Regression~Do cheezon ka rishta aur best-fit line.~r -1 se 1 tak;y = mx+c, m = cov(x,y)/var(x);Loss = mean squared error~x=(1,2,3), y=(2,4,6); m = 2, c = 0; x=4 par 8~Correlation ko cause samajhna.~r = 0 ka matlab?~Linear rishta nahi, doosra ho sakta hai.
Sampling and Confidence Intervals~Poori population naapna mushkil hai, isliye namoona lete hain.~Sample random hona chahiye;Standard error = SD/sqrt(n);Bade sample ka mean lagbhag normal hota hai (Central Limit Theorem, finite variance par);95% interval lagbhag mean ± 1.96 SE~SD 10, n 100; SE = 1; mean 50 ka 95% interval 48.04 se 51.96~Bada par biased sample ko sahi maanna.~SD 20, n 400. SE?@1|SE aadha karne ko n kitna guna?@4|Train-test split me shuffle kyun?@Bias kam karne ko (time series me order rakhein)
Logistic Regression~Naam regression hai, kaam aam taur par classification.~z = wx + b, p = 1/(1 + e^-z);p 0.5 se upar to class 1, threshold badal sakte hain;Log loss = -[y ln p + (1-y) ln(1-p)];Gradient (p - y)x~w=1, b=-2, x=3; z = 1, p = 0.73; y=1 ho to loss = 0.31; Ex 2: gradient = (0.73 - 1) * 3 = -0.81~Imbalanced data me sirf accuracy dekhna.~z = 0 par p?@0.5|p = 0.8 ke odds?@4|Weight ka matlab?@x 1 badhne par log-odds me badlav
`),
};
