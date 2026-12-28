import FaqList from '../../components/ui/FaqList';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import FeedbackCallout from '../../components/ui/FeedbackCallout';
import { TOTALS } from '../../lib/syllabus';
import { COURSES, COURSE_BY_SLUG } from '../../config/courses';
import '../../styles/about-page.css';

// Static HTML pages (/study/, /tools/progress-tracker/) need a full page load, so they use <a>.
const A = ({ to, ...p }) => (/^(\/study|\/tools\/progress|mailto:)/.test(to) ? <a href={to} {...p} /> : <Link to={to} {...p} />);

const JUMP = [['story', 'Story'], ['start', 'Where to start'], ['platform', 'Platform'], ['promise', 'Promises'], ['pages', 'All pages'], ['faq', 'FAQ']];
const PATH = ['html-mastery', 'css-mastery', 'javascript-mastery', 'react-nextjs'];
const METHOD = [['book', 'A short story first', 'Each reading page opens with a simple picture of the idea.'], ['fileText', 'Plain Hinglish detail', 'Key points and deeper notes without heavy jargon.'], ['code', 'Code you can read', 'Examples, with live demos where they help.'], ['alert', 'Common mistakes', 'What usually goes wrong, before it happens to you.'], ['brain', 'Quiz and recap', 'Check yourself, then tick the topic in your tracker.']];
const PILLARS = [
  ['book', 'Learn', 'From CS basics to system design, in a sensible order.', [['/learn/', 'All modules'], ['/learn/roadmap/', 'Full roadmap'], ['/study/', 'Reading material'], ['/courses/all/', 'All courses']]],
  ['bot', 'Stay relevant with AI', 'What AI can and cannot do, and which skills still matter, without fear or hype.', [['/ai-reality/', 'AI Reality hub'], ['/learn/roadmap/ai-for-developers/', 'AI for developers'], ['/blog/', 'Blog']]],
  ['users', 'Community', 'Show your projects and ask questions without fear of judgement.', [['/community/', 'Community hub'], ['/community/projects/', 'Project showcase'], ['/community/rules/', 'Community rules']]],
];
const PROMISES = [
  ['book', 'Free core content', 'Lessons, roadmap and guides stay free. The paid extra is the optional Orbit plan.'],
  ['target', 'No fake job guarantees', 'We will not promise a package in six months. You get real skills and an honest picture.'],
  ['layers', 'Right learning order', 'Ordered by what builds on what, not by what is easiest to market.'],
  ['pencil', 'Honest certificates', 'A completion certificate records the topics you ticked. It is not a degree or proof of skill.'],
  ['device', 'Mobile first', 'Many learners study on phones, so pages are built to read well on a small screen.'],
  ['shield', 'No data selling', 'No ads right now, and your data is not sold. Read the privacy policy for what is collected.'],
];
const FOR = [['sprout', 'You are starting from zero', 'Class 10 or 12 pass and unsure what to open first.'], ['library', 'You are in college', 'You need one order for web, DSA and core subjects.'], ['rotateCcw', 'You are stuck in tutorial loops', 'You watched a lot and built little.'], ['briefcase', 'You are preparing for jobs', 'You want projects, interview practice and a plan.']];
const PAGES = [
  ['compass', 'Learn', [['/courses/', 'Courses'], ['/learn/roadmap/', 'Roadmap'], ['/study/', 'Reading material'], ['/ebooks/', 'Ebooks'], ['/search/', 'Search']]],
  ['wrench', 'Practise and track', [['/tools/progress-tracker/', 'Progress Tracker'], ['/revise/', 'Revise'], ['/english-practice/', 'English practice'], ['/profile-card/', 'Profile card'], ['/certificate/', 'Certificate']]],
  ['heart', 'Support and help', [['/contact/', 'Contact'], ['/support/', 'Support'], ['/cloud-sync/', 'How Orbit sync works'], ['/community/submit/', 'Submit a project']]],
  ['lock', 'Policies', [['/legal/privacy/', 'Privacy'], ['/legal/terms/', 'Terms'], ['/legal/cookie-policy/', 'Cookies'], ['/legal/sitemap/', 'Sitemap']]],
];
const FAQ = [
  ['Is Coodley really free?', 'Yes, reading the learning content is free. The optional Orbit plan syncs your progress across devices and unlocks completion certificates.'],
  ['Do I need to know coding already?', 'No. Start with HTML Mastery, then CSS and JavaScript.'],
  ['Which language should I learn first?', 'For web development, start with JavaScript after HTML and CSS. For DSA, the roadmap covers C++ and Java. There is no separate Python material yet.'],
  ['Can I study on my phone?', 'You can read everything on a phone. To write and run real projects you will need a computer at some point.'],
  ['Where do I start if I know a little?', 'Open the roadmap, find where your knowledge gets shaky and begin there.'],
  ['How do I report a mistake?', 'Use the contact page. Content corrections are welcome.'],
];

const Head = ({ title, sub }) => <header className="ab-head"><h2>{title}</h2>{sub && <p>{sub}</p>}</header>;
const Links = ({ list }) => <ul className="ab-links">{list.map(([to, label]) => <li key={to}><A to={to}>{label}<Icon name="chevronRight" size={14} /></A></li>)}</ul>;

