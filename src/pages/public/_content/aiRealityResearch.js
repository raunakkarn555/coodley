// Sourced figures for the AI Reality page. Checked 25 December 2026.
// Every number needs a link, a type and a limit. Update the date when you re-check.
export const CHECKED = '25 December 2026';

export const STATS = [
  ['142,393', 'announced US job cuts that cited AI, January to November 2026 (about 21% of all cuts)'],
  ['19%', 'employment gap for ages 22 to 25 in AI-exposed jobs, against less exposed peers'],
  ['10%', 'projected US growth for developers, QA and testers, 2025 to 2035'],
  ['38%', 'share of AI code security tests that failed, October 2026'],
];

export const EVIDENCE = [
  { group: 'Layoffs and jobs', items: [
    { tag: 'Company announcements', t: 'AI is now a major stated reason for layoffs',
      p: 'Challenger counted 692,510 announced US job cuts from January to November 2026. 142,393 cited AI, up 160% on the same months of 2025. In November alone it was 20,992, or 28%. Total cuts were still down 41% year on year.',
      limit: 'This counts what employers say, in announcements. It does not prove AI caused each cut.',
      src: 'Challenger, Gray & Christmas, November 2026 report', url: 'https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf' },
    { tag: 'Payroll data', t: 'The damage is concentrated on beginners',
      p: 'Stanford researchers used ADP payroll records to mid-2026. Workers aged 22 to 25 in AI-exposed jobs, including software developers, are 19% below where they would be had they kept pace with less exposed peers. Experienced workers show no comparable gap.',
      limit: 'US data. The authors call it descriptive, not causal.',
      src: 'Brynjolfsson, Chandar and Chen, Canaries in the Coal Mine, August 2026', url: 'https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects' },
    { tag: 'Economic study', t: 'No clear economy-wide AI shock yet',
      p: 'The Budget Lab at Yale compared AI-exposed and unexposed occupations and found no strong evidence that AI is behind the weaker US labour market.',
      limit: '“Not yet” is not “never”. A broad average can hide pain in one group, such as beginners.',
      src: 'The Budget Lab at Yale, May 2026', url: 'https://budgetlab.yale.edu/research/ai-probably-not-yet-reason-labor-market-weakening' },
    { tag: 'Forecast', t: 'Official projections still show developer growth',
      p: 'The US Bureau of Labor Statistics projects 10% growth for software developers, QA analysts and testers from 2025 to 2035, much faster than average.',
      limit: 'A ten-year US projection. It does not promise any one person a job, or say that the openings are junior.',
      src: 'US BLS, Occupational Outlook Handbook', url: 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm' },
    { tag: 'Employer survey', t: 'Jobs will be destroyed and created, not evenly',
      p: 'The World Economic Forum estimates 170 million jobs created and 92 million displaced worldwide by 2030, a net gain of 78 million. This covers all trends and all sectors, not only AI or software.',
      limit: 'A net gain does not mean the person who loses a job gets the new one.',
      src: 'WEF, Future of Jobs Report 2025', url: 'https://jp.weforum.org/publications/the-future-of-jobs-report-2025/2-jobs-outlook' },
  ] },
  { group: 'India', items: [
    { tag: 'Company figures', t: 'Large IT firms have cut, and still hire freshers',
      p: 'TCS headcount fell by 23,460 in FY26, a figure that includes voluntary exits. It made about 25,000 campus offers for FY27, against about 44,000 trainees onboarded in FY26. Infosys planned about 20,000 freshers.',
      limit: 'Taken from a secondary tracker. Check company filings. An offer or plan is not a joining letter.',
      src: 'Weekday, India Layoffs Tracker 2026', url: 'https://www.weekday.works/post/india-layoffs-tracker-2026' },
    { tag: 'Industry estimate', t: 'The fresher door is much narrower than in 2022',
      p: 'Staffing firm Xpheno’s estimate: fresher IT openings fell from about 6 lakh in FY22 to about 1.2 lakh in FY25, with only a small recovery after that.',
      limit: 'FY22 was an unusual hiring boom, so AI is only one of several causes.',
      src: 'Appwars summary of Xpheno data, December 2026', url: 'https://appwarstechnologies.com/blog/fresher-it-jobs-disappearing' },
  ] },
  { group: 'AI and your skills', items: [
    { tag: 'Randomised trial', t: 'Letting AI do it can leave you not knowing it',
      p: '52 mostly junior engineers learned a new Python library. The AI group averaged 50% on the quiz, the hand-coding group 67%. The biggest gap was in debugging. People who asked AI for explanations did better than people who handed over the work.',
      limit: 'Small study, short tasks, quiz taken right away.',
      src: 'Anthropic, AI assistance and coding skills, January 2026', url: 'https://www.anthropic.com/research/AI-assistance-coding-skills' },
    { tag: 'Randomised trial', t: '“AI makes you 10x” is not an established fact',
      p: 'In early 2025, 16 experienced developers were 19% slower with AI, while believing they were faster. METR’s February 2026 follow-up points towards a speed-up, but its authors call that data unreliable.',
      limit: 'Do not quote “AI makes developers slower” as current. Tools have changed.',
      src: 'METR, February 2026 update', url: 'https://metr.org/blog/2026-02-24-uplift-update/' },
    { tag: 'Vendor test', t: 'Code that runs is often not code that is safe',
      p: 'Across Veracode’s tests, the average security pass rate rose from 56% to 62% in October 2026. So 38% of tests still produced a vulnerability.',
      limit: 'Veracode sells security tools. Its tests are not the same as your reviewed production code.',
      src: 'Veracode GenAI Code Security update, October 2026', url: 'https://www.businesswire.com/news/home/20261029954519/en/' },
  ] },
];

export const COUNTERS = [
  ['“AI is causing all the layoffs.”', 'No. In the Challenger count about 79% of announced 2026 cuts gave other reasons. But 21% is large and it rose sharply, so “AI has no effect” is also false.'],
  ['“Coding is dead.”', 'The data does not show that. Official projections show growth. What has weakened is the easy entry: basic tasks that a beginner used to be paid to do.'],
  ['“Companies are only using AI as an excuse.”', 'Sometimes possibly, and nobody can measure how often. Either way, a person who lost the job has still lost it. Plan for the market you face.'],
  ['“Seniors are safe, so just wait.”', 'Current data shows a smaller effect on experienced workers, not a guarantee. Waiting builds no experience.'],
  ['“Learn one AI tool and you are secure.”', 'Tools change within months. Reading, debugging, testing and judging code move with you to the next one.'],
];

export const HARD_TRUTHS = [
  'Some jobs are being lost, and some people who did nothing wrong are losing them.',
  'Freshers have it harder than experienced people. A certificate and a copied to-do app will not stand out.',
  'Learning fundamentals improves your chances. It does not guarantee a job, on Coodley or anywhere.',
  'The first job may take months and many rejections. Plan your money and time for that.',
  'Nobody knows what 2030 looks like. Keep a second option open and review your plan every six months.',
];

export const ACTIONS = [
  { t: 'If you are a student or fresher', items: ['Build two projects you can explain line by line, and deploy them', 'Add tests and a README that records your decisions', 'Practise debugging without AI every week', 'Apply beyond big IT firms: startups, GCCs, local businesses, internships, open source'] },
  { t: 'If you have a job', items: ['List which of your tasks AI can already do, and move towards the rest', 'Own something end to end: design, release, incidents', 'Keep a written record of measurable results', 'Save three to six months of expenses if you can'] },
  { t: 'If you have been laid off', items: ['Get the letters, dues and benefit details in writing before signing', 'Cut spending early and work out how many months you have', 'Tell former colleagues exactly what role you want', 'Give each week fixed hours for applying and one skill', 'Talk to someone you trust. A layoff is not a verdict on your worth'] },
];
