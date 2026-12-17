import { useEffect, useRef, useState, type FormEvent } from 'react';
import { copy } from '../content/copy';
import { site } from '../content/site';
import { useCart } from '../lib/cart';
import {
  buildOrderText,
  formatPrice,
  lineTotal,
  mailtoUrl,
  newReference,
  orderTotal,
  submitOrder,
  validate,
  type ValidationError,
} from '../lib/orders';
import { paynowQr } from '../lib/productPhotos';
import { ProductMedia } from './ProductMedia';
import { Stepper } from './Stepper';

const c = copy.cart;

/** Cart → your details → PayNow. The order is emailed before payment, so a paid order is never lost. */
export function CartDrawer() {
  const { view, setView, placed } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (view && !dialog.open) dialog.showModal();
    if (!view && dialog.open) dialog.close();
    if (view) {
      dialog.scrollTop = 0;
      titleRef.current?.focus();
    }
  }, [view]);

  return (
    <dialog
      ref={ref}
      className="cart"
      aria-labelledby="cart-title"
      // For Esc. The event can arrive late, after the cart was opened again, so check first.
      onClose={(e) => !e.currentTarget.open && setView(null)}
      // A click on the dialog itself (not its contents) is a click on the backdrop.
      onClick={(e) => e.target === e.currentTarget && setView(null)}
    >
      <div className="cart__panel">
        <div className="cart__bar">
          <h2 id="cart-title" ref={titleRef} tabIndex={-1}>
            {c.titles[view ?? 'cart']}
          </h2>
          <button type="button" className="cart__close" aria-label={c.close} onClick={() => setView(null)}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {view === 'cart' && <CartStep />}
        {view === 'details' && <DetailsStep />}
        {view === 'pay' && placed && <PayStep />}
      </div>
    </dialog>
  );
}

