// Shop photos by product or character id (built by scripts/product-photos.mjs).
const files = import.meta.glob<string>('../assets/products/*.webp', { eager: true, import: 'default' });

export const productPhoto = (id: string): string | undefined => files[`../assets/products/${id}.webp`];

// The PayNow QR code: save it as src/assets/payment/paynow-qr.png (or .jpg, .webp, .svg) and it
// appears at checkout. Until then, checkout shows a "coming soon" box in its place.
const qr = import.meta.glob<string>('../assets/payment/paynow-qr.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const paynowQr: string | undefined = Object.values(qr)[0];
