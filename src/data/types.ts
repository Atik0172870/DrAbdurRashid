export interface Degree { title: string; detail: string }
export interface Highlight { value: string; label: string }

export interface Service {
  icon: IconName;
  title: string;
  titleBn: string;
  description: string;
}

export interface Chamber {
  id: string;
  isDemo: boolean;
  name: string;
  nameBn: string;
  floor: string;
  address: string;
  addressBn: string;
  days: string;
  time: string;
  timeBn: string;
  phone: string;
  phoneDisplay: string;
  mapQuery: string;
}

export interface Credential { image: string; title: string; caption: string }
export interface Faq { q: string; a: string }

export interface SiteData {
  site: { name: string; nameBn: string; tagline: string; description: string; bismillah: string };
  doctor: {
    name: string;
    nameBn: string;
    photo: string;
    speciality: string;
    degrees: Degree[];
    institutions: string[];
    about: string[];
    highlights: Highlight[];
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    whatsappGreeting: string;
    email: string;
    facebookProfile: string;
    facebookPage: string;
    messenger: string;
  };
  services: Service[];
  chambers: Chamber[];
  credentials: Credential[];
  faqs: Faq[];
  notice: string;
}

export type IconName =
  | 'kidney' | 'fistula' | 'catheter' | 'semiperm' | 'jugular' | 'femoral' | 'capd'
  | 'phone' | 'whatsapp' | 'facebook' | 'messenger' | 'mail' | 'clock'
  | 'pin' | 'calendar' | 'menu' | 'close' | 'check' | 'hospital' | 'grad'
  | 'home' | 'grid' | 'more' | 'user' | 'help' | 'image' | 'chevron' | 'directions'
  | 'download' | 'alert' | 'send';
