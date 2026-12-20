import { FAQS } from '../data/siteData';
import './FAQ.css';

export default function FAQ() {
  return <section className="section faq" id="faq">
    <div className="container faq-grid">
      <h2>Common questions</h2>
      <div>
        {FAQS.map(({question, answer}, index) =>
          <details name="questions" className="faq-item" key={question} open={index === 0}>
            <summary className="faq-question">{question}</summary>
            <div className="faq-answer"><p>{answer}</p></div>
          </details>)}
      </div>
    </div>
  </section>;
}
