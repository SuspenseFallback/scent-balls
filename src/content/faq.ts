import { safetyLines } from './copy';
import { site } from './site';
import type { FaqItem } from './types';

export const faq: FaqItem[] = [
  {
    id: 'add-scent',
    q: 'How do I add scent?',
    a: [
      'unscrews the ball and take out the lava stone. Spray it once or twice with your cologne, perfume or deodorant spray, away from any flame.',
      'Let the stone dry for a minute, put it back and sfellows the halves together.',
    ],
  },
  {
    id: 'how-long',
    q: 'How long does it last?',
    a: [
      'It depends on your fragrance, how much you spray and where you keep the ball.',
      'Whenever you notice the scent fading, give the stone a fresh spritz and it’s good to go again. When you feel the ball\'s deodorising effect weakening, recharge the carbon in the sun, and simply keep using it.',
    ],
  },
  {
    id: 'fragrances',
    q: 'Which fragrances work?',
    a: [
      'Ideally deodorant sprays and/or perfumes. Start with one or two spritzes; adjust if needed.',
      'Allow the stone to air-dry completely before closing WellO. This helps prevent excess moisture from reaching the activated carbon.',
    ],
  },
  {
    id: 'replace',
    q: 'Will I ever need to replace the carbon or stone?',
    a: [
      'No. Wello is reusable. Respray the lava stone whenever the scent fades.',
      'For the carbon: when you feel the deodorising effect weakening, lift out the divider, take out the carbon sachet and leave it in the sun to dry. That recharges it. Only the sachet goes in the sun, so keep the ball itself in the shade.',
    ],
  },
  {
    id: 'safe',
    q: 'Is it safe?',
    a: ['A few simple guidelines:'],
    list: safetyLines,
  },
  {
    id: 'inside',
    q: 'What’s inside?',
    a: [
      'One half holds a sachet of activated carbon, which helps absorb odour. The other half holds a piece of porous lava stone that carries your scent.',
      'A removable divider with small holes sits between them so they don’t touch. Lift it out when it’s time to recharge the carbon.',
    ],
  },
  {
    id: 'material',
    q: 'What’s it made of?',
    a: [
      `The shell is 3D-printed from ${site.shellMaterial}. It contains a sachet of activated carbon to deodorise smells, and a natural volcanic lava stone to spray deodorant/perfume on to give your belongings a pleasant fragrance.`,
    ],
  },
  {
    id: 'hang',
    q: 'Can I hang it?',
    a: ['Yes. Every ball has a loop at the top, so you can hang it in a wardrobe or a locker, or clip it to a bag. It also comes with a small carabiner clip for convenience.'],
  },
  {
    id: 'ordering',
    q: 'How does ordering work?',
    a: [
      'Add a blind box or the full set to your cart, then check out with your name and email. Your order comes straight to us.',
      site.paymentNote,
      site.pickupNote,
    ],
  },
  {
    id: 'blind-box',
    q: 'Can I choose which character I get?',
    a: [
      'Not in a blind box: each one is a surprise. It could be Snoozie, Clem, Mr. Move, Bubbles, Bloom, or, if you’re lucky, the ultra rare one.',
      'You might get a double. That’s half the fun: swap with a friend. Want one of each? Get the full set.',
    ],
  }
];
