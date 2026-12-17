import { useEffect, useRef, useState } from 'react';
import { copy } from '../content/copy';
import { useCart } from '../lib/cart';
import { Logo } from './Logo';

export function Header() {
  const [open, setOpen] = useState(false);
  const { count, placed, setView } = useCart();
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header" id="top">
      <div className="container header__inner">
        <a href="#top" className="header__home">
          <Logo />
        </a>
        <nav className="header__nav" aria-label={copy.header.mainNav}>
          <ul className="header__links">
            {copy.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="header__cart"
          aria-label={copy.cart.open(count)}
          onClick={() => {
            close();
            setView(count === 0 && placed ? 'pay' : 'cart');
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 8h14l1 12H4L5 8Zm4 3V7a3 3 0 0 1 6 0v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {count > 0 && (
            <span className="header__count" aria-hidden="true">
              {count}
            </span>
          )}
        </button>
        <button
          ref={burgerRef}
          type="button"
          className="header__burger"
          aria-label={copy.header.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul>
          {copy.nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#order" className="btn btn--primary btn--block" onClick={close}>
          {copy.hero.primaryCta}
        </a>
      </div>
    </header>
  );
}
