/** Loading placeholder that matches the ProductCard layout. */
export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-cream/10 bg-bark-light/70" aria-hidden>
      <div className="relative aspect-[4/3] overflow-hidden bg-bark-lighter">
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </div>
      <div className="space-y-3 p-5">
        <div className="h-5 w-3/4 rounded bg-bark-lighter" />
        <div className="h-4 w-1/2 rounded bg-bark-lighter" />
        <div className="h-3 w-full rounded bg-bark-lighter" />
        <div className="h-8 w-1/3 rounded-full bg-bark-lighter" />
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="h-10 rounded-full bg-bark-lighter" />
          <div className="h-10 rounded-full bg-bark-lighter" />
        </div>
      </div>
    </div>
  );
}

export default function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="status" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
