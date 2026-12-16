import raw from './siteData.json';
import type { SiteData } from './types';

/** All website content comes from siteData.json — edit that file, not the components. */
export const data = raw as unknown as SiteData;

export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const whatsappLink = (phone: string, text?: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapEmbed = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;

export const mapLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
