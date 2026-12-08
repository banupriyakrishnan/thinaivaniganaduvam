'use client';

import { useDeferredValue, useMemo, useState, useTransition } from 'react';
import { useUI, type ShopFilter } from '@/context/UIContext';
import { GIFT_META, LANDSCAPES } from '@/data/landscapes';
import { PRODUCTS } from '@/data/products';
import { cn } from '@/lib/format';
import { CloseIcon, LandscapeIcon, SearchIcon } from './icons';
import ProductCard from './ProductCard';
import ProductGridSkeleton from './ProductSkeleton';
import SectionHeading from './SectionHeading';

type SortKey = 'featured' | 'price-asc' | 'price-desc';

const TABS: { id: ShopFilter; label: string; color?: string }[] = [
  { id: 'all', label: 'All' },
  ...LANDSCAPES.map((l) => ({ id: l.id as ShopFilter, label: l.name, color: l.color })),
  { id: 'gift', label: GIFT_META.name, color: GIFT_META.color },
];

/** Lowest price of a product (used for sorting) */
const fromPrice = (packs: { price: number }[]) => Math.min(...packs.map((p) => p.price));

export default function Shop() {
  const { filter, setFilter } = useUI();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [isPending, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (filter !== 'all' && p.landscape !== filter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tamilName.includes(deferredQuery.trim()) ||
        p.description.toLowerCase().includes(q) ||
        p.landscape.includes(q)
      );
    });
    if (sort === 'price-asc') return [...list].sort((a, b) => fromPrice(a.packs) - fromPrice(b.packs));
    if (sort === 'price-desc') return [...list].sort((a, b) => fromPrice(b.packs) - fromPrice(a.packs));
    return list;
  }, [filter, deferredQuery, sort]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PRODUCTS.length };
    for (const p of PRODUCTS) c[p.landscape] = (c[p.landscape] ?? 0) + 1;
    return c;
  }, []);

  const changeFilter = (f: ShopFilter) => startTransition(() => setFilter(f));
  const stale = isPending || deferredQuery !== query;

  return (
    <section id="shop" aria-labelledby="shop-title" className="bg-bark-dark py-16 sm:py-24">
      <div className="container">
        <SectionHeading
          id="shop-title"
          tamil="எங்கள் பொருட்கள்"
          eyebrow="Shop"
          title="Taste of the Aintinai"
          intro="Natural, small-batch products sourced directly from Tamil Nadu farmers, tribal collectors and fisherfolk."
        />

        {/* ---------- Controls ---------- */}
        <div className="sticky top-16 z-20 -mx-5 mt-10 border-y border-cream/10 bg-bark/90 px-5 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:rounded-3xl lg:border lg:bg-bark-light/70 lg:p-4 lg:shadow-soft">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Category tabs */}
            <div
              role="group"
              aria-label="Filter products by landscape"
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5"
            >
              {TABS.map((t) => {
                const active = filter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => changeFilter(t.id)}
                    aria-pressed={active}
                    className={cn(
                      'flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition',
                      active
                        ? 'border-bronze-light bg-bronze text-cream shadow-soft'
                        : 'border-cream/20 bg-bark-light text-cream hover:border-cream/50',
                    )}
                  >
                    {t.id !== 'all' && (
                      <LandscapeIcon
                        id={t.id}
                        className="h-4 w-4"
                        style={{ color: active ? undefined : t.color }}
                      />
                    )}
                    {t.label}
                    <span className={cn('text-xs', active ? 'text-cream/70' : 'text-cream/50')}>
                      {counts[t.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search + sort */}
            <div className="flex gap-2">
              <div className="relative flex-1 lg:w-64">
                <label htmlFor="product-search" className="sr-only">
                  Search products
                </label>
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/60" />
                <input
                  id="product-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search honey, millet, தேன்…"
                  className="h-11 w-full rounded-full border border-cream/20 bg-bark-light pl-10 pr-9 text-sm text-cream placeholder:text-cream/50 focus:border-turmeric focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-cream/70 hover:bg-cream/10"
                    aria-label="Clear search"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
              <label htmlFor="product-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="product-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-11 rounded-full border border-cream/20 bg-bark-light pl-4 pr-8 text-sm font-medium text-cream focus:border-turmeric focus:outline-none focus-visible:ring-2 focus-visible:ring-turmeric"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
              </select>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-cream/70" aria-live="polite">
          Showing {results.length} {results.length === 1 ? 'product' : 'products'}
          {filter !== 'all' && <> from <strong>{TABS.find((t) => t.id === filter)?.label}</strong></>}
          {deferredQuery && <> for “{deferredQuery}”</>}
        </p>

        {/* ---------- Grid ---------- */}
        <div className="mt-6">
          {isPending ? (
            <ProductGridSkeleton count={Math.min(8, Math.max(results.length, 4))} />
          ) : results.length > 0 ? (
            <ul
              className={cn(
                'grid grid-cols-1 gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
                stale && 'opacity-60',
              )}
            >
              {results.map((p, i) => (
                <li key={p.id}>
                  <ProductCard product={p} priority={i < 2} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="card mx-auto max-w-md p-10 text-center">
              <p className="font-display text-2xl font-semibold text-cream">No products found</p>
              <p className="mt-2 text-sm text-cream/70">
                Try a different search, or message us on WhatsApp – we may have it in store.
              </p>
              <button
                type="button"
                className="btn btn-dark btn-sm mt-5"
                onClick={() => {
                  setQuery('');
                  changeFilter('all');
                }}
              >
                Show all products
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
