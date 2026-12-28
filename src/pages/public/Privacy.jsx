import { Link } from 'react-router-dom';
import LegalPage, { LegalSection, LegalTable } from '../../components/content/LegalPage';

const TOC = [
  { id: 'collect', title: 'What is collected' },
  { id: 'where', title: 'Where data is stored' },
  { id: 'payments', title: 'Payments and Cashfree' },
  { id: 'not', title: 'What is NOT collected' },
  { id: 'third', title: 'Third-party services' },
  { id: 'retention', title: 'How long data is kept' },
  { id: 'rights', title: 'Your rights' },
  { id: 'children', title: 'Children' },
  { id: 'ads', title: 'Ads and My Path / Orbit sync data' },
  { id: 'contact', title: 'Contact' },
];

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" description="What data Coodley collects, where it is stored and why, for both the Free (local) and Orbit plans." path="/legal/privacy/" updated="24 December 2026" toc={TOC}>
<p>Coodley does not sell your data or use third-party ads or trackers. This page explains what is collected, where and why.</p>
      <LegalSection id="collect" title="1. What is collected">
<LegalTable head={['Data', 'Why', 'Where']} rows={[
['Email, name (optional), profile photo (Google login)', 'Account and login', 'Firebase Auth + Firestore'],
['Lesson progress (completed lessons)', 'Dashboard progress report', 'Free: your browser. Orbit plan: also Firestore'],
['Enrolled courses', 'My courses list', 'Free: browser localStorage. Orbit plan: also Firestore'],
['Progress Tracker data', 'Your tracker', 'Free: browser localStorage. Orbit plan: also Firestore'],
['Bookmarks and notes', 'To save them for you', 'Firestore (linked to your account)'],
['Plan status (Free/Orbit, expiry date)', 'To turn cloud sync on or off', 'Firestore'],
['Order record (order ID, amount, status, date)', 'Payment verification and accounting', 'Firestore (server only)'],
['Contact form message', 'To reply to you', 'Firestore inbox + email notification']]} />
      </LegalSection>
      <LegalSection id="where" title="2. Where data is stored">
<ul>
<li><strong>Free plan:</strong> lesson progress and tracker data stay <strong>only in your browser’s localStorage</strong> and are not sent to our server.</li>
<li><strong>Orbit plan:</strong> the same data is also saved to your account in Firebase (Google Cloud) Firestore so it syncs across devices. Only you (and the server code that syncs it) access it.</li>
<li>When the plan ends, cloud sync stops; the local copy stays in your browser.</li>
</ul>
      </LegalSection>
      <LegalSection id="payments" title="3. Payments and Cashfree">
<p>Payments happen on the hosted checkout of <strong>Cashfree Payments</strong>. Card, UPI and bank details go only to Cashfree and your bank, never to us. Your email and mobile number are sent to Cashfree for checkout; we <strong>do not store</strong> the mobile number. We keep only the order ID, amount, status and date.</p>
      </LegalSection>
      <LegalSection id="not" title="4. What is NOT collected">
<ul>
<li>No third-party advertising trackers or ad profiles.</li>
<li>Raw IP addresses are not stored; only a salted hash is used for rate limiting and abuse prevention.</li>
<li>No card, UPI PIN or bank login details.</li>
</ul>
      </LegalSection>
      <LegalSection id="third" title="5. Third-party services">
<ul>
<li><strong>Google Firebase</strong>: login (Auth) and database (Firestore).</li>
<li><strong>Cashfree Payments</strong>: payments and donations.</li>
<li><strong>Cloudflare Turnstile</strong>: spam protection on the contact form.</li>
<li><strong>Cloudflare Workers AI</strong>: answers Coodley AI chat questions. The messages you type in the chat are sent to it; Coodley does not save the chat. Do not type personal details.</li>
<li><strong>Resend</strong>: contact form notification emails (if configured).</li>
<li><strong>Netlify</strong>: hosting and server functions.</li>
</ul><p>Their own privacy policies apply.</p>
      </LegalSection>
      <LegalSection id="retention" title="6. How long data is kept">
<p>Account data is kept until you delete your account. Payment and order records may be kept as long as legally required for accounting and disputes. We may delete cloud data of long-inactive accounts.</p>
      </LegalSection>
      <LegalSection id="rights" title="7. Your rights">
<p>From <Link to="/dashboard/settings">Dashboard → Settings</Link> you can download your data (&ldquo;Download my data&rdquo;) and delete your account (&ldquo;Delete my account&rdquo;). Deleting it removes your progress, bookmarks, notes and cloud tracker data. Contact us for corrections or other requests.</p>
      </LegalSection>
      <LegalSection id="children" title="8. Children">
<p>Coodley is not for children under 13. Users under 18 should pay only with permission from a parent or guardian.</p>
      </LegalSection>
      <LegalSection id="ads" title="9. Ads and My Path / Orbit sync data">
<p>There is currently no advertising or ad tracking. If ads are added, we will first update this policy and the Cookie policy and state which ad service uses what data. My Path stores only your chosen unit IDs (such as u1, u4). They stay in your browser and reach our server (Firestore) only if you choose to save to the cloud or are on the Orbit plan. Deleting your account deletes this cloud copy.</p>
      </LegalSection>
      <LegalSection id="contact" title="10. Contact">
<p>Privacy questions: <a href="mailto:ozopal55@gmail.com">ozopal55@gmail.com</a> or the <Link to="/contact/">Contact</Link> page.</p>
      </LegalSection>
    </LegalPage>
  );
}
