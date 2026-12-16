import { data, telLink, whatsappLink } from '../data';
import Icon from './Icon';

/** Floating buttons. On phones only WhatsApp shows (call & menu are in the app bars). */
export default function FloatingContact() {
  const c = data.contact;
  return (
    <div className="fab">
      <a className="fab__btn fab__btn--messenger" href={c.messenger} target="_blank" rel="noopener noreferrer" aria-label="Messenger">
        <Icon name="messenger" />
      </a>
      <a className="fab__btn fab__btn--phone" href={telLink(c.phone)} aria-label="Call">
        <Icon name="phone" />
      </a>
      <a className="fab__btn fab__btn--whatsapp" href={whatsappLink(c.whatsapp, c.whatsappGreeting)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <Icon name="whatsapp" />
      </a>
    </div>
  );
}
