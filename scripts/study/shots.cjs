// Screen chitra (SVG mockups) for Excel and Power BI lessons. These are drawings, not real screenshots.
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const box = (x, y, w, h, f, s = '#cbd5e1') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}"/>`;
const txt = (x, y, t, f = '#0f172a', b = 400) => `<text x="${x}" y="${y}" font-size="12" font-family="system-ui,sans-serif" font-weight="${b}" fill="${f}">${e(t)}</text>`;
// app | menu (| separated, * = click here) | bar (formula) | grid (rows ";", cells ",") | side "Title:item,item" | step
const screen = (app, menu, bar, grid, side, step) => {
  let o = box(0, 0, 640, 300, '#fff') + box(0, 0, 640, 28, app === 'Excel' ? '#166534' : '#f2c811') + txt(10, 19, app, app === 'Excel' ? '#fff' : '#111', 700);
  menu.split('|').forEach((m, i) => { const on = m[0] === '*', x = 8 + i * 104; o += box(x, 34, 98, 24, on ? '#fef08a' : '#f1f5f9', on ? '#dc2626' : '#cbd5e1') + txt(x + 6, 50, m.replace('*', ''), '#0f172a', on ? 700 : 400); });
  o += box(8, 64, 624, 22, '#f8fafc') + txt(14, 79, bar);
  const rows = grid.split(';').map((r) => r.split(',')), w = 450 / rows[0].length;
  rows.forEach((r, i) => r.forEach((c, j) => { o += box(8 + j * w, 94 + i * 26, w, 26, i ? '#fff' : '#e2e8f0') + txt(13 + j * w, 111 + i * 26, c, '#0f172a', i ? 400 : 700); }));
  const [head, items] = side.split(':');
  o += box(466, 94, 166, 160, '#f8fafc') + txt(474, 112, head, '#0f172a', 700) + items.split(',').map((t, i) => txt(474, 136 + i * 22, t)).join('');
  o += box(8, 262, 624, 30, '#fee2e2', '#dc2626') + txt(16, 281, step, '#7f1d1d', 700);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="${e(app + ': ' + step)}" style="width:100%;min-width:520px;height:auto">${o}</svg>`;
};
const X = 'Excel', P = 'Power BI Desktop';
const sales = 'order_id,city,qty,price;1,Delhi,4,1499;2,Jaipur,3,7999;3,Delhi,1,2999';
module.exports = {
  'da-data-analytics-kya-hai-aur-spreadsheet-basics': [screen(X, 'Home|Insert|*Data|View', 'A1: order_id', sales, 'Dhyan do:Row = 1 order,Column = 1 baat,Upar header', 'Step: Data tab > From Text/CSV se sales.csv kholo')],
  'da-formulas-conditions-and-lookups': [screen(X, '*Home|Formulas|Data', 'E2: =C2*D2', 'order_id,city,qty,price,sales;1,Delhi,4,1499,5996;2,Jaipur,3,7999,23997;3,Delhi,1,2999,2999', 'Delhi total:SUMIFS use karo,Jodo: E column,Shart: city Delhi', 'Step: E2 me formula likho, Enter, phir fill handle double-click')],
  'da-cleaning-data-in-spreadsheets': [screen(X, 'Home|*Data|View', 'Data > Remove Duplicates', 'order_id,city,sales;1,  delhi ,5996;1,  delhi ,5996;2,Jaipur,', 'Problem:Faltu space,Duplicate row,Khaali sales', 'Step: pehle copy sheet, phir Data > Remove Duplicates')],
  'da-pivot-tables': [screen(X, 'Home|*Insert|Data', 'Insert > PivotTable', 'City,Sum of sales;Delhi,997921;Pune,874544;Mumbai,859101', 'PivotTable Fields:Rows: city,Values: Sum sales,Filters: category', 'Step: city ko Rows me aur sales ko Values me drag karo')],
  'da-charts-and-a-simple-dashboard': [screen(X, 'Home|*Insert|Data', 'Insert > Column or Bar Chart', 'Category,Sales (lakh);Electronics,30.9;Clothing,6.9;Books,2.7', 'Chart title:Electronics se,73% sales', 'Step: summary select karo, Insert > Bar Chart')],
  'da-power-bi-setup-and-power-query': [screen(P, '*Get data|Transform|Refresh', 'Home > Get data > Text/CSV', sales, 'Applied Steps:Source,Promoted Headers,Changed Type', 'Step: Get data se CSV chuno, phir Transform Data')],
  'da-data-modelling': [screen(P, 'Report|Table|*Model', 'Model view: 1 (customers) se * (sales)', 'Table,Key column,Side;customers,customer_id,1;sales,customer_id,many', 'Relationship:Cardinality: 1:*,Direction: Single', 'Step: customer_id ko ek table se doosri par drag karo')],
  'da-dax-basics-to-time-intelligence': [screen(P, 'Home|*New measure|New column', 'Total Sales = SUM(sales[sales])', 'Measure,Value;Total Sales,4241111;Orders,1200;AOV,3534', 'Data pane:sales table,  Total Sales,  Orders', 'Step: New measure dabao, formula likho, Enter')],
  'da-dashboard-design-and-sharing': [screen(P, 'Home|Insert|View|*Publish', 'Page: Sales Overview', 'Total Sales,Orders,AOV;42.41L,1200,3534;Monthly line chart,City bar chart,Category bar', 'Filters:Month slicer,City slicer', 'Step: KPI upar, chart neeche, phir Publish')],
};
module.exports.screen = screen;
