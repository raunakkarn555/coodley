// Guided project: public/datasets/sales_messy.csv se final Power BI dashboard tak.
const { screen } = require('./shots.cjs');
const P = 'Power BI Desktop';
const deep = {}, shots = {};
const step = (i, key, title, hook, points, src, mistake, quiz, more, shot) => {
  const slug = `da-project-${key}`;
  deep[slug] = more; shots[slug] = [shot];
  return { i, slug, icon: 'bulb', title, hook, points, code: { h: 'Khud karo', lbl: 'Steps', src }, mistakes: [mistake, 'Checkpoint number match kiye bina agle step par jaana.'], quiz: quiz.map(([q, a]) => ({ q, a })), recap: points[0], can: [`${title}: ye step khud kar sakte ho`] };
};
const topics = [
  step(0, 'sawaal-aur-raw-data', 'Project 1: Sawaal aur raw data', 'Manager poochta hai: 2025 me paisa kahan se aaya, aur aage kis par dhyan dein?',
    ['Pehle sawaal likho, phir data kholo', 'File: /datasets/sales_messy.csv download karo (1225 rows, 8 columns)', 'KPI tay karo: Total Sales, Orders, AOV (average order value)'],
    'Sawaal 1: Total sales kitni?\nSawaal 2: Kaunsa city aur category aage?\nSawaal 3: Mahine ke hisaab se trend?\nGrain: 1 row = 1 order', 'Sawaal tay kiye bina chart banana.',
    [['Is data me 1 row kya hai?', 'Ek order'], ['AOV ka formula?', 'Total Sales divided by number of orders']],
    [['Data ko parakhna', 'Columns: order_id, date, customer_id, city, category, qty, price, sales. Banane se pehle teen cheezein dekho: koi order_id do baar to nahi, text me space ya alag case to nahi, aur koi number khaali to nahi. Is file me teeno problem jaan-boojhkar daali gayi hain.']],
    screen(P, '*Get data|Transform', 'Get data > Text/CSV > sales_messy.csv', 'order_id,city,category,sales;1,Delhi,Clothing,5996;2,Jaipur,Electronics,23997', 'Preview:1225 rows,8 columns', 'Step: file chuno, Load nahi, Transform Data dabao')),
  step(1, 'safai-power-query', 'Project 2: Power Query me safai', 'Gande data par bana sundar dashboard bhi jhooth bolta hai.',
    ['City me Trim aur Capitalize Each Word lagao', 'order_id par Remove Duplicates karo', 'Khaali sales ko qty x price se bharo'],
    'city > Transform > Format > Trim\ncity > Format > Capitalize Each Word\norder_id > Home > Remove Rows > Remove Duplicates\nAdd Column > Custom Column: sales_clean = [qty] * [price]\nPurana sales hatao, sales_clean ka naam sales rakho, type Whole Number', 'Khaali sales wali rows delete kar dena, jabki qty aur price se value nikal sakti hai.',
    [['Safai ke baad kitni rows?', '1200'], ['Kitni duplicate rows hati?', '25'], ['Khaali sales kaise bhari?', 'qty multiply price se']],
    [['Checkpoint', 'View > Column distribution on karo aur neeche "Column profiling based on entire data set" chuno. city me sirf 5 values (Delhi, Jaipur, Mumbai, Patna, Pune), rows 1200, aur sales me 0% empty hona chahiye.'], ['Order kyun zaroori hai', 'Pehle text saaf karo, phir duplicate hatao. Warna "  delhi " aur "Delhi" wali do copies alag dikh sakti hain.']],
    screen(P, 'Home|*Transform|Add Column', 'Format > Trim, Capitalize Each Word', 'order_id,city,sales;1,Delhi,5996;2,Jaipur,23997', 'Applied Steps:Trimmed,Capitalized,Removed Dups,Added sales', 'Step: safai ke baad Home > Close & Apply')),
  step(2, 'model-aur-measures', 'Project 3: Date table aur measures', 'Ek baar measure likho, har chart me sahi number milega.',
    ['Date table banao aur sales se relationship jodo', 'Teen measures: Total Sales, Orders, AOV', 'Har measure ko card me daal kar checkpoint milao'],
    "Date = CALENDAR(DATE(2025,1,1), DATE(2025,12,31))\nMonth = FORMAT('Date'[Date], \"MMM\")\nMonthNo = MONTH('Date'[Date])\nTotal Sales = SUM(sales[sales])\nOrders = DISTINCTCOUNT(sales[order_id])\nAOV = DIVIDE([Total Sales], [Orders])", 'Month ko MonthNo se sort na karna, jisse Apr, Aug, Dec alphabet me aa jaate hain.',
    [['Total Sales kitni aani chahiye?', '42,41,111'], ['AOV lagbhag kitna?', '3,534'], ['Month sahi order me kaise aaye?', 'Month column ko MonthNo se sort karke']],
    [['Jodne ka tareeka', "Table tools > Mark as date table karo. Model view me 'Date'[Date] ko sales[date] par drag karo. Cardinality 1 se many, filter direction single. Pehle date column ka type Date hona chahiye. Month aur MonthNo calculated columns hain, measures nahi."]],
    screen(P, 'Home|*New measure|New table', 'AOV = DIVIDE([Total Sales],[Orders])', 'Total Sales,Orders,AOV;4241111,1200,3534', 'Model:Date (1),sales (many)', 'Step: cards ke number upar wale se match karo')),
  step(3, 'final-dashboard', 'Project 4: Final dashboard banao', 'Ek screen, teen sawaal, teen jawab.',
    ['Upar 3 KPI cards, beech me trend, neeche city aur category', 'Month trend ke liye line chart, tulna ke liye bar chart', 'City aur Month ke slicer lagao'],
    'Card: Total Sales | Card: Orders | Card: AOV\nLine chart: X = Month, Y = Total Sales\nBar chart: Y = city, X = Total Sales (bade se chhota)\nBar chart: Y = category, X = Total Sales\nSlicers: city, Month', 'Ek page par das visuals bhar dena.',
    [['Sabse zyada sales wala city?', 'Delhi, lagbhag 9.98 lakh'], ['Top category aur uska hissa?', 'Electronics, lagbhag 73 percent'], ['Sabse achha mahina?', 'May, lagbhag 4.71 lakh']],
    [['Test karo', 'Slicer me Delhi chuno: Total Sales 9,97,921 honi chahiye. Na aaye to safai ya relationship dobara jaancho. Chart title me nateeja likho, jaise "Electronics se 73% kamai".']],
    screen(P, 'Home|*Insert|View', 'Sales Overview 2025', 'Total Sales,Orders,AOV;42.41L,1200,3534;Trend: May top,City: Delhi top,Electronics 73%', 'Slicers:City,Month', 'Step: title likho, colors 2-3 hi rakho')),
  step(4, 'insight-aur-portfolio', 'Project 5: Nateeja batao aur portfolio banao', 'Dashboard tab kaam ka hai jab usse koi faisla nikle.',
    ['Har insight me: kya dikha, kyun zaroori, aage kya karein', 'Data kya nahi batata, wo bhi likho', 'GitHub par pbix, screenshot aur README rakho'],
    'Insight: Electronics = 73% sales.\nRisk: ek category par zyada nirbharta.\nAction: Clothing aur Books ke offers test karo.\nSeema: cost data nahi, isliye profit nahi bata sakte.', 'Sales ko profit kehna.',
    [['Profit kyun nahi bata sakte?', 'Data me cost column nahi hai'], ['Electronics par nirbharta kya hai?', 'Ek business risk']],
    [['Interview me kaise bolein', 'Do minute me: sawaal, gandagi jo mili (25 duplicate, 30 khaali sales, gande city naam), safai, teen insights aur ek action. Saaf bolo ki ye practice dataset hai.']],
    screen(P, 'Home|File|*Export', 'File > Export > PDF', 'Deliverable,Kahan;pbix file,GitHub;Screenshot,README', 'README:Sawaal,Safai,Insights,Seema', 'Step: apne dashboard ka asli screenshot README me lagao')),
];
module.exports = { topics, deep, shots };
