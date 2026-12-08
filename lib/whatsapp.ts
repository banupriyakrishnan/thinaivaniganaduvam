import { SITE } from '@/data/site';
import { formatINR } from './format';

export interface OrderLine {
  name: string;
  size: string;
  qty: number;
  price: number; // unit price
}

/** https://wa.me/<number>?text=<encoded message> */
export function waLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Builds the pre-filled WhatsApp order message:
 *
 *   Vanakkam Thinai Vaniga Naduvam! 🙏
 *   I would like to order:
 *   1. Wild Forest Honey (500 g) × 2 = ₹900
 *   Total: ₹900
 *   Name:
 *   Address:
 */
export function buildOrderMessage(lines: OrderLine[]): string {
  const items = lines.map(
    (l, i) => `${i + 1}. ${l.name} (${l.size}) × ${l.qty} = ${formatINR(l.price * l.qty)}`,
  );
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);

  return [
    `Vanakkam ${SITE.name}! 🙏`,
    'I would like to order:',
    ...items,
    '',
    `Total: ${formatINR(total)}`,
    '',
    'Name:',
    'Address:',
  ].join('\n');
}

/** Convenience: link for ordering a single product */
export function singleItemLink(line: OrderLine): string {
  return waLink(buildOrderMessage([line]));
}

/** Generic "help me choose" chat starter */
export const WA_GREETING = `Vanakkam ${SITE.name}! 🙏 I'd like to know more about your products.`;
