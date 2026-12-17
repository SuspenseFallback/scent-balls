import type { Product } from '../content/types';
// .js extensions: this file is also loaded by api/order.ts as native ES modules on Vercel.
import { products } from '../content/products.js';
import { site } from '../content/site.js';

/**
 * ALL order logic lives here. Orders are POSTed to site.orderEndpoint (the Vercel function in
 * api/order.ts), which emails them to you. Payment is by PayNow after the order is sent; to take
 * cards later, replace submitOrder() with a Shopify / Stripe Checkout integration.
 */

export interface OrderLine {
  product: Product;
  qty: number;
}

export interface OrderDetails {
  name: string;
  email: string;
  note: string;
}

export const MAX_QTY = 99;

export const formatPrice = (n: number) => `${site.currency}${n.toFixed(2)}`;

export const lineTotal = (l: OrderLine) => l.product.priceSGD * l.qty;

export const orderTotal = (lines: OrderLine[]) => lines.reduce((sum, l) => sum + lineTotal(l), 0);

/** Turns a cart ({ productId: qty }) into order lines, ignoring anything we no longer sell. */
export const toLines = (cart: Record<string, number>): OrderLine[] =>
  products.filter((p) => cart[p.id] > 0).map((product) => ({ product, qty: cart[product.id] }));

/** Customers put this in the PayNow reference, so a payment can be matched to its order email. */
export const REFERENCE = /^WELLO-[A-Z2-9]{5}$/;
export function newReference(): string {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 characters, without the easily confused I, O, 0 and 1
  return `WELLO-${Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => letters[b % 32]).join('')}`;
}

export function buildOrderText(lines: OrderLine[], details: OrderDetails, reference: string): string {
  return [
    `Hi ${site.brandName}! Here's my order:`,
    ...lines.map((l) => `• ${l.qty} × ${l.product.name} – ${formatPrice(lineTotal(l))}`),
    '',
    `Total: ${formatPrice(orderTotal(lines))}`,
    `Order reference: ${reference}`,
    `Name: ${details.name.trim()}`,
    `Email: ${details.email.trim()}`,
    details.note.trim() ? `Note: ${details.note.trim()}` : null,
    '',
    `Payment: PayNow, with ${reference} as the reference. Not confirmed by the website, so check your bank.`,
    `Pick-up: ${site.pickupLocation}`,
  ]
    .filter((x): x is string => x !== null)
    .join('\n');
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ValidationError = 'name' | 'email' | null;

export function validate(details: OrderDetails): ValidationError {
  if (!details.name.trim()) return 'name';
  if (!EMAIL.test(details.email.trim())) return 'email';
  return null;
}

/**
 * Sends the order to site.orderEndpoint, which emails it to you.
 * `website` is the hidden anti-spam field; real visitors leave it empty.
 */
export async function submitOrder(
  lines: OrderLine[],
  details: OrderDetails,
  reference: string,
  website = '',
): Promise<'sent' | 'failed'> {
  try {
    const res = await fetch(site.orderEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: details.name.trim(),
        email: details.email.trim(),
        note: details.note.trim(),
        reference,
        website,
        items: lines.map((l) => ({ productId: l.product.id, qty: l.qty })),
      }),
    });
    return res.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}

/** Fallback if sending fails: opens the visitor's own email app with the order filled in. */
export const mailtoUrl = (text: string) =>
  `mailto:${site.contactEmail}?subject=${encodeURIComponent(`Order for ${site.brandName}`)}&body=${encodeURIComponent(text)}`;
