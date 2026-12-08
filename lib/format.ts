/** Format a number as Indian Rupees, e.g. 1450 → "₹1,450" */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Tiny className joiner (avoids an extra dependency) */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
