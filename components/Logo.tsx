import Image from 'next/image';
import { cn } from '@/lib/format';
import { SITE } from '@/data/site';

/** The circular stone-carved emblem (/public/logo.png). */
export default function Logo({
  size = 48,
  className,
  priority = false,
  decorative = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt={decorative ? '' : `${SITE.name} – five landscapes emblem`}
      width={size}
      height={size}
      priority={priority}
      sizes={`${size}px`}
      className={cn('rounded-full', className)}
    />
  );
}
