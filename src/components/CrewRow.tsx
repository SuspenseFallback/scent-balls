import { designs } from '../content/designs';
import { BallArt } from './BallArt';

/** The whole fellows in a little row. Decorative: their names appear elsewhere on the page. */
export function fellowsRow({ className = '' }: { className?: string }) {
  return (
    <div className={`fellows-row ${className}`} aria-hidden="true">
      {designs.map((d) => (
        <BallArt key={d.id} design={d} decorative />
      ))}
    </div>
  );
}
