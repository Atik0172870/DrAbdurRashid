import type { ReactElement } from 'react';
import type { IconName } from '../data/types';
import Icon from './Icon';
import KidneyArt from './KidneyArt';

const SKIN = '#f6cdb0';
const SKIN_EDGE = '#dca27f';
const RED = '#d2322f';
const BLUE = '#3560c4';

/** A vessel or tube: dark edge, body colour and a thin highlight. */
const Tube = ({ d, c, w = 6, hi = '#ffffff' }: { d: string; c: string; w?: number; hi?: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={c} strokeWidth={w} />
    <path d={d} stroke={hi} strokeWidth={w * .26} opacity=".5" />
  </g>
);

/** Two-lumen dialysis catheter end: hub, clamps and the red/blue connectors. Drawn hanging down from (0,0). */
const CatheterEnds = () => (
  <g>
    <Tube d="M0 0C-1 8-6 10-7 20" c="#f0eaeb" w={4.500} />
    <Tube d="M0 0C1 8 6 10 7 20" c="#f0eaeb" w={4.500} />
    <rect x="-5" y="-5" width="10" height="9" rx="3" fill="#8d7f82" />
    <rect x="-10.500" y="18" width="7" height="11" rx="2.500" fill={RED} />
    <rect x="3.500" y="18" width="7" height="11" rx="2.500" fill={BLUE} />
  </g>
);

const TORSO = 'M40 6v14C40 28 33 31 22 34 10 37 5 45 4 58v38h88V58c-1-13-6-21-18-24-11-3-18-6-18-14V6Z';

const art: Partial<Record<IconName, ReactElement>> = {
  // forearm: artery and vein joined at the wrist
  fistula: <>
    <path d="M2 22C22 20 44 26 62 32c8 1 16-3 22-1 4 1 4 5 0 6l-9 3 15 2c5 1 5 6 0 7l-3 .500c4 1.500 3 6.500-1 6.500l-4-.200c3 2 1 6-3 5.700L60 60C42 68 22 76 2 76Z" fill={SKIN} stroke={SKIN_EDGE} strokeWidth="1.500" strokeLinejoin="round" />
    <Tube d="M2 62C20 61 38 57 58 49" c={RED} w={5.500} />
    <Tube d="M2 36C14 33 20 44 30 39S46 42 52 51" c={BLUE} w={8.500} />
    <circle cx="52" cy="51" r="8.500" fill="none" stroke="#fff" strokeWidth="2.500" />
    <circle cx="52" cy="51" r="10.500" fill="none" stroke="#8b0d1c" strokeWidth="1.800" />
  </>,
  // tunnelled catheter: enters the neck vein, exits on the chest
  catheter: <>
    <path d={TORSO} fill={SKIN} stroke={SKIN_EDGE} strokeWidth="1.500" />
    <path d="M47 66c-6-7-1-15 7-13 8-3 15 4 12 13-2 8-9 13-13 15-3-3-5-9-6-15Z" fill="#cf4d49" />
    <path d="M50 60c1-3 4-4 6-3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".6" />
    <Tube d="M42 12v18c0 8 8 14 11 25" c={BLUE} w={6} />
    <Tube d="M53 60C51 46 44 40 42 31 38 24 27 36 24 54" c="#faf7f7" w={3.600} hi="#8d7f82" />
    <g transform="translate(24 57)"><CatheterEnds /></g>
  </>,
  // semi-permanent (mid-term) line: neck vein, short tunnel, exits just under the collarbone
  semiperm: <>
    <path d={TORSO} fill={SKIN} stroke={SKIN_EDGE} strokeWidth="1.500" />
    <path d="M14 40c10 2 20 1 28-2M82 40c-10 2-20 1-28-2" fill="none" stroke={SKIN_EDGE} strokeWidth="1.500" strokeLinecap="round" opacity=".7" />
    <Tube d="M42 12v18c0 8 6 14 9 26" c={BLUE} w={6} />
    <Tube d="M44 30C40 34 36 40 34 48" c="#faf7f7" w={3.600} hi="#8d7f82" />
    <circle cx="39" cy="39" r="2.600" fill="#fff6e9" stroke="#dfc4a4" strokeWidth="1.200" />
    <g transform="translate(34 50)"><CatheterEnds /></g>
  </>,
  // short neck line
  jugular: <>
    <path d="M30 4c-2 14 0 20 4 27 2 5 0 10-8 14C13 50 5 57 4 72v24h88V74c-1-14-10-20-21-24-8-3-10-8-9-16L66 4Z" fill={SKIN} stroke={SKIN_EDGE} strokeWidth="1.500" />
    <Tube d="M55 4C54 22 54 34 50 50S48 78 48 96" c={RED} w={5.500} />
    <Tube d="M43 4C43 22 45 36 42 52S40 80 40 96" c={BLUE} w={8} />
    <Tube d="M42 78C42 60 46 44 43 34c4-5 12-3 20 4" c="#faf7f7" w={3.600} hi="#8d7f82" />
    <g transform="translate(66 41) rotate(-38)"><CatheterEnds /></g>
  </>,
  // groin line
  femoral: <>
    <path d="M14 4C15 18 6 28 6 46l4 50h32l6-40 6 40h32l4-50C90 28 81 18 82 4Z" fill={SKIN} stroke={SKIN_EDGE} strokeWidth="1.500" strokeLinejoin="round" />
    <path d="M18 18c10-5 20 2 30 12 10-10 20-17 30-12-1 12-12 20-22 24h-16C30 38 19 30 18 18Z" fill="#fff6e9" stroke="#dfc4a4" strokeWidth="1.500" opacity=".9" />
    <Tube d="M50 4v10C50 26 70 34 71 54l1 42" c={RED} w={5} />
    <Tube d="M45 4v14C46 30 62 38 63 56l1 40" c={BLUE} w={7} />
    <Tube d="M47 20C50 34 62 40 63 56c-6 4-14 2-22 4" c="#faf7f7" w={3.600} hi="#8d7f82" />
    <g transform="translate(38 61) rotate(58)"><CatheterEnds /></g>
  </>,
  // abdomen with a soft catheter and a fluid bag
  capd: <>
    <path d="M6 4C10 24 12 34 9 50c-2 14-3 30-3 46h54c0-16-1-32-3-46-3-16-1-26 3-46Z" fill={SKIN} stroke={SKIN_EDGE} strokeWidth="1.500" />
    <ellipse cx="33" cy="56" rx="19" ry="27" fill="#bfe3f7" stroke="#7fbfe2" strokeWidth="1.500" />
    <path d="M20 50c5-5 8 3 13 0s8-3 13 0M19 60c5-5 9 3 14 0s9-3 14 0" fill="none" stroke="#e58f86" strokeWidth="4.500" strokeLinecap="round" />
    <Tube d="M30 76c-6-2-4-9 2-8 8 1 8-10 14-24C52 32 60 48 78 40" c="#faf7f7" w={3.600} hi="#8d7f82" />
    <path d="M78 41v-7" stroke="#8d7f82" strokeWidth="4" strokeLinecap="round" />
    <rect x="65" y="4" width="26" height="33" rx="6" fill="#eaf6fd" stroke="#7fbfe2" strokeWidth="1.800" />
    <path d="M66.500 17c5-3 8 2 12 0s7-1 11 0v13a5 5 0 0 1-5 5H71.500a5 5 0 0 1-5-5Z" fill="#6bbbe8" />
    <path d="M74 8.500h8" stroke="#7fbfe2" strokeWidth="2.500" strokeLinecap="round" />
  </>,
};

/** Illustration for a service. Falls back to the plain line icon for any other icon name. */
export default function ServiceArt({ name, size = 64 }: { name: IconName; size?: number }) {
  if (name === 'kidney') return <KidneyArt size={size} cut />;
  const drawing = art[name];
  if (!drawing) return <Icon name={name} size={size / 2} />;
  return <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">{drawing}</svg>;
}
