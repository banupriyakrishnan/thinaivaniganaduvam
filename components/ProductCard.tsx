'use client';

import { AnimatePresence, m } from 'framer-motion';
import { memo, useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import type { Badge, Product } from '@/data/products';
import { cn, formatINR } from '@/lib/format';
import { singleItemLink } from '@/lib/whatsapp';
import { CartIcon, CheckIcon, WhatsAppIcon } from './icons';
import LandscapeBadge from './LandscapeBadge';
import ProductImage from './ProductImage';
import QuantityStepper from './QuantityStepper';

const RIBBON_STYLES: Record<Badge, string> = {
  Bestseller: 'bg-turmeric text-earth-deep',
  New: 'bg-patina text-white',
  'Gift Favourite': 'bg-bronze text-white',
};

function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add } = useCart();
  const [packIndex, setPackIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const pack = product.packs[packIndex];
  const total = pack.price * qty;

  // Reset the "Added ✓" confirmation after a moment
  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    add(product.id, pack.size, qty);
    setAdded(true);
    setQty(1);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-cream/10 bg-bark-light shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      {/* Image */}
      <div className="relative">
        <ProductImage
          src={product.image}
          alt={product.imageAlt}
          landscape={product.landscape}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 300px"
          className="aspect-[4/3] w-full [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
        />
        {product.badge && (
          <span
            className={cn(
              'absolute left-0 top-4 rounded-r-full py-1 pl-3 pr-4 text-xs font-bold uppercase tracking-wider shadow',
              RIBBON_STYLES[product.badge],
            )}
          >
            {product.badge}
          </span>
        )}
        <LandscapeBadge landscape={product.landscape} className="absolute bottom-3 right-3" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-cream">{product.name}</h3>
        <p lang="ta" className="mt-0.5 text-sm font-medium text-bronze-light">
          {product.tamilName}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream/70">{product.description}</p>

        {/* Pack size */}
        <div className="mt-4">
          {product.packs.length > 1 ? (
            <div role="radiogroup" aria-label={`Pack size for ${product.name}`} className="flex flex-wrap gap-2">
              {product.packs.map((p, i) => (
                <button
                  key={p.size}
                  type="button"
                  role="radio"
                  aria-checked={i === packIndex}
                  onClick={() => setPackIndex(i)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                    i === packIndex
                      ? 'border-bronze-light bg-bronze text-cream'
                      : 'border-cream/25 bg-bark text-cream hover:border-cream/60',
                  )}
                >
                  {p.size}
                </button>
              ))}
            </div>
          ) : (
            <span className="inline-block rounded-full bg-bark-lighter px-3 py-1.5 text-xs font-semibold text-cream">
              {pack.size}
            </span>
          )}
        </div>

        {/* Price + quantity */}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-display text-2xl font-bold text-cream">{formatINR(pack.price)}</p>
            {qty > 1 && <p className="text-xs text-cream/70">Total {formatINR(total)}</p>}
          </div>
          <QuantityStepper value={qty} onChange={setQty} label={product.name} />
        </div>

        {/* Actions */}
        <div className="mt-5 grid gap-2 pt-1">
          <button
            type="button"
            onClick={handleAdd}
            className={cn('btn btn-sm relative overflow-hidden', added ? 'bg-patina text-white' : 'btn-dark')}
            aria-label={`Add ${qty} × ${product.name} (${pack.size}) to cart`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <m.span
                  key="added"
                  className="flex items-center gap-1.5"
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                >
                  <CheckIcon className="h-4 w-4" /> Added
                </m.span>
              ) : (
                <m.span
                  key="add"
                  className="flex items-center gap-1.5"
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                >
                  <CartIcon className="h-4 w-4" /> Add to Cart
                </m.span>
              )}
            </AnimatePresence>
          </button>
          <a
            href={singleItemLink({ name: product.name, size: pack.size, qty, price: pack.price })}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            aria-label={`Buy ${qty} × ${product.name} (${pack.size}) on WhatsApp`}
          >
            <WhatsAppIcon className="h-4 w-4" /> Buy on WhatsApp
          </a>
        </div>
        <span role="status" className="sr-only">
          {added ? `${product.name} added to cart` : ''}
        </span>
      </div>
    </article>
  );
}

export default memo(ProductCard);
