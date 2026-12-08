'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Category } from '@/data/products';
import { cn } from '@/lib/format';
import LandscapeScene from './LandscapeScene';

/**
 * Product photo with:
 *  • a shimmering skeleton while it loads
 *  • an automatic branded illustration if the photo is missing/broken
 */
export default function ProductImage({
  src,
  alt,
  landscape,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  landscape: Category;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement>(null);

  // Catch images that finished (or failed) before React hydrated
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
  }, []);

  return (
    <div className={cn('relative overflow-hidden bg-bark-lighter', className)}>
      {status === 'loading' && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>
      )}

      {status === 'error' ? (
        <LandscapeScene id={landscape} title={alt} className="absolute inset-0 h-full w-full" />
      ) : (
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className="object-cover"
        />
      )}
    </div>
  );
}
