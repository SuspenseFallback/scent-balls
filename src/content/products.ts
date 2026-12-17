import type { Product } from './types';

const allDesigns: Product['designIds'] = ['snoozie', 'clem', 'mr-move', 'bubbles', 'bloom'];

// The shop, in page order. Photos: src/assets/products (npm run photos:products).
// Each character's chance in a blind box is `chance` in designs.ts; partner discounts are in partners.ts.
export const products: Product[] = [
  {
    id: 'blind-box',
    type: 'blind-box',
    name: 'Blind box',
    description: 'One sealed box with a surprise Wello character inside. Every ball has activated carbon and natural lava stone.',
    priceSGD: 7,
    designIds: allDesigns,
  },
  {
    id: 'full-set',
    type: 'full-set',
    name: 'Full set',
    description: 'All five Wello characters, no surprises and no doubles. Every ball has activated carbon and natural lava stone.',
    priceSGD: 35, // TODO(content): confirm the full set price (35 = five boxes at S$7)
    designIds: allDesigns,
  },
];
