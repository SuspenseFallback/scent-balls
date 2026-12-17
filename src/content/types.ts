/** Icons for the "sticky truth" cards (drawn in src/components/WeatherIcon.tsx). */
export type WeatherIconName = 'temperature' | 'sun' | 'humidity';

export type DesignId = 'snoozie' | 'clem' | 'mr-move' | 'bubbles' | 'bloom' | 'ultra-rare';

export interface Design {
  id: DesignId;
  name: string;
  /** Short theme word shown as a chip, e.g. "Rest" */
  theme: string;
  /** Hex colour of the print. Tint is derived automatically. */
  color: string;
  /** Plain-language description of the embossed face (used in alt text). */
  emboss: string;
  tagline: string;
  whoItsFor: string;
  status: 'ready' | 'coming-soon' | 'ultra-rare';
  /** Chance of getting it in a blind box, in percent. Shown in the shop; all of them should add up to 100. */
  chance?: number;
  /** Filename inside src/assets/photos, e.g. "snoozie.jpg". Square images, 1200×1200 recommended. */
  photo?: string;
}

export interface Partner {
  /** Spelled the way the business writes it. */
  name: string;
  url: string;
  /** The character this partner is paired with. */
  designId: DesignId;
  /** What you get off at this partner if you get their character. */
  discountPercent: number;
  /** width/height are the file's own pixels; background is the tile colour behind it (default white). */
  logo: { src: string; width: number; height: number; background?: string };
}

/** blind-box = one random character per box; full-set = one of every character. */
export type ProductType = 'blind-box' | 'full-set';

export interface Product {
  id: string;
  type: ProductType;
  name: string;
  description: string;
  priceSGD: number;
  /** The characters it contains (full set) or might contain (blind box). */
  designIds: DesignId[];
}

export interface TestResult {
  method: string;
  result: string;
  sampleSize: number;
  /** Optional bars for the chart, e.g. [{ label: 'Day 1', value: 9 }] */
  chart?: { label: string; value: number }[];
  chartUnit?: string;
  chartMax?: number;
}

export interface Review {
  quote: string;
  /** Real first name or initials, with permission. Never invent. */
  name: string;
  context?: string;
}

export interface FaqItem {
  id: string;
  q: string;
  /** Paragraphs */
  a: string[];
  /** Optional bullet list shown after the paragraphs */
  list?: string[];
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  /** Absolute production URL without trailing slash, used for canonical + OG. */
  siteUrl: string;
  /** Path inside /public, e.g. "og-image.png" (1200×630 PNG/JPG). null = no image tag. */
  ogImage: string | null;
  contactEmail: string;
  instagramUrl: string;
  tiktokUrl: string;
  /** Where the checkout sends orders (the Vercel function in api/order.ts). */
  orderEndpoint: string;
  paymentNote: string;
  /** Short place name, used in the order email. */
  pickupLocation: string;
  pickupNote: string;
  shellMaterial: string;
  testResult: TestResult | null;
  showReviews: boolean;
  showBehindTheScenes: boolean;
  madeInSingapore: boolean;
  currency: 'S$';
}
