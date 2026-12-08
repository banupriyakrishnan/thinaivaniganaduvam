import ProductGridSkeleton from '@/components/ProductSkeleton';

/** Shown by Next.js while the page streams in. */
export default function Loading() {
  return (
    <div className="container py-24">
      <div className="mx-auto mb-10 h-10 w-64 animate-pulse rounded-full bg-bark-lighter" />
      <ProductGridSkeleton count={8} />
    </div>
  );
}
