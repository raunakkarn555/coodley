import FaqList from '../../components/ui/FaqList';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import { FREE_DAILY_LIMITS, FREE_PATH_SYNC_SAVES } from '../../config/plans';
import { isStaticPath } from '../../config/navigation';
import '../../styles/guide.css';
import '../../styles/info-pages.css';

const START = [
  ['Pick a course or unit', 'New to coding? Begin with a free course. Know the basics already? Open the roadmap and jump to your unit.'],
  ['Read one topic', 'Lessons and reading pages explain one idea at a time. Reading material is in simple Hinglish.'],
  ['Mark it and revise', 'Mark the lesson complete, save a note, then use Revise so you remember it later.'],
];

// [id, heading, [[icon, feature, what it does, how to use it, link]]]
const GROUPS = [
  ['learn', 'Learn', [
    ['rocket', 'Courses', 'Ready-made free learning paths.', 'Open a course and follow its units in order.', '/courses/'],
    ['compass', 'Roadmap', 'A goal-wise study path and every unit in one place.', 'Pick a goal and daily time, then follow the phases in order.', '/learn/roadmap/'],
    ['notebook', 'Reading material', 'Every topic explained in simple Hinglish.', 'Choose a subject and read topic by topic.', '/study/'],
    ['target', 'Stage tests', 'A timed quiz for each stage.', 'Open a stage in Reading material and press the test button at the bottom. 70% is a pass.', '/study/'],
    ['book', 'Ebooks', 'Free and paid books.', 'Open a book to see its details and download it.', '/ebooks/'],
  ]],
  ['practice', 'Practise', [
    ['brain', 'Revise', 'A quiz that uses spaced repetition.', 'Answer a short round regularly; questions come back for review.', '/revise/'],
    ['mic', 'English practice', 'A 12-week daily speaking plan.', 'Do one day’s task and speak it aloud.', '/english-practice/'],
    ['code', 'Code Playground', 'Run HTML, CSS and JavaScript in the browser.', 'Start from an example, write in the three tabs and press Run code. You can copy or download your code.', '/tools/code-playground/'],
    ['chart', 'Guided data project', 'From raw data to a Power BI dashboard.', 'Open Power BI reading material and follow Project 1 to 5.', '/study/power-bi/'],
    ['wrench', 'Free tools', 'Helpful tools for developers and learners.', 'Open the tools page and pick one.', '/tools/'],
  ]],
  ['track', 'Track your progress', [
    ['chart', 'Progress Tracker', 'A checklist of what you have studied.', 'Tick off topics. Free data stays in this browser, so export a backup.', '/tools/progress-tracker/'],
    ['dashboard', 'Dashboard', 'Your progress, bookmarks and notes in one place.', 'Log in, then use Mark complete, Bookmark and Notes on lessons.', '/dashboard'],
    ['layers', 'My Path', 'Only the units you choose.', 'Select your units in the dashboard and save.', '/dashboard/my-path'],
    ['trophy', 'Certificate', 'Course completion certificate (Orbit plan).', 'Enroll, complete the course, then open the certificate page.', '/certificate/'],
  ]],
  ['community', 'Community', [
    ['users', 'Community', 'Where learners connect.', 'Read the rules before you take part.', '/community/'],
    ['folder', 'Projects', 'See what others have built.', 'Log in to submit your own project.', '/community/projects/'],
    ['search', 'Search', 'Find any topic quickly.', 'Type a topic name, such as “closures”.', '/search/'],
  ]],
];

const GOALS = [
  ['code', 'I want to become a developer', 'Follow the Full Stack path, starting with HTML.', '/learn/roadmap/#learning-path'],
  ['chart', 'I want a data analyst job', 'Excel, SQL, Python and Power BI in order.', '/learn/roadmap/#learning-path'],
  ['trophy', 'I am preparing for placements', 'Aptitude, DSA and CS subjects.', '/learn/roadmap/#learning-path'],
  ['mic', 'I want to improve my English', 'Practise a little every day.', '/english-practice/'],
];

const DAY = [['50%', 'Learn', 'Read new topics slowly.'], ['30%', 'Practise', 'Type the code or solve questions yourself.'], ['20%', 'Revise', 'Use Revise for older topics.']];

