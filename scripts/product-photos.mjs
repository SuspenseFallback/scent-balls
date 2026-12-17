// Builds the shop photos from the originals in src/product-images.
// Output: src/assets/products/<id>.webp. Run after changing a photo or a crop: npm run photos:products
// crop = [left, top, width, height] in the original's pixels.
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));

const PHOTOS = [
  { id: 'snoozie', from: 'snoozie.jpeg', crop: [790, 520, 560, 560] },
  { id: 'clem', from: 'clem.jpeg', crop: [2080, 1030, 1500, 1500] },
  { id: 'mr-move', from: 'mr-move.jpeg', crop: [2133, 1480, 720, 720] },
  { id: 'bubbles', from: 'bubbles.jpeg', crop: [377, 590, 360, 360] },
  // No photo of Bloom on its own yet, so this is a small crop of the group photo.
  // Once there is one, add bloom.jpeg and change `from` and `crop`.
  { id: 'bloom', from: 'full-set.jpeg', crop: [622, 866, 200, 200] },
  { id: 'full-set', from: 'full-set.jpeg', crop: [110, 525, 740, 555] },
];

mkdirSync(here('../src/assets/products'), { recursive: true });
for (const { id, from, crop } of PHOTOS) {
  const [left, top, width, height] = crop;
  const info = await sharp(here(`../src/product-images/${from}`))
    .extract({ left, top, width, height })
    .resize({ width: id === 'full-set' ? 1000 : 600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(here(`../src/assets/products/${id}.webp`));
  console.log(`src/assets/products/${id}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}
