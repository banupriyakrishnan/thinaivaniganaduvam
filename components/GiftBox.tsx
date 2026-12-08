'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { getLandscape } from '@/data/landscapes';
import { GIFT_BOX } from '@/data/products';
import { formatINR } from '@/lib/format';
import { singleItemLink } from '@/lib/whatsapp';
import { CartIcon, CheckIcon, GiftIcon, LandscapeIcon, WhatsAppIcon } from './icons';
import KolamDivider from './KolamDivider';
import Logo from './Logo';
import ProductImage from './ProductImage';
import Reveal from './Reveal';

/** Featured showcase for the Aintinai Gift Box. */
export default function GiftBox() {
  const { add, open } = useCart();
  const [added, setAdded] = useState(false);
  const pack = GIFT_BOX.packs[0];

  return (
    <section
      id="gift-box"
      aria-labelledby="gift-title"
      className="bg-stone-dark relative overflow-hidden py-16 text-cream sm:py-24"
    >
      <div aria-hidden className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-turmeric/15 blur-3xl" />
      <div aria-hidden className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-patina/20 blur-3xl" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-2">
        {/* Visual */}
        <Reveal className="relative mx-auto w-full max-w-lg">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-turmeric/30 shadow-lift">
            <ProductImage
              src={GIFT_BOX.image}
              alt={GIFT_BOX.imageAlt}
              landscape="gift"
              sizes="(max-width: 1024px) 90vw, 520px"
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/70 via-transparent to-transparent" />
            <p lang="ta" className="absolute bottom-5 left-6 text-2xl font-bold text-cream drop-shadow">
              {GIFT_BOX.tamilName}
            </p>
          </div>
          {/* Emblem seal */}
          <div className="absolute -right-3 -top-5 animate-float sm:-right-6">
            <Logo size={112} className="h-24 w-24 shadow-glow ring-4 ring-turmeric/50 sm:h-28 sm:w-28" />
          </div>
          {/* Price tag */}
          <div className="absolute -bottom-5 left-6 rounded-2xl bg-turmeric px-5 py-3 text-earth-deep shadow-lift">
            <p className="text-xs font-bold uppercase tracking-widest">5 lands · 1 box</p>
            <p className="font-display text-3xl font-bold">{formatINR(pack.price)}</p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={0.1}>
          <p className="eyebrow flex items-center gap-2 text-turmeric-light">
            <GiftIcon className="h-4 w-4" /> Signature gift
          </p>
          <h2 id="gift-title" className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            The Aintinai Gift Box
          </h2>
          <KolamDivider tone="gold" align="start" className="mt-4" />
          <p className="mt-4 text-lg leading-relaxed text-cream/85">
            One treasure from each of the five Sangam lands, packed in a handcrafted keepsake box.
            Perfect for <strong className="text-turmeric-light">Pongal, Diwali, weddings &amp; corporate gifting</strong>.
          </p>

          <ul className="mt-7 space-y-3">
            {GIFT_BOX.includes?.map((inc) => {
              const land = getLandscape(inc.landscape);
              return (
                <li
                  key={inc.item}
                  className="flex items-center gap-4 rounded-2xl border border-cream/10 bg-cream/5 p-3 pr-4"
                >
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 bg-earth-deep"
                    style={{ borderColor: land.color, color: land.color }}
                  >
                    <LandscapeIcon id={inc.landscape} className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{inc.item}</span>
                    <span className="text-sm text-cream/70">
                      <span lang="ta">{land.tamilName}</span> · {land.name}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={singleItemLink({ name: GIFT_BOX.name, size: pack.size, qty: 1, price: pack.price })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-7"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order Gift Box on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                add(GIFT_BOX.id, pack.size, 1);
                setAdded(true);
                open();
              }}
              className="btn border border-cream/30 text-cream hover:border-bark hover:bg-cream/10"
            >
              {added ? <CheckIcon className="h-5 w-5" /> : <CartIcon className="h-5 w-5" />}
              {added ? 'Added to cart' : 'Add to cart'}
            </button>
          </div>
          <p className="mt-4 text-sm text-cream/70">
            Bulk &amp; corporate orders (25+ boxes) get custom branding – just ask on WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
