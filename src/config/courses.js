import STUDY_SLUGS from './studySlugs.json' with { type: 'json' };
// Coodley courses (batches). Each course is a bundle of roadmap units; the units themselves
// (stages, chapters, topics, reading pages) always come from the syllabus, never copied here.
export const COURSES = [
  {
    slug: 'full-stack',
    title: 'Full Stack Developer Course',
    short: 'Full Stack',
    icon: 'rocket',
    color: '#3de8b0',
    units: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9'],
    duration: 'About 12 months (1-2 hours a day)',
    tagline: 'From zero to production-level full-stack developer: frontend, backend, databases, DSA, system design and job preparation.',
    who: ['Beginners who want to learn coding from zero', 'College students who want a complete placement roadmap', 'Anyone stuck in tutorial hell who wants to build real projects'],
    how: [
      ['Choose units', 'The course has 9 units in order. Start at Unit 1. To skip units, pick your own set in My Path.'],
      ['Read the pages', 'Each topic has a reading page in simple Hinglish: key points, code, mistakes, quiz and recap.'],
      ['Build a small project', 'Each chapter ends with a build or practice topic. Reading is not enough; you need to build.'],
      ['Tick them off', 'The Progress Tracker shows only your chosen units and calculates the percentage from them.'],
    ],
    outcome: 'By the end you can design, build, test and deploy a full-stack app and prepare for interviews. We do not guarantee a job.',
  },
  {
    slug: 'english',
    title: 'English for Work Course',
    short: 'English',
    icon: 'mic',
    color: '#facc15',
    units: ['u10'],
    duration: '12-week plan (30 minutes a day)',
    tagline: 'Speak fluently and confidently in meetings, updates, feedback, presentations and interviews.',
    who: ['People who understand English but get stuck while speaking', 'Developers who want confidence in meetings and standups', 'Anyone preparing for interviews in English'],
    how: [
      ['Sounds and grammar first', 'Stage 10.1 covers the pronunciation and grammar basics you need for speaking.'],
      ['Then speaking patterns', 'Stage 10.2 gives ready-made patterns for daily conversation and vocabulary.'],
      ['Work situations', 'Stage 10.3 covers meetings, updates, feedback, presentations, email and interviews.'],
      ['Speak daily', 'Stage 10.4 has shadowing, recording and a 12-week practice plan.'],
    ],
    outcome: 'This course is self-written and has not been reviewed by a teacher or native speaker. Please verify the named resources. Fluency comes from practice, not just reading.',
  },
];

