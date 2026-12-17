import { MAX_QTY } from '../lib/orders';

interface Props {
  /** What is being counted, e.g. "Blind box". */
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
}

export function Stepper({ label, value, min = 0, onChange }: Props) {
  return (
    <span className="stepper" role="group" aria-label={`${label} quantity`}>
      <button type="button" aria-label={`Remove one ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`Add one ${label}`} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  );
}
