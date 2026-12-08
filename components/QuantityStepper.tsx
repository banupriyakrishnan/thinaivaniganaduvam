'use client';

import { MAX_QTY } from '@/context/CartContext';
import { cn } from '@/lib/format';
import { MinusIcon, PlusIcon } from './icons';

/** − qty + control. `min` is 1 on product cards and 0 in the cart (0 removes). */
export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  label,
  size = 'md',
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  label: string;
  size?: 'sm' | 'md';
}) {
  const btn = cn(
    'grid place-items-center rounded-full text-cream-deep transition hover:bg-cream/10 disabled:opacity-40 disabled:hover:bg-transparent',
    size === 'sm' ? 'h-8 w-8' : 'h-9 w-9',
  );
  return (
    <div
      className="inline-flex items-center rounded-full border border-cream/20 bg-bark-light"
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="min-w-[2ch] text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label={`Increase quantity of ${label}`}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