function CartStep() {
  const { lines, setQty, setView, placed } = useCart();
  return (
    <>
      {placed && (
        <button type="button" className="cart__pending" onClick={() => setView('pay')}>
          {c.pending(placed.reference)}
        </button>
      )}
      {lines.length === 0 ? (
        <div className="cart__empty">
          <p>{c.empty}</p>
          <a href="#order" className="btn btn--primary" onClick={() => setView(null)}>
            {c.browse}
          </a>
        </div>
      ) : (
        <>
          <ul className="cart__lines" role="list">
            {lines.map((l) => (
              <li key={l.product.id} className="cart__line">
                <ProductMedia product={l.product} className="cart__thumb" />
                <div className="cart__line-text">
                  <strong>{l.product.name}</strong>
                  <span>{formatPrice(lineTotal(l))}</span>
                  <Stepper label={l.product.name} value={l.qty} min={1} onChange={(n) => setQty(l.product.id, n)} />
                </div>
                <button type="button" className="cart__remove" onClick={() => setQty(l.product.id, 0)}>
                  {c.remove}
                  <span className="sr-only"> {l.product.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="summary">
            <div className="summary__total">
              <span>{c.total}</span>
              <span aria-live="polite">{formatPrice(orderTotal(lines))}</span>
            </div>
            <p className="note">{site.pickupNote}</p>
            <button type="button" className="btn btn--primary btn--block" onClick={() => setView('details')}>
              {c.checkout}
            </button>
          </div>
        </>
      )}
    </>
  );
}

function DetailsStep() {
  const { lines, clear, setPlaced, setView } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState(''); // hidden anti-spam field
  const [error, setError] = useState<ValidationError>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle');
  // One reference per checkout, so retrying after a failure keeps the same one.
  const [reference] = useState(newReference);
  const failedRef = useRef<HTMLDivElement>(null);

  const details = { name, email, note };
  const total = orderTotal(lines);
  const orderText = buildOrderText(lines, details, reference);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const err = validate(details);
    setError(err);
    if (err) {
      document.getElementById(`order-${err}`)?.focus();
      return;
    }
    setStatus('sending');
    if ((await submitOrder(lines, details, reference, website)) === 'sent') {
      setPlaced({ reference, total });
      clear();
      setView('pay');
    } else {
      setStatus('failed');
      setTimeout(() => failedRef.current?.focus(), 0);
    }
  };

  return (
    <form className="checkout" onSubmit={onSubmit} noValidate aria-label={c.titles.details} aria-busy={status === 'sending'}>
      <button type="button" className="cart__back" onClick={() => setView('cart')}>
        {c.back}
      </button>
      <div className="field">
        <label htmlFor="order-name">{c.nameLabel}</label>
        <input
          id="order-name"
          type="text"
          autoComplete="name"
          value={name}
          aria-invalid={error === 'name' || undefined}
          aria-describedby={error === 'name' ? 'order-error' : undefined}
          onChange={(e) => {
            setName(e.target.value);
            setError(null);
          }}
        />
      </div>
      <div className="field">
        <label htmlFor="order-email">{c.emailLabel}</label>
        <input
          id="order-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          aria-invalid={error === 'email' || undefined}
          aria-describedby={error === 'email' ? 'order-error order-email-hint' : 'order-email-hint'}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
        />
        <span className="field__hint" id="order-email-hint">
          {c.emailHint}
        </span>
      </div>
      {/* Anti-spam: hidden from people, but bots tend to fill it in. */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      <div className="field">
        <label htmlFor="order-note">
          {c.noteLabel} <span className="field__opt">{c.optional}</span>
        </label>
        <textarea id="order-note" value={note} placeholder={c.notePlaceholder} onChange={(e) => setNote(e.target.value)} />
      </div>
      <div className="checkout__pickup">
        <strong>{c.pickupTitle}</strong>
        <span>{site.pickupNote}</span>
      </div>
      <div className="summary">
        <div className="summary__total">
          <span>{c.total}</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div role="alert" className="form-error" id="order-error">
          {error ? c.errors[error] : ''}
        </div>
        <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
          {status === 'sending' ? c.sending : c.place}
        </button>
        {status === 'failed' && (
          <div className="checkout__failed" ref={failedRef} tabIndex={-1} role="alert">
            <p>
              <strong>{c.failedTitle}</strong> {c.failedBody}
            </p>
            <a className="btn btn--secondary btn--small" href={mailtoUrl(orderText)}>
              {c.emailInstead}
            </a>
            <div className="field">
              <label htmlFor="order-text">{c.orderTextLabel}</label>
              <textarea id="order-text" readOnly value={orderText} rows={8} onFocus={(e) => e.currentTarget.select()} />
            </div>
          </div>
        )}
        <p className="note note--xs">
          {c.storesNothing} <a href="privacy.html">Privacy</a>
        </p>
      </div>
    </form>
  );
}

function PayStep() {
  const { placed, setPlaced, setView } = useCart();
  if (!placed) return null;
  return (
    <div className="pay">
      <p>{c.payIntro}</p>
      <dl className="pay__facts">
        <div>
          <dt>{c.amount}</dt>
          <dd>{formatPrice(placed.total)}</dd>
        </div>
        <div>
          <dt>{c.reference}</dt>
          <dd>{placed.reference}</dd>
        </div>
      </dl>
      {paynowQr ? (
        <div className="pay__qr">
          <img src={paynowQr} alt={c.qrAlt} />
          <a href={paynowQr} download="wello-paynow-qr">
            {c.saveQr}
          </a>
        </div>
      ) : (
        <div className="pay__qr pay__qr--empty">
          <strong>{c.qrSoonTitle}</strong>
          <span>{c.qrSoonBody}</span>
        </div>
      )}
      {paynowQr && (
        <ol className="pay__steps">
          {c.paySteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      <div className="checkout__pickup">
        <strong>{c.pickupTitle}</strong>
        <span>{site.pickupNote}</span>
      </div>
      <button
        type="button"
        className="btn btn--primary btn--block"
        onClick={() => {
          setView(null);
          setPlaced(null);
        }}
      >
        {paynowQr ? c.paid : c.done}
      </button>
    </div>
  );
}
