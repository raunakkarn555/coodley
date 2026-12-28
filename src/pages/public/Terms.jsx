import { FREE_PATH_SYNC_SAVES } from '../../config/plans';
import { Link } from 'react-router-dom';
import LegalPage, { LegalSection } from '../../components/content/LegalPage';

const TOC = [
  { id: 'acceptance', title: 'Accepting the terms' },
  { id: 'account', title: 'Account (login required)' },
  { id: 'plans', title: 'Plans: Free and Orbit' },
  { id: 'payments', title: 'Payments (Cashfree)' },
  { id: 'refunds', title: 'Refunds' },
  { id: 'cloud-data', title: 'Cloud data and plan expiry' },
  { id: 'learning', title: 'Tests, certificates and tools' },
  { id: 'donations', title: 'Donations' },
  { id: 'use', title: 'Acceptable use' },
  { id: 'content', title: 'Content ownership' },
  { id: 'termination', title: 'Suspension and termination' },
  { id: 'liability', title: 'Disclaimer and liability' },
  { id: 'ads', title: 'Ads and site costs' },
  { id: 'changes', title: 'Changes' },
  { id: 'contact', title: 'Contact' },
];

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" description="The terms for using Coodley: accounts, Free and Orbit plans, payments, refunds and donations." path="/legal/terms/" updated="28 December 2026" toc={TOC} summary={['Reading all learning content is free.', 'Orbit is a paid, one-time recharge with no auto-debit.', 'An active plan is generally non-refundable.', 'On the Free plan your progress lives in your browser, so keep a backup.', 'Coodley does not guarantee a job or result.']}>
<p>Coodley (&ldquo;we&rdquo;, &ldquo;platform&rdquo;) is a learning platform for students in India. By using it you agree to these terms. If you do not agree, do not use the platform.</p>
      <LegalSection id="acceptance" title="1. Accepting the terms">
<p>Creating an account, reading a lesson, marking progress, opening the Progress Tracker or making a payment means you have read and accepted these terms. If you are under 18, use Coodley only with permission from a parent or guardian.</p>
      </LegalSection>
      <LegalSection id="account" title="2. Account (login required)">
<ul>
<li>A <strong>free account and login</strong> are required to enroll in courses, read lessons, use &ldquo;Mark Complete&rdquo;, bookmarks, notes and the Progress Tracker.</li>
<li>Give accurate information at sign-up. You are responsible for your account security; do not share your password.</li>
<li>One account is for one person. Selling or sharing accounts is not allowed.</li>
</ul>
      </LegalSection>
      <LegalSection id="plans" title="3. Plans: Free and Orbit">
<p><strong>Free plan:</strong> reading all learning content is free. Your lesson progress and Progress Tracker data are saved in <strong>this browser’s localStorage</strong>. Clearing browser data, changing devices or using incognito mode can lose this data, and keeping your own backup (export) is your responsibility.</p>
<p><strong>Orbit plan (paid, monthly recharge):</strong> for a small monthly fee your progress and tracker data are saved in the cloud and synced across your devices. You need to recharge every month to keep using it. The current price and validity are shown on <Link to="/dashboard/billing">Dashboard → Plan &amp; Billing</Link>.</p>
<p><strong>My Path cloud sync:</strong> cloud sync creates server load, so it is a paid feature. The Free plan has a small one-time trial ({FREE_PATH_SYNC_SAVES} cloud saves). When it ends, your account returns to normal (in-browser) mode and you are not charged automatically. Details: <Link to="/cloud-sync/">How cloud sync works</Link>.</p>
<p>We may add features or change plan prices in future; changes apply only to later recharges.</p>
      </LegalSection>
      <LegalSection id="payments" title="4. Payments (Cashfree)">
<ul>
<li>Payments go through the secure checkout of <strong>Cashfree Payments</strong> (UPI, cards, netbanking, wallets). We never receive your card or UPI details.</li>
<li>Each recharge is a <strong>one-time payment</strong> for the period you choose (1 to 36 months; 30 days per month, and 365 days for 12 months). There is <strong>no auto-debit or hidden renewal</strong>.</li>
<li>The plan activates automatically once payment is confirmed. If a plan is still running when you recharge, the new days are added after it.</li>
<li>Cashfree asks for a mobile number at checkout; we do not store it in our database.</li>
<li>All prices are in INR. Your bank or the payment gateway may apply its own charges or limits.</li>
</ul>
      </LegalSection>
      <LegalSection id="refunds" title="5. Refunds">
