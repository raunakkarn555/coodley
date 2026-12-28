// AI Reality page — all copy lives here (English, no emoji, no invented statistics; sourced figures live in aiRealityResearch.js).
// Rule for this page: facts we are sure of are stated plainly; predictions are labelled "estimate";
// anything about jobs data points the reader to official sources instead of quoting numbers.

export const TOC = [
  ['evidence', 'Research and data'],
  ['layoffs', 'Layoffs and fear'],
  ['calculator', 'The calculator point'],
  ['myths', 'Fear vs Fact'],
  ['fundamentals', 'What never goes out of date'],
  ['history', 'This has happened before'],
  ['ai-can', 'What AI can do'],
  ['learn-with-ai', 'Learning with AI'],
  ['plan', '90-day plan'],
  ['faq', 'Q&A'],
];

export const CALC_REASONS = [
  {
    t: 'To catch wrong answers',
    p: 'Say you need 18% GST on 1200. By mistake you press 1200 × 1.8 and get 2160. Someone who knows that 18% is roughly one fifth (about 200) will immediately say “something is off”. Someone who does not will write 2160 on the bill. The correct answer is 216.',
  },
  {
    t: 'To decide the question',
    p: 'A calculator only works when you know what to ask. Turning “how much did I save after the shop’s discount?” into multiplication and subtraction is a human job. AI is the same: you first have to put the problem into the right words.',
  },
  {
    t: 'The base for further study',
    p: 'Understanding addition and multiplication is what opens up fractions, algebra and everything after. In programming too, understanding variables, loops and data structures is what opens up system design and debugging. Skip the foundation and the floors above are weak.',
  },
  {
    t: 'The responsibility is yours',
    p: 'If a bill is wrong, nobody scolds the calculator; they scold you. If a bug reaches production, “AI wrote it” is not an answer. You are responsible for the code you merge.',
  },
];

export const CODE_EXAMPLE = {
  title: 'The same calculator mistake, in code',
  intro: 'Suppose AI gave you this query for “remove inactive users”:',
  code: `-- What AI gave (wrong):
DELETE FROM users;

-- What it should be:
DELETE FROM users WHERE last_login < NOW() - INTERVAL '1 year';
-- Even then, run a SELECT first to see how many rows match,
-- and run it with a transaction/backup.`,
  outro:
    'Someone who knows SQL basics spots the missing “WHERE” in a second. Someone who does not wipes the whole table. That is the difference between driving AI and following behind it.',
};

export const MYTHS = [
  {
    fear: 'AI will replace all developers.',
    fact: 'Nobody can say for sure what will happen in 10 years, and we will not lie about it. This much is certain: AI is doing some repetitive work (boilerplate, simple scripts) quickly. Building software is not just writing code: it is understanding the problem, choosing trade-offs, debugging a misbehaving system and owning the result. Those jobs are still with people.',
  },
  {
    fear: 'Learning to code is pointless now, AI will build it for me.',
    fact: 'AI also says wrong things, and says them with full confidence (this is called hallucination). If you cannot read code, you cannot check it. Without fundamentals you are a passenger, not the pilot. For someone who is learning, AI is a fast tutor and pair programmer.',
  },
  {
    fear: 'Junior and fresher jobs will disappear.',
    fact: 'The change in entry-level hiring is real and we will not hide it: projects made only by copying tutorials are losing value. But people who know fundamentals, build good projects, test and deploy, and use AI tools with understanding are still needed. For actual job numbers, read official labour and industry reports yourself (see “Where to check the facts” below).',
  },
  {
    fear: 'I am very late, everyone has already learned it all.',
    fact: 'Tools change every few years, fundamentals do not. And today’s learner has something that did not exist before: a patient tutor available 24 hours. The problem is not being late, it is wandering without a plan.',
  },
  {
    fear: 'Just learn prompt engineering, no need for coding.',
    fact: 'Writing a good prompt means thinking clearly and knowing the right vocabulary. Someone who knows “database index”, “race condition” or “pagination” gets far better work out of AI. Prompting is a skill, but one built on top of fundamentals.',
  },
  {
    fear: 'Then I should just ignore AI, it is a threat.',
    fact: 'That is also the wrong path. Look at AI with neither fear nor blind trust. Use it like a copilot: fast, but with the steering in your hands. Someone who can use AI and also understands the work is ahead in both worlds.',
  },
];

