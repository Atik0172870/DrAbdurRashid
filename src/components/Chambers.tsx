import { useRef, useState } from 'react';
import { data, mapEmbed, mapLink, telLink, whatsappLink } from '../data';
import Icon from './Icon';

/** Chamber cards: swipeable carousel on phone/tablet, 3-column grid on desktop. Map follows the selected chamber. */
export default function Chambers() {
  const { chambers } = data;
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const current = chambers[active] ?? chambers[0];

  const onScroll = () => {
    const el = track.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return; // grid mode — no carousel
    const cards = Array.from(el.children) as HTMLElement[];
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0, dist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < dist) { dist = d; best = i; }
    });
    if (el.scrollLeft <= 2) best = 0;
    else if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) best = cards.length - 1;
    if (best !== active) setActive(best);
  };

  const goTo = (i: number) => {
    setActive(i);
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card && el.scrollWidth > el.clientWidth + 2) {
      el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
    }
  };

  return (
    <section className="section" id="chambers">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Where to Meet</p>
          <h2>Chambers</h2>
          <p>Swipe or tap a chamber to see its timing and location.</p>
        </div>

        <div className="chambers" ref={track} onScroll={onScroll}>
          {chambers.map((c, i) => (
            <article
              key={c.id}
              className={`card chamber ${i === active ? 'chamber--active' : ''} ${c.isDemo ? 'chamber--soon' : ''}`}
              onClick={() => goTo(i)}
              aria-current={i === active}
            >
              <header className="chamber__head">
                <div className="chamber__top">
                  <span className="chamber__num">Chamber {i + 1}</span>
                  {c.isDemo ? <span className="tag">Coming soon</span> : <span className="tag tag--open"><span className="dot" /> Open</span>}
                </div>
                <h3>{c.name}</h3>
                <p className="bn chamber__bn">{c.nameBn}</p>
              </header>
              <ul className="chamber__info">
                <li><span className="chamber__ico"><Icon name="pin" size={17} /></span><span>{c.floor ? `${c.floor}, ` : ''}{c.address}<br /><span className="bn muted">{c.addressBn}</span></span></li>
                <li><span className="chamber__ico"><Icon name="calendar" size={17} /></span><span>{c.days}</span></li>
                <li className="chamber__time"><span className="chamber__ico"><Icon name="clock" size={17} /></span><span><strong>{c.time}</strong><br /><span className="bn muted">{c.timeBn}</span></span></li>
              </ul>
              <div className="chamber__actions">
                <a className="btn btn--primary btn--sm" href={telLink(c.phone)} onClick={(e) => e.stopPropagation()}>
                  <Icon name="phone" size={16} /> Call
                </a>
                <a className="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                  href={whatsappLink(data.contact.whatsapp, `Assalamu Alaikum Doctor, I want an appointment at ${c.name}.`)}>
                  <Icon name="whatsapp" size={16} /> WhatsApp
                </a>
                <a className="btn btn--soft btn--sm" href={mapLink(c.mapQuery)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                  aria-label={`Directions to ${c.name}`}>
                  <Icon name="directions" size={16} /> Map
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="dots" role="tablist" aria-label="Choose chamber">
          {chambers.map((c, i) => (
            <button key={c.id} role="tab" aria-selected={i === active} aria-label={c.name}
              className={`dots__dot ${i === active ? 'is-active' : ''}`} onClick={() => goTo(i)} />
          ))}
        </div>

        <div className="map card reveal">
          <div className="map__head">
            <span><Icon name="pin" size={18} /> {current.name}, {current.address}</span>
            <a href={mapLink(current.mapQuery)} target="_blank" rel="noopener noreferrer">Open in Maps <Icon name="chevron" size={16} /></a>
          </div>
          <iframe
            key={current.id}
            title={`Map of ${current.name}`}
            src={mapEmbed(current.mapQuery)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
