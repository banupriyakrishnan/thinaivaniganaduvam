import { cn } from '@/lib/format';

/** Kolam-style ornamental divider (dots + interlaced loop). Decorative only. */
export default function KolamDivider({
  className,
  tone = 'bronze',
  align = 'center',
}: {
  className?: string;
  tone?: 'bronze' | 'gold' | 'cream';
  align?: 'center' | 'start';
}) {
  const color = tone === 'gold' ? '#D4A017' : tone === 'cream' ? '#FAF5EC' : '#A0522D';
  return (
    <div className={cn('flex', align === 'start' ? 'justify-start' : 'justify-center', className)} aria-hidden>
      <svg width="240" height="24" viewBox="0 0 240 24" fill="none" stroke={color} strokeWidth="1.3">
        <path d="M0 12h78M162 12h78" strokeOpacity=".45" />
        <path d="M96 12c8-12 16-12 24 0s16 12 24 0c-8-12-16-12-24 0s-16 12-24 0Z" />
        <path d="M108 12c4-7 8-9 12-9s8 2 12 9c-4 7-8 9-12 9s-8-2-12-9Z" strokeOpacity=".7" />
        <g fill={color} stroke="none">
          <circle cx="120" cy="12" r="1.8" />
          <circle cx="108" cy="12" r="1.3" />
          <circle cx="132" cy="12" r="1.3" />
          <circle cx="120" cy="3" r="1.3" />
          <circle cx="120" cy="21" r="1.3" />
          <circle cx="86" cy="12" r="2" />
          <circle cx="154" cy="12" r="2" />
          <circle cx="80" cy="12" r="1" />
          <circle cx="160" cy="12" r="1" />
        </g>
      </svg>
    </div>
  );
}
