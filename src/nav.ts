import type { IconName } from './data/types';

export interface NavItem { id: string; label: string; icon: IconName }

/** Page sections in page order. Used by the header, tablet rail, phone bottom bar and "More" sheet. */
export const sections: NavItem[] = [
  { id: 'top', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'services', label: 'Services', icon: 'grid' },
  { id: 'chambers', label: 'Chambers', icon: 'hospital' },
  { id: 'appointment', label: 'Book', icon: 'calendar' },
  { id: 'credentials', label: 'Credentials', icon: 'image' },
  { id: 'contact', label: 'Contact', icon: 'phone' },
  { id: 'faq', label: 'FAQ', icon: 'help' },
];

export const sectionIds = sections.map((s) => s.id);
export const byId = (id: string) => sections.find((s) => s.id === id)!;
