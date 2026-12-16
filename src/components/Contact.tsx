import { data, telLink, whatsappLink } from '../data';
import type { IconName } from '../data/types';
import Icon from './Icon';

export default function Contact() {
  const c = data.contact;
  const items: { icon: IconName; label: string; value: string; href: string; cls: string; external?: boolean }[] = [
    { icon: 'phone', label: 'Call', value: c.phoneDisplay, href: telLink(c.phone), cls: 'phone' },
    { icon: 'whatsapp', label: 'WhatsApp', value: c.whatsappDisplay, href: whatsappLink(c.whatsapp, c.whatsappGreeting), cls: 'whatsapp', external: true },
    { icon: 'messenger', label: 'Messenger', value: 'Send a message', href: c.messenger, cls: 'messenger', external: true },
    { icon: 'facebook', label: 'Facebook Page', value: data.site.name, href: c.facebookPage, cls: 'facebook', external: true },
    { icon: 'facebook', label: 'Facebook Profile', value: data.doctor.name, href: c.facebookProfile, cls: 'facebook', external: true },
    { icon: 'mail', label: 'Email', value: c.email, href: `mailto:${c.email}`, cls: 'mail' },
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Get in Touch</p>
          <h2>Contact</h2>
          <p>Reach the doctor by phone, WhatsApp, Facebook or Messenger.</p>
        </div>
        <div className="contacts reveal">
          {items.map((it) => (
            <a key={it.label} href={it.href} className={`contact contact--${it.cls}`}
              {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="contact__icon"><Icon name={it.icon} size={24} /></span>
              <span className="contact__text"><small>{it.label}</small><strong>{it.value}</strong></span>
              <Icon name="chevron" size={20} className="contact__chev" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
