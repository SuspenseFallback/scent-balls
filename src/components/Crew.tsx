import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { copy } from '../content/copy';
import { designs, getDesign, readyDesigns } from '../content/designs';
import { partnerFor } from '../content/partners';
import { BallArt } from './BallArt';
import { SectionHead } from './SectionHead';

const HASH = /^#design=([a-z0-9-]+)$/;
const defaultId = (readyDesigns()[0] ?? designs[0]).id;

export function Crew() {
  const [id, setId] = useState<string>(defaultId);
  const groupRef = useRef<HTMLDivElement>(null);
  const cur = getDesign(id) ?? designs[0];
  const partner = partnerFor(cur.id);

  // Restore a shared link like /#design=move (client only, so the prerendered HTML matches).
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(HASH);
      if (m && getDesign(m[1])) {
        setId(m[1]);
        // Instant and on a timer (not smooth, not requestAnimationFrame): both need rendered frames,
        // so in a tab that loads in the background the link would otherwise stay at the top.
        const go = () =>
          setTimeout(() => document.getElementById('fellows')?.scrollIntoView({ behavior: 'instant', block: 'start' }), 0);
        // Wait for load, or the browser's own fragment handling can reset the scroll.
        if (document.readyState === 'complete') go();
        else window.addEventListener('load', go, { once: true });
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const pick = (next: string, focus = false) => {
    setId(next);
    try {
      history.replaceState(null, '', `#design=${next}`);
    } catch {
      /* file:// or sandboxed */
    }
    if (focus) groupRef.current?.querySelector<HTMLButtonElement>(`[data-id="${next}"]`)?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let i = designs.findIndex((d) => d.id === cur.id);
    if (e.key in step) i = (i + step[e.key] + designs.length) % designs.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = designs.length - 1;
    else return;
    e.preventDefault();
    pick(designs[i].id, true);
  };

  return (
    <section
      className="section fellows"
      id="fellows"
      aria-labelledby="fellows-title"
      style={{ '--design': cur.color } as CSSProperties}
    >
      <div className="container">
        <SectionHead id="fellows-title" eyebrow={copy.fellows.eyebrow} title={copy.fellows.title}>
          <p>{copy.fellows.body}</p>
        </SectionHead>
        <div className="fellows__grid">
          <div className="fellows__stage">
            <div className="fellows__ball">
              <BallArt key={cur.id} design={cur} loading="eager" />
            </div>
          </div>
          <div className="fellows__info">
            <div
              ref={groupRef}
              role="radiogroup"
              aria-label={copy.fellows.pickerLabel}
              className="swatches"
              onKeyDown={onKey}
            >
              {designs.map((d) => {
                const on = d.id === cur.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    tabIndex={on ? 0 : -1}
                    data-id={d.id}
                    className="swatch"
                    onClick={() => pick(d.id)}
                  >
                    <span className="swatch__dot">
                      <BallArt design={d} decorative />
                    </span>
                    <span>{d.name}</span>
                  </button>
                );
              })}
            </div>
            <div aria-live="polite" className="fellows__live">
              <div className="fellows__name">
                <h3 className="fellows__title">{cur.name}</h3>
                <span className="chip chip--plain">{cur.theme}</span>
                {cur.status === 'coming-soon' && <span className="chip chip--soon">{copy.fellows.comingSoon}</span>}
              </div>
              <p className="lead fellows__tagline">{cur.tagline}</p>
            </div>
            <dl className="fellows__who">
              <dt>{copy.fellows.whoLabel}</dt>
              <dd>{cur.whoItsFor}</dd>
              {partner && (
                <>
                  <dt className="fellows__partner">{copy.fellows.partnerLabel}</dt>
                  <dd>
                    <a href={partner.url} target="_blank" rel="noopener noreferrer">
                      {partner.name}
                    </a>
                  </dd>
                </>
              )}
            </dl>
            <div>
              <a href="#order" className="btn btn--primary">
                {copy.fellows.orderCta}
              </a>
            </div>
            <p className="fellows__pouch">{copy.fellows.pouch}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
