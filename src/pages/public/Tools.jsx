import FeedbackCallout from '../../components/ui/FeedbackCallout';
import { Link } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import Icon from '../../components/ui/Icon';
import InstallApp from '../../components/ui/InstallApp';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import CloudPrice from '../../components/billing/CloudPrice';

const TOOLS = [
  ['/tools/code-playground/', 'code', 'Code Playground', 'Write HTML, CSS and JavaScript and see the output and console right away.'],
  ['/revise/', 'checkCircle', 'Revise', 'All reading page questions in one place. What you forgot comes back sooner.'],
  ['/english-practice/', 'users', 'English Practice', 'A daily speaking task with recording, a reminder and a 12-week checklist.'],
  ['/profile-card/', 'sparkles', 'Profile Card', 'Turn your progress into an image you can download or share.'],
  ['/certificate/', 'pencil', 'Certificate', 'For Orbit members: download it after completing an enrolled course.'],
  ['/search/', 'wrench', 'Search', 'Find any topic, chapter or lesson by typing or speaking.'],
  ['/learn/roadmap/', 'server', 'Roadmap', 'See the full learning path and pick your next unit.'],
];

export default function Tools() {
  return (
    <>
      <SEO title="Free Tools" description="Free Coodley learning tools: Progress Tracker, Code Playground, Revise, English Practice, Profile Card, Certificate and Search." path="/tools/" />
      <div className="page-pad dn">
        <Breadcrumbs items={[{ label: 'Free Tools', href: '/tools/' }]} />
        <section className="dn-hero tk-hero">
          <div>
            <h1>Free tools to keep you learning.</h1>
            <p className="dn-lead">Track what you finished, revise what you forgot and show what you built up.</p>
          </div>
          <a href="/tools/progress-tracker/" className="tk-main">
            <Icon name="chart" size={30} />
            <b>Progress Tracker</b>
            <span>Tick off topics with a free account. Data is saved in this browser.</span>
            <em>Open the tracker</em>
          </a>
        </section>
        <InstallApp />
        <section className="dn-sec" aria-label="More tools">
          <div className="tk-list">
            {TOOLS.map(([to, ic, t, d]) => (
              <Link key={to} to={to} className="tk-row">
                <span className="dn-ico"><Icon name={ic} size={20} /></span>
                <span><b>{t}</b><small>{d}</small></span>
                <Icon name="arrowRight" size={16} />
              </Link>
            ))}
          </div>
        </section>
        <section className="tk-cloud" aria-labelledby="tk-cloud">
          <div>
            <h2 id="tk-cloud">Studying on more than one device?</h2>
            <p>The Orbit plan syncs your progress and tracker, and restores them on a new device.</p>
          </div>
          <div>
            <CloudPrice />
            <Link to="/dashboard/billing" className="btn-primary">Get Orbit sync</Link>
          </div>
        </section>
        <FeedbackCallout />
      </div>
    </>
  );
}
