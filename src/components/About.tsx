import { copy } from '../content/copy';
import { accentFor } from '../content/theme';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

/** Mission and vision. Linked from the nav, and shareable with partners as /#about. */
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
      </div>
    </section>
  );
}
