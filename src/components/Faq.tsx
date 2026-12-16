import { data } from '../data';
import Icon from './Icon';

export default function Faq() {
  if (!data.faqs.length) return null;
  return (
    <section className="section section--tint" id="faq">
      <div className="container container--narrow">
        <div className="section__head reveal">
          <p className="eyebrow">Patient Help</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        {data.faqs.map((f) => (
          <details key={f.q} className="faq reveal">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <p className="notice"><Icon name="alert" size={20} /> {data.notice}</p>
      </div>
    </section>
  );
}
