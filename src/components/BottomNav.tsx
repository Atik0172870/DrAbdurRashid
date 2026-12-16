import { useEffect, useState } from 'react';
import { data, telLink, whatsappLink } from '../data';
import { byId } from '../nav';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import Icon from './Icon';
import NavLink from './NavLink';

const tabs = ['top', 'services', 'appointment', 'chambers'];
const moreIds = ['about', 'credentials', 'contact', 'faq'];

/** Phone bottom navigation bar + "More" bottom sheet, Android-app style. */
export default function BottomNav({ active }: { active: string }) {
  const [sheet, setSheet] = useState(false);
  const install = useInstallPrompt();
  const { contact } = data;
  const homeActive = active === 'top';
  const moreActive = moreIds.includes(active);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(false);
    document.body.classList.add('no-scroll');
    window.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('no-scroll'); window.removeEventListener('keydown', onKey); };
  }, [sheet]);

  return (
    <>
      <nav className="bottomnav" aria-label="Sections">
        {tabs.map((id) => {
          const s = byId(id);
          const on = id === 'top' ? homeActive : active === id;
          if (id === 'appointment') {
            return (
              <NavLink key={id} id={id} current={on} className={`bottomnav__book ${on ? 'is-active' : ''}`}>
                <span className="bottomnav__book-btn"><Icon name="calendar" size={24} /></span>
                <span className="bottomnav__label">Book</span>
              </NavLink>
            );
          }
          return (
            <NavLink key={id} id={id} current={on} className={`bottomnav__item ${on ? 'is-active' : ''}`}>
              <span className="bottomnav__pill"><Icon name={s.icon} size={22} /></span>
              <span className="bottomnav__label">{s.label}</span>
            </NavLink>
          );
        })}
        <button className={`bottomnav__item ${moreActive || sheet ? 'is-active' : ''}`} onClick={() => setSheet(true)} aria-haspopup="dialog">
          <span className="bottomnav__pill"><Icon name="more" size={22} /></span>
          <span className="bottomnav__label">More</span>
        </button>
      </nav>

      <div className={`sheet ${sheet ? 'is-open' : ''}`} aria-hidden={!sheet}>
        <div className="sheet__backdrop" onClick={() => setSheet(false)} />
        <div className="sheet__panel" role="dialog" aria-modal="true" aria-label="More">
          <div className="sheet__handle" />
          <div className="sheet__grid">
            {moreIds.map((id) => {
              const s = byId(id);
              return (
                <NavLink key={id} id={id} className={`sheet__tile ${active === id ? 'is-active' : ''}`} onNavigate={() => setSheet(false)}>
                  <span className="sheet__tile-icon"><Icon name={s.icon} size={22} /></span>
                  {s.label}
                </NavLink>
              );
            })}
          </div>
          <div className="sheet__list">
            <a href={telLink(contact.phone)}><Icon name="phone" size={20} /> Call {contact.phoneDisplay}<Icon name="chevron" size={18} className="sheet__chev" /></a>
            <a href={whatsappLink(contact.whatsapp, contact.whatsappGreeting)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} /> WhatsApp<Icon name="chevron" size={18} className="sheet__chev" /></a>
            <a href={contact.messenger} target="_blank" rel="noopener noreferrer"><Icon name="messenger" size={20} /> Messenger<Icon name="chevron" size={18} className="sheet__chev" /></a>
            <a href={contact.facebookPage} target="_blank" rel="noopener noreferrer"><Icon name="facebook" size={20} /> Facebook Page<Icon name="chevron" size={18} className="sheet__chev" /></a>
            {install && <button onClick={() => { setSheet(false); install(); }}><Icon name="download" size={20} /> Install as App<Icon name="chevron" size={18} className="sheet__chev" /></button>}
          </div>
          <button className="btn btn--ghost btn--block" onClick={() => setSheet(false)}>Close</button>
        </div>
      </div>
    </>
  );
}
