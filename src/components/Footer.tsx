import { data, telLink, whatsappLink } from '../data';
import Icon from './Icon';
import KidneyArt from './KidneyArt';

export default function Footer() {
  const { site, doctor, contact, chambers } = data;
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <span className="footer__logo"><KidneyArt size={40} cut /></span>
          <h3>{site.name}</h3>
          <p className="bn">{site.nameBn}</p>
          <p>{doctor.name}<br />{doctor.degrees.map((d) => d.title).join(', ')}</p>
        </div>
        <div>
          <h4>Chambers</h4>
          <ul>{chambers.map((c) => <li key={c.id}>{c.name} — {c.time}</li>)}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={telLink(contact.phone)}><Icon name="phone" size={16} /> {contact.phoneDisplay}</a></li>
            <li><a href={whatsappLink(contact.whatsapp)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> WhatsApp</a></li>
            <li><a href={contact.facebookPage} target="_blank" rel="noopener noreferrer"><Icon name="facebook" size={16} /> Facebook Page</a></li>
            <li><a href={contact.messenger} target="_blank" rel="noopener noreferrer"><Icon name="messenger" size={16} /> Messenger</a></li>
            <li><a href={`mailto:${contact.email}`}><Icon name="mail" size={16} /> {contact.email}</a></li>
          </ul>
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
