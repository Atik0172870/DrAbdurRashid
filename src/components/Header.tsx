import { useEffect, useState } from 'react';
import { data, telLink, whatsappLink } from '../data';
import { sections } from '../nav';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import Icon from './Icon';
import KidneyArt from './KidneyArt';
import NavLink from './NavLink';

const desktopLinks = sections.filter((s) => ['about', 'services', 'chambers', 'appointment', 'contact', 'faq'].includes(s.id));

/** Top app bar. Desktop: full navigation. Tablet & phone: brand + quick call/WhatsApp (navigation lives in rail / bottom bar). */
export default function Header({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const install = useInstallPrompt();
  const { contact, site, doctor } = data;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`appbar ${scrolled ? 'appbar--scrolled' : ''}`}>
      <div className="container appbar__inner">
        <NavLink id="top" className="brand">
          <span className="brand__logo"><KidneyArt size={32} /></span>
          <span className="brand__text">
            <span className="brand__name">{site.name}</span>
            <span className="brand__sub">{doctor.name}</span>
          </span>
        </NavLink>

        <nav className="topnav" aria-label="Main">
          {desktopLinks.map((s) => (
            <NavLink key={s.id} id={s.id} current={active === s.id} className={`topnav__link ${active === s.id ? 'is-active' : ''}`}>
              {s.id === 'appointment' ? 'Appointment' : s.label}
            </NavLink>
          ))}
        </nav>

        <div className="appbar__actions">
          {install && (
            <button className="iconbtn iconbtn--soft appbar__install" onClick={install} aria-label="Install app" title="Install app">
              <Icon name="download" size={20} />
            </button>
          )}
          <a className="iconbtn iconbtn--whatsapp" href={whatsappLink(contact.whatsapp, contact.whatsappGreeting)}
            target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <Icon name="whatsapp" size={20} />
          </a>
          <a className="btn btn--primary btn--sm appbar__call" href={telLink(contact.phone)} aria-label={`Call ${contact.phoneDisplay}`}>
            <Icon name="phone" size={16} /> <span className="appbar__call-text">{contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
