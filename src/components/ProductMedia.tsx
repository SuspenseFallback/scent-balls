import type { Product } from '../content/types';
import { productPhoto } from '../lib/productPhotos';

/** Product photo. A blind box shows a few of the characters it could be. Decorative: the name is always beside it. */
export function ProductMedia({ product, className = '' }: { product: Product; className?: string }) {
  const own = productPhoto(product.id);
  const photos = own ? [own] : product.designIds.slice(0, 4).map(productPhoto);
  return (
    <span className={`product-media${own ? '' : ' product-media--mosaic'} ${className}`} aria-hidden="true">
      {photos.map((src) => src && <img key={src} src={src} alt="" width={600} height={own ? 450 : 600} loading="lazy" decoding="async" />)}
      {!own && <span className="product-media__mystery">?</span>}
    </span>
  );
}
