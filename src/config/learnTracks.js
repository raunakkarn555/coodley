// Learn tracks — the 13 short "track" entry points linked from About, Learn and older pages.
// Every lesson is a thin guide that points at REAL roadmap chapters (src/config/syllabus.json),
// so there is no separate content to keep in sync: topics and reading links come from the syllabus.
// gap: true means the roadmap has no dedicated material for this track yet (page says so honestly).

const L = (slug, title, blurb, chapters) => ({ slug, title, blurb, chapters });

export const TRACKS = [
  {
    slug: 'html-css', title: 'HTML & CSS', icon: 'layout', color: '#34d399',
    tagline: 'Web page structure and styling, from scratch.',
    lessons: [
      L('what-is-html', 'What is HTML', 'The skeleton of a web page: tags, elements, document structure.', ['c1-1-1']),
      L('semantic-html', 'Semantic HTML', 'The right tags and accessibility: header, main, nav and screen readers.', ['c1-1-1', 'c1-1-2', 'c1-1-3']),
      L('css-basics', 'CSS Basics', 'Selectors, box model, colors, typography and the cascade.', ['c1-2-1']),
      L('flexbox', 'Flexbox', 'One-dimensional layout: align, justify, wrap, gap.', ['c1-2-2']),
      L('grid', 'CSS Grid', 'Two-dimensional layout: rows, columns, areas.', ['c1-2-3']),
      L('responsive-design', 'Responsive Design', 'Mobile to desktop: media queries and modern CSS.', ['c1-2-4', 'c1-2-5']),
      L('css-animations', 'CSS Animations', 'Transitions and animations with modern CSS.', ['c1-2-4', 'c1-2-1']),
    ],
  },
  {
    slug: 'javascript', title: 'JavaScript', icon: 'code', color: '#fbbf24',
    tagline: 'The programming language of the web: from core to async.',
    lessons: [
      L('variables-and-types', 'Variables & Types', 'let, const, data types, operators, conditions and loops.', ['c1-3-1']),
      L('dom-manipulation', 'DOM Manipulation', 'Changing the page with JavaScript: select, change, events.', ['c1-4-1']),
      L('es6-plus', 'ES6+ Modern JavaScript', 'Arrow functions, destructuring, modules and modern syntax.', ['c1-3-3', 'c1-3-2', 'c1-3-6']),
      L('async-js', 'Async JavaScript', 'Callbacks, promises, async/await and the event loop.', ['c1-3-4']),
      L('fetch-api', 'Fetch API', 'Requesting server data and working with browser storage.', ['c1-3-4', 'c1-4-2']),
    ],
  },
  {
    slug: 'react', title: 'React', icon: 'layers', color: '#38bdf8',
    tagline: 'Building UI from components: JSX, state, hooks, routing.',
    lessons: [
      L('what-is-react', 'What is React', 'What React is, why it is used, and your first component.', ['c1-5-1']),
      L('components-jsx', 'Components & JSX', 'Components, JSX rules and lists.', ['c1-5-1']),
      L('props-state', 'Props & State', 'How data reaches a component and how it changes.', ['c1-5-1']),
      L('hooks', 'Hooks', 'useState, useEffect and the other core hooks.', ['c1-5-2']),
      L('react-router', 'React Router', 'Multiple pages and navigation in a single-page app.', ['c1-5-4']),
      L('vite-setup', 'Vite Setup', 'Dev tooling: bundlers, Vite and project setup.', ['c1-4-3']),
    ],
  },
  {
    slug: 'backend', title: 'Backend', icon: 'server', color: '#60a5fa',
    tagline: 'Servers, APIs and authentication: Node.js and Express.',
    lessons: [
      L('how-servers-work', 'How Servers Work', 'The basic server, request and response flow with Node.js.', ['c2-1-1']),
      L('nodejs-basics', 'Node.js Basics', 'Node runtime, modules, files, events and streams.', ['c2-1-1']),
      L('express-framework', 'Express Framework', 'Routes, middleware and the structure of an Express app.', ['c2-2-1']),
      L('rest-apis', 'REST APIs', 'API design, validation, errors and advanced patterns.', ['c2-2-1', 'c2-2-3']),
      L('authentication', 'Authentication', 'Login, sessions, tokens and security basics.', ['c2-2-2']),
    ],
  },
  {
    slug: 'databases', title: 'Databases', icon: 'database', color: '#fbbf24',
    tagline: 'Storing data: SQL, MongoDB and schema design.',
    lessons: [
      L('sql-mysql', 'SQL Basics', 'Tables, queries, joins. (The roadmap uses PostgreSQL; the concepts are the same.)', ['c3-1-1', 'c3-1-2']),
      L('nosql-vs-sql', 'NoSQL vs SQL', 'Which database to use when, and the basics of CAP theory.', ['c3-2-1', 'c7-3-5']),
      L('mongodb', 'MongoDB', 'Documents, queries, indexes and aggregation.', ['c3-2-1']),
      L('mongoose', 'Mongoose & ORMs', 'Databases from code: ORMs (Prisma, Drizzle) and MongoDB.', ['c3-1-4', 'c3-2-1']),
      L('database-design', 'Database Design', 'Schema design, normalization and performance.', ['c3-3-1', 'c7-3-1']),
    ],
  },
  {
    slug: 'python', title: 'Python', icon: 'laptop', color: '#a78bfa', gap: true,
    tagline: 'The Coodley roadmap does not have separate Python material yet.',
    lessons: [
      L('python-basics', 'Python Basics', 'There is no Python chapter yet. Until then, start with these language-independent programming concepts.', ['c1-3-1']),
      L('data-structures-python', 'Data Structures in Python', 'Data structure concepts are the same in every language: learn them in the DSA unit.', ['c4-3-1', 'c4-3-2']),
      L('functions-python', 'Functions in Python', 'Concepts of functions, scope and recursion.', ['c4-4-3']),
      L('oop-python', 'OOP in Python', 'OOP pillars and design principles, independent of language.', ['c8-1-1']),
      L('modules-pip', 'Modules & pip', 'The idea of package managers, for comparison with Node’s npm.', ['c1-4-3']),
      L('python-for-automation', 'Python for Automation', 'For automation, start with Bash scripting: scripts, pipes and cron-style jobs.', ['c7-4-3']),
    ],
  },
  {
    slug: 'java', title: 'Java', icon: 'cup', color: '#fb923c',
    tagline: 'Java for DSA and interviews.',
    lessons: [
      L('java-basics', 'Java Basics', 'Syntax, types and program structure (Java for DSA).', ['c4-1-2']),
      L('oop-java', 'OOP in Java', 'OOP pillars and SOLID.', ['c8-1-1', 'c8-1-2']),
      L('collections-framework', 'Collections Framework', 'List, Map, Set and their use in DSA.', ['c4-1-2', 'c4-3-2']),
      L('exception-handling', 'Exception Handling', 'Handling errors, from the Java for DSA & Interviews chapter.', ['c4-1-2']),
      L('java-8-features', 'Java 8 Features', 'Basics of lambdas and streams.', ['c4-1-2']),
    ],
  },
  {
    slug: 'cpp', title: 'C++', icon: 'device', color: '#f472b6',
    tagline: 'C++ for competitive programming and DSA.',
    lessons: [
      L('cpp-basics', 'C++ Basics', 'Syntax, I/O, types and fast input.', ['c4-1-1']),
      L('control-flow', 'Control Flow', 'Conditions and loops.', ['c4-1-1']),
      L('functions', 'Functions', 'Functions, references and recursion.', ['c4-1-1', 'c4-4-3']),
      L('arrays-strings', 'Arrays & Strings', 'Working with arrays and strings.', ['c4-3-1']),
      L('pointers-memory', 'Pointers & Memory', 'The memory model and pointers.', ['c4-1-1', 'c7-1-4']),
      L('oop-cpp', 'OOP in C++', 'Classes and OOP concepts.', ['c8-1-1']),
      L('stl-basics', 'STL Basics', 'vector, map, set and algorithms.', ['c4-1-1']),
      L('competitive-programming-intro', 'Competitive Programming Intro', 'Complexity, patterns and how to practise.', ['c4-1-1', 'c4-2-1']),
    ],
  },
  {
    slug: 'dsa', title: 'DSA', icon: 'brain', color: '#a78bfa',
    tagline: 'Data structures and algorithms for interviews.',
    lessons: [
      L('big-o-notation', 'Big-O Notation', 'Time and space complexity.', ['c4-2-1']),
      L('arrays-and-strings', 'Arrays & Strings', 'Arrays, strings and their patterns.', ['c4-3-1', 'c4-2-2']),
      L('linked-lists', 'Linked Lists', 'Singly and doubly linked lists and common problems.', ['c4-3-4']),
      L('stacks-queues', 'Stacks & Queues', 'LIFO, FIFO and monotonic patterns.', ['c4-3-3']),
      L('recursion-backtracking', 'Recursion & Backtracking', 'From recursion to backtracking.', ['c4-4-3']),
      L('trees-binary-trees', 'Trees & Binary Trees', 'Trees, BSTs and traversals.', ['c4-3-5']),
      L('graphs', 'Graphs', 'BFS, DFS and graph algorithms.', ['c4-4-4']),
      L('dynamic-programming', 'Dynamic Programming', 'From memoization to tabulation.', ['c4-4-5']),
      L('leetcode-guide', 'LeetCode Guide', 'A study plan and problem-solving framework.', ['c4-5-2', 'c4-5-1']),
    ],
  },
  {
    slug: 'system-design', title: 'System Design', icon: 'cloud', color: '#fb923c',
    tagline: 'Designing large systems: scale, cache, database, microservices.',
    lessons: [
      L('scalability', 'Scalability', 'Core concepts: scale up/out, latency, throughput.', ['c5-1-1']),
      L('load-balancing', 'Load Balancing', 'Distributing traffic across servers.', ['c5-1-1']),
      L('caching-redis', 'Caching & Redis', 'Caching strategies and Redis.', ['c5-1-2', 'c3-2-2']),
      L('databases-at-scale', 'Databases at Scale', 'Replication, sharding and partitioning.', ['c5-1-3']),
      L('microservices-intro', 'Microservices Intro', 'Basics of microservices architecture.', ['c5-3-1']),
      L('case-studies', 'Case Studies', 'Classic system design problems.', ['c5-4-1']),
    ],
  },
  {
    slug: 'computer-science', title: 'Computer Science', icon: 'device', color: '#60a5fa',
    tagline: 'Foundations of OS, networks and DBMS.',
    lessons: [
      L('how-computers-work', 'How Computers Work', 'Basics of processes, threads and CPU scheduling.', ['c7-1-1', 'c7-1-2']),
      L('binary-and-data', 'Binary & Data', 'Memory and data representation concepts.', ['c7-1-4']),
      L('operating-systems', 'Operating Systems', 'Processes, memory, deadlocks and file systems.', ['c7-1-1', 'c7-1-3', 'c7-1-5']),
      L('networking-basics', 'Networking Basics', 'Layers, IP, TCP/UDP, DNS and HTTP.', ['c7-2-1', 'c7-2-3', 'c7-2-4']),
    ],
  },
  {
    slug: 'terminal-git', title: 'Terminal & Git', icon: 'github', color: '#34d399',
    tagline: 'The command line and version control.',
    lessons: [
      L('terminal-basics', 'Terminal Basics', 'Linux basics, the filesystem and commands.', ['c7-4-1', 'c7-4-2']),
      L('git-fundamentals', 'Git Fundamentals', 'Git’s internal model and branching.', ['c7-5-1']),
      L('github-workflow', 'GitHub Workflow', 'Pull requests, reviews and automation.', ['c7-5-3']),
    ],
  },
  {
    slug: 'ai-tools', title: 'AI Tools', icon: 'bot', color: '#c4b5fd',
    tagline: 'Using AI the way a developer should.',
    lessons: [
      L('prompt-engineering', 'Prompt Engineering', 'Prompting techniques and patterns.', ['c9-2-1']),
      L('github-copilot', 'AI-Assisted Coding (like Copilot)', 'Coding with AI: workflow, review and safety.', ['c9-3-2']),
      L('ai-for-developers', 'AI for Developers', 'How LLMs work and how to use them in apps.', ['c9-1-1', 'c9-1-2']),
    ],
  },
];

export const TRACK_BY_SLUG = Object.fromEntries(TRACKS.map((t) => [t.slug, t]));
export const TRACK_PATHS = TRACKS.flatMap((t) => [`learn/${t.slug}`, ...t.lessons.map((l) => `learn/${t.slug}/${l.slug}`)]);

/** splat like "system-design" or "system-design/scalability" -> { track, lesson?, prev?, next? } or null */
export function resolveTrackRoute(splat) {
  const [ts, ls, extra] = String(splat || '').replace(/^\/+|\/+$/g, '').split('/');
  const track = TRACK_BY_SLUG[ts];
  if (!track || extra) return null;
  if (!ls) return { track };
  const i = track.lessons.findIndex((l) => l.slug === ls);
  if (i < 0) return null;
  return { track, lesson: track.lessons[i], prev: track.lessons[i - 1] || null, next: track.lessons[i + 1] || null };
}
