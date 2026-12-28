import LaunchNotice from '../../components/billing/LaunchNotice';
import { ORBIT_LIVE } from '../../config/plans';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Icon from '../../components/ui/Icon';
import SupportNote from '../../components/ui/SupportNote';
import { FREE_PATH_SYNC_SAVES, FREE_DAILY_LIMITS } from '../../config/plans';
import CloudPrice from '../../components/billing/CloudPrice';
import '../../styles/cloud-sync.css';

function Head({ n, title }) {
  return (
    <header className="os-head">
      <span aria-hidden="true">{n}</span>
      <h2>{title}</h2>
    </header>
  );
}

export default function CloudSync() {
  const free = [
    ['book', 'Lessons', 'Read all lessons and reading pages, free with no paywall.'],
    ['layers', 'Courses and My Path', <>Browse the courses (Full Stack, English) and choose your <Link to="/dashboard/my-path">My Path</Link>.</>],
    ['chart', 'Progress Tracker', <>Use the Progress Tracker. Your path and tracker data are saved <b>in this browser</b>.</>],
    ['pin', 'Daily tools', <>Mark complete, bookmarks, notes and ebook downloads within daily limits ({FREE_DAILY_LIMITS.ebookDownload}/day).</>],
  ];
  const paid = [
    ['layers', 'My Path', 'unlimited cloud saves, synced automatically across devices.'],
    ['chart', 'Progress Tracker', 'saved in the cloud and synced across devices. One tracker copy is limited to about 900,000 characters, far more than normal use.'],
    ['rocket', 'No daily limits', 'unlimited ebook downloads, feedback, project submissions and avatar changes.'],
    ['trophy', 'Course certificates', 'after completing an enrolled course.'],
    ['sparkles', 'Discount on paid ebooks', 'for Orbit members.'],
  ];

  return (
    <>
      <SEO title="How Orbit sync works" description="Orbit sync for My Path and the tracker: what is free, how big the free trial is, what happens when it ends, what the Orbit plan includes and why it is paid." path="/cloud-sync/" />
      <div className="page-pad os">
        <Breadcrumbs items={[{ label: 'Orbit sync', href: '/cloud-sync/' }]} />

        <header className="os-hero">
          <div>
            <p className="os-eyebrow"><Icon name="cloud" size={14} inline /> Orbit sync</p>
            <h1>Study everything for free. <span>Sync only when you need it.</span></h1>
            <p className="os-lead">Here is what you get for free, why cloud sync is paid, how big the free trial is and what happens when it ends.</p>
            <div className="os-actions">
              <Link to="/dashboard/my-path" className="btn-primary">Open My Path</Link>
              <Link to="/dashboard/billing" className="btn-ghost">Plan &amp; Billing</Link>
            </div>
          </div>
          <div className="os-orbit" aria-hidden="true">
            <i className="os-ring" /><i className="os-ring os-ring-2" />
            <span className="os-core"><Icon name="cloud" size={34} /></span>
            <span className="os-sat os-sat-1"><Icon name="laptop" size={20} /></span>
            <span className="os-sat os-sat-2"><Icon name="device" size={20} /></span>
            <span className="os-sat os-sat-3"><Icon name="chart" size={20} /></span>
          </div>
        </header>

        {!ORBIT_LIVE && <LaunchNotice />}

        <section className="os-sec">
          <Head n="1" title="What you can do without Orbit (Free)" />
          <ul className="os-grid os-grid-4">
            {free.map(([icon, title, text]) => (
              <li key={title} className="os-card">
                <span className="os-ico"><Icon name={icon} size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="os-warn"><Icon name="alert" size={20} /><span><b>One limit of Free:</b> data exists only in that browser. If you clear browser data, change devices or use incognito, your path and tracker will not appear there, so export a tracker backup regularly.</span></p>
        </section>

        <section className="os-sec">
          <Head n="2" title="What Orbit sync is and why it is paid" />
          <div className="os-panel">
            <p><b>Coodley Orbit</b> is our paid plan. Its Orbit sync keeps your My Path (and, on the Orbit plan, your tracker) on our server, so everything returns when you log in on a new device.</p>
            <p>Servers, the database and function calls cost real money and load grows with use. That is why this is a <b>paid</b> monthly feature while the rest of the site stays free.</p>
          </div>
        </section>

        <section className="os-sec">
          <Head n="3" title="Free trial: a small allowance" />
          <div className="os-grid os-grid-3">
            <article className="os-card">
              <span className="os-ico"><Icon name="sparkles" size={20} /></span>
              <h3>Free trial</h3>
              <p><b>{FREE_PATH_SYNC_SAVES} cloud saves</b> of My Path are free (a one-time allowance that does not reset daily), so you can try sync before paying anything.</p>
              <div className="os-dots" aria-hidden="true">{Array.from({ length: FREE_PATH_SYNC_SAVES }, (_, i) => <i key={i} />)}</div>
            </article>
            <article className="os-card">
              <span className="os-ico os-ico-amber"><Icon name="alert" size={20} /></span>
              <h3>When the allowance ends</h3>
              <p>After save number {FREE_PATH_SYNC_SAVES}, your account returns to <b>normal mode</b>: your path is saved only in this browser. Nothing breaks and <b>you are not charged automatically</b>. The copy already in the cloud is not deleted.</p>
            </article>
            <article className="os-card os-card-hot">
              <span className="os-ico"><Icon name="cloud" size={20} /></span>
              <h3>If you still want sync</h3>
              <CloudPrice />
              <p>You are charged only when you pay yourself from Dashboard → Plan &amp; Billing.</p>
              <Link to="/dashboard/billing" className="btn-primary os-buy">Get Orbit</Link>
            </article>
          </div>
        </section>

        <section className="os-sec">
          <Head n="4" title="What the Orbit plan gives you, and its limits" />
          <ul className="os-feats">
            {paid.map(([icon, title, text]) => (
              <li key={title}>
                <span className="os-ico"><Icon name={icon} size={20} /></span>
                <p><b>{title}</b> {text}</p>
              </li>
            ))}
          </ul>
          <div className="os-fine">
            <p>&ldquo;Unlimited&rdquo; means fair use: server rate limits (such as limited requests per minute) remain to stop spam.</p>
            <p>You choose how long it lasts: 1, 2, 6 or 12 months, or your own number of months (up to 36). When it ends, sync stops and your account returns to normal mode. The browser copy keeps working.</p>
          </div>
        </section>

        <section className="os-sec">
          <Head n="5" title="How to use it, step by step" />
          <ol className="os-steps">
            <li>Create a free account. The first time, you answer 3 questions and get suggested units.</li>
            <li><Link to="/dashboard/my-path">Dashboard → My Path</Link> and choose your units.</li>
            <li>Tick the option to also save to the cloud (if trial saves remain), then press Save.</li>
            <li>Log in on another device. If My Path is empty there, it loads from the cloud.</li>
            <li>If the trial ends and you want sync, get the Orbit plan from <Link to="/dashboard/billing">Plan &amp; Billing</Link>. If not, everything else works as usual.</li>
          </ol>
        </section>

        <SupportNote variant="full" />

        <div className="os-cta">
          <p>Ready to choose your units?</p>
          <div className="os-actions">
            <Link to="/dashboard/my-path" className="btn-primary">Open My Path</Link>
            <Link to="/dashboard/billing" className="btn-ghost">Plan &amp; Billing</Link>
          </div>
        </div>
      </div>
    </>
  );
}
