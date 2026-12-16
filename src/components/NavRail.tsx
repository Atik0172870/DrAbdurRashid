import { data, telLink } from '../data';
import { sections } from '../nav';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import Icon from './Icon';
import KidneyArt from './KidneyArt';
import NavLink from './NavLink';

/** Tablet navigation rail (vertical bar on the left, like tablet apps). */
export default function NavRail({ active }: { active: string }) {
  const install = useInstallPrompt();
  return (
    <aside className="rail" aria-label="Sections">
      <NavLink id="top" className="rail__logo"><KidneyArt size={36} /></NavLink>
      <nav className="rail__items">
        {sections.map((s) => (
          <NavLink key={s.id} id={s.id} current={active === s.id} className={`rail__item ${active === s.id ? 'is-active' : ''}`}>
            <span className="rail__pill"><Icon name={s.icon} size={22} /></span>
            <span className="rail__label">{s.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="rail__bottom">
        {install && (
          <button className="rail__item" onClick={install}>
            <span className="rail__pill"><Icon name="download" size={22} /></span>
            <span className="rail__label">Install</span>
          </button>
        )}
        <a className="rail__call" href={telLink(data.contact.phone)} aria-label="Call"><Icon name="phone" size={22} /></a>
      </div>
    </aside>
  );
}