// Single-track courses. The shared "how" steps keep each entry short.
const HOW = [
  ['Enroll for free', 'Log in, then one click adds the course to My courses.'],
  ['Read in order', 'Follow the stages. Each topic has a reading page in simple Hinglish with code, mistakes, a quiz and a recap.'],
  ['Practise', 'Do the build and practice topic at the end of each chapter.'],
  ['Track progress', 'Tick topics in the Progress Tracker and watch your course percentage grow.'],
];
const solo = (slug, short, icon, color, units, duration, tagline, who, needs, outcome) => (
  { slug, short, title: `${short} Course`, icon, color, units, duration, tagline, who, needs, outcome, how: HOW }
);
COURSES.push(
  solo('frontend', 'Frontend Developer', 'laptop', '#60a5fa', ['u1'], 'About 3-4 months', 'HTML, CSS, JavaScript, React, Next.js and TypeScript, up to production level.', ['Beginners who want to build websites', 'Developers moving into React'], 'No experience needed.', 'You can build responsive, accessible web app frontends on your own.'),
  solo('backend', 'Backend Developer', 'server', '#a78bfa', ['u2', 'u3'], 'About 3-4 months', 'Node.js, Express, APIs, authentication, deployment and databases.', ['Frontend developers adding backend skills', 'Anyone who wants to build APIs'], 'Basic JavaScript.', 'You can design, secure and deploy an API backed by a database.'),
  solo('dsa', 'DSA', 'brain', '#f472b6', ['u4'], 'About 6 months', 'DSA from zero to advanced in C++ and Java: what to learn first, which language to pick, then every major pattern for interviews.', ['Students preparing for placements', 'Developers preparing for interviews'], 'None. Language basics are covered first.', 'You can analyse a problem, choose a pattern and explain the complexity.'),
  solo('databases', 'Databases', 'layers', '#22d3ee', ['u3'], 'About 2 months', 'SQL, PostgreSQL, ORMs, MongoDB, Redis and schema design.', ['Developers who work with data', 'Interview candidates'], 'Basic programming.', 'You can write queries and design and optimise a schema.'),
  solo('system-design', 'System Design', 'hexagon', '#fb923c', ['u5'], 'About 2 months', 'From how a URL opens to scaling, caching, queues, microservices and interview design problems.', ['Developers preparing for design rounds'], 'Backend and database basics.', 'You can structure a system design answer and discuss trade-offs.'),
  solo('cs-fundamentals', 'CS Fundamentals', 'book', '#4ade80', ['u7'], 'About 3 months', 'Operating systems, networks, DBMS theory, Linux and Git.', ['Placement aspirants', 'Self-taught developers'], 'None.', 'You understand the foundations behind everyday development.'),
  solo('lld', 'OOP and Low Level Design', 'code', '#f87171', ['u8'], 'About 2 months', 'OOP, SOLID, UML, design patterns and classic LLD problems.', ['Developers preparing for LLD rounds'], 'One OOP language and basic DSA.', 'You can design and code classic LLD problems.'),
  solo('ai', 'AI for Developers', 'bot', '#c084fc', ['u9'], 'About 2 months', 'LLM APIs, prompts, embeddings, RAG, agents and evals.', ['JavaScript developers building AI features'], 'JavaScript with Node.js or React.', 'You can build and ship an AI-powered feature.'),
  solo('job-prep', 'Job Preparation', 'briefcase', '#fbbf24', ['u6'], 'About 2 months', 'Resume, portfolio, interviews, job search and capstone projects.', ['Final-year students', 'Job seekers'], 'Complete at least one technical course first.', 'You have a resume, a portfolio and an interview plan. A job is not guaranteed.'),
);
// Short courses cut from existing content. `stages` limits a course to those stages of its units.
const byStage = (slug, title, short, icon, color, stages, duration, tagline, who, needs, outcome) => ({
  slug, title, short, icon, color, stages, units: [...new Set(stages.map((s) => `u${s.slice(1).split('-')[0]}`))], duration, tagline, who, needs, outcome, how: HOW,
});
// Placed right after Full Stack and English, in beginner order.
COURSES.splice(2, 0,
  byStage('html-mastery', 'HTML Mastery Course', 'HTML Mastery', 'fileText', '#fb7185', ['s1-1'], 'About 3-4 weeks', 'HTML5, semantic tags, forms and accessibility. The first step for every beginner.', ['Complete beginners', 'Anyone who wants accessible markup'], 'No experience needed.', 'You can structure a clean, accessible web page.'),
  byStage('css-mastery', 'CSS Mastery Course', 'CSS Mastery', 'droplet', '#38bdf8', ['s1-2'], 'About 5-7 weeks', 'Selectors, Flexbox, Grid, responsive design and modern CSS.', ['Beginners who know basic HTML', 'Developers who struggle with layouts'], 'Basic HTML.', 'You can build responsive layouts from a design.'),
  byStage('javascript-mastery', 'JavaScript Mastery Course', 'JavaScript Mastery', 'code', '#facc15', ['s1-3'], 'About 8-10 weeks', 'Core JavaScript, arrays and objects, ES6+, async and OOP.', ['Beginners ready for programming', 'Anyone preparing for React or Node.js'], 'Basic HTML and CSS.', 'You can write and debug JavaScript with confidence.'),
  byStage('typescript', 'TypeScript Course', 'TypeScript', 'code', '#3b82f6', ['s1-7'], 'About 4-6 weeks', 'TypeScript from basic to advanced: types, generics, advanced types and real project setup.', ['JavaScript developers who want type safety', 'Anyone preparing for React, Next.js or Node.js jobs'], 'Good JavaScript basics.', 'You can write type-safe JavaScript projects, read type errors and set up tsconfig. We do not guarantee a job.'),
  byStage('nodejs-express', 'Node.js and Express.js Course', 'Node.js and Express', 'server', '#4ade80', ['s2-1', 's2-2', 's2-3'], 'About 2-3 months', 'Backend with JavaScript, from the first script to secure, tested, production-ready Express APIs.', ['JavaScript developers moving to backend', 'Anyone who wants to build APIs'], 'Good JavaScript basics, including async/await.', 'You can build, secure and test REST APIs with Node.js and Express. We do not guarantee a job.'),
  byStage('sql-mongodb', 'SQL and MongoDB Course', 'SQL and MongoDB', 'database', '#f472b6', ['s3-1', 's3-2', 's3-3'], 'About 2-3 months', 'Databases from your first table and first document to design, performance, security and backups.', ['Beginners who have never used a database', 'Developers preparing for backend work and interviews'], 'No database experience needed. Basic JavaScript helps for the Node.js parts.', 'You can design, query, secure and tune SQL and MongoDB databases. We do not guarantee a job.'),
  byStage('react-nextjs', 'React and Next.js Course', 'React and Next.js', 'atom', '#22d3ee', ['s1-5'], 'About 2 months', 'A job-focused course: React, hooks, patterns, routing, Next.js and TypeScript.', ['Job seekers aiming at frontend roles', 'JavaScript developers moving to React'], 'Good JavaScript basics.', 'You can build production-style React and Next.js apps. A job is not guaranteed.'),
  byStage('placement-crash', 'Placement Crash Course', 'Placement Crash', 'rocket', '#fb923c', ['s4-1', 's4-2', 's4-3', 's4-4', 's4-5', 's4-6', 's7-1', 's7-2', 's7-3', 's7-4', 's7-5', 's6-1', 's6-2', 's6-3', 's6-4'], 'About 6-9 months', 'DSA, CS Fundamentals and Job Preparation in one bundle.', ['Final-year students', 'Anyone preparing for campus placements'], 'Basic programming.', 'You have covered DSA, core CS and interview preparation. Placement is not guaranteed.'),
  byStage('git-linux', 'Git and Linux Starter Course', 'Git and Linux', 'github', '#a3e635', ['s7-4', 's7-5'], 'About 5-6 weeks', 'Linux command line, Bash, Git and GitHub, from the first command to advanced workflows.', ['Beginners', 'Developers who want to work comfortably in a terminal'], 'No experience needed.', 'You can use the terminal and collaborate with Git and GitHub.'),
);
// Language courses: chosen chapters of Stage 4.1, beginner chapter first.
[
  ['cpp', 'C++', '#60a5fa', ['c4-1-3', 'c4-1-1', 'c4-1-6'], 'cpp-first-program'],
  ['java', 'Java', '#fb923c', ['c4-1-4', 'c4-1-2', 'c4-1-7'], 'java-first-program'],
].forEach(([slug, name, color, chapters, first]) => COURSES.push({
  ...byStage(slug, `${name} Programming Course`, name, 'code', color, ['s4-1'], 'About 6-8 weeks', `${name} from your first program to OOP, collections and problem solving, in simple Hinglish.`,
    ['Complete beginners', `Students preparing for coding interviews in ${name}`], 'A computer and the free compiler setup shown in the first lesson.', `You can write ${name} programs, use classes and the standard library, and start practising DSA.`),
  chapters,
  start: `/study/cpp-java-for-dsa/${first}/`,
}));

