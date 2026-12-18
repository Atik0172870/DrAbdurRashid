import type { IconName } from '../data/types';
import type { ReactElement } from 'react';

const paths: Record<IconName, ReactElement> = {
  kidney: <><path d="M11.600 2.200C6.500 1.600 2.800 6 2.800 11.600c0 6.200 3.900 10.400 8.500 9.800 3.300-.500 4.300-3.400 3-5.900-1.100-2-2.500-2.600-2.500-4.200s1.700-2.500 2.900-4.300c1.500-2.400 0-4.500-3.100-4.800Z" /><path d="M12 10.300c3-.200 5-1.700 9-1.700M12 12.300c4.500 0 5.500 2 5.500 5V22" /></>,
  fistula: <><path d="M3 8c4 0 5 4 9 4s5-4 9-4" /><path d="M3 16c4 0 5-4 9-4s5 4 9 4" /><circle cx="12" cy="12" r="1.6" /></>,
  catheter: <><path d="M6 3v6a6 6 0 0 0 12 0V3" /><path d="M12 15v6" /><path d="M9 21h6" /></>,
  semiperm: <><path d="M6 3v5a6 6 0 0 0 12 0V3" /><path d="M12 14v4" /><path d="M9 18h6" /><path d="M9 21h6" /></>,
  jugular: <><path d="M9 3c0 4-2 5-2 9s3 9 5 9" /><path d="M15 3c0 4 2 5 2 9" /><path d="M17 12h4M19 10v4" /></>,
  femoral: <><path d="M8 3v8l-2 10" /><path d="M16 3v8l2 10" /><path d="M8 11h8" /><circle cx="12" cy="15" r="1.5" /></>,
  capd: <><path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z" /><path d="M9 14a3 3 0 0 0 3 3" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
  whatsapp: <><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 7.8 19.6L3 21Z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1-.5-2.5-2-3-3l1-1-1-2L9 8.5Z" /></>,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />,
  messenger: <><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2Z" /><path d="m7 13 3.5-3.5 3 2.5L17 9l-3.5 4-3-2.5Z" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  check: <path d="M20 6 9 17l-5-5" />,
  hospital: <><path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M12 9v6M9 12h6" /></>,
  grad: <><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>,
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />,
  grid: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
  more: <><circle cx="5" cy="12" r="1.3" /><circle cx="12" cy="12" r="1.3" /><circle cx="19" cy="12" r="1.3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  help: <><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  directions: <path d="M3 11 22 2l-9 19-2-8-8-2Z" />,
  download: <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />,
  alert: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
};

export default function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
