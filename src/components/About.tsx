import { copy } from '../content/copy';
import { getDesign } from '../content/designs';
import { partners } from '../content/partners';
import { accentFor } from '../content/theme';
import { BallArt } from './BallArt';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

/** Mission, vision and partners. Linked from the nav, and shareable with partners as /#about. */
export function About() {
  const a = copy.about;
  return (
    <section className="section section--tight-top" data-accent={accentFor('about')} id="about" aria-labelledby="about-title">
      <div className="container about">
        <SectionHead id="about-title" eyebrow={a.eyebrow} title={a.title} />
        <div className="about__statements">
          {a.statements.map((s, i) => (
            <Reveal key={s.title} index={i + 1} className="about__statement">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="about__partners">
          <Reveal as="h3">{a.partnersTitle}</Reveal>
          <ul role="list">
            {partners.map((p, i) => {
              const design = getDesign(p.designId);
              return (
                <Reveal as="li" key={p.name} index={i + 1}>
                  <a className="partner" href={p.url} target="_blank" rel="noopener noreferrer">
                    <span className="partner__logo" style={{ background: p.logo.background }}>
                      <img
                        src={p.logo.src}
                        alt={`${p.name} logo`}
                        width={p.logo.width}
                        height={p.logo.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="partner__text">
                      {design && <BallArt design={design} decorative />}
                      <span>
                        <strong>{p.name}</strong>
                        {design && <span className="partner__pair">{a.pairedWith(design.name)}</span>}
                      </span>
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
