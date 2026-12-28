import { Link } from 'react-router-dom';
import LegalPage, { LegalSection, LegalTable } from '../../components/content/LegalPage';

const TOC = [
  { id: 'essential', title: 'Essential (login)' },
  { id: 'local', title: 'Local storage (in your browser)' },
  { id: 'third', title: 'Third-party' },
  { id: 'control', title: 'How to control it' },
];

export default function CookiePolicy() {
  return (
    <LegalPage title="Cookie Policy" description="The cookies and browser storage that Coodley uses." path="/legal/cookie-policy/" updated="24 December 2026" toc={TOC} showLawyerNote={false}>
<p>Coodley uses minimal cookies and browser storage, with no third-party advertising cookies.</p>
      <LegalSection id="essential" title="1. Essential (always on)">
<p>Firebase Authentication keeps your login session in the browser (IndexedDB/tokens) so you do not have to log in on every page. Login and the dashboard do not work without it.</p>
      </LegalSection>
      <LegalSection id="local" title="2. Local storage (only in your browser)">
<LegalTable head={['Key / name', 'Purpose', 'Sent to the server?']} rows={[
['Theme (dark/light)', 'Your theme preference', 'No'],
['coodley-progress:<account>', 'Free plan lesson progress (per account)', 'No (synced separately on the Orbit plan)'],
['coodley-signed-in', 'Tells reading pages that you are logged in', 'No'],
['coodley-enrolled', 'Your enrolled courses', 'Free: no. Orbit plan: yes, synced with your account'],
['devpath-v3', 'All Progress Tracker data', 'Free: no. Orbit plan: yes, synced with your account'],
['coodley-tracker-synced-at, coodley-progress-synced:<account>', 'Internal cloud sync markers', 'No']]} /><p>This data stays until you clear browser data or delete your account.</p>
      </LegalSection>
      <LegalSection id="third" title="3. Third-party">
<ul>
<li><strong>Cashfree</strong> may set its own cookies or storage on the checkout page (only during payment).</li>
<li><strong>Cloudflare Turnstile</strong> sets a spam-protection cookie on the contact page only.</li>
<li><strong>Google/Firebase</strong>: login (especially the &ldquo;Continue with Google&rdquo; popup).</li>
<li>There are no advertising or cross-site tracking cookies. If ads ever start, this policy will be updated first (<Link to="/support/#ads-policy">ads policy</Link>).</li>
</ul>
      </LegalSection>
      <LegalSection id="control" title="4. How to control it">
<p>You can delete or block cookies and site data in your browser settings. On the Free plan, deleting local data also removes your progress and tracker data (export a backup from the tracker first), and blocking essential cookies stops login.</p>
      </LegalSection>
    </LegalPage>
  );
}