export const FUNDAMENTALS = [
  {
    t: 'Data Structures and Algorithms',
    why: 'AI will give you a solution. But whether it is O(n^2) or O(n log n), and what happens with 1 million users, is your job to think about. Interviews still ask this too.',
    unit: 'dsa',
  },
  {
    t: 'How the web works (HTTP, DNS, browser)',
    why: 'When a page will not load or a CORS error appears, AI’s guesses help only if you can tell whether a guess is heading in the right direction.',
    unit: 'cs-fundamentals',
  },
  {
    t: 'Databases and transactions',
    why: 'Mistakes in data like money or orders are not forgiven. Understanding ACID, indexes and schema design is what tells you whether AI’s query is safe.',
    unit: 'databases',
  },
  {
    t: 'System design trade-offs',
    why: 'Add a cache, add a queue, or keep it simple: the answer is “it depends”. Working out what it depends on is a human job.',
    unit: 'system-design',
  },
  {
    t: 'Debugging and testing',
    why: 'AI’s code will run, but tests tell you whether it runs correctly. The habit of debugging is the biggest force multiplier.',
    unit: 'frontend',
  },
  {
    t: 'Security basics',
    why: 'AI sometimes produces insecure code (SQL injection, leaked keys, weak auth). To catch it, you need to know where the danger lies.',
    unit: 'backend',
  },
  {
    t: 'Clean design and OOP',
    why: 'Making code run matters less than whether someone can change it six months later. Do not ask AI for that judgement; build your own.',
    unit: 'oop-lld',
  },
  {
    t: 'Git and teamwork',
    why: 'Real work happens in teams: reviews, branches, conflicts, communication. All of this happens between people.',
    unit: 'cs-fundamentals',
  },
];

export const HISTORY = [
  {
    tool: 'Calculators and spreadsheets',
    fear: 'People who do the accounts (accountants, clerks) will lose their work.',
    reality: 'The way of calculating changed. People who understand accounting are still needed; there is just less manual adding and subtracting and more analysis.',
  },
  {
    tool: 'Compilers',
    fear: 'If machine code is generated automatically, what will programmers do?',
    reality: 'Programmers started building much bigger software instead of writing assembly. The level of work went up.',
  },
  {
    tool: 'Google and Stack Overflow',
    fear: 'Everything is online now, so why remember anything?',
    reality: 'Finding answers became easy, but choosing the right one and applying it to your case remained a skill.',
  },
  {
    tool: 'IDEs, autocomplete and frameworks',
    fear: 'So much is automatic now, who will learn to code?',
    reality: 'People started building bigger products. More work in less time, but a greater need for design and understanding.',
  },
  {
    tool: 'Cloud',
    fear: 'Servers will manage themselves, what happens to sysadmins?',
    reality: 'The work turned into DevOps/SRE: new skills, new roles.',
  },
];
export const HISTORY_NOTE =
  'One important note: these analogies are not perfect. AI is more general than earlier tools, so “it turned out fine before” is no guarantee. All we are saying is that people who kept learning and adapting survived and moved ahead, and that is still the most sensible strategy.';

export const AI_GOOD = [
  'First drafts of boilerplate and repetitive code',
  'Quick reminders of syntax or a library',
  'Explaining error messages in plain language',
  'Converting code from one language to another',
  'Setting up the scaffold for tests',
  'A starting point for things like regex, SQL and config',
  'Explaining a concept in different ways (like a tutor)',
];
export const AI_STRUGGLES = [
  'The context of your whole codebase and business',
  'New or little-known libraries (it may suggest old APIs)',
  'Untangling incomplete or confusing requirements',
  'Security and edge cases (staying confident while wrong)',
  'Performance and trade-offs at large scale',
  'Telling you whether something should be built at all',
  'Taking responsibility. A person still has to answer for mistakes',
];