export default function About() {
  return (
    <>
      <SEO title="About" description="Why Coodley exists, where to start, what we promise and every important page in one place. Free learning content for Indian students." path="/about/" />
      <div className="ab">
        <header className="ab-hero">
          <div>
            <h1>Built for the Indian developer who was left behind</h1>
            <p>No bootcamp fees and no vague roadmaps. A clear order to learn in, from the very first tag to job preparation.</p>
            <div className="ab-cta"><Link to="/courses/html-mastery/" className="btn-primary">Start from zero</Link><Link to="/learn/roadmap/" className="btn-ghost">See the roadmap</Link></div>
          </div>
          <dl className="ab-stats">
            {[['layers', TOTALS.units, 'units'], ['map', TOTALS.stages, 'stages'], ['target', TOTALS.topics.toLocaleString('en-IN'), 'topics'], ['library', COURSES.length, 'courses']].map(([ic, n, l]) => (
              <div key={l}><Icon name={ic} size={20} /><dd>{n}</dd><dt>{l}</dt></div>
            ))}
          </dl>
        </header>
        <nav className="ab-jump" aria-label="On this page">{JUMP.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>

        <section id="story" className="ab-story">
          <div>
            <Head title="Why we built this" />
            <p>The internet is full of coding videos, discounted courses and big job promises. Yet many students still do not know where to start, what order to follow, or which half of it does not matter.</p>
            <p>People open three tabs, get overwhelmed and close them all. Some learn React before they know how the web works. Some buy five courses and finish none, because nobody told them the right sequence.</p>
            <p>Coodley fixes the sequence and explains the why. If something is incomplete, the page says so.</p>
          </div>
          <blockquote><Icon name="lightbulb" size={28} /><p>Even someone who has only passed class 10 can become a Full Stack Developer from here. Step by step, free, with no shortcuts.</p><cite>The Coodley core promise</cite></blockquote>
        </section>

        <section id="start">
          <Head title="Beginners, start here" sub="Four courses in order. Finish one, then open the next." />
          <ol className="ab-path">
            {PATH.map((slug, i) => { const c = COURSE_BY_SLUG[slug]; return (
              <li key={slug} style={{ '--c': c.color }}><Link to={`/courses/${slug}/`}><span className="ab-ico"><Icon name={c.icon} size={22} /></span><small>Step {i + 1}</small><h3>{c.short}</h3><p>{c.tagline}</p><em>{c.duration}</em></Link></li>
            ); })}
          </ol>
          <div className="ab-more">
            {['full-stack', 'placement-crash', 'git-linux', 'english'].map((slug) => { const c = COURSE_BY_SLUG[slug]; return (
              <Link key={slug} to={`/courses/${slug}/`} style={{ '--c': c.color }}><span className="ab-ico"><Icon name={c.icon} size={20} /></span><span><b>{c.short}</b><small>{c.duration}</small></span></Link>
            ); })}
          </div>
        </section>

        <section id="platform">
          <Head title="What the platform is made of" />
          <div className="ab-grid three">{PILLARS.map(([ic, t, d, l]) => <article key={t} className="ab-card"><span className="ab-ico"><Icon name={ic} size={22} /></span><h3>{t}</h3><p>{d}</p><Links list={l} /></article>)}</div>
        </section>

        <section>
          <Head title="How a reading page is built" />
          <ol className="ab-method">{METHOD.map(([ic, t, d]) => <li key={t}><span className="ab-ico"><Icon name={ic} size={20} /></span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
        </section>

        <section id="promise">
          <Head title="What we promise, and what we do not" />
          <div className="ab-grid three">{PROMISES.map(([ic, t, d]) => <article key={t} className="ab-card"><span className="ab-ico"><Icon name={ic} size={20} /></span><h3>{t}</h3><p>{d}</p></article>)}</div>
        </section>

        <section>
          <Head title="Coodley is for you if" />
          <div className="ab-grid four">{FOR.map(([ic, t, d]) => <article key={t} className="ab-card"><span className="ab-ico"><Icon name={ic} size={20} /></span><h3>{t}</h3><p>{d}</p></article>)}</div>
        </section>

        <section id="pages">
          <Head title="Every important page" />
          <div className="ab-grid four">{PAGES.map(([ic, t, l]) => <article key={t} className="ab-card"><h3><Icon name={ic} size={18} inline /> {t}</h3><Links list={l} /></article>)}</div>
        </section>

        <section id="faq" className="ab-faq">
          <Head title="Frequently asked questions" />
          <FaqList items={FAQ} />
          <p className="ab-mail"><Icon name="mail" size={16} inline /> <a href="mailto:ozopal55@gmail.com">ozopal55@gmail.com</a> for general questions, legal and privacy.</p>
        </section>

        <FeedbackCallout />

        <section className="ab-end">
          <h2>Start today</h2><p>The roadmap is here and the content is free.</p>
          <div className="ab-cta"><Link to="/courses/" className="btn-primary">Choose a course</Link><Link to="/community/" className="btn-ghost">Join the community</Link><Link to="/support/" className="btn-ghost">Support Coodley</Link></div>
        </section>
      </div>
    </>
  );
}
