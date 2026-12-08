import { getLandscape, type LandscapeId } from '@/data/landscapes';
import { cn } from '@/lib/format';
import { LandscapeIcon } from './icons';

/** Small pill showing which of the five lands a product comes from.
 *  Charcoal text on white keeps contrast high; the land colour is the accent. */
export default function LandscapeBadge({
  landscape,
  className,
}: {
  landscape: LandscapeId | 'gift';
  className?: string;
}) {
  const meta = getLandscape(landscape);
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border bg-bark-light/95 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-cream shadow-sm',
        className,
      )}
      style={{ borderColor: meta.color }}
    >
      <LandscapeIcon id={landscape} className="h-3.5 w-3.5" style={{ color: meta.color }} />
      {meta.name}
    </span>
  );
}
