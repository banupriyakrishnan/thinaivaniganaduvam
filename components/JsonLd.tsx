import { PRODUCTS } from '@/data/products';
import { SITE } from '@/data/site';

/** Structured data: LocalBusiness (GroceryStore) + Product list for Google rich results. */
export default function JsonLd() {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'GroceryStore',
    '@id': `${SITE.url}/#store`,
    name: SITE.name,
    alternateName: SITE.tamilName,
    description: SITE.description,
    url: SITE.url,
    logo: `${SITE.url}/logo.png`,
    image: `${SITE.url}/images/emblem-full.jpg`,
    telephone: SITE.phoneE164,
    priceRange: '₹60 – ₹999',
    currenciesAccepted: 'INR',
    areaServed: { '@type': 'City', name: 'Chennai' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.line1,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    openingHours: SITE.hours.map((h) => h.schema),
    sameAs: Object.values(SITE.social).filter((u) => u !== '#'),
  };

  const productList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${SITE.name} products`,
    itemListElement: PRODUCTS.map((p, i) => {
      const prices = p.packs.map((pk) => pk.price);
      const offers =
        p.packs.length > 1
          ? {
              '@type': 'AggregateOffer',
              priceCurrency: 'INR',
              lowPrice: Math.min(...prices),
              highPrice: Math.max(...prices),
              offerCount: p.packs.length,
              availability: 'https://schema.org/InStock',
            }
          : {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: prices[0],
              availability: 'https://schema.org/InStock',
              url: `${SITE.url}/#shop`,
            };
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          alternateName: p.tamilName,
          description: p.description,
          image: p.image.startsWith('http') ? p.image : `${SITE.url}${p.image}`,
          sku: p.id,
          category: p.landscape,
          brand: { '@type': 'Brand', name: SITE.name },
          offers: { ...offers, seller: { '@id': `${SITE.url}/#store` } },
        },
      };
    }),
  };

  // Escape "<" so the JSON can never close the <script> tag early
  const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\u003c');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(productList) }} />
    </>
  );
}
