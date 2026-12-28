import { Link } from 'react-router-dom';
import Icon from './Icon';
import '../../styles/feedback-callout.css';

/** Invites bug reports and suggestions; both buttons open the contact form with the topic picked. */
export default function FeedbackCallout() {
  return (
    <aside className="fbc" aria-labelledby="fbc-h">
      <span className="fbc-ico"><Icon name="lightbulb" size={24} /></span>
      <div className="fbc-text">
        <h2 id="fbc-h">Found a bug or have a suggestion?</h2>
        <p>Tell us. Say which page it was and what happened, or what you would like to see. It helps make Coodley better for everyone.</p>
      </div>
      <div className="fbc-actions">
        <Link to="/contact/?type=bug" className="btn-primary"><Icon name="alert" size={16} inline /> Report a bug</Link>
        <Link to="/contact/?type=suggestion" className="btn-ghost"><Icon name="lightbulb" size={16} inline /> Give a suggestion</Link>
      </div>
    </aside>
  );
}
