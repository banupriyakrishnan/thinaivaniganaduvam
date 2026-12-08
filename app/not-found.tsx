import Link from 'next/link';
import Logo from '@/components/Logo';

export default function NotFound() {
  return (
    <main className="bg-paper grid min-h-screen place-items-center px-6 text-center">
      <div>
        <Logo size={120} className="mx-auto h-28 w-28" />
        <h1 className="mt-6 font-display text-5xl font-bold text-cream">Page not found</h1>
        <p lang="ta" className="mt-2 text-bronze-light">
          இந்தப் பக்கம் கிடைக்கவில்லை
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to the store
        </Link>
      </div>
    </main>
  );
}