<ul>
<li>Once a plan is active, the payment is generally <strong>non-refundable</strong>.</li>
<li>If money was deducted but the plan did not activate, or you were charged twice for one payment, write to us within 7 days from the <Link to="/contact/">Contact</Link> page with your order ID. We will check and either refund it or activate the plan.</li>
<li>Approved refunds return to the original payment method on the Cashfree/bank timeline.</li>
</ul>
      </LegalSection>
      <LegalSection id="cloud-data" title="6. Cloud data and plan expiry">
<p>When your plan ends, cloud sync stops and you move to the Free plan. The local copy stays in your browser and keeps working. We keep the cloud copy for some time so it can be restored if you recharge; we may delete cloud data of long-inactive accounts. Deleting your account also deletes your cloud tracker data.</p>
      </LegalSection>
      <LegalSection id="learning" title="7. Tests, certificates and tools">
<ul>
<li>Lessons, quizzes and stage tests are for learning and self-practice. Content can have mistakes; please report them.</li>
<li>A Coodley certificate shows that a course was marked complete on Coodley. It is not a degree, licence or government-recognised qualification.</li>
<li>Code in the Code Playground is saved in your browser. Do not put passwords, keys or personal data in it, and do not use it to run harmful code.</li>
<li>Profile card numbers are self-reported and not verified by Coodley.</li>
</ul>
      </LegalSection>
      <LegalSection id="donations" title="8. Donations">
<p>Donations are entirely voluntary, are made from the <Link to="/support/">Support</Link> page and do not buy any paid feature or access. They are generally non-refundable (except accidental double payments) and are not tax-deductible.</p>
      </LegalSection>
      <LegalSection id="use" title="9. Acceptable use">
<p>Do not use the platform for spam, harassment, scraping or bulk downloads, payment fraud or illegal content. Do not try to break site security or access other users’ data. In the Community section, follow the <Link to="/community/rules/">Community Guidelines</Link>.</p>
      </LegalSection>
      <LegalSection id="content" title="10. Content ownership">
<p>Original Coodley content (lessons, blog posts, design) is copyrighted. Use it for personal learning; do not copy, redistribute or sell it without permission. You own the notes and projects you submit; you give us a limited licence to display them on the site (for example, approved project showcases).</p>
      </LegalSection>
      <LegalSection id="termination" title="11. Suspension and termination">
<p>We may suspend or delete accounts that break these terms. You can delete your account at any time from Dashboard → Settings.</p>
      </LegalSection>
      <LegalSection id="liability" title="12. Disclaimer and liability">
<p>Coodley is provided &ldquo;as is&rdquo;. We do not guarantee any job, salary or result. We try hard to prevent data loss, but on the Free plan data exists only in your browser and is your responsibility. To the extent the law allows, our total liability is limited to the fees you paid in the previous 12 months.</p>
      </LegalSection>
      <LegalSection id="ads" title="13. Ads and site costs">
<p>Coodley currently has no ads. As long as donations and the Orbit plan cover running costs, ads will not appear. If funds fall short, ads may be added (no popups, autoplay or mid-lesson ads, and clearly labelled &ldquo;Ad&rdquo;). We will update these terms and the Privacy and Cookie policies first. <Link to="/support/#ads-policy">Full ads policy</Link>.</p>
      </LegalSection>
      <LegalSection id="changes" title="14. Changes">
<p>These terms may change over time. Major changes will be announced on the site; continuing to use it means you accept the new terms.</p>
      </LegalSection>
      <LegalSection id="contact" title="15. Contact">
<p>For questions, use the <Link to="/contact/">Contact</Link> page or email <a href="mailto:ozopal55@gmail.com">ozopal55@gmail.com</a>. These terms are governed by Indian law.</p>
      </LegalSection>
    </LegalPage>
  );
}
