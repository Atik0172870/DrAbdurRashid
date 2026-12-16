import { data } from '../data';
import Icon from './Icon';

export default function Services() {
  return (
    <section className="section section--tint" id="services">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Treatment & Operations</p>
          <h2>Services</h2>
          <p>Kidney disease treatment and all types of dialysis access procedures.</p>
        </div>
        <div className="services">
          {data.services.map((s, i) => (
            <article key={s.title} className={`card service service--c${i % 3} reveal`}>
              <span className="service__icon"><Icon name={s.icon} size={28} /></span>
              <div className="service__body">
                <h3>{s.title}</h3>
                <p className="bn service__bn">{s.titleBn}</p>
                <p className="service__desc">{s.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
