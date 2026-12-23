import { Fragment, useEffect, useState } from 'react';
import { copy } from '../content/copy';
import { getDesign } from '../content/designs';
import { partnerFor } from '../content/partners';
import { products } from '../content/products';
import { site } from '../content/site';
import { accentFor } from '../content/theme';
import type { Design, Product } from '../content/types';
import { useCart } from '../lib/cart';
import { formatPrice } from '../lib/orders';
import { productPhoto } from '../lib/productPhotos';
import { BallArt } from './BallArt';
import { ProductMedia } from './ProductMedia';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';
import { Stepper } from './Stepper';

const s = copy.shop;

/** One character inside a product. Blind boxes also show the odds and the partner discount. */
function Character({ design, blind }: { design: Design; blind: boolean }) {
  const photo = productPhoto(design.id);
  const partner = partnerFor(design.id);
  return (
    <li className="character">
      {photo ? (
        <img className="character__photo" src={photo} alt={`${design.name} scent ball with ${design.emboss}`} width={600} height={600} loading="lazy" decoding="async" />
      ) : (
        <span className="character__photo">
          <BallArt design={design} />
        </span>
      )}
      <div className="character__text">
        <div className="character__head">
          <h4>{design.name}</h4>
          {blind && design.chance !== undefined && <span className="chip chip--odds">{s.chance(design.chance)}</span>}
        </div>
        {blind ? (
          <>
            <p className="character__partner">
              {partner ? (
                <>
                  {s.partner}{' '}
                  <a href={partner.url} target="_blank" rel="noopener noreferrer">
                    {partner.name}
                  </a>
                </>
              ) : design.status === 'ultra-rare' ? (
                design.tagline
              ) : (
                s.partnerSoon
              )}
            </p>
            {partner && <p className="character__deal">{s.discount(design.name, partner.discountPercent, partner.name)}</p>}
          </>
        ) : (
          <p className="character__partner">{design.tagline}</p>
        )}
      </div>
    </li>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const blind = product.type === 'blind-box';
  return (
    <>
      <div className="product-details__head">
        <h3>{blind ? s.blindTitle : s.setTitle}</h3>
        <p>{blind ? s.blindBody : s.setBody}</p>
      </div>
      <ul className="characters" role="list">
        {product.designIds.map((id) => {
          const design = getDesign(id);
          return design && <Character key={id} design={design} blind={blind} />;
        })}
      </ul>
      <div className="product-details__buy">
        <span className="product-details__price">
          {product.name} <strong>{formatPrice(product.priceSGD * qty)}</strong>
        </span>
        <Stepper label={product.name} value={qty} min={1} onChange={setQty} />
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => {
            add(product.id, qty);
            setQty(1);
          }}
        >
          {s.addToCart}
        </button>
      </div>
    </>
  );
}

/** The shop: pick a product to see what's inside, then add it to the cart (CartDrawer.tsx). */
export function Order() {
  const [openId, setOpenId] = useState<string | null>(null);

  // The details open below the cards, often off screen, so bring them into view.
  useEffect(() => {
    if (openId) document.getElementById(`product-${openId}`)?.scrollIntoView({ block: 'nearest' });
  }, [openId]);

  return (
    <section className="section" data-accent={accentFor('order')} id="order" aria-labelledby="order-title">
      <div className="container">
        <SectionHead id="order-title" eyebrow={s.eyebrow} title={s.title}>
          <p className="lead">{s.body}</p>
        </SectionHead>
        <div className="shop">
          {products.map((p, i) => {
            const open = openId === p.id;
            return (
              <Fragment key={p.id}>
                <Reveal as="article" index={i + 1} className={`product${open ? ' product--open' : ''}`}>
                  <ProductMedia product={p} />
                  <div className="product__text">
                    <div className="product__head">
                      <h3>{p.name}</h3>
                      <span className="product__price">{formatPrice(p.priceSGD)}</span>
                    </div>
                    <p>{p.description}</p>
                    <button
                      type="button"
                      className="btn btn--secondary product__toggle"
                      aria-expanded={open}
                      aria-controls={`product-${p.id}`}
                      onClick={() => setOpenId(open ? null : p.id)}
                    >
                      {open ? s.hide : p.type === 'blind-box' ? s.reveal : s.showSet}
                      <span className="sr-only">: {p.name}</span>
                    </button>
                  </div>
                </Reveal>
                <div className="product-details" id={`product-${p.id}`} hidden={!open}>
                  <ProductDetails product={p} />
                </div>
              </Fragment>
            );
          })}
        </div>
        <dl className="order__info shop__info">
          <div>
            <dt>{s.paymentLabel}</dt>
            <dd>{site.paymentNote}</dd>
          </div>
          <div>
            <dt>{s.pickupLabel}</dt>
            <dd>{site.pickupNote}</dd>
          </div>
          <div>
            <dt>{s.questionsLabel}</dt>
            <dd>
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </dd>
          </div>
        </dl>
        <div className="order__follow">
          <span className="order__follow-title">{s.followUs}</span>
          <div className="socials">
            <a className="btn btn--secondary btn--small" target="_blank" href={site.instagramUrl} rel="noopener noreferrer">
              Instagram
            </a>
            <a className="btn btn--secondary btn--small" target="_blank" href={site.tiktokUrl} rel="noopener noreferrer">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
