import { data } from '../data';
import Icon from './Icon';
import KidneyArt from './KidneyArt';

export default function About() {
  const { doctor } = data;
  return (
    <section className="section" id="about">
      <div className="container about">
        <div className="reveal">
          <p className="eyebrow">About the Doctor</p>
          <h2>{doctor.name}</h2>
          <p className="bn about__bn">{doctor.nameBn}</p>
          {doctor.about.map((p, i) => <p key={i} className="about__p">{p}</p>)}
        </div>
        <div className="card about__card reveal">
          <h3><span className="about__card-icon"><Icon name="grad" size={22} /></span> Qualifications</h3>
          <ul className="degree-list">
            {doctor.degrees.map((d) => (
              <li key={d.title}><span className="degree-list__badge">{d.title}</span><span>{d.detail}</span></li>
            ))}
            <li><span className="degree-list__badge degree-list__badge--kidney"><KidneyArt size={26} /></span><span>{doctor.speciality}</span></li>
            {doctor.institutions.map((i) => (
              <li key={i}><span className="degree-list__badge degree-list__badge--alt"><Icon name="hospital" size={16} /></span><span>{i}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