const FAQ = [
  ['Where do I start if I know nothing?', 'Open the roadmap, choose your goal and begin with Phase 1. Do not open many courses together.'],
  ['How can I support Coodley?', 'Use the Support button in the menu. Support is voluntary and does not buy any paid feature.'],
  ['Is Coodley free?', 'Lessons and reading pages are free. The paid Orbit plan is for syncing across devices, removing daily limits and a few extras.'],
  ['Do I need an account?', 'You can browse and read without one. An account is needed for the dashboard, notes, bookmarks and project submission.'],
  ['What are the free limits?', `Per day: ${FREE_DAILY_LIMITS.ebookDownload} ebook downloads, ${FREE_DAILY_LIMITS.feedback} feedback reports, ${FREE_DAILY_LIMITS.projectSubmit} project submissions and ${FREE_DAILY_LIMITS.avatarChange} avatar changes. My Path also has ${FREE_PATH_SYNC_SAVES} one-time free cloud saves.`],
  ['My progress disappeared. Why?', 'Free tracker data lives in one browser. Clearing data, using incognito or changing devices will not show it. Keep an exported backup.'],
];

const TOC = [['start', 'Start here'], ['daily', 'Daily routine'], ...GROUPS.map(([id, t]) => [id, t]), ['faq', 'Questions']];

function Go({ to, children }) {
  return isStaticPath(to) ? <a href={to}>{children}</a> : <Link to={to}>{children}</Link>;
}

export default function Guide() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const groups = GROUPS.map(([id, title, items]) => [id, title, items.filter((i) => `${i[1]} ${i[2]} ${i[3]}`.toLowerCase().includes(q))]).filter((g) => g[2].length);

  return (
    <>
      <SEO title="How to use Coodley" description="A simple guide to Coodley: how to start, every main feature, how to use it, free limits and common questions." path="/guide/" />
      <div className="page-pad gd">
        <Breadcrumbs items={[{ label: 'Guide', href: '/guide/' }]} />
        <header className="gd-hero">
          <h1>How to use Coodley</h1>
          <p>Where to begin, what each feature does and how to use it.</p>
          <div className="gd-cta">
            <Link to="/learn/roadmap/" className="btn-primary">See your study path</Link>
            <Link to="/courses/" className="btn-ghost">Free courses</Link>
          </div>
        </header>

        <ul className="gd-goals" aria-label="Choose what you want">
          {GOALS.map(([icon, t, d, href]) => (
            <li key={t}><Link to={href}><span className="gd-ico"><Icon name={icon} size={20} /></span><b>{t}</b><span>{d}</span></Link></li>
          ))}
        </ul>

        <div className="gd-layout">
          <nav className="gd-toc" aria-label="On this page">
            {TOC.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
          </nav>
          <div className="gd-body">
            <section id="start">
              <h2>Start here</h2>
              <ol className="gd-path">
                {START.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
              </ol>
            </section>

            <section id="daily">
              <h2>A good study day</h2>
              <ul className="gd-day">
                {DAY.map(([n, t, d]) => <li key={t}><strong>{n}</strong><h3>{t}</h3><p>{d}</p></li>)}
              </ul>
            </section>

            <label className="gd-search">Find a feature
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try test, notes or playground" />
            </label>
            {!groups.length && <p role="status" className="gd-more">No feature matches. Try another word.</p>}

            {groups.map(([id, title, items]) => (
              <section id={id} key={id}>
                <h2>{title}</h2>
                <ul className="gd-list">
                  {items.map(([icon, name, what, how, href]) => (
                    <li key={name}>
                      <span className="gd-ico"><Icon name={icon} size={18} /></span>
                      <div>
                        <h3><Go to={href}>{name}</Go></h3>
                        <p>{what}</p>
                        <p className="gd-how"><b>How to use:</b> {how}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section id="faq">
              <h2>Questions</h2>
              <FaqList items={FAQ} />
              <p className="gd-more">
                More: <Link to="/cloud-sync/">How Orbit sync works</Link> or <Link to="/contact/">contact us</Link>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
