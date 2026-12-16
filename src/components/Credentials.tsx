import { useEffect, useState } from 'react';
import { data } from '../data';
import Icon from './Icon';

export default function Credentials() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!data.credentials.length) return null;
  const item = open !== null ? data.credentials[open] : null;

  return (
    <section className="section" id="credentials">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Documents</p>
          <h2>Credentials</h2>
          <p>Click an image to view it in full size.</p>
        </div>
        <div className="gallery">
          {data.credentials.map((c, i) => (
            <figure key={c.image} className="card gallery__item" onClick={() => setOpen(i)}>
              <img src={c.image} alt={c.title} loading="lazy" />
              <figcaption><strong>{c.title}</strong><span>{c.caption}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>

      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="lightbox__close" aria-label="Close"><Icon name="close" /></button>
          <img src={item.image} alt={item.title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