// DSA opens on its beginner lesson.
COURSES.find((c) => c.slug === 'dsa').start = '/study/cpp-java-for-dsa/dsa-kya-hai/';

// Tool courses: beginner chapter, the existing chapter, then advanced.
[
  ['docker', 'Docker', 'server', '#38bdf8', 's2-4', ['c2-4-8', 'c2-4-1', 'c2-4-9'], 'docker-first-container'],
  ['redis', 'Redis', 'database', '#f87171', 's3-2', ['c3-2-8', 'c3-2-2', 'c3-2-9'], 'redis-zero-se'],
].forEach(([slug, name, icon, color, stage, chapters, first]) => COURSES.push({
  ...byStage(slug, `${name} Course`, name, icon, color, [stage], 'About 3-4 weeks', `${name} from your first command to production basics, in simple Hinglish.`,
    ['Complete beginners', `Developers who want to use ${name} in real projects`], 'Basic command line knowledge and a computer that can run Docker.', `You can use ${name} in your own projects and explain it in interviews.`),
  chapters,
  start: `/study/${STUDY_SLUGS[stage]}/${first}/`,
}));

// System Design opens on its beginner lesson.
COURSES.find((c) => c.slug === 'system-design').start = '/study/system-design-basics/sd-kya-hai/';

// Beginner to advanced OOP: the basics chapter, then SOLID and design patterns. Added last so the Home page's first six stay the same.
COURSES.push(byStage('oop-mastery', 'OOP Mastery Course', 'OOP Mastery', 'layers', '#2dd4bf', ['s8-1', 's8-2'], 'About 2-3 months', 'Object oriented programming from your first class and object to SOLID and design patterns, starting with Java.', ['Complete beginners to OOP', 'Students preparing for exams and placements', 'Developers who want cleaner code'], 'Basics of variables, if, loops and functions in any language.', 'You can design classes, apply SOLID and choose common design patterns.'));

COURSES.push(byStage('gen-ai-llm-rag', 'Gen AI, LLM and RAG Course', 'Gen AI, LLM and RAG', 'sparkles', '#e879f9', ['s9-1', 's9-2', 's9-3', 's9-4'], 'About 2-3 months', 'Generative AI from zero: how LLMs work, tokens, prompting, embeddings and RAG, then agents, evals and a project.', ['Complete beginners to Gen AI', 'Students who want to build AI projects', 'Developers adding AI features'], 'Basic programming. Beginner lessons use Python; later API lessons use JavaScript with Node.js and React.', 'You can explain how LLM apps work and build, test and ship a RAG feature.'));

