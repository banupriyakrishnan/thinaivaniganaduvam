import type { ReactNode } from 'react';
import KolamDivider from './KolamDivider';
import Reveal from './Reveal';
import { cn } from '@/lib/format';

/** Consistent section header: Tamil eyebrow, serif title, kolam divider, intro text. */
export default function SectionHeading({
  tamil,
  eyebrow,
  title,
  intro,
  id,
  dark = false,
  className,
}: {
  tamil?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn('mx-auto max-w-2xl text-center', className)}>
      {tamil && (
        <p lang="ta" className={cn('text-base font-medium', dark ? 'text-turmeric-light' : 'text-bronze-light')}>
          {tamil}
        </p>
      )}
      {eyebrow && <p className={cn('eyebrow mt-1', dark && 'text-turmeric-pale')}>{eyebrow}</p>}
      <h2
        id={id}
        className={cn(
          'mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl',
          dark ? 'text-cream' : 'text-cream',
        )}
      >
        {title}
      </h2>
      <KolamDivider className="mt-4" tone={dark ? 'gold' : 'bronze'} />
      {intro && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', dark ? 'text-cream/80' : 'text-cream/75')}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
