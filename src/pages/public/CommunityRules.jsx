import LegalPage, { LegalSection } from '../../components/content/LegalPage';

const TOC = [['respect', 'Be respectful'], ['spam', 'Spam and promotion'], ['showcase', 'Project Showcase'], ['help', 'Ask and give help'], ['honesty', 'Honest learning'], ['safety', 'Privacy and safety'], ['report', 'Reporting and action']].map(([id, title]) => ({ id, title }));

export default function CommunityRules() {
  return (
    <LegalPage title="Community Guidelines" description="Coodley community rules: respect, spam, project showcase and reporting." path="/community/rules/" updated="28 December 2026" showLawyerNote={false} toc={TOC} summary={['Be kind, especially to beginners.', 'No spam, referral links or unrelated ads.', 'Share only work you built yourself.', 'Never share passwords or personal details.', 'Report problems through the Contact page.']}>
      <p>Coodley is a place to learn. These rules keep the community safe and useful for everyone.</p>

      <LegalSection id="respect" title="1. Be respectful">
        <ul>
          <li>Do not mock beginners; everyone starts somewhere.</li>
          <li>No abuse, harassment, hate speech or personal attacks.</li>
          <li>Disagree with the idea, not the person.</li>
        </ul>
      </LegalSection>

      <LegalSection id="spam" title="2. Spam and self-promotion">
        <ul>
          <li>Do not post spam, referral links or unrelated ads.</li>
          <li>Self-promotion only where relevant (such as your project in Project Showcase).</li>
        </ul>
      </LegalSection>

      <LegalSection id="showcase" title="3. Project Showcase">
        <ul>
          <li>Submit only projects you built yourself, not copied or someone else’s work.</li>
          <li>Login is required to submit. Every project appears only after admin review.</li>
          <li>The link must work and be safe (no malware, phishing or adult content).</li>
          <li>We may reject or remove any submission without notice.</li>
        </ul>
      </LegalSection>

      <LegalSection id="help" title="4. Ask for help, give help">
        <p>When asking, say what you tried. When answering, explain why and how, not just the answer.</p>
        <ul>
          <li>Share the smallest code that shows the problem and the exact error message.</li>
          <li>Search the reading material first, then ask.</li>
          <li>When your problem is solved, share what fixed it.</li>
        </ul>
      </LegalSection>

      <LegalSection id="honesty" title="5. Honest learning">
        <ul>
          <li>Do not share or sell paid content or another person’s account.</li>
          <li>Give credit for code, images and ideas you borrowed.</li>
          <li>AI tools can help you learn, but be able to explain anything you submit.</li>
        </ul>
      </LegalSection>

      <LegalSection id="safety" title="6. Privacy and safety">
        <ul>
          <li>Do not post phone numbers, addresses, ID documents, passwords or API keys, yours or anyone else’s.</li>
          <li>Be careful with links and files from people you do not know. Never pay someone who promises a job or marks.</li>
          <li>If you are under 18, tell a parent or guardian before sharing anything public, and tell them if someone makes you uncomfortable.</li>
        </ul>
      </LegalSection>

      <LegalSection id="report" title="7. Reporting and action">
        <p>
          If you see something wrong, tell us through the <a href="/contact/">Contact</a> page. Include the page link and what happened. Breaking the rules can lead to a warning, content removal or account suspension. If you think an action was a mistake, write to us from the same page.
          For full details, see the <a href="/legal/terms/">Terms of Service</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
