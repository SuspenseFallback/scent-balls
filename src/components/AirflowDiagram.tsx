export type StepId = 'spray' | 'close' | 'place' | 'refresh';

// carbon granules in the lower chamber (deterministic so SSR and client match).
const carbon: { x: number; y: number; r: number }[] = [];
[240, 256, 272, 288].forEach((y, row) => {
  const half = Math.sqrt(100 * 100 - (y - 200) * (y - 200)) - 10;
  for (let x = 215 - half + (row % 2 ? 8 : 0); x <= 215 + half; x += 16) {
    const rx = Math.round(x);
    carbon.push({ x: rx, y: y + ((rx * 7) % 5) - 2, r: 4 + ((rx + y) % 3) });
  }
});

/** Illustrative cutaway. The selected step highlights its part and dims the rest. */
export function AirflowDiagram({ step }: { step: StepId | null }) {
  return (
    <figure className="airflow card" data-step={step ?? undefined}>
      <svg viewBox="0 0 430 360" role="img" aria-labelledby="af-title af-desc" width="430" height="360">
        <title id="af-title">Cutaway of the scent ball</title>
        <desc id="af-desc">
          A cutaway of the scent ball showing the carbon chamber, divider and grey scented lava stone.
        </desc>
        <g className="part part--shell">
          <circle cx="215" cy="70" r="16" fill="none" stroke="var(--c-orange)" strokeWidth="5" />
          <rect x="207" y="82" width="16" height="10" rx="3" fill="var(--ink)" />
          <circle cx="215" cy="200" r="112" fill="#fff" stroke="var(--c-orange)" strokeWidth="6" />
        </g>

        <g className="part part--carbon">
          {carbon.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} className="airflow__carbon" />
          ))}
          <line x1="215" y1="300" x2="215" y2="326" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="215" y="348" textAnchor="middle" className="airflow__label">
            carbon chamber
          </text>
        </g>

        <g className="part part--divider">
          <path d="M109 216 Q215 242 321 216" className="airflow__divider" strokeDasharray="10 6" />
          <line x1="98" y1="200" x2="112" y2="200" className="airflow__divider" />
          <line x1="318" y1="200" x2="332" y2="200" className="airflow__divider" />
          <line x1="306" y1="222" x2="340" y2="222" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="344" y="227" className="airflow__label">
            Divider
          </text>
        </g>

        <g className="part part--lava">
          <path
            d="M171 152 C170 124 199 113 218 117 C244 121 261 136 257 160 C253 182 227 188 205 186 C183 184 172 172 171 152Z"
            className="airflow__lava"
          />
          <line x1="262" y1="150" x2="334" y2="146" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="338" y="141" className="airflow__label">
            Lava stone
          </text>
          <text x="338" y="159" className="airflow__label">
            chamber
          </text>
        </g>
      </svg>
      <figcaption>Illustrative diagram</figcaption>
    </figure>
  );
}