export const DOS = [
  'Try on your own for 20 to 30 minutes first, then ask AI for help.',
  'Ask AI to “explain it to me as if I am new”, then repeat it in your own words.',
  'Get AI to review code you wrote: “what is wrong or risky here?”',
  'Run the code AI gives you, break it, and write tests.',
  'Ask AI to quiz you and check your answers.',
];
export const DONTS = [
  'Do not copy and paste without reading.',
  'Do not have a whole project built from one prompt.',
  'Do not believe an AI answer without running it.',
  'Do not mistake “I got it” for “I know it”. Close it and write it yourself.',
  'Do not open AI for every small doubt. Let your brain struggle a little.',
];
export const THREE_PASS = [
  ['Understood?', 'Can you explain it in your own words without looking?'],
  ['Ran it?', 'Did you run the code, try other inputs and write a test?'],
  ['Broke it?', 'Did you change something, predict the result first, then check?'],
];

export const PLAN = [
  {
    m: 'Month 1',
    t: 'Make the foundation solid',
    items: ['HTML, CSS and JavaScript basics (Unit 1, Stages 1.1 to 1.3)', 'A small project after each topic; first draft without AI', 'One reading page a day, ticked off in the Tracker'],
    link: ['/learn/roadmap/frontend/', 'Unit 1 — Frontend'],
  },
  {
    m: 'Month 2',
    t: 'Make AI your reviewer',
    items: ['React and one real project (Stage 1.5)', 'Take code reviews and explanations from AI, not copy-paste', 'Build a testing habit (Stage 1.6)'],
    link: ['/learn/roadmap/frontend/react-complete/', 'Stage 1.5 — React'],
  },
  {
    m: 'Month 3',
    t: 'Ship and add an AI feature',
    items: ['Deploy the project and write a README', 'A small AI feature from the backend or Unit 9', 'Start DSA practice alongside'],
    link: ['/learn/roadmap/ai-for-developers/', 'Unit 9 — AI for Developers'],
  },
];

export const FAQS = [
  {
    question: 'Will AI replace me?',
    answer:
      'Nobody can answer that for sure, and anyone who does is either scared or selling something. What is certain is that the nature of the work is changing. The most sensible strategy: strengthen your fundamentals, ship projects and learn to use AI as a copilot.',
  },
  {
    question: 'If AI can solve it, why should I learn DSA?',
    answer:
      'DSA is not just about memorising solutions, it is a way of thinking: how costly is each approach. You can only tell whether AI’s answer is correct and will hold up at scale if you understand this. Interviews still ask it too.',
  },
  {
    question: 'Is learning to code still worth it?',
    answer:
      'Yes, but the “watch a tutorial and copy it” approach is getting weaker. Learning with understanding, building projects, deploying and testing matter more than before. For job numbers, check official reports; we do not give made-up figures.',
  },
  {
    question: 'How much AI should I use while learning?',
    answer:
      'Use the three-pass rule: Understood? Ran it? Broke it? Try yourself first, then have AI explain, then run its code and break it. If you cannot rebuild it without AI, you have only seen it, not learned it.',
  },
  {
    question: 'Why does AI make so many mistakes?',
    answer:
      'AI predicts the most likely next word or code from patterns. So it sometimes produces something that looks right but is not (hallucination). Always check its output: run it, test it, compare it with the docs.',
  },
  {
    question: 'I am from a non-CS background, is it possible for me?',
    answer:
      'Yes. Coodley’s roadmap starts from absolute zero. What matters is how regularly you learn and build, more than your degree.',
  },
  {
    question: 'I am really scared. What should I do?',
    answer:
      'Fear is normal, many people feel it. Turn it into small tasks: read one reading page today, write one small program. One step a day and one project, that is all. If the worry grows too much, it is also fine to talk to a friend, mentor or counsellor.',
  },
];

export const NO_GUARANTEE = [
  'We do not guarantee a job.',
  'We do not predict the future. Where something is an estimate, we call it an estimate.',
  'We do not print made-up figures or claims like “X% of jobs are gone”.',
  'Where we are not sure of something, we write “verify this”.',
];
export const WHERE_TO_CHECK = [
  'For data on jobs and skills, read government labour reports and major industry reports yourself (such as the World Economic Forum’s Future of Jobs reports, or your country’s labour statistics). Look for this year’s report, not an old one.',
  'For what a tool can do, read its official documentation, not claims on Twitter or YouTube.',
  'When someone says “X is finished” or “everything is easy now”, ask: what is the evidence and what are they selling?',
];
