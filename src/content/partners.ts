// Confirmed partners, shown in "About us" and next to their character in "Meet the fellows".
// To add one: put the logo in src/assets/brand, import it here and add an entry.
import prepempire from '../assets/brand/prepempire.webp';
import srujana from '../assets/brand/srujana-logo-enhanced+heart.webp';
import w5 from '../assets/brand/w5.jpeg';
import zwash from '../assets/brand/zwash.avif';
import type { DesignId, Partner } from './types';

// TODO(content): confirm each partner's real discount, then give each its own number.
const DISCOUNT = 10;

export const partners: Partner[] = [
  { name: 'Z WASH', url: 'https://zwash.com.sg/', designId: 'bubbles', discountPercent: DISCOUNT, logo: { src: zwash, width: 330, height: 110 } },
  {
    name: 'Srujana',
    url: 'https://www.srujanarashmi.com/',
    designId: 'bloom', discountPercent: DISCOUNT,
    logo: { src: srujana, width: 300, height: 287, background: '#fff8ec' }, // the logo file's own cream
  },
  {
    name: 'PrepEmpire',
    url: 'https://www.prepempire.sg/',
    designId: 'clem', discountPercent: DISCOUNT,
    logo: { src: prepempire, width: 384, height: 172, background: '#1b1d1f' }, // white logo: needs a dark tile
  },
  {
    name: 'W5 Recovery Club',
    url: 'https://www.instagram.com/w5recoveryclub/', // their website was down (Dec 2026)
    designId: 'mr-move', discountPercent: DISCOUNT,
    logo: { src: w5, width: 92, height: 92 },
  },
];

export const partnerFor = (id: DesignId) => partners.find((p) => p.designId === id);
