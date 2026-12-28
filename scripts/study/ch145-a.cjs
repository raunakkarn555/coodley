// Stage 7.4 · Chapter c7-4-5 (Terminal ki Shuruaat) · topics 0-4
module.exports = [
{ i:0, slug:'terminal-shell-first-steps', icon:'monitor', title:'Terminal aur shell kya hai — pehla command',
  hook:`Restaurant me **menu par ungli** rakhna GUI hai. **Waiter ko bolkar** order dena terminal hai: thoda seekhna padta hai, par jo chaho saaf bata sakte ho.`,
  points:[
    `**Terminal** khidki hai; **shell** ([[bash]], [[zsh]]) wo program jo tumhara likha samajhta hai.`,
    `**Kahan milega:** Ubuntu me Terminal app; macOS me Terminal (default shell [[zsh]]); Windows me **WSL** ([[wsl --install]]).`,
    `**Prompt** [[asha@laptop:~$]] = user, computer, folder ([[~]] yaani home). [[$]] normal user, [[#]] root.`,
    `**Command ka dhaancha:** [[command -options arguments]], jaise [[ls -l /tmp]].`,
    `**Chhote option** jud sakte hain: [[ls -la]]. Lambe: [[--all]].`,
    `**Capital-small alag:** [[Photos]] aur [[photos]] do folder hain.`,
    `**Space wale naam** quotes me: [["My Files"]].`,
    `**Ruko:** chalta command [[Ctrl+C]] se band. Terminal me paste [[Ctrl+Shift+V]] (Linux).`],
  code:{demo:false, src:`whoami              # main kaun
pwd                 # main kahan
date                # aaj ki tareekh
echo "Namaste"      # kuch chhapo
ls -l               # yahan kya hai (lambi list)
mkdir "My Files"    # space wala naam
cd "My Files"
pwd
cd ..               # ek folder upar
clear               # screen saaf`, note:`Har command ke baad socho: kya badla? [[pwd]] se apni jagah confirm karte raho.`},
  mistakes:[
    `Internet se copy kiya command bina samjhe chalana, khaaskar [[sudo]] ya [[rm]] wala.`,
    `Tutorial ka [[$]] bhi type kar dena. Wo sirf prompt ka nishaan hai.`],
  quiz:[
    {q:`Terminal aur shell me fark?`, a:`Terminal **khidki** hai, shell **command samajhne wala program**.`},
    {q:`[[~]] kya hai?`, a:`Tumhara **home folder**.`}],
  recap:`Terminal me shell; [[command -option argument]]; [[pwd]], [[ls]], [[cd]] se shuruaat.`,
  can:[`Terminal khol kar basic commands chala sakte ho.`, `Prompt padh sakte ho.`]},

{ i:1, slug:'linux-getting-help', icon:'help', title:'Madad kaise lein — man, --help, type, which',
  hook:`Nayi dawai ke saath **parcha** aata hai. Har command ka parcha computer me hi hai; bas padhna aana chahiye.`,
  points:[
    `**[[--help]]:** jaldi ka saar ([[ls --help]]).`,
    `**[[man ls]]:** poora manual. Neeche [[Space]], dhoondhne ko [[/shabd]], nikalne ko [[q]].`,
    `**[[man]] na ho** (kuch containers me) to [[--help]].`,
    `**[[type cd]]:** built-in hai, alias ya program.`,
    `**[[which node]]:** kaunsa program chalega. **[[command -v]]** scripts me behtar.`,
    `**Built-in ki madad:** bash me [[help cd]].`,
    `**Usage padhna:** [[[ ]]] optional, [[...]] ek se zyada.`,
    `**[[apropos copy]]** se keyword wale commands.`],
  code:{demo:false, src:`ls --help | head -n 20
man ls            # q se bahar
type cd           # cd is a shell builtin
type ls
which bash
command -v git || echo "git installed nahi"
help cd           # bash built-in
apropos directory | head`, note:`[[man ls]] ke andar [[/sort]] likh kar Enter dabao, phir [[n]] se agla match.`},
  mistakes:[
    `[[man]] me phas kar terminal band kar dena. Bas [[q]] dabao.`,
    `Har cheez search engine par, jabki [[--help]] me likha hai.`],
  quiz:[
    {q:`[[man]] se bahar kaise?`, a:`[[q]] dabakar.`},
    {q:`[[which]] kya batata hai?`, a:`[[PATH]] me se **kaunsa program** chalega.`}],
  recap:`[[--help]], [[man]], [[type]], [[which]]: jawab pehle yahin dhoondo.`,
  can:[`Kisi naye command ke options khud pata kar sakte ho.`, `Command kahan se chal raha hai, bata sakte ho.`]},

{ i:2, slug:'linux-shortcuts-history-wildcards', icon:'zap', title:'Tez kaam — Tab, history, Ctrl+R aur wildcards',
  hook:`Phone me **suggestion** se poora shabd aa jaata hai. Terminal me wahi **Tab** hai, aur purane message dhoondhne jaisa **Ctrl+R**.`,
  points:[
    `**Tab:** naam poora karta hai; do baar dabao to saare options.`,
    `**Upar arrow** pichhle commands; **[[Ctrl+R]]** history me dhoondho.`,
    `**[[history]]** list, [[!!]] pichhla command ([[sudo !!]]).`,
    `**Line editing:** [[Ctrl+A]] shuru, [[Ctrl+E]] aakhir, [[Ctrl+U]] shuru tak mitao, [[Ctrl+L]] screen saaf.`,
    `**[[*]]** kitne bhi akshar, **[[?]]** ek akshar, [[[0-9]]] range.`,
    `**Shell pehle wildcard kholta hai,** phir command ko files milti hain.`,
    `**[[{a,b}]]** brace expansion: [[mkdir {src,docs}]].`,
    `**Delete se pehle** wahi pattern [[ls]] se dekho.`],
  code:{demo:false, src:`mkdir -p practice && cd practice
touch a1.txt a2.txt b1.log notes.md
mkdir {src,docs}

ls *.txt          # a1.txt a2.txt
ls a?.txt
ls [ab]1.*
echo *.md         # shell ne pattern khola

history | tail -n 5
rm -i *.log       # -i: pehle poochega`, note:`[[echo *.txt]] se hamesha dekh sakte ho ki pattern kin files par lagega.`},
  mistakes:[
    `[[rm * .txt]] (beech me space): **sab** files gayab. Pehle [[ls]] se jaancho.`,
    `Password command line me likhna: history me reh jaata hai.`],
  quiz:[
    {q:`[[*]] aur [[?]] me fark?`, a:`[[*]] kitne bhi akshar (zero bhi), [[?]] **theek ek**.`},
    {q:`Purana command jaldi kaise?`, a:`[[Ctrl+R]] aur kuch akshar likho.`}],
  recap:`Tab, Ctrl+R, wildcards: kam type, kam galti. [[rm]] se pehle [[ls]].`,
  can:[`History aur shortcuts se tez kaam kar sakte ho.`, `Wildcards surakshit use kar sakte ho.`]},

{ i:3, slug:'linux-editors-nano-vim', icon:'keyboard', title:'Terminal editors — nano aur vim ke zaroori keys',
  hook:`Server par VS Code nahi hota, sirf **pencil** hoti hai. [[nano]] saadi pencil hai, [[vim]] takneek wala pen jiska **dhakkan kholna** seekhna padta hai.`,
  points:[
    `**[[nano file]]:** seedha likho. Save [[Ctrl+O]] phir Enter, bahar [[Ctrl+X]]. [[^]] matlab Ctrl.`,
    `**[[vim]] ke modes:** khulte hi **Normal** (commands), [[i]] se **Insert** (likhna), [[Esc]] se wapas.`,
    `**Vim se bahar:** [[Esc]] phir [[:wq]] (save), [[:q!]] (bina save).`,
    `**Vim me dhoondho:** [[/shabd]], line mitao [[dd]], undo [[u]].`,
    `**[[vimtutor]]** se practice.`,
    `**Default editor:** [[export EDITOR=nano]]; Git ke liye [[git config --global core.editor nano]].`,
    `**Root ki file:** [[sudoedit /etc/hosts]].`,
    `**Config edit se pehle** [[cp file file.bak]].`],
  code:{demo:false, src:`nano notes.txt
#   likho, Ctrl+O, Enter, Ctrl+X

vim notes.txt
#   i          -> insert mode
#   (likho)
#   Esc        -> normal mode
#   :wq        -> save + bahar
#   :q!        -> bina save bahar

export EDITOR=nano
cp notes.txt notes.txt.bak`, note:`Vim me kuch ajeeb ho to pehle [[Esc]], phir [[:q!]].`},
  mistakes:[
    `Vim ke Normal mode me likhne lagna aur har akshar command ban jaana.`,
    `Server ki config bina backup badalna.`],
  quiz:[
    {q:`Vim me bina save bahar?`, a:`[[Esc]], phir [[:q!]].`},
    {q:`Nano me save?`, a:`[[Ctrl+O]] aur Enter.`}],
  recap:`Nano saada; vim me mode samjho: [[i]], [[Esc]], [[:wq]].`,
  can:[`Server par file edit karke save kar sakte ho.`, `Vim se bina ghabraaye nikal sakte ho.`]},

{ i:4, slug:'linux-archives-tar-zip', icon:'package', title:'Files pack karna — tar, gzip, zip, unzip',
  hook:`Ghar shift karte waqt saaman **ek peti** me ([[tar]]) aur phir **dabakar** chhota ([[gzip]]).`,
  points:[
    `**[[tar]]** kai files ko ek file banata hai; **gzip** chhota karta hai. Saath: [[.tar.gz]].`,
    `**Banao:** [[tar -czf naam.tar.gz folder/]] (create, gzip, file).`,
    `**Andar dekho:** [[tar -tzf naam.tar.gz]].`,
    `**Kholo:** [[tar -xzf naam.tar.gz -C jagah/]].`,
    `**zip:** [[zip -r a.zip folder]], [[unzip -l a.zip]], [[unzip a.zip -d jagah]].`,
    `**[[gzip file]]** asli file ko [[file.gz]] se **badal** deta hai; [[-k]] se rakhta hai.`,
    `**Anjaan archive** pehle list karo, khaali folder me kholo.`,
    `**Backup** me tareekh: [[$(date +%F)]].`],
  code:{demo:false, src:`mkdir -p project && echo "hello" > project/a.txt

tar -czf backup-$(date +%F).tar.gz project/
tar -tzf backup-*.tar.gz           # list
mkdir restore
tar -xzf backup-*.tar.gz -C restore/
cat restore/project/a.txt

zip -r project.zip project
unzip -l project.zip
gzip -k project/a.txt && ls project`, note:`Restore karke file padhna hi backup ka asli test hai.`},
  mistakes:[
    `Archive ko bina dekhe home folder me kholna: files bikhar jaati hain.`,
    `Backup banakar kabhi restore karke na dekhna.`],
  quiz:[
    {q:`[[tar -xzf]] ke akshar?`, a:`x = extract, z = gzip, f = file.`},
    {q:`[[tar]] akela size ghatata hai?`, a:`Nahi, sirf **jodta** hai; compress [[gzip]] karta hai.`}],
  recap:`[[-czf]] banao, [[-tzf]] dekho, [[-xzf]] kholo; zip/unzip bhi.`,
  can:[`Folder ka backup bana aur restore kar sakte ho.`, `Archive surakshit khol sakte ho.`]},
];
