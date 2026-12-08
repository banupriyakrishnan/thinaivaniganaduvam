import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, Noto_Sans_Tamil } from 'next/font/google';
import type { ReactNode } from 'react';
import Providers from '@/components/Providers';
import { SITE } from '@/data/site';
import './globals.css';

/* ---------------- Fonts (self-hosted by next/font, no layout shift) ---------------- */
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const tamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-tamil',
  display: 'swap',
});

/* ---------------- SEO ---------------- */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tamilName} – Natural Products from the Five Lands`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'Thinai Vaniga Naduvam',
    'திணை வணிக நடுவம்',
    'traditional Tamil products Chennai',
    'organic store Chennai',
    'millets Chennai',
    'marachekku oil',
    'cold pressed gingelly oil',
    'wild forest honey',
    'karupatti',
    'palm jaggery',
    'mappillai samba rice',
    'karuppu kavuni',
    'A2 ghee Chennai',
    'Aintinai gift box',
  ],
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: SITE.name,
    title: `${SITE.name} – Pure Taste of the Five Lands`,
    description: SITE.description,
    // og image comes from app/opengraph-image.jpg automatically
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} – Pure Taste of the Five Lands`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: '#2E2018',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/* Runs before paint: hides the splash instantly if it was already seen
   this session (see .intro-seen in globals.css). */
const introScript = `try{if(/[?&]skip-intro\\b/.test(location.search))sessionStorage.setItem('tvn-intro-seen','1');if(sessionStorage.getItem('tvn-intro-seen')==='1')document.documentElement.classList.add('intro-seen')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${sans.variable} ${tamil.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
