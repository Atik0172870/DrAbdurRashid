import { data } from '../data';
import Icon from './Icon';
import { UrinarySystem } from './KidneyArt';
import NavLink from './NavLink';
import ServiceArt from './ServiceArt';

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
          {data.services.map((s) => s.icon === 'kidney' ? (
            <article key={s.title} className="card service-feature reveal">
              <div className="service-feature__body">
                <h3>{s.title}</h3>
                <p className="bn service-feature__bn">{s.titleBn}</p>
                <p className="service-feature__desc">{s.description}</p>
                <NavLink id="appointment" className="btn btn--yellow"><Icon name="calendar" size={18} /> Book Appointment</NavLink>
                <ul className="service-feature__key" aria-label="Illustration key">
                  <li className="is-artery">Artery</li><li className="is-vein">Vein</li><li className="is-ureter">Ureter</li>
                </ul>
              </div>
              <UrinarySystem className="service-feature__art" />
            </article>
          ) : (
            <article key={s.title} className={`card service service--${s.icon} reveal`}>
              <span className="service__art"><ServiceArt name={s.icon} size={84} /></span>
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
