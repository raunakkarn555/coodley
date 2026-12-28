import { useId } from 'react';
import Icon from './Icon';
import '../../styles/faq-cards.css';

/** FAQ accordion with a word-by-word blur reveal (CSS only). Items: {question, answer} or [question, answer]. */
export default function FaqList({ items }) {
  const name = useId();
  return (
    <div className="faqx">
      {items.map((item) => {
        const [q, a] = Array.isArray(item) ? item : [item.question || item.q, item.answer || item.a];
        return (
          <details key={q} name={name}>
            <summary>{q}<Icon name="chevronDown" size={18} /></summary>
            <p>
              {typeof a === 'string'
                ? a.split(' ').map((w, i) => <span key={i} style={{ animationDelay: `${Math.min(i * 18, 900)}ms` }}>{w} </span>)
                : a}
            </p>
          </details>
        );
      })}
    </div>
  );
}
