import { data, mapLink, telLink, whatsappLink } from '../data';
import Icon from './Icon';
import KidneyArt from './KidneyArt';
import NavLink from './NavLink';

export default function Hero() {
  const { site, doctor, contact, chambers } = data;
  const quick = [
    { label: 'Call', icon: 'phone' as const, href: telLink(contact.phone), cls: 'call' },
    { label: 'WhatsApp', icon: 'whatsapp' as const, href: whatsappLink(contact.whatsapp, contact.whatsappGreeting), cls: 'whatsapp', ext: true },
    { label: 'Messenger', icon: 'messenger' as const, href: contact.messenger, cls: 'messenger', ext: true },
    { label: 'Directions', icon: 'directions' as const, href: mapLink(chambers[0]?.mapQuery ?? 'Dhaka'), cls: 'map', ext: true },
  ];

  return (
    <section className="hero" id="top">
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="container hero__inner">
        <div className="hero__photo">
          <div className="hero__photo-ring">
            <img src={doctor.photo} alt={doctor.name} width={600} height={600} fetchPriority="high" />
            <span className="hero__kidney"><KidneyArt size="100%" cut /></span>
          </div>
          <span className="hero__online"><span className="dot" /> Available for appointment</span>
          <div className="hero__badge">
            <Icon name="hospital" size={20} />
            <span>{doctor.institutions[0]}</span>
          </div>
        </div>

        <div className="hero__text">
          <p className="hero__bismillah bn">{site.bismillah}</p>
          <span className="pill">{doctor.speciality}</span>
          <h1>{site.name}</h1>
          <p className="hero__doctor">{doctor.name}</p>
          <p className="hero__doctor-bn bn">{doctor.nameBn}</p>
          <ul className="chips">
            {doctor.degrees.map((d) => <li key={d.title} title={d.detail}><strong>{d.title}</strong> {d.detail}</li>)}
          </ul>
          <p className="hero__desc">{site.description}</p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href={telLink(contact.phone)}><Icon name="phone" size={18} /> Call Now</a>
            <a className="btn btn--whatsapp btn--lg" href={whatsappLink(contact.whatsapp, contact.whatsappGreeting)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
            <NavLink id="appointment" className="btn btn--ghost btn--lg"><Icon name="calendar" size={18} /> Book Appointment</NavLink>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="quick" role="list">
          {quick.map((q) => (
            <a key={q.label} role="listitem" href={q.href} className={`quick__item quick__item--${q.cls}`}
              {...(q.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="quick__icon"><Icon name={q.icon} size={24} /></span>
              <span>{q.label}</span>
            </a>
          ))}
        </div>
        <ul className="stats">
          {doctor.highlights.map((h) => (
            <li key={h.label}><strong>{h.value}</strong><span>{h.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