COURSES.push(solo('python', 'Python Programming', 'code', '#38bdf8', ['u11'], 'About 3-5 months', 'Python from zero to advanced, with DSA, data analysis, AI/ML basics, concurrency, regex, FastAPI and Django.', ['Complete beginners', 'Students starting DSA in Python', 'Anyone heading into data or AI'], 'None.', 'You can write Python programs and are ready to start DSA, data analysis or AI/ML study.'));

// Intro first, then Linux, Git and Docker/CI from the existing stages.
COURSES.push({
  ...byStage('devops-cloud', 'DevOps and Cloud Course', 'DevOps and Cloud', 'cloud', '#fdba74', ['s12-1', 's12-2', 's7-4', 's7-5', 's2-4'], 'About 4-6 months', 'DevOps and cloud from zero to advanced: Linux, Git, Docker, CI/CD, cloud, Terraform, Kubernetes and monitoring.', ['Complete beginners to DevOps', 'Developers who want to deploy their own apps', 'Students preparing for cloud and DevOps roles'], 'Basic programming.', 'You can deploy, monitor and secure a small application and explain your choices.'),
  how: [['Start at Stage 12.1', 'Learn the DevOps and cloud basics first.'], ['Build the tools', 'Then do Linux (7.4), Git (7.5) and Docker with CI/CD (2.4).'], ['Go advanced', 'Finish with Stage 12.2: Terraform, Kubernetes and monitoring.'], ['Track progress', 'Tick topics in the Progress Tracker.']],
});

COURSES.push(
  byStage('aptitude-reasoning', 'Aptitude and Reasoning Course', 'Aptitude and Reasoning', 'brain', '#2dd4bf', ['s13-1', 's13-2', 's13-3'], 'About 2-3 months', 'Quantitative aptitude and logical reasoning for placement students, from basics upward.', ['Placement students'], 'Class 10 maths.', 'You can solve common placement aptitude questions.'),
  byStage('maths-for-ai', 'Maths for AI, ML and Data Analysis', 'Maths for AI and Data', 'target', '#f472b6', ['s14-1', 's14-2', 's14-3', 's14-4'], 'About 4-6 months', 'From Class 10 maths to linear algebra, calculus, probability and statistics.', ['Anyone starting AI, ML or data analysis'], 'Class 10 maths.', 'You understand the core maths behind ML and data analysis.'),
);
COURSES.push(
  byStage('english-grammar', 'English Grammar Practice Course', 'English Grammar', 'pencil', '#c4b5fd', ['s10-0', 's10-1', 's10-5'], 'About 6-8 weeks', 'Grammar from zero with plenty of practice.', ['Beginners in English'], 'You can read basic English.', 'You can make correct everyday sentences.'),
  byStage('communication-skills', 'Communication Skills Course', 'Communication Skills', 'users', '#5eead4', ['s15-1'], 'About 3-4 weeks', 'Listening, clear speaking, email, feedback and group discussion.', ['Students and job seekers'], 'No experience needed.', 'You can put your point across clearly.'),
  byStage('confidence-body-language', 'Confidence and Body Language Course', 'Confidence and Body Language', 'target', '#fda4af', ['s15-2', 's15-3'], 'About 4 weeks', 'Posture, eye contact, voice, stage fear and a 30 day practice plan.', ['Anyone who hesitates to speak'], 'No experience needed.', 'You can prepare and speak more calmly.'),
);
COURSES.push(
  byStage('react-native', 'React Native Mobile App Course', 'React Native', 'atom', '#67e8f9', ['s16-1', 's16-2'], 'About 2-3 months', 'Android and iOS apps with React Native and Expo, from setup to publishing.', ['React developers', 'Anyone aiming at mobile app roles'], 'JavaScript and React basics.', 'You can build an app and prepare it for the store.'),
);
COURSES.push(
  byStage('data-analytics', 'Data Analytics Course', 'Data Analytics', 'target', '#34d399', ['s3-1', 's14-4', 's11-1', 's17-1', 's17-2', 's17-3', 's17-4', 's17-5', 's17-6'], 'About 4-6 months', 'Study order: Excel, SQL, statistics, Python and pandas, charts, Power BI, then projects.', ['Freshers aiming at data analyst roles', 'Working people moving into analytics'], 'Class 10 maths. No coding experience needed.', 'You can clean, analyse and present data. A job is not guaranteed.'),
);
export const COURSE_BY_SLUG = Object.fromEntries(COURSES.map((c) => [c.slug, c]));
